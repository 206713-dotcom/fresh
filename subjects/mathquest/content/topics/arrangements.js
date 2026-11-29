// Permutations and combinations (0606 Additional Mathematics, section 11): factorials, nPr, nCr, choosing between
// "order matters" and "order does not matter", blocks that stay together and "at least" by subtraction.
// Not included (by the syllabus): repetition of objects (e.g. letters of MISSISSIPPI), circular arrangements,
// and problems that need both permutations and combinations in one go beyond simple products.
import {tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
const P = (n, r) => fact(n) / fact(n - r);
const C = (n, r) => P(n, r) / fact(r);
/** n × (n−1) × … for r factors, as TeX. */
const down = (n, r) => Array.from({length: r}, (_, i) => n - i).join(' \\times ');
const nP = (n, r) => `{}^{${n}}P_{${r}}`;
const nC = (n, r) => `{}^{${n}}C_{${r}}`;

/** k empty slots in a row, for "fill the places one at a time" questions. */
const slots = k => ({
  view: [-0.5, k * 3.6 - 0.1, -0.6, 3.6], equal: true,
  items: Array.from({length: k}, (_, i) => ({rect: [[i * 3.6, 0], 3, 3], color: 'blue'}))
});

const ORDERED = [
  (n, k) => `A club has $${n}$ members. In how many ways can ${k === 2 ? 'a chairperson and a secretary' : 'a chairperson, a secretary and a treasurer'} be chosen, if nobody may hold two jobs?`,
  (n, k) => `There are $${n}$ runners in a final. In how many ways can the ${k === 2 ? 'gold and silver medals' : 'gold, silver and bronze medals'} be awarded?`,
  (n, k) => `A teacher has $${n}$ students and wants to choose ${k === 2 ? 'a monitor and a deputy monitor' : 'a monitor, a deputy and a register keeper'}, all different people. How many ways are there?`
];
const UNORDERED = [
  (n, k) => `A teacher must choose $${k}$ students from a group of $${n}$ to go on a trip. How many different groups are possible?`,
  (n, k) => `A committee of $${k}$ is to be chosen from $${n}$ volunteers. In how many ways can this be done?`,
  (n, k) => `From $${n}$ different films, a student picks $${k}$ to watch at the weekend. How many different selections are there?`
];
const TOGETHER = [
  n => `$${n}$ friends stand in a line for a photograph. Two of them, Asha and Ben, insist on standing next to each other. In how many ways can the line be arranged?`,
  n => `$${n}$ different books are placed on a shelf. Two of them are a pair that must stay next to each other. How many arrangements are there?`,
  n => `$${n}$ different flags are flown in a row on a pole. Two of the flags must be side by side. In how many ways can they be arranged?`
];

export default {
  id: 'arrangements',
  title: 'Permutations and combinations',
  unit: 'counting',
  tier: 'additional',
  requires: ['number-types'],
  syllabus: {'0606': ['11.1', '11.2', '11.3']},
  summary: 'Count ordered arrangements, unordered selections and restricted cases.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'How many different PINs, race results or committees are possible? Counting them one by one is hopeless, but a few rules turn it into a short calculation, and it is the foundation of probability and the binomial expansion.',
    sections: [
      {
        title: 'Counting slot by slot',
        body: [
          'Suppose $5$ runners compete for gold, silver and bronze. Think of three empty slots. Gold can go to any of $5$ runners. Whoever wins it is out of the running, so silver has $4$ choices, and bronze has $3$.',
          'Every choice for gold can be paired with every choice for silver, and so on, so we **multiply**: $5 \\times 4 \\times 3 = 60$. This is the multiplication principle.',
          'Multiplying down like this is so common that it has a name. **Factorial** notation: $n! = n \\times (n-1) \\times \\dots \\times 2 \\times 1$. It counts the ways to put $n$ different things in order. For example $5! = 120$. By agreement, $0! = 1$.'
        ],
        formula: 'n! = n \\times (n-1) \\times \\dots \\times 1,\\quad 0! = 1',
        tip: 'Factorials grow quickly: $10!$ is over three and a half million. Use cancelling, not a calculator, for things like $\\dfrac{8!}{6!} = 8 \\times 7$.'
      },
      {
        title: 'Permutations: order matters',
        body: [
          'A **permutation** is an arrangement where the order matters: gold-silver-bronze, a PIN, a queue. Choosing and arranging $r$ items from $n$ different items stops the multiplication after $r$ factors, giving $n(n-1)\\cdots(n-r+1)$.',
          'Written with factorials, this is $\\dfrac{n!}{(n-r)!}$, because the unwanted tail $(n-r)!$ cancels. So ${}^5P_3 = \\dfrac{5!}{2!} = 5 \\times 4 \\times 3 = 60$.'
        ],
        formula: '{}^nP_r = \\dfrac{n!}{(n-r)!}',
        tip: 'Checking the number of factors is quicker than remembering the formula: ${}^{9}P_{4}$ is four factors starting at $9$: $9 \\times 8 \\times 7 \\times 6$.'
      },
      {
        title: 'Combinations: order does not matter',
        body: [
          'A **combination** is a selection where only *who* is chosen matters, not the order: a team, a committee, a hand of cards. The team $\\{A, B, C\\}$ is the same team as $\\{C, A, B\\}$.',
          'Each team of $r$ people appears in $r!$ different orders in the permutation count. So we divide: ${}^nC_r = \\dfrac{{}^nP_r}{r!} = \\dfrac{n!}{r!\\,(n-r)!}$. For example ${}^5C_3 = \\dfrac{60}{6} = 10$.',
          'Ask the key question: *if I swap two of the chosen items, do I get a different outcome?* Yes means permutation; no means combination. Also ${}^nC_r = {}^nC_{n-r}$, since choosing who is in is the same as choosing who is left out.'
        ],
        formula: '{}^nC_r = \\dfrac{n!}{r!\\,(n-r)!}',
        tip: 'Choosing $2$ from $8$ is $\\dfrac{8 \\times 7}{2 \\times 1} = 28$. Divide as you go, to keep the numbers small.'
      },
      {
        title: 'Restrictions: blocks, cases and subtraction',
        body: [
          '**Items that must stay together:** treat them as one block, arrange the objects including the block, then multiply by the number of orders inside the block. Five people in a row with two together: $4! \\times 2 = 48$.',
          '**Cases that must be separate:** count each case and add. **"At least one":** it is often quicker to count all the possibilities and subtract the ones you do not want, as in $\\text{total} - \\text{(none)}$.',
          'Multiply for "and" (a choice then another choice); add for "or" (separate cases that cannot happen together). Choosing $3$ boys from $6$ **and** $2$ girls from $5$ is ${}^6C_3 \\times {}^5C_2$.'
        ],
        tip: 'Before you calculate, say in words which slots or groups you are filling, and whether order matters in each one.'
      }
    ],
    keyFacts: [
      {label: 'Factorial', tex: 'n! = n(n-1)(n-2)\\cdots 1,\\quad 0! = 1'},
      {label: 'Permutations (order matters)', tex: '{}^nP_r = \\dfrac{n!}{(n-r)!}'},
      {label: 'Combinations (order does not matter)', tex: '{}^nC_r = \\dfrac{n!}{r!\\,(n-r)!}'},
      {label: 'Symmetry of combinations', tex: '{}^nC_r = {}^nC_{n-r}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Medals for the fastest runners',
      level: 1,
      question: 'Eight runners reach a final. In how many ways can the gold, silver and bronze medals be awarded?',
      steps: [
        {text: 'The medals are different, so the order of the winners matters: this is a permutation of $3$ from $8$.'},
        {text: 'Gold has $8$ choices. Once it is awarded, only $7$ runners remain for silver, then $6$ for bronze.', tex: '8 \\times 7 \\times 6'},
        {text: 'Multiply the choices, because each choice for gold can go with each choice for silver and for bronze.', tex: '8 \\times 7 \\times 6 = 336'},
        {text: 'The same answer comes from the formula, which is why the number of factors equals $r$.', tex: '{}^8P_3 = \\dfrac{8!}{5!} = 336'}
      ],
      answer: '336 ways'
    },
    {
      title: 'Choosing a mixed committee',
      level: 2,
      question: 'A committee of $5$ is chosen from $7$ boys and $5$ girls. It must contain exactly $3$ boys and $2$ girls. How many committees are possible?',
      steps: [
        {text: 'A committee is a group: order does not matter, so we use combinations. The boys and girls are chosen separately.'},
        {text: 'Choose $3$ boys from $7$. Divide by $3!$ because the same three boys can be listed in $3!$ orders.', tex: '{}^7C_3 = \\dfrac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = 35'},
        {text: 'Choose $2$ girls from $5$.', tex: '{}^5C_2 = \\dfrac{5 \\times 4}{2 \\times 1} = 10'},
        {text: 'Any group of boys can be paired with any group of girls ("and"), so multiply.', tex: '35 \\times 10 = 350'}
      ],
      answer: '350 committees'
    },
    {
      title: 'People who must not sit together',
      level: 3,
      question: 'Six friends, including Asha and Ben, stand in a line. Find the number of arrangements in which Asha and Ben are **not** next to each other.',
      steps: [
        {text: 'Counting the "not together" cases directly is awkward. It is easier to count all arrangements and subtract those with Asha and Ben together.'},
        {text: 'All arrangements of $6$ different people in a line.', tex: '6! = 720'},
        {text: 'Together: glue Asha and Ben into one block. The block and the other $4$ people make $5$ objects, so $5!$ arrangements. Multiply by $2$ because Asha and Ben can swap inside the block.', tex: '2 \\times 5! = 240'},
        {text: 'Subtract the unwanted arrangements from the total.', tex: '720 - 240 = 480'},
        {text: 'Sense check: Asha and Ben together should be a minority of all arrangements, and $240$ is one third of $720$. That is reasonable.'}
      ],
      answer: '480 arrangements'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Choose a team of $3$ from $5$ players: $5 \\times 4 \\times 3 = 60$.',
      right: '${}^5C_3 = \\dfrac{5 \\times 4 \\times 3}{3!} = 10$.',
      why: 'The product $5 \\times 4 \\times 3$ counts ordered lists. The team $\\{A, B, C\\}$ is listed $3! = 6$ times (ABC, ACB, BAC, ...), so each team has been counted six times. Divide by $r!$ when order does not matter.'
    },
    {
      wrong: '$5$ people in a line with two together: treat the pair as one block, so $4! = 24$.',
      right: '$4! \\times 2 = 48$.',
      why: 'The block itself can be arranged in $2$ ways (AB or BA). Forgetting the order inside the block halves the answer. Always ask: "what can happen inside the block?"'
    },
    {
      wrong: 'A committee of $4$ from $6$ men and $4$ women with at least one woman: ${}^4C_1 \\times {}^6C_3 = 4 \\times 20 = 80$.',
      right: '${}^{10}C_4 - {}^6C_4 = 210 - 15 = 195$.',
      why: 'The wrong method picks "one special woman" first, so a committee with two women is counted twice (once for each woman). Counting all committees and subtracting the all-men ones counts every committee exactly once.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    // ---- Level 1
    {id: 'q1', level: 1, calc: false,
      prompt: 'Evaluate $6!$.',
      answer: {type: 'number', value: 720},
      hint: 'Multiply every whole number from $6$ down to $1$.',
      solution: ['$6! = 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1$', '$= 720$']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'Evaluate ${}^7P_2$.',
      answer: {type: 'number', value: 42},
      hint: 'Two factors, starting at $7$.',
      solution: ['${}^7P_2 = \\dfrac{7!}{5!} = 7 \\times 6$', '$= 42$']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'Evaluate ${}^8C_3$.',
      answer: {type: 'number', value: 56},
      hint: 'Multiply three factors starting at $8$, then divide by $3!$.',
      solution: ['${}^8C_3 = \\dfrac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1}$', '$= \\dfrac{336}{6} = 56$']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'Which one of these is a **combination** problem (order does not matter)?',
      answer: {
        type: 'mcq',
        choices: [
          'Choosing a team of $4$ players from $11$ players.',
          'Awarding gold, silver and bronze medals to $3$ of $11$ runners.',
          'Making a $4$-digit PIN from different digits.',
          'Seating $4$ of $11$ people in a row of $4$ chairs.'
        ],
        correct: 0,
        why: {
          1: 'The medals are different, so swapping two runners gives a different result: order matters, so this is a permutation.',
          2: 'The PIN $1234$ is different from $4321$: order matters.',
          3: 'Swapping two people along the row gives a different seating: order matters.'
        }
      },
      hint: 'Ask: if I swap two of the chosen items, is the outcome different?',
      solution: ['A team is the same team whichever order its players are named, so order does not matter: a combination.', 'Medals, PINs and seat positions all change when items are swapped.']},
    {id: 'q5', level: 1, calc: false,
      prompt: 'Evaluate $0! + \\dfrac{4!}{2!}$.',
      answer: {type: 'number', value: 13},
      hint: 'Remember the agreed value of $0!$, and cancel before multiplying out the fraction.',
      solution: ['$0! = 1$', '$\\dfrac{4!}{2!} = \\dfrac{4 \\times 3 \\times 2!}{2!} = 12$', '$1 + 12 = 13$']},

    // ---- Level 2
    {id: 'q6', level: 2, calc: false,
      prompt: 'Five different books are placed on a shelf. Two particular books must be next to each other. In how many ways can the books be arranged?',
      answer: {type: 'number', value: 48},
      hint: 'Glue the two books into one block. How many objects are there then, and how can the block itself be arranged?',
      solution: ['As a block, there are $4$ objects: $4! = 24$ arrangements.', 'The two books can swap inside the block: $\\times 2$.', '$24 \\times 2 = 48$']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'A committee of $4$ people is chosen from $9$ people. How many different committees are possible?',
      answer: {type: 'number', value: 126},
      hint: 'A committee is a group: does the order matter?',
      solution: ['${}^9C_4 = \\dfrac{9 \\times 8 \\times 7 \\times 6}{4 \\times 3 \\times 2 \\times 1}$', '$= \\dfrac{3024}{24} = 126$']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'A code is made of $4$ different digits chosen from $1$ to $9$ (no digit is repeated). How many different codes are possible?',
      figure: slots(4),
      answer: {type: 'number', value: 3024},
      hint: 'Fill the four places in turn. How many digits are available for each place?',
      solution: ['$9$ choices for the first place, $8$ for the second, $7$ for the third, $6$ for the fourth.', '$9 \\times 8 \\times 7 \\times 6 = 3024$']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'A team of $5$ is chosen from $6$ boys and $5$ girls. It must have exactly $3$ boys and $2$ girls. How many different teams are possible?',
      answer: {type: 'number', value: 200},
      hint: 'Choose the boys and the girls separately, then combine the choices.',
      solution: ['${}^6C_3 = 20$ ways to choose the boys.', '${}^5C_2 = 10$ ways to choose the girls.', '$20 \\times 10 = 200$']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'Seven runners are in a race. In how many ways can the first three places be filled?',
      answer: {
        type: 'mcq',
        choices: ['$210$', '$35$', '$343$', '$5040$'],
        correct: 0,
        why: {
          1: '$35 = {}^7C_3$ ignores order. First, second and third are different places.',
          2: '$7^3$ lets the same runner win several places. A runner can only finish once.',
          3: '$7!$ would arrange all seven runners, but only the first three places matter.'
        }
      },
      hint: 'Different places means order matters. How many runners can take first place, then second?',
      solution: ['${}^7P_3 = 7 \\times 6 \\times 5$', '$= 210$']},
    {id: 'q11', level: 2, calc: false,
      prompt: 'A team of $4$ is chosen from $8$ people. One of the $8$, Sam, must be in the team. In how many ways can the team be chosen?',
      answer: {type: 'number', value: 35},
      hint: 'Sam is already in. How many places are still to be filled, and from how many people?',
      solution: ['Sam takes one place. The other $3$ places are chosen from the remaining $7$ people; order does not matter.', '${}^7C_3 = \\dfrac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = 35$']},

    // ---- Level 3
    {id: 'q12', level: 3, calc: false,
      prompt: 'How many even $5$-digit numbers can be made from the digits $1, 2, 3, 4, 5, 6, 7$ if no digit is used more than once?',
      answer: {type: 'number', value: 1080},
      hint: 'Deal with the last digit first, because that is the restricted place. Then fill the other four places from what is left.',
      solution: ['The last digit must be $2$, $4$ or $6$: $3$ choices.', 'The other four places are filled from the remaining $6$ digits: $6 \\times 5 \\times 4 \\times 3 = 360$.', '$3 \\times 360 = 1080$']},
    {id: 'q13', level: 3, calc: false,
      prompt: 'A team of $4$ is chosen from $5$ boys and $4$ girls. The team must contain at least $2$ girls. How many different teams are possible?',
      answer: {type: 'number', value: 81},
      hint: 'Split into cases by the number of girls: $2$, $3$ or $4$. Add the cases, or subtract the unwanted cases from the total.',
      solution: ['$2$ girls and $2$ boys: ${}^4C_2 \\times {}^5C_2 = 6 \\times 10 = 60$', '$3$ girls and $1$ boy: ${}^4C_3 \\times {}^5C_1 = 4 \\times 5 = 20$', '$4$ girls: ${}^4C_4 = 1$', '$60 + 20 + 1 = 81$']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'Seven friends stand in a line. Find the number of arrangements in which two particular friends, Asha and Ben, are **not** next to each other.',
      answer: {type: 'number', value: 3600},
      hint: 'Count all arrangements, then subtract the arrangements with Asha and Ben together.',
      solution: ['All arrangements: $7! = 5040$.', 'Together: block plus $5$ others is $6$ objects, so $6! = 720$, times $2$ for the order inside the block: $1440$.', '$5040 - 1440 = 3600$']},
    {id: 'q15', level: 3, calc: false,
      prompt: 'Given that ${}^nC_2 = 66$, find the value of $n$.',
      answer: {type: 'number', value: 12},
      hint: 'Write ${}^nC_2$ as $\\dfrac{n(n-1)}{2}$, form a quadratic and factorise it. Only a positive whole number is allowed.',
      solution: ['$\\dfrac{n(n-1)}{2} = 66$, so $n^2 - n - 132 = 0$', '$(n - 12)(n + 11) = 0$', '$n$ must be positive, so $n = 12$']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Evaluate n!, nPr or nCr.
      id: 'g-evaluate', level: 1,
      make(r) {
        const kind = r.pick(['!', 'P', 'C']);
        if (kind === '!') {
          const n = r.int(4, 8);
          return {
            level: 1, calc: false,
            prompt: `Evaluate $${n}!$.`,
            answer: {type: 'number', value: fact(n)},
            hint: 'Multiply every whole number from the given number down to $1$.',
            solution: [`$${n}! = ${down(n, n)}$`, `$= ${fact(n)}$`]
          };
        }
        if (kind === 'P') {
          const n = r.int(6, 10), k = r.int(2, 3);
          return {
            level: 1, calc: false,
            prompt: `Evaluate $${nP(n, k)}$.`,
            answer: {type: 'number', value: P(n, k)},
            hint: `It is a product of ${k} factors, starting at $${n}$ and going down by one each time.`,
            solution: [`$${nP(n, k)} = \\dfrac{${n}!}{${n - k}!} = ${down(n, k)}$`, `$= ${P(n, k)}$`]
          };
        }
        const n = r.int(6, 12), k = r.int(2, 4);
        return {
          level: 1, calc: false,
          prompt: `Evaluate $${nC(n, k)}$.`,
          answer: {type: 'number', value: C(n, k)},
          hint: `Multiply ${k} factors starting at $${n}$ and divide by $${k}!$.`,
          solution: [`$${nC(n, k)} = \\dfrac{${down(n, k)}}{${down(k, k)}}$`, `$= \\dfrac{${P(n, k)}}{${fact(k)}} = ${C(n, k)}$`]
        };
      }
    },
    {
      // Decide whether order matters, then count.
      id: 'g-order', level: 2,
      make(r) {
        const n = r.int(5, 12), k = r.int(2, 3);
        if (r.chance(0.5)) {
          return {
            level: 2, calc: false,
            prompt: r.pick(ORDERED)(n, k),
            answer: {type: 'number', value: P(n, k)},
            hint: 'The jobs or prizes are different, so swapping two people gives a different result. Fill the places one at a time.',
            solution: [`Order matters, so this is a permutation: $${nP(n, k)}$.`, `$${down(n, k)} = ${P(n, k)}$`]
          };
        }
        return {
          level: 2, calc: false,
          prompt: r.pick(UNORDERED)(n, k),
          answer: {type: 'number', value: C(n, k)},
          hint: 'Only who is chosen matters, not the order. Count ordered choices, then divide by the number of orders of each group.',
          solution: [`Order does not matter, so this is a combination: $${nC(n, k)}$.`, `$${nC(n, k)} = \\dfrac{${down(n, k)}}{${down(k, k)}} = ${C(n, k)}$`]
        };
      }
    },
    {
      // Choose some boys and some girls separately and multiply.
      id: 'g-groups', level: 2,
      make(r) {
        const b = r.int(5, 7), g = r.int(4, 6), x = r.int(2, 3), y = r.int(2, 3);
        const word = r.pick([['boys', 'girls', 'team'], ['men', 'women', 'committee'], ['adults', 'children', 'group']]);
        const total = x + y;
        return {
          level: 2, calc: false,
          prompt: `A ${word[2]} of $${total}$ is chosen from $${b}$ ${word[0]} and $${g}$ ${word[1]}. It must contain exactly $${x}$ ${word[0]} and $${y}$ ${word[1]}. How many different ${word[2]}s are possible?`,
          answer: {type: 'number', value: C(b, x) * C(g, y)},
          hint: 'Choose the two kinds of people separately, then multiply the two counts.',
          solution: [`${word[0]}: $${nC(b, x)} = ${C(b, x)}$`, `${word[1]}: $${nC(g, y)} = ${C(g, y)}$`, `$${C(b, x)} \\times ${C(g, y)} = ${C(b, x) * C(g, y)}$`]
        };
      }
    },
    {
      // Two particular items must be next to each other.
      id: 'g-together', level: 2,
      make(r) {
        const n = r.int(4, 8);
        return {
          level: 2, calc: false,
          prompt: r.pick(TOGETHER)(n),
          answer: {type: 'number', value: 2 * fact(n - 1)},
          hint: 'Treat the pair as one block. Count the arrangements of the objects, then the arrangements inside the block.',
          solution: [`With the pair as one block there are $${n - 1}$ objects: $${n - 1}! = ${fact(n - 1)}$ arrangements.`, `The pair can swap places inside the block: $\\times 2$.`, `$2 \\times ${fact(n - 1)} = ${2 * fact(n - 1)}$`]
        };
      }
    },
    {
      // "At least one": total minus none.
      id: 'g-at-least', level: 3,
      make(r) {
        const m = r.int(5, 7), w = r.int(3, 4), k = r.int(3, 4);
        const total = C(m + w, k), none = C(m, k);
        const who = r.pick([['men', 'women', 'committee'], ['boys', 'girls', 'team']]);
        return {
          level: 3, calc: false,
          prompt: `A ${who[2]} of $${k}$ is chosen from $${m}$ ${who[0]} and $${w}$ ${who[1]}. The ${who[2]} must include at least one of the ${who[1]}. In how many ways can it be chosen?`,
          answer: {type: 'number', value: total - none},
          hint: `Counting every case separately is long. Count all the ${who[2]}s, then take away the ones with none of the ${who[1]}.`,
          solution: [`All ${who[2]}s: $${nC(m + w, k)} = ${total}$.`, `With none of the ${who[1]} (all ${who[0]}): $${nC(m, k)} = ${none}$.`, `$${total} - ${none} = ${total - none}$`]
        };
      }
    },
    {
      // Even numbers from distinct digits: restricted last digit first.
      id: 'g-even-numbers', level: 3,
      make(r) {
        const d = r.int(6, 8), k = r.int(3, 4);
        const evens = Math.floor(d / 2), rest = P(d - 1, k - 1);
        return {
          level: 3, calc: false,
          prompt: `How many even $${k}$-digit numbers can be made using the digits $1$ to $${d}$, if no digit may be used more than once?`,
          answer: {type: 'number', value: evens * rest},
          hint: 'Choose the last digit first, because it has a restriction. Then fill the remaining places from the digits left.',
          solution: [`The last digit is even: $${evens}$ choices.`, `The other $${k - 1}$ places use the remaining $${d - 1}$ digits: $${down(d - 1, k - 1)} = ${rest}$.`, `$${evens} \\times ${rest} = ${evens * rest}$`]
        };
      }
    },
    {
      // Solve nC2 or nP2 equals a given number for n.
      id: 'g-find-n', level: 3,
      make(r) {
        const n0 = r.int(5, 20), isC = r.chance(0.5);
        const rhs = n0 * (n0 - 1), val = isC ? rhs / 2 : rhs;
        return {
          level: 3, calc: false,
          prompt: `Given that $${isC ? nC('n', 2) : nP('n', 2)} = ${val}$, find the value of $n$.`,
          answer: {type: 'number', value: n0},
          hint: isC ? 'Write the left side as $\\dfrac{n(n-1)}{2}$, form a quadratic equation and factorise.' : 'Write the left side as $n(n-1)$, form a quadratic equation and factorise.',
          solution: [isC ? `$\\dfrac{n(n-1)}{2} = ${val}$, so $n^2 - n - ${rhs} = 0$` : `$n(n-1) = ${val}$, so $n^2 - n - ${rhs} = 0$`, `$(n - ${n0})(n + ${n0 - 1}) = 0$`, `$n$ must be positive, so $n = ${n0}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Counting in slots',
        layout: 'figure',
        figure: {view: [-1, 12.6, -0.6, 4.3], equal: true},
        beats: [
          {say: 'Five runners reach a final. In how many ways can gold, silver and bronze medals be given out? Let us fill three slots.',
            do: [{title: 'Counting in slots'},
              {draw: [{rect: [[0, 0], 3.2, 3], color: 'white'}, {rect: [[4.4, 0], 3.2, 3], color: 'white'}, {rect: [[8.8, 0], 3.2, 3], color: 'white'},
                {label: [1.6, 3.5], text: 'Gold'}, {label: [6, 3.5], text: 'Silver'}, {label: [10.4, 3.5], text: 'Bronze'}]}]},
          {say: 'Any of the five runners can win gold. That is five choices.',
            do: [{draw: {rect: [[0, 0], 3.2, 3], id: 's1', color: 'blue', fill: true, label: '$\\Huge 5$'}}]},
          {say: 'Gold is taken, so only four runners are left for silver.',
            do: [{draw: {rect: [[4.4, 0], 3.2, 3], id: 's2', color: 'green', fill: true, label: '$\\Huge 4$'}}]},
          {say: 'And three are left for bronze.',
            do: [{draw: {rect: [[8.8, 0], 3.2, 3], id: 's3', color: 'pink', fill: true, label: '$\\Huge 3$'}}]},
          {say: 'Each choice pairs with every choice after it, so we multiply: five times four times three is sixty ways.',
            do: [{math: '5 \\times 4 \\times 3 = 60', id: 'sixty'}, {box: 'sixty'}]}
        ]
      },
      {
        chapter: 'Factorials and permutations',
        layout: 'board',
        beats: [
          {say: 'Multiplying down like that is so common it has a name. Five factorial is five times four times three times two times one.',
            do: [{title: 'Factorials'}, {math: '5! = 5 \\times 4 \\times 3 \\times 2 \\times 1 = 120', id: 'f5'}]},
          {say: 'It counts the ways to put five different things in order. By agreement, zero factorial is one.',
            do: [{math: '0! = 1', id: 'f0'}]},
          {say: 'Medals only need the first three places. Stop the product early: that is five factorial over two factorial.',
            do: [{math: '{}^5P_3 = \\dfrac{5!}{2!} = \\dfrac{5 \\times 4 \\times 3 \\times 2 \\times 1}{2 \\times 1}', id: 'p53'}]},
          {say: 'The two times one cancels, leaving sixty. This is a permutation, because order matters.',
            do: [{math: '= 5 \\times 4 \\times 3 = 60', id: 'p60'}, {box: 'p60'}]},
          {say: 'In general, n P r is n factorial over n minus r factorial. It has r factors, starting at n.',
            do: [{clear: 'board'}, {math: '{}^nP_r = \\dfrac{n!}{(n-r)!}', id: 'pgen'}, {box: 'pgen'}]}
        ]
      },
      {
        chapter: 'Combinations',
        layout: 'split',
        figure: {view: [-1, 11, -1, 10], equal: true},
        beats: [
          {say: 'Now choose a team of three from five people. The team made of A, B and C is one team, however you list it.',
            do: [{title: 'Order does not matter'},
              {draw: [{poly: [[1, 1], [9, 1], [5, 8.5]], id: 'team', color: 'green', fill: true},
                {point: [1, 1], label: '$A$', anchor: 'sw', color: 'white'}, {point: [9, 1], label: '$B$', anchor: 'se', color: 'white'}, {point: [5, 8.5], label: '$C$', anchor: 'n', color: 'white'}, {label: [5, 3.6], text: 'team $\\{A, B, C\\}$', color: 'white'}]}]},
          {say: 'But as ordered lists, these are six different arrangements. Medals would treat each one differently. A team does not.',
            do: [{math: 'ABC\\quad ACB\\quad BAC', id: 'l1'}, {math: 'BCA\\quad CAB\\quad CBA', id: 'l2'}]},
          {say: 'Choosing in order gives sixty lists. But every team has been counted six times, once for each order, that is three factorial.',
            do: [{math: '{}^5P_3 = 60', id: 'm60'}, {math: '3! = 6', id: 'm6'}]},
          {say: 'So divide by six. There are ten different teams.',
            do: [{math: '{}^5C_3 = \\dfrac{60}{6} = 10', id: 'c53'}, {box: 'c53'}]},
          {say: 'In general, n C r is n P r divided by r factorial. Ask: if I swap two chosen items, is it different? Yes is permutation, no is combination.',
            do: [{clear: 'board'}, {math: '{}^nC_r = \\dfrac{n!}{r!\\,(n-r)!}', id: 'cgen'}, {box: 'cgen'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'board',
        beats: [
          {say: 'Your turn. Choose two people from eight. The order does not matter. How many ways?',
            do: [{title: 'Your turn'}, {math: '{}^8C_2', id: 'tq'}, {try: 'Evaluate ${}^8C_2$.', seconds: 8}]},
          {say: 'Eight times seven is fifty six, divided by two times one. That is twenty eight.',
            do: [{answer: '$\\dfrac{8 \\times 7}{2 \\times 1} = 28$'}]},
          {say: 'Here is a handy fact. Choosing the two who go is the same as choosing the six who stay behind, so the answers match.',
            do: [{clear: 'board'}, {math: '{}^8C_2 = {}^8C_6 = 28', id: 'sym'}, {box: 'sym'}]},
          {say: 'In general, n C r equals n C n minus r. Use it to keep the numbers small: eight C six is easier as eight C two.',
            do: [{math: '{}^nC_r = {}^nC_{n-r}', id: 'symg'}]}
        ]
      },
      {
        chapter: 'Items that stay together',
        layout: 'figure',
        figure: {view: [-1, 15.5, -1, 4.3], equal: true},
        beats: [
          {say: 'A restriction now. Five friends, A to E, stand in a row. In how many ways can A and B stand together?',
            do: [{title: 'Keep them together'},
              {draw: [{rect: [[0, 0], 2.5, 2.5], color: 'blue', fill: true, label: '$A$'}, {rect: [[3, 0], 2.5, 2.5], color: 'blue', fill: true, label: '$B$'},
                {rect: [[6, 0], 2.5, 2.5], color: 'green', fill: true, label: '$C$'}, {rect: [[9, 0], 2.5, 2.5], color: 'green', fill: true, label: '$D$'},
                {rect: [[12, 0], 2.5, 2.5], color: 'green', fill: true, label: '$E$'}]}]},
          {say: 'Glue A and B into a single block. Now the block counts as one object.',
            do: [{draw: {rect: [[-0.3, -0.3], 6.1, 3.1], id: 'blk', color: 'orange'}}, {highlight: 'blk'}]},
          {say: 'Four objects, the block and C, D and E, can be arranged in four factorial ways. That is twenty four.',
            do: [{math: '4! = 24', id: 'a24'}]},
          {say: 'But inside the block, A and B can swap places. That doubles it: two times twenty four is forty eight.',
            do: [{math: '2 \\times 4! = 48', id: 'a48'}, {box: 'a48'}]},
          {say: 'Without any rule there would be one hundred and twenty orders, so forty eight is a sensible part of that.',
            do: [{math: '5! = 120', id: 'a120', note: 'all orders'}]},
          {say: 'And A and B apart? Subtract: one hundred and twenty minus forty eight is seventy two.',
            do: [{math: '120 - 48 = 72', id: 'a72', note: 'not together'}]}
        ]
      },
      {
        chapter: 'Exam-style: at least one',
        layout: 'board',
        beats: [
          {say: 'Exam style. A committee of four is chosen from six men and four women. How many committees include at least one woman?',
            do: [{title: 'At least one woman'}, {text: 'Choose $4$ from $6$ men and $4$ women.'}, {text: 'At least one woman. How many committees?'}]},
          {say: 'Counting one, two, three and four women separately is long. Instead count everything, then remove the committees we do not want.',
            do: [{clear: 'board'}, {math: '\\text{wanted} = \\text{total} - \\text{no women}', id: 'plan'}]},
          {say: 'Total: choose four from all ten people. Order does not matter, so that is two hundred and ten.',
            do: [{math: '\\text{total} = {}^{10}C_4 = 210', id: 'tot'}]},
          {say: 'No women means all men: choose four from six. That is fifteen.',
            do: [{math: '\\text{no women} = {}^6C_4 = 15', id: 'none'}]},
          {say: 'Subtract: two hundred and ten minus fifteen is a hundred and ninety five committees.',
            do: [{math: '210 - 15 = 195', id: 'wanted'}, {box: 'wanted'}]}
        ]
      },
      {
        chapter: 'A common mistake',
        layout: 'board',
        beats: [
          {say: 'Common slip. A team of three from five, and you multiply five times four times three.',
            do: [{title: 'Order matters, or not?'}, {math: '5 \\times 4 \\times 3 = 60', id: 'w', note: 'wrong for a team'}, {strike: 'w'}]},
          {say: 'That counts ordered lists, and every team appears six times. Divide by three factorial to get ten.',
            do: [{math: '60 \\div 3! = 10', id: 'r'}, {box: 'r'}]},
          {say: 'So before calculating, ask: if I swap two chosen items, does the result change?',
            do: [{text: 'Swap changes it: permutation.', tone: 'accent'}, {text: 'Swap does not change it: combination.', tone: 'good'}]},
          {say: 'Another slip is forgetting the swap inside a block. Four factorial alone is twenty four, but the answer is forty eight.',
            do: [{clear: 'board'}, {math: '4! = 24', id: 'w2', note: 'forgot the swap inside the block'}, {strike: 'w2'}, {math: '2 \\times 4! = 48', id: 'r2'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Recap. Fill slots one at a time and multiply the choices. Order matters? Permutation: n P r.',
            do: [{clear: 'board'}, {title: 'Recap'}, {math: '{}^nP_r = \\dfrac{n!}{(n-r)!}', id: 'k1'}]},
          {say: 'Order does not matter? Combination: divide by r factorial.',
            do: [{math: '{}^nC_r = \\dfrac{n!}{r!\\,(n-r)!}', id: 'k2'}]},
          {say: 'Keep a pair together as a block, and for at least one, take away the none case.',
            do: [{text: 'Together: block, then arrange inside the block.'}, {text: 'At least one: total minus none.'}]}
        ]
      }
    ]
  }
};
