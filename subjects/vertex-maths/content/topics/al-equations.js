// Equations and word problems for contests: turning words into equations (choosing the unknown well), linear
// equations with fractions, simultaneous linear equations (elimination, substitution, adding or subtracting the
// whole equations, adding all the equations of a symmetric system), the classic story types (ages, coins,
// consecutive integers, digits, scoring), working backwards through a chain of operations, and checking answers.
import {tex, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** "(−3)" for substituting a negative number. */
const par = n => (n < 0 ? `(${n})` : `${n}`);
/** Linear expression ax + by in TeX: lin(2, -1) → '2x - y'. */
const lin = (a, b, u = 'x', v = 'y') => `${tex.coef(a, u, true)}${tex.coef(b, v)}`;
/** Pence as text: 85 → '85p', 220 → '£2.20'. */
const money = p => (p < 100 ? `${p}p` : `£${(p / 100).toFixed(2)}`);
const ordinal = ['', 'first', 'second', 'third', 'fourth'];
const PEOPLE = [['Maya', 'mother', 'she'], ['Leo', 'father', 'he'], ['Asha', 'aunt', 'she'], ['Tom', 'teacher', 'she'], ['Iris', 'uncle', 'he']];
const TIMES = ['', 'once', 'twice', 'three times', 'four times', 'five times', 'six times', 'seven times', 'eight times'];

export default {
  id: 'al-equations',
  title: 'Equations & word problems',
  unit: 'algebra',
  tier: 'foundation',
  requires: ['al-ratios'],
  contests: ['UKMT Junior', 'AMC 8', 'Kangaroo', 'AMC 10'],
  summary: 'Name the unknown well, turn the story into equations, solve them the quick way (add the equations, use the middle term, work backwards), and always check the answer in the words.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'A contest word problem is an equation in disguise. The skill is not the solving (most of these equations take two lines) but the translating: choosing a letter for the right quantity, writing what the words say, and spotting the short cut that makes the algebra collapse. Then you check the answer against the words, not just the equation.',
    sections: [
      {
        title: 'From words to equations',
        body: [
          'Start by writing down exactly what your letter stands for: “let $b$ be Ben’s age **now**”, not just “let $x$ be the age”. Half of all word-problem errors are answering a different question from the one asked.',
          'Translate phrase by phrase: “is” becomes $=$, “$5$ more than $x$” is $x + 5$, “twice as many” multiplies, “of” multiplies. Then solve by doing the same to both sides. Clear fractions first by multiplying **every term** by the lowest common denominator: $\\dfrac{x + 3}{4} = \\dfrac{x - 1}{2}$ becomes $x + 3 = 2(x - 1)$.',
          'Choose the unknown that makes the algebra easiest. For three consecutive integers, use $n - 1$, $n$, $n + 1$: their sum is $3n$, so the **middle** number is the sum divided by $3$. For consecutive even or odd numbers the step is $2$.'
        ],
        tip: 'If a question asks for the largest of several numbers, find the middle one first. It is the average.'
      },
      {
        title: 'Classic stories',
        body: [
          '**Ages.** Make a table with a row per person and columns for “now” and “in $n$ years”. Every person gets older by the same amount, so the **difference** between two ages never changes.',
          '**Coins and scores.** There are two equations: one for the **number** of items and one for their **value**. A quick method: pretend every coin is the smaller kind, and see how much value is missing; each larger coin adds the difference in value.',
          '**Digits.** A two-digit number with tens digit $a$ and units digit $b$ is $10a + b$, not $ab$. Reversing it gives $10b + a$, and the change is $9(b - a)$, always a multiple of $9$.'
        ],
        formula: '\\overline{ab} = 10a + b, \\qquad \\overline{ba} - \\overline{ab} = 9(b - a)'
      },
      {
        title: 'Simultaneous equations',
        body: [
          'With two unknowns you need two equations. **Elimination**: multiply the equations so that one unknown has matching coefficients, then add or subtract to remove it. **Substitution**: make one unknown the subject of the simpler equation and put it into the other.',
          'Before grinding, look at what is asked. If $a + 2b = 7$ and $2a + b = 8$ and you want $a + b$, just add: $3a + 3b = 15$, so $a + b = 5$ without finding $a$ or $b$.',
          'For a **symmetric** system such as $x + y = 10$, $y + z = 14$, $z + x = 12$, add all the equations: every unknown appears twice, so $2(x + y + z) = 36$ and $x + y + z = 18$. Then each unknown is the total minus one equation: $z = 18 - 10 = 8$.'
        ],
        formula: 'x + y = p,\\; y + z = q,\\; z + x = r \\;\\Rightarrow\\; x + y + z = \\tfrac{p + q + r}{2}'
      },
      {
        title: 'Working backwards and checking',
        body: [
          'When a story applies a chain of operations to an unknown starting value and tells you the end result, run the chain **backwards**, undoing each step in reverse order: undo “halve” by doubling, undo “spend £$4$” by adding £$4$.',
          'Check every answer in the **original words**, not in your equation: the equation itself may be wrong. Is the number of coins a whole number? Is everyone’s age positive? Does the reversed number really end up larger?'
        ],
        tip: 'Contest answers are almost always whole numbers. A fraction of a child is a sign of a slip.'
      }
    ],
    keyFacts: [
      {label: 'Three consecutive integers', tex: '(n - 1) + n + (n + 1) = 3n'},
      {label: 'Two-digit number with digits $a$, $b$', tex: '10a + b'},
      {label: 'Ages: the difference is constant', tex: '(p + n) - (c + n) = p - c'},
      {label: 'Symmetric system: add everything', tex: '2(x + y + z) = p + q + r'},
      {label: 'Clear fractions: multiply every term', tex: '\\tfrac{x + 3}{4} = \\tfrac{x - 1}{2} \\Rightarrow x + 3 = 2(x - 1)'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Five consecutive odd numbers',
      level: 1,
      question: 'The sum of five consecutive odd numbers is $135$. What is the largest of them?',
      steps: [
        {text: 'Name the **middle** number $m$, because the five numbers are then symmetric around it: they go up and down in steps of $2$.', tex: '(m - 4) + (m - 2) + m + (m + 2) + (m + 4)'},
        {text: 'The $\\pm$ terms cancel in pairs, so the sum is just $5m$. That is why the middle number is the best unknown.', tex: '5m = 135 \\;\\Rightarrow\\; m = 27'},
        {text: 'The largest is two steps above the middle.', tex: 'm + 4 = 31'},
        {text: 'Check: $23 + 25 + 27 + 29 + 31 = 135$.'}
      ],
      answer: '$31$'
    },
    {
      title: 'An age problem with a table',
      level: 1,
      question: 'A father is four times as old as his son. In $20$ years’ time he will be twice as old as his son. How old is the son now?',
      steps: [
        {text: 'Let $s$ be the son’s age **now**. Then the father is $4s$. In $20$ years **both** are $20$ years older.', tex: '\\begin{array}{l|c|c} & \\text{now} & \\text{in 20 years} \\\\ \\hline \\text{son} & s & s + 20 \\\\ \\text{father} & 4s & 4s + 20 \\end{array}'},
        {text: 'The second sentence is about the future column, so write it using those entries.', tex: '4s + 20 = 2(s + 20)'},
        {text: 'Expand and solve: $4s + 20 = 2s + 40$.', tex: '2s = 20 \\;\\Rightarrow\\; s = 10'},
        {text: 'Check in the words: now $10$ and $40$ (four times). In $20$ years $30$ and $60$ (twice).'}
      ],
      answer: 'The son is $10$.'
    },
    {
      title: 'A symmetric system',
      level: 2,
      question: 'Real numbers $a$, $b$, $c$ satisfy $a + b = 11$, $b + c = 17$ and $c + a = 14$. Find $abc$.',
      steps: [
        {text: 'Each letter appears in exactly two equations, so adding all three counts every letter twice. This is faster than substituting.', tex: '2(a + b + c) = 11 + 17 + 14 = 42'},
        {text: 'So the total of the three letters is known.', tex: 'a + b + c = 21'},
        {text: 'Each letter is the total minus the equation that leaves it out.', tex: 'c = 21 - 11 = 10,\\quad a = 21 - 17 = 4,\\quad b = 21 - 14 = 7'},
        {text: 'Check one equation you did not use directly: $b + c = 7 + 10 = 17$. Then multiply.', tex: 'abc = 4 \\times 7 \\times 10 = 280'}
      ],
      answer: '$280$'
    },
    {
      title: 'Working backwards',
      level: 2,
      question: 'Nadia visits three shops. In each shop she spends half of the money she has, and then £$2$ more. She leaves the third shop with £$1$. How much did she start with?',
      steps: [
        {text: 'The end amount is known and every step can be undone, so run the story backwards. Undo “spend £$2$ more” by adding £$2$, then undo “spend half” by doubling.', tex: '\\text{before a shop} = 2 \\times (\\text{after} + 2)'},
        {text: 'Before the third shop: $2 \\times (1 + 2)$.', tex: '6'},
        {text: 'Before the second shop: $2 \\times (6 + 2)$. Before the first: $2 \\times (16 + 2)$.', tex: '16, \\quad 36'},
        {text: 'Check forwards: $36 \\to 36 - 18 - 2 = 16 \\to 16 - 8 - 2 = 6 \\to 6 - 3 - 2 = 1$.'}
      ],
      answer: '£$36$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Writing three consecutive **even** numbers as $n$, $n + 1$, $n + 2$.',
      right: 'Consecutive even (or odd) numbers go up in steps of $2$: $n$, $n + 2$, $n + 4$.',
      why: '$n$ and $n + 1$ can never both be even. Test with numbers: $4, 6, 8$ differ by $2$.'
    },
    {
      wrong: '“In $10$ years Ana will be twice as old as Ben”: $3b + 10 = 2b$.',
      right: 'Both people age: $3b + 10 = 2(b + 10)$.',
      why: 'Ten years pass for everyone. Making a now/later table stops you adding the years to only one person.'
    },
    {
      wrong: 'Clearing fractions in $\\dfrac{x}{3} + 2 = \\dfrac{x}{2}$ by multiplying only the fractions: $2x + 2 = 3x$.',
      right: 'Multiply **every** term by $6$: $2x + 12 = 3x$, so $x = 12$.',
      why: 'Doing the same to both sides means multiplying the whole of each side. The $2$ must be multiplied too.'
    },
    {
      wrong: 'Finding $b = 10$ for Ben and answering $10$ when the question asked for Ana’s age.',
      right: 'Ana is $3b = 30$. Reread the question before writing the answer.',
      why: 'Your letter is often a helper quantity. Write down what it stands for at the start and what the question asks at the end.'
    },
    {
      wrong: 'Writing the two-digit number with digits $a$ and $b$ as $ab$ (that is, $a \\times b$).',
      right: 'It is $10a + b$; reversed it is $10b + a$.',
      why: 'The tens digit is worth ten times its face value: $36 = 10 \\times 3 + 6$, not $3 \\times 6$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The sum of three consecutive integers is $111$. What is the largest of the three?',
      answer: {type: 'number', value: 38},
      hint: 'Call the middle integer $n$. What is the sum in terms of $n$?',
      solution: ['$(n - 1) + n + (n + 1) = 3n = 111$, so $n = 37$.', 'The integers are $36, 37, 38$; the largest is $38$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Solve $\\dfrac{x + 3}{4} = \\dfrac{x - 1}{2}$.',
      answer: {type: 'number', value: 5},
      hint: 'Multiply both sides by $4$ to clear the fractions. Keep the brackets.',
      solution: ['Multiply by $4$: $x + 3 = 2(x - 1) = 2x - 2$.', 'So $x = 5$. Check: $\\tfrac84 = 2$ and $\\tfrac42 = 2$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Ana is three times as old as Ben. In $10$ years’ time Ana will be twice as old as Ben. How old is Ana now?',
      answer: {type: 'number', value: 30},
      hint: 'Let Ben be $b$ now. In $10$ years both are older.',
      solution: ['Now: Ben $b$, Ana $3b$. In $10$ years: $b + 10$ and $3b + 10$.', '$3b + 10 = 2(b + 10)$, so $b = 10$.', 'Ana is $3b = 30$. Check: in $10$ years, $40 = 2 \\times 20$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A jar holds only 5p and 10p coins. There are $30$ coins worth £$2.20$ altogether. How many 10p coins are in the jar?',
      answer: {type: 'number', value: 14},
      hint: 'If all $30$ coins were 5p coins, how much would they be worth? Each 10p coin adds 5p to that.',
      solution: ['Thirty 5p coins would make $150$p.', 'The jar holds $220$p, which is $70$p more.', 'Each 10p coin adds $5$p, so there are $70 \\div 5 = 14$ of them.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Solve the simultaneous equations $2x + 3y = 12$ and $x - y = 1$. Give your answer as $(x, y)$.',
      answer: {type: 'point', value: [3, 2]},
      hint: 'Multiply the second equation by $3$ and add, so that $y$ disappears.',
      solution: ['$3 \\times (x - y = 1)$ gives $3x - 3y = 3$.', 'Adding to $2x + 3y = 12$: $5x = 15$, so $x = 3$.', 'Then $y = x - 1 = 2$. The solution is $(3, 2)$.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'Sam spent half of his money on a book, then £$4$ on lunch, then half of what was left on a ticket. He had £$5$ left. How many pounds did he start with?',
      answer: {type: 'number', value: 28},
      hint: 'Work backwards from the £$5$, undoing each step in reverse order.',
      solution: ['Before the ticket he had $5 \\times 2 = 10$.', 'Before lunch: $10 + 4 = 14$.', 'Before the book: $14 \\times 2 = 28$. Check: $28 \\to 14 \\to 10 \\to 5$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Numbers $x$, $y$, $z$ satisfy $x + y = 10$, $y + z = 14$ and $z + x = 12$. Find $xyz$.',
      answer: {type: 'number', value: 192},
      hint: 'Add all three equations. How many times does each letter appear?',
      solution: ['Adding: $2(x + y + z) = 36$, so $x + y + z = 18$.', '$z = 18 - 10 = 8$, $x = 18 - 14 = 4$, $y = 18 - 12 = 6$.', '$xyz = 4 \\times 6 \\times 8 = 192$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'The sum of five consecutive even numbers is $2030$. What is the largest of them?',
      answer: {type: 'number', value: 410},
      hint: 'The middle number is the average of the five.',
      solution: ['The middle number is $2030 \\div 5 = 406$.', 'The numbers are $402, 404, 406, 408, 410$.', 'The largest is $410$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'A quiz has $20$ questions. Each correct answer scores $5$ points and each wrong answer loses $2$ points. Kim answered every question and scored $51$ points. How many did she get right?',
      answer: {type: 'number', value: 13},
      hint: 'If she got $c$ right, how many did she get wrong?',
      solution: ['Right: $c$. Wrong: $20 - c$.', '$5c - 2(20 - c) = 51$, so $7c - 40 = 51$.', '$7c = 91$, so $c = 13$. Check: $65 - 14 = 51$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'The ages of a mother and her daughter add up to $52$. Six years ago the mother was four times as old as the daughter. How old is the mother now?',
      answer: {type: 'number', value: 38},
      hint: 'Use the daughter’s age $d$ now. Six years ago, both were $6$ younger.',
      solution: ['Now: daughter $d$, mother $52 - d$.', 'Six years ago: $46 - d = 4(d - 6)$, so $46 - d = 4d - 24$ and $d = 14$.', 'The mother is $52 - 14 = 38$. Check: six years ago, $32 = 4 \\times 8$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Positive numbers $x$ and $y$ satisfy $\\dfrac{1}{x} + \\dfrac{1}{y} = \\dfrac{5}{6}$ and $\\dfrac{1}{x} - \\dfrac{1}{y} = \\dfrac{1}{6}$. Find $x + y$.',
      answer: {type: 'number', value: 5},
      hint: 'Treat $\\tfrac1x$ and $\\tfrac1y$ as the unknowns, and add the equations.',
      solution: ['Adding: $\\tfrac2x = 1$, so $\\tfrac1x = \\tfrac12$ and $x = 2$.', 'Subtracting: $\\tfrac2y = \\tfrac46$, so $\\tfrac1y = \\tfrac13$ and $y = 3$.', '$x + y = 5$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'If $a + 2b = 7$ and $2a + b = 8$, what is the value of $a + b$?',
      answer: {type: 'number', value: 5},
      hint: 'You do not need $a$ and $b$ separately. What happens if you add the equations?',
      solution: ['Adding: $3a + 3b = 15$.', 'Divide by $3$: $a + b = 5$. (In fact $a = 3$ and $b = 2$.)']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'Numbers $a$, $b$, $c$, $d$ satisfy $a + b + c = 6$, $b + c + d = 9$, $c + d + a = 10$ and $d + a + b = 8$. Find $abcd$.',
      answer: {type: 'number', value: 30},
      hint: 'Add all four equations. Each letter is left out of exactly one equation.',
      solution: ['Adding: $3(a + b + c + d) = 33$, so $a + b + c + d = 11$.', 'Each letter is $11$ minus the equation without it: $d = 5$, $a = 2$, $b = 1$, $c = 3$.', '$abcd = 2 \\times 1 \\times 3 \\times 5 = 30$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'A two-digit number is four times the sum of its digits. When $27$ is added to it, the digits are reversed. What is the number?',
      answer: {type: 'number', value: 36},
      hint: 'Write the number as $10a + b$ and its reverse as $10b + a$.',
      solution: ['$10a + b = 4(a + b)$ gives $6a = 3b$, so $b = 2a$.', '$10a + b + 27 = 10b + a$ gives $9(b - a) = 27$, so $b - a = 3$.', 'Then $a = 3$ and $b = 6$: the number is $36$. Check: $4 \\times 9 = 36$ and $36 + 27 = 63$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'If Tom walks to the station at $5$ km/h he arrives $6$ minutes after his train leaves. If he walks at $6$ km/h he arrives $4$ minutes before it leaves. How many kilometres is it to the station?',
      answer: {type: 'number', value: 5},
      hint: 'The two journey times differ by $10$ minutes. Write each time in terms of the distance $d$.',
      solution: ['Times: $\\tfrac{d}{5}$ and $\\tfrac{d}{6}$ hours, and they differ by $10$ minutes $= \\tfrac16$ hour.', '$\\tfrac{d}{5} - \\tfrac{d}{6} = \\tfrac{d}{30} = \\tfrac16$, so $d = 5$.', 'Check: $60$ minutes against $50$ minutes, $10$ minutes apart.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Ann takes one more than half of the sweets in a bag. Ben then takes one more than half of the sweets that are left, and Cat then takes one more than half of what is left after that. Three sweets remain. How many sweets were in the bag at first?',
      answer: {type: 'number', value: 38},
      hint: 'Undo each step: if $L$ sweets are left after someone takes one more than half, there were $2(L + 1)$ before.',
      solution: ['Before Cat: $2(3 + 1) = 8$.', 'Before Ben: $2(8 + 1) = 18$.', 'Before Ann: $2(18 + 1) = 38$. Check: $38 \\to 18 \\to 8 \\to 3$.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Three numbers are such that when each is added to the average of the other two, the results are $30$, $34$ and $38$. What is the largest of the three numbers?',
      answer: {type: 'number', value: 25},
      hint: 'Write the three equations, clear the halves, and add them all.',
      solution: ['$a + \\tfrac{b + c}{2} = 30$ gives $2a + b + c = 60$; similarly $a + 2b + c = 68$ and $a + b + 2c = 76$.', 'Adding: $4(a + b + c) = 204$, so $a + b + c = 51$.', 'Then $a = 60 - 51 = 9$, $b = 17$, $c = 25$. The largest is $25$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // k consecutive integers / odd / even numbers with a given sum
      id: 'g-consecutive', level: 1,
      make(r) {
        const kind = r.pick(['integers', 'odd numbers', 'even numbers']);
        const step = kind === 'integers' ? 1 : 2;
        const k = r.int(3, 7);
        let n;
        do { n = r.int(-5, 150); } while ((kind === 'odd numbers' && n % 2 === 0) || (kind === 'even numbers' && n % 2 !== 0) || n * k + step * k * (k - 1) / 2 <= 0);
        const S = k * n + step * k * (k - 1) / 2;
        const askLargest = r.chance(0.6);
        const last = n + step * (k - 1);
        const odd = k % 2 === 1;
        return {
          calc: false,
          prompt: `The sum of ${['', '', '', 'three', 'four', 'five', 'six', 'seven'][k]} consecutive ${kind} is $${S}$. What is the ${askLargest ? 'largest' : 'smallest'} of them?`,
          answer: {type: 'number', value: askLargest ? last : n},
          hint: odd ? 'Call the middle number $m$: the sum is the number of terms times $m$.' : `Call the smallest number $n$. The others are $n + ${step}$, $n + ${2 * step}$, …`,
          solution: odd
            ? [`The middle number is the average: $${S} \\div ${k} = ${n + step * (k - 1) / 2}$.`, `The numbers run from $${n}$ to $${last}$ in steps of $${step}$.`, `The ${askLargest ? 'largest' : 'smallest'} is $${askLargest ? last : n}$.`]
            : [`With smallest $n$, the sum is $${k}n + ${step * k * (k - 1) / 2} = ${S}$.`, `So $${k}n = ${S - step * k * (k - 1) / 2}$ and $n = ${n}$.`, `The numbers run from $${n}$ to $${last}$, so the answer is $${askLargest ? last : n}$.`]
        };
      }
    },
    {
      // Ages: now m times as old; in n years (or n years ago) k times as old
      id: 'g-age', level: 1,
      make(r) {
        const [kid, adult, pro] = r.pick(PEOPLE);
        const future = r.chance(0.6);
        let c, m, k, n;
        if (future) {
          do { k = r.int(2, 3); m = k + r.int(1, 4); c = r.int(2, 20); n = c * (m - k) / (k - 1); } while (!Number.isInteger(n) || n > 30 || m * c > 80 || (m - 1) * c < 20);
        } else {
          do { m = r.int(2, 4); k = m + r.int(1, 4); c = r.int(4, 25); n = c * (k - m) / (k - 1); } while (!Number.isInteger(n) || n >= c || m * c > 80 || (m - 1) * c < 20);
        }
        const p = m * c;
        const askAdult = r.chance(0.5);
        const when = future ? `In $${n}$ years’ time` : `$${n}$ years ago`;
        const sgn = future ? '+' : '-';
        return {
          calc: false,
          prompt: `${kid}’s ${adult} is ${TIMES[m]} as old as ${kid}. ${when} ${pro} ${future ? 'will be' : 'was'} ${TIMES[k]} as old as ${kid}. How old is ${askAdult ? `${kid}’s ${adult}` : kid} now?`,
          answer: {type: 'number', value: askAdult ? p : c},
          hint: `Let ${kid} be $c$ now. Both people’s ages change by the same $${n}$ years.`,
          solution: [`Now: ${kid} $c$, ${adult} $${m}c$.`,
            `$${m}c ${sgn} ${n} = ${k}(c ${sgn} ${n})$, so $${m}c ${sgn} ${n} = ${k}c ${sgn} ${k * n}$.`,
            `${Math.abs(m - k) === 1 ? 'So' : `$${Math.abs(m - k)}c = ${(k - 1) * n}$, so`} $c = ${c}$${askAdult ? ` and the ${adult} is $${p}$` : ''}.`,
            `Check: ${future ? `in ${n} years` : `${n} years ago`} the ages are $${c + (future ? n : -n)}$ and $${p + (future ? n : -n)}$, and $${p + (future ? n : -n)} = ${k} \\times ${c + (future ? n : -n)}$.`]
        };
      }
    },
    {
      // Two kinds of coin: the count and the value
      id: 'g-coins', level: 1,
      make(r) {
        const [v1, v2] = r.pick([[5, 10], [10, 20], [20, 50], [2, 5], [5, 20], [10, 50]]);
        let N, y;
        do { N = r.int(8, 40); y = r.int(1, N - 1); } while (y === N - y);
        const T = v1 * (N - y) + v2 * y;
        const ask = r.chance(0.5) ? 'big' : 'small';
        const holder = r.pick(['A jar', 'A purse', 'A money box', 'A charity tin']);
        return {
          calc: false,
          prompt: `${holder} holds only ${v1}p and ${v2}p coins: $${N}$ coins worth ${money(T)} altogether. How many ${ask === 'big' ? v2 : v1}p coins are there?`,
          answer: {type: 'number', value: ask === 'big' ? y : N - y},
          hint: `Imagine all $${N}$ coins were ${v1}p coins. How much value is missing?`,
          solution: [`$${N}$ coins of ${v1}p would make $${v1 * N}$p.`, `The real total is $${T}$p, which is $${T - v1 * N}$p more. Each ${v2}p coin adds $${v2 - v1}$p.`,
            `So there are $${T - v1 * N} \\div ${v2 - v1} = ${y}$ coins of ${v2}p${ask === 'big' ? '' : ` and $${N} - ${y} = ${N - y}$ coins of ${v1}p`}.`]
        };
      }
    },
    {
      // A 2×2 linear system with an integer solution
      id: 'g-simultaneous', level: 1,
      make(r) {
        let a, b, c, d, x, y;
        do { a = r.nonzero(-5, 6); b = r.nonzero(-5, 6); c = r.nonzero(-5, 6); d = r.nonzero(-5, 6); x = r.int(-6, 9); y = r.int(-6, 9); }
        while (a * d - b * c === 0 || Math.abs(a) === Math.abs(c) && Math.abs(b) === Math.abs(d) || (a < 0 && c < 0));
        const e = a * x + b * y, f = c * x + d * y;
        const g = gcd(b, d), m1 = d / g, m2 = b / g, D = a * m1 - c * m2, Y = b * m1;
        const scaled = (k, p, q, s) => `$${k === 1 ? '' : k === -1 ? '-' : k}(${lin(p, q)}) = ${k === 1 ? '' : k === -1 ? '-' : k}(${s})$ gives $${lin(p * k, q * k)} = ${s * k}$`;
        const step1 = m1 === 1 && m2 === 1 ? `The $y$ terms already match ($${tex.coef(Y, 'y', true)}$ in both).`
          : `Make the $y$ terms match: ${[m1 !== 1 ? scaled(m1, a, b, e) : null, m2 !== 1 ? scaled(m2, c, d, f) : null].filter(Boolean).join(' and ')}.`;
        const xa = a === 1 ? '' : a === -1 ? '-' : a;
        return {
          calc: false,
          prompt: `Solve the simultaneous equations $${lin(a, b)} = ${e}$ and $${lin(c, d)} = ${f}$. Give your answer as $(x, y)$.`,
          answer: {type: 'point', value: [x, y]},
          hint: 'Multiply the equations so that the $y$ terms match, then add or subtract to remove $y$.',
          solution: [step1,
            `Subtract the second from the first to remove $y$: $${tex.coef(D, 'x', true)} = ${e * m1 - f * m2}$, so $x = ${x}$.`,
            `Substitute into the first equation: $${xa}(${x}) ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y = ${e}$, so $y = ${y}$. The solution is $(${x}, ${y})$.`]
        };
      }
    },
    {
      // Symmetric systems: pairwise sums of three, or "all but one" sums of four
      id: 'g-symmetric', level: 2,
      make(r) {
        if (r.chance(0.6)) {
          const [x, y, z] = r.pickN([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], 3);
          const p = x + y, q = y + z, s = z + x, S = x + y + z;
          const ask = r.pick(['product', 'largest', 'z']);
          const qn = ask === 'product' ? 'Find $xyz$.' : ask === 'largest' ? 'Find the largest of $x$, $y$ and $z$.' : 'Find $z$.';
          const ans = ask === 'product' ? x * y * z : ask === 'largest' ? Math.max(x, y, z) : z;
          return {
            calc: false,
            prompt: `Numbers $x$, $y$, $z$ satisfy $x + y = ${p}$, $y + z = ${q}$ and $z + x = ${s}$. ${qn}`,
            answer: {type: 'number', value: ans},
            hint: 'Add all three equations: each letter appears twice.',
            solution: [`Adding: $2(x + y + z) = ${p + q + s}$, so $x + y + z = ${S}$.`, `$x = ${S} - ${q} = ${x}$, $y = ${S} - ${s} = ${y}$, $z = ${S} - ${p} = ${z}$.`, `So the answer is $${ans}$.`]
          };
        }
        const v = r.pickN([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 4);
        const S = v[0] + v[1] + v[2] + v[3];
        const L = ['a', 'b', 'c', 'd'];
        const eqs = [0, 1, 2, 3].map(i => `${L.filter((_, j) => j !== (i + 3) % 4).join(' + ')} = ${S - v[(i + 3) % 4]}`);
        const want = r.int(0, 3);
        return {
          calc: false,
          prompt: `Numbers $a$, $b$, $c$, $d$ satisfy $${eqs.join('$, $')}$. Find $${L[want]}$.`,
          answer: {type: 'number', value: v[want]},
          hint: 'Add all four equations. Each letter is missing from exactly one of them.',
          solution: [`Adding: $3(a + b + c + d) = ${3 * S}$, so $a + b + c + d = ${S}$.`, `$${L[want]}$ is missing from the equation with total $${S - v[want]}$.`, `So $${L[want]} = ${S} - ${S - v[want]} = ${v[want]}$.`]
        };
      }
    },
    {
      // Work backwards through a chain of operations
      id: 'g-backwards', level: 2,
      make(r) {
        if (r.chance(0.5)) {
          // Spending story: at each of k shops, spend half and then £s more
          const k = r.int(2, 3), s = r.int(1, 5);
          let end = r.int(1, 9), start = end;
          for (let i = 0; i < k; i++) start = 2 * (start + s);
          const who = r.pick(['Nadia', 'Owen', 'Priya', 'Rhys']);
          const chain = [end];
          for (let i = 0; i < k; i++) chain.push(2 * (chain[chain.length - 1] + s));
          return {
            calc: false,
            prompt: `${who} visits ${k === 2 ? 'two' : 'three'} shops. In each shop, ${who} spends half of the money in the wallet and then £$${s}$ more. ${who} leaves the last shop with £$${end}$. How many pounds did ${who} start with?`,
            answer: {type: 'number', value: start},
            hint: `Undo one shop at a time: add back the £$${s}$, then double.`,
            solution: [`Before each shop the money was $2 \\times (\\text{after} + ${s})$.`, `Working back: $${chain.join(' \\to ')}$.`, `So ${who} started with £$${start}$.`]
          };
        }
        // Think of a number
        let start, ops, v;
        do {
          start = r.int(2, 30); v = start; ops = [];
          for (let i = 0; i < 4; i++) {
            const t = r.pick(['mul', 'add', 'sub', 'div']);
            if (t === 'mul') { const k = r.int(2, 5); ops.push(['multiplies by', k, 'divide by']); v *= k; }
            if (t === 'add') { const k = r.int(2, 20); ops.push(['adds', k, 'subtract']); v += k; }
            if (t === 'sub') { const k = r.int(2, 20); ops.push(['subtracts', k, 'add']); v -= k; }
            if (t === 'div') { const k = r.pick([2, 3, 4]); if (v % k !== 0) { ops = null; break; } ops.push(['divides by', k, 'multiply by']); v /= k; }
          }
        } while (!ops || v <= 0 || new Set(ops.map(o => o[0])).size < 3 || ops.some((o, i) => i > 0 && o[0] === ops[i - 1][0]));
        const steps = ops.map(o => `${o[0]} $${o[1]}$`);
        const back = [...ops].reverse().map(o => `${o[2]} $${o[1]}$`);
        return {
          calc: false,
          prompt: `Zara thinks of a number. She ${steps.slice(0, -1).join(', ')} and then ${steps[steps.length - 1]}. Her answer is $${v}$. What number did she think of?`,
          answer: {type: 'number', value: start},
          hint: 'Undo the steps in reverse order, starting from her answer.',
          solution: [`Start from $${v}$ and ${back.join(', then ')}.`, `That gives $${start}$.`, 'Check by running the steps forwards.']
        };
      }
    },
    {
      // Plus p for a right answer, minus q for a wrong one, every question answered
      id: 'g-scoring', level: 2,
      make(r) {
        let n, p, q, c, S;
        do { n = r.pick([10, 12, 15, 20, 25, 30]); p = r.int(2, 6); q = r.int(1, 3); c = r.int(1, n - 1); S = p * c - q * (n - c); } while (S <= 0 || q >= p);
        const who = r.pick(['Kim', 'Raj', 'Ola', 'Ben']);
        return {
          calc: false,
          prompt: `A quiz has $${n}$ questions. A correct answer scores $${p}$ points and a wrong answer loses $${q}$ point${q === 1 ? '' : 's'}. ${who} answered every question and scored $${S}$ points. How many questions did ${who} get right?`,
          answer: {type: 'number', value: c},
          hint: `If ${who} got $c$ right, the other $${n} - c$ were wrong.`,
          solution: [`$${p}c - ${q}(${n} - c) = ${S}$, so $${p + q}c - ${q * n} = ${S}$.`, `$${p + q}c = ${S + q * n}$, so $c = ${c}$.`, `Check: $${p * c} - ${q * (n - c)} = ${S}$.`]
        };
      }
    },
    {
      // Two-digit numbers: digit sum, multiples of the digit sum, reversal
      id: 'g-digits', level: 3,
      make(r) {
        const all = Array.from({length: 90}, (_, i) => i + 10);
        const dig = n => [Math.floor(n / 10), n % 10];
        let cond, text, sol, hits;
        do {
          const mode = r.pick(['sum-rev', 'mult-rev', 'sum-rev-down']);
          if (mode === 'sum-rev') {
            const s = r.int(3, 17), d = 9 * r.int(1, 8);
            cond = n => { const [a, b] = dig(n); return b > 0 && a + b === s && 10 * b + a - n === d; };
            text = `The digits of a two-digit number add up to $${s}$. When the digits are reversed, the number increases by $${d}$. What is the number?`;
            sol = n => [`Write the number as $10a + b$: $a + b = ${s}$.`, `Reversing adds $9(b - a) = ${d}$, so $b - a = ${d / 9}$.`, `Solving, $a = ${dig(n)[0]}$ and $b = ${dig(n)[1]}$: the number is $${n}$.`];
          } else if (mode === 'sum-rev-down') {
            const s = r.int(3, 17), d = 9 * r.int(1, 8);
            cond = n => { const [a, b] = dig(n); return b > 0 && a + b === s && n - (10 * b + a) === d; };
            text = `The digits of a two-digit number add up to $${s}$. When the digits are reversed, the number decreases by $${d}$. What is the number?`;
            sol = n => [`Write the number as $10a + b$: $a + b = ${s}$.`, `Reversing subtracts $9(a - b) = ${d}$, so $a - b = ${d / 9}$.`, `Solving, $a = ${dig(n)[0]}$ and $b = ${dig(n)[1]}$: the number is $${n}$.`];
          } else {
            const k = r.int(2, 8), d = 9 * r.int(1, 8);
            cond = n => { const [a, b] = dig(n); return b > 0 && n === k * (a + b) && 10 * b + a - n === d; };
            text = `A two-digit number is $${k}$ times the sum of its digits. When $${d}$ is added to it, its digits are reversed. What is the number?`;
            sol = n => [`Write it as $10a + b$: $10a + b = ${k}(a + b)$, so $${10 - k}a = ${tex.coef(k - 1, 'b', true)}$.`, `Adding $${d}$ reverses it: $9(b - a) = ${d}$, so $b - a = ${d / 9}$.`, `Together these give $a = ${dig(n)[0]}$, $b = ${dig(n)[1]}$: the number is $${n}$.`];
          }
          hits = all.filter(cond);
        } while (hits.length !== 1);
        return {
          calc: false,
          prompt: text,
          answer: {type: 'number', value: hits[0]},
          hint: 'Write the number as $10a + b$ and the reversed number as $10b + a$.',
          solution: sol(hits[0])
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Words into equations',
        layout: 'board',
        beats: [
          {say: 'Every word problem is an equation in disguise. The hard part is not solving it. It is translating the words.',
            do: [{title: 'Words into equations'}, {text: 'Name the unknown, translate, solve, **check in the words**'}]},
          {say: 'Start by saying exactly what your letter means. Not just x is the age, but b is Ben’s age now.',
            do: [{text: 'Let $b$ = Ben’s age **now**', tone: 'accent'}]},
          {say: 'Then translate phrase by phrase. Is becomes equals. Five more than b is b plus five. Three times as old multiplies.',
            do: [{table: [['“is”', '$=$'], ['“$5$ more than $b$”', '$b + 5$'], ['“three times as old”', '$3b$'], ['“half of”', '$\\tfrac12 \\times$']]}]},
          {say: 'Choose the unknown that makes the algebra easy. That one decision often turns a page of working into two lines.',
            do: [{text: 'A good unknown makes the algebra collapse', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Consecutive numbers',
        layout: 'split',
        figure: {view: [20.5, 33.5, -2, 2.5]},
        beats: [
          {say: 'The sum of five consecutive odd numbers is 135. What is the largest?',
            do: [{title: 'Use the middle'}, {text: 'Five consecutive odd numbers add to $135$.'},
              {draw: [{seg: [[21, 0], [33, 0]], color: 'white'}]}]},
          {say: 'You could call the smallest one n. But the clever choice is the middle one, m. The others are m minus four, m minus two, m plus two and m plus four.',
            do: [{math: '(m - 4) + (m - 2) + m + (m + 2) + (m + 4)', id: 'sum'},
              {draw: [{point: [23, 0], color: 'blue', label: '$m - 4$', anchor: 's'}, {point: [25, 0], color: 'blue', label: '$m - 2$', anchor: 'n'}, {point: [27, 0], id: 'mid', color: 'yellow', label: '$m$', anchor: 's'},
                {point: [29, 0], color: 'pink', label: '$m + 2$', anchor: 'n'}, {point: [31, 0], color: 'pink', label: '$m + 4$', anchor: 's'}]}]},
          {say: 'The plus and minus terms cancel in pairs, so the sum is just five m. The middle number is the average.',
            do: [{math: '5m = 135 \\;\\Rightarrow\\; m = 27', id: 'm'}, {highlight: 'mid'}]},
          {say: 'So the numbers are 23, 25, 27, 29 and 31. The largest is 31.',
            do: [{math: '23,\\ 25,\\ 27,\\ 29,\\ \\cpink{31}', id: 'list'}, {box: 'list'}]},
          {say: 'The same trick works for any odd number of consecutive terms. Divide the sum by how many there are, and you have the middle one.',
            do: [{text: 'Middle term $=$ sum $\\div$ number of terms', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Age problems',
        layout: 'board',
        beats: [
          {say: 'A father is four times as old as his son. In 20 years he will be twice as old as his son. How old is the son?',
            do: [{title: 'Ages: make a table'}, {text: 'Father $= 4 \\times$ son. In $20$ years, father $= 2 \\times$ son.'}]},
          {say: 'Make a table, with a row for each person, and a column for now and for in 20 years. Both people get 20 years older.',
            do: [{math: '\\begin{array}{l|c|c} & \\text{now} & \\text{in 20 years} \\\\ \\hline \\text{son} & s & s + 20 \\\\ \\text{father} & 4s & 4s + 20 \\end{array}', id: 'tab'}]},
          {say: 'The second sentence is about the future column. Four s plus 20 equals two lots of s plus 20.',
            do: [{math: '4s + 20 = 2(s + 20)', id: 'eq'}]},
          {say: 'Expand: four s plus 20 equals two s plus 40. So two s is 20, and the son is 10.',
            do: [{math: '4s + 20 = 2s + 40 \\;\\Rightarrow\\; s = 10', id: 's'}, {box: 's'}]},
          {say: 'Check in the words. Now they are 10 and 40. In 20 years they are 30 and 60, and 60 really is twice 30.',
            do: [{text: 'Check: $10, 40$ now; $30, 60$ later. ✓', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Simultaneous equations',
        layout: 'split',
        figure: {view: [-1, 7, -2, 5], axes: true, grid: true, equal: true},
        beats: [
          {say: 'Two unknowns need two equations. Two x plus three y equals 12, and x minus y equals 1. Each one is a straight line.',
            do: [{title: 'Elimination'}, {math: '2x + 3y = 12', id: 'e1'}, {math: 'x - y = 1', id: 'e2'},
              {draw: [{fn: '(12-2*x)/3', id: 'l1', color: 'blue', label: '$2x + 3y = 12$'}, {fn: 'x-1', id: 'l2', color: 'green', label: '$x - y = 1$'}]}]},
          {say: 'To remove y, make the y terms match. Multiply the second equation by three.',
            do: [{replace: 'e2', math: '3x - 3y = 3'}]},
          {say: 'Now add the equations. The y terms cancel, leaving five x equals 15. So x is 3.',
            do: [{math: '5x = 15 \\;\\Rightarrow\\; x = 3', id: 'x'}]},
          {say: 'Put x equals 3 back into x minus y equals 1. So y is 2. The lines cross at the point 3, 2.',
            do: [{math: 'y = 2', id: 'y'}, {draw: {point: [3, 2], id: 'P', color: 'yellow', label: '$(3, 2)$', anchor: 'ne'}}, {highlight: 'P'}]},
          {say: 'Before you grind, look at what is asked. If a plus two b is 7 and two a plus b is 8, then adding gives three a plus three b equals 15. So a plus b is 5, in one line.',
            do: [{clear: 'board'}, {math: '(a + 2b) + (2a + b) = 7 + 8', id: 'ab'}, {math: '3(a + b) = 15 \\;\\Rightarrow\\; a + b = 5', id: 'ab2'}, {box: 'ab2'}]}
        ]
      },
      {
        chapter: 'Symmetric systems',
        layout: 'board',
        beats: [
          {say: 'Here is a favourite contest pattern. x plus y is 10, y plus z is 14, and z plus x is 12.',
            do: [{title: 'Add everything'}, {math: 'x + y = 10, \\quad y + z = 14, \\quad z + x = 12', id: 'sys'}]},
          {say: 'Do not substitute. Add all three equations. Every letter appears exactly twice.',
            do: [{math: '2(x + y + z) = 36', id: 'add'}]},
          {say: 'So x plus y plus z is 18. Now each letter is the total minus the equation that leaves it out.',
            do: [{math: 'x + y + z = 18', id: 'S'}, {box: 'S'}]},
          {say: 'Your turn. Find x, y and z.',
            do: [{try: 'Use $x + y + z = 18$ to find $x$, $y$ and $z$.', seconds: 7}]},
          {say: 'z is 18 minus 10, which is 8. x is 18 minus 14, which is 4. And y is 18 minus 12, which is 6.',
            do: [{answer: '$z = 8$, $x = 4$, $y = 6$'}]},
          {say: 'The same idea works with four letters, where each equation leaves one out. Adding them all counts every letter three times.',
            do: [{clear: 'board'}, {math: 'a + b + c,\\; b + c + d,\\; c + d + a,\\; d + a + b', id: 'four'}, {text: 'Adding gives $3(a + b + c + d)$', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Working backwards',
        layout: 'board',
        beats: [
          {say: 'Sam spends half his money on a book, then 4 pounds on lunch, then half of what is left on a ticket. He has 5 pounds left. How much did he start with?',
            do: [{title: 'Work backwards'}, {math: '? \\xrightarrow{\\div 2} \\; \\xrightarrow{-4} \\; \\xrightarrow{\\div 2} 5', id: 'fwd'}]},
          {say: 'We know the end, so run the story backwards. Undo each step, in reverse order.',
            do: [{math: '28 \\xleftarrow{\\times 2} 14 \\xleftarrow{+4} 10 \\xleftarrow{\\times 2} 5', id: 'back'}]},
          {say: 'Double the 5 to get 10. Add back the 4 to get 14. Double again to get 28 pounds.',
            do: [{box: 'back'}, {text: 'He started with £$28$.', tone: 'good'}]},
          {say: 'Check it forwards. Half of 28 is 14, take away 4 is 10, and half of that is 5. It works.',
            do: [{math: '28 \\to 14 \\to 10 \\to 5 \\;\\checkmark', id: 'chk'}]}
        ]
      },
      {
        chapter: 'Traps and recap',
        layout: 'board',
        beats: [
          {say: 'Three traps. Consecutive even numbers go up in twos, not ones. And in age problems, everybody gets older.',
            do: [{title: 'Watch out'}, {math: 'n,\\ n + 1,\\ n + 2', id: 'w1', note: 'wrong for even numbers'}, {strike: 'w1'}, {math: 'n,\\ n + 2,\\ n + 4', id: 'r1'}]},
          {say: 'The third trap is answering the wrong question. If your letter is Ben’s age but the question asks for Ana’s, finish the job.',
            do: [{text: 'Reread the question before you write the answer', tone: 'accent'}]},
          {say: 'To recap. Define the unknown carefully, and choose it well. The middle term is great for consecutive numbers.',
            do: [{clear: 'board'}, {title: 'Recap'}, {list: ['Define the unknown; use the **middle** term', 'Ages: a now / later table']}]},
          {say: 'Look for short cuts: add or subtract whole equations, and add all the equations of a symmetric system. When you know the end, work backwards. Then check in the words. Now try the practice questions.',
            do: [{list: ['Add whole equations; add **all** of a symmetric system', 'Know the end? Work backwards', 'Check in the words']}]}
        ]
      }
    ]
  }
};
