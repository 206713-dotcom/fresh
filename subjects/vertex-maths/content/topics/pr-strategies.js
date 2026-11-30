// Problem-solving strategies (Vertex Junior): Pólya’s four steps, trying small cases and spotting a pattern,
// drawing a diagram, making a table, working backwards, guess and check with bounds, parity, symmetry and
// pairing, and estimating to eliminate answer choices. The model problems are the classics every contest
// solver meets early: handshakes, squares on a chessboard, page-numbering digit counts, river crossings and
// the frogs on lily pads. Invariants proper are left to pr-invariants.
import {tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const C2 = n => n * (n - 1) / 2;
/** Squares of every size in an m by n grid of unit squares. */
const squaresIn = (m, n) => {
  let s = 0;
  for (let k = 1; k <= Math.min(m, n); k++) s += (m - k + 1) * (n - k + 1);
  return s;
};
/** Digits used to number pages 1 to n. */
const pageDigits = n => {
  let s = 0;
  for (let i = 1; i <= n; i++) s += String(i).length;
  return s;
};
/** How often digit d is printed in each place (units, tens, hundreds) when writing 1 to n. */
const digitPlaces = (n, d) => {
  const out = [0, 0, 0];
  for (let i = 1; i <= n; i++) {
    const s = String(i);
    for (let p = 0; p < s.length; p++) if (s[s.length - 1 - p] === String(d)) out[p]++;
  }
  return out;
};
/** Grid lines for an m by n board (bottom-left corner at the origin). */
const gridLines = (m, n, color = 'muted') => {
  const items = [];
  for (let i = 0; i <= m; i++) items.push({seg: [[i, 0], [i, n]], color});
  for (let j = 0; j <= n; j++) items.push({seg: [[0, j], [m, j]], color});
  return items;
};
/** Points on a circle of radius 1 (k of them), starting at the top. */
const ring = k => Array.from({length: k}, (_, i) => {
  const a = Math.PI / 2 + 2 * Math.PI * i / k;
  return [Number(Math.cos(a).toFixed(3)), Number(Math.sin(a).toFixed(3))];
});
const P5 = ring(5);
const P6 = ring(6);

export default {
  id: 'pr-strategies',
  title: 'Problem-solving strategies',
  unit: 'proof',
  tier: 'foundation',
  requires: [],
  contests: ['UKMT Junior', 'AMC 8', 'Kangaroo', 'UKMT Intermediate'],
  summary: 'When you cannot see the answer, try small cases, draw it, tabulate it, work backwards, bound your guesses and check parity.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Most contest problems are not solved by knowing a formula. They are solved by doing something sensible when you are stuck: shrinking the problem, drawing it, tabulating it or running it backwards. These habits are learnable, and they work on problems you have never seen before.',
    sections: [
      {
        title: 'Pólya’s four steps',
        body: [
          'The mathematician George Pólya described problem solving in four steps. **Understand** the problem: what is given, what is asked, and can you restate it in your own words? **Make a plan**: have you seen a similar problem, and which strategy might fit? **Carry out** the plan, checking each step. **Look back**: does the answer make sense, and can you check it another way?',
          'The step people skip is the last one. A quick check (does $13$ people really give $78$ handshakes?) catches most slips, and asking “why did that work?” is how one solved problem turns into a method for the next.'
        ],
        tip: 'Before calculating anything, write the question in one short line of your own. Half of all contest errors answer a slightly different question.'
      },
      {
        title: 'Small cases, patterns and tables',
        body: [
          'If a problem has a big number in it, replace the number with $1$, $2$, $3$, $4$ and solve those first. Put the results in a **table** and look for a pattern. For handshakes among $n$ people the table reads $0, 1, 3, 6, 10, \\dots$, the triangular numbers.',
          'Then **explain** the pattern, so that you know it continues. Each of $n$ people shakes $n - 1$ hands, and every handshake has been counted twice (once by each person), giving $\\dfrac{n(n-1)}{2}$.',
          'The same idea counts squares on a chessboard. An $8 \\times 8$ board has $8^2$ squares of size $1$, $7^2$ of size $2$, and so on down to $1^2$ of size $8$: the total is $1^2 + 2^2 + \\dots + 8^2 = 204$.'
        ],
        formula: '\\text{handshakes} = \\frac{n(n-1)}{2}, \\qquad \\text{squares on } n \\times n = 1^2 + 2^2 + \\dots + n^2'
      },
      {
        title: 'Diagrams and working backwards',
        body: [
          'A **diagram** turns words into something you can count. Draw the people as dots and the handshakes as lines; draw the river with both banks and the boat; draw the snail on the wall with its height each morning.',
          '**Work backwards** when you know the end of a story but not the start. Undo the last step first, then the one before, using the inverse operations: halving undoes doubling, adding $5$ undoes subtracting $5$.',
          'Page numbering is a good example of splitting into cases: pages $1$ to $9$ use $9$ digits, pages $10$ to $99$ use $90 \\times 2 = 180$ digits, and every page from $100$ to $999$ uses $3$.'
        ],
        tip: 'There are $99 - 10 + 1 = 90$ two-digit numbers, not $89$. Count a range by “last minus first, plus one”.'
      },
      {
        title: 'Guess and check, with bounds',
        body: [
          'Guessing is a real strategy when the guess is **bounded**. If three consecutive whole numbers multiply to $2184$, each is near $\\sqrt[3]{2184}$, and since $12^3 = 1728$ and $13^3 = 2197$ the middle one must be about $13$. Try $12 \\times 13 \\times 14 = 2184$. Done.',
          '**Estimating** also eliminates answer choices. In a multiple-choice question, $0.49 \\times 401 \\div 0.0999$ is about $\\tfrac{1}{2} \\times 400 \\times 10 = 2000$; any choice far from that can be crossed out without exact arithmetic.'
        ]
      },
      {
        title: 'Parity and symmetry',
        body: [
          '**Parity** means odd or even. Odd $+$ odd is even, and changing the sign of a number does not change its parity. So $\\pm 1 \\pm 2 \\pm \\dots \\pm 10$ always has the same parity as $1 + 2 + \\dots + 10 = 55$: it is odd, and can never be $0$.',
          'A knight always moves from a light square to a dark square or back, so after an odd number of moves it is on the other colour from where it started.',
          '**Symmetry** and **pairing** make long sums short. Pair $n$ with $99 - n$: the digits of the pair always add up to $18$, so the digits of $0$ to $99$ add up to $50 \\times 18 = 900$. Gauss used the same trick on $1 + 2 + \\dots + 100$.'
        ],
        formula: '\\pm 1 \\pm 2 \\pm \\cdots \\pm n \\equiv 1 + 2 + \\cdots + n \\pmod 2'
      }
    ],
    keyFacts: [
      {label: 'Handshakes (each pair once) among $n$ people', tex: '\\dfrac{n(n-1)}{2}'},
      {label: 'Squares of all sizes on an $n \\times n$ board', tex: '1^2 + 2^2 + \\dots + n^2 = \\dfrac{n(n+1)(2n+1)}{6}'},
      {label: 'Rectangles on an $m \\times n$ board: choose two vertical and two horizontal lines', tex: '\\binom{m+1}{2}\\binom{n+1}{2}'},
      {label: 'Digits for pages $1$ to $n$, when $100 \\le n \\le 999$', tex: '9 + 180 + 3(n - 99)'},
      {label: 'Sum of $1$ to $n$ by pairing', tex: '1 + 2 + \\dots + n = \\dfrac{n(n+1)}{2}'},
      {label: 'Parity of a signed sum', tex: '\\pm a \\pm b \\equiv a + b \\pmod 2'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Handshakes, by small cases',
      level: 1,
      question: 'At a meeting, each of the $15$ people shakes hands once with every other person. How many handshakes are there?',
      steps: [
        {text: 'Fifteen people is too many to draw, so start small. With $2, 3, 4, 5$ people, drawing dots and lines gives $1, 3, 6, 10$ handshakes.', tex: '\\begin{array}{c|cccc} n & 2 & 3 & 4 & 5 \\\\ \\hline \\text{handshakes} & 1 & 3 & 6 & 10 \\end{array}'},
        {text: 'Look for a reason, not just a pattern. Each person shakes $n - 1$ hands, which gives $n(n - 1)$ “ends” of handshakes; every handshake has two ends, so halve it.', tex: '\\frac{n(n-1)}{2}'},
        {text: 'Check the formula against the table: $n = 5$ gives $\\tfrac{5 \\times 4}{2} = 10$. Now use it with $n = 15$.', tex: '\\frac{15 \\times 14}{2} = 105'}
      ],
      answer: '$105$ handshakes'
    },
    {
      title: 'How many squares on a chessboard?',
      level: 2,
      question: 'How many squares of any size can be found on an ordinary $8 \\times 8$ chessboard?',
      steps: [
        {text: 'Do not stop at the $64$ small squares: a square can be $1 \\times 1$, $2 \\times 2$, up to $8 \\times 8$. Split the count by size.'},
        {text: 'A $k \\times k$ square fits with its left edge in any of $9 - k$ columns and its bottom edge in any of $9 - k$ rows, so there are $(9 - k)^2$ of them.', tex: 'k = 1: 8^2,\\; k = 2: 7^2,\\; \\dots,\\; k = 8: 1^2'},
        {text: 'Add the cases. The sum of the first eight squares can be added directly or from the formula $\\tfrac{n(n+1)(2n+1)}{6}$.', tex: '1 + 4 + 9 + 16 + 25 + 36 + 49 + 64 = 204'},
        {text: 'Look back: a $2 \\times 2$ board has $4 + 1 = 5$ squares, which you can see at once, so the method is sound.'}
      ],
      answer: '$204$ squares'
    },
    {
      title: 'Numbering the pages',
      level: 2,
      question: 'The pages of a book are numbered $1, 2, 3, \\dots$. Altogether $1002$ digits are printed. How many pages does the book have?',
      steps: [
        {text: 'Split the pages by how many digits their numbers have, because each group costs a fixed number of digits per page.', tex: '1\\text{–}9: 9 \\text{ digits}, \\qquad 10\\text{–}99: 90 \\times 2 = 180 \\text{ digits}'},
        {text: 'Pages $1$ to $99$ use $189$ digits, which is fewer than $1002$, so the book goes into three-digit pages. The digits left over are all for three-digit page numbers.', tex: '1002 - 189 = 813'},
        {text: 'Each three-digit page uses $3$ digits, so there are $813 \\div 3 = 271$ of them: pages $100$ to $100 + 271 - 1$.', tex: '99 + 271 = 370'},
        {text: 'Check: $9 + 180 + 3 \\times 271 = 1002$.'}
      ],
      answer: '$370$ pages'
    },
    {
      title: 'Working backwards',
      level: 1,
      question: 'Mia had a bag of sweets. Each evening she ate half of the sweets in the bag and then one more. After three evenings exactly one sweet was left. How many sweets were there at the start?',
      steps: [
        {text: 'We know the end, not the start, so run the story backwards. Each evening “halve, then take one away” is undone by “add one, then double”.', tex: 'x \\mapsto \\tfrac{x}{2} - 1 \\quad\\text{is undone by}\\quad y \\mapsto 2(y + 1)'},
        {text: 'Undo the third evening first, then the second, then the first.', tex: '1 \\to 2(1 + 1) = 4 \\to 2(4 + 1) = 10 \\to 2(10 + 1) = 22'},
        {text: 'Check forwards: $22 \\to 22 - 12 = 10 \\to 10 - 6 = 4 \\to 4 - 3 = 1$.'}
      ],
      answer: '$22$ sweets'
    },
    {
      title: 'A parity argument',
      level: 2,
      question: 'A knight starts on a corner square of a chessboard and makes $2025$ moves. Can it finish on the square where it started?',
      steps: [
        {text: 'Draw (or picture) a knight’s move: two squares one way and one the other. It always lands on a square of the opposite colour.'},
        {text: 'So the colour alternates: after $1, 3, 5, \\dots$ moves the knight is on the opposite colour; after an even number it is on the starting colour.'},
        {text: '$2025$ is odd, so after $2025$ moves the knight stands on the other colour, which cannot be its starting square.'}
      ],
      answer: 'No: after an odd number of moves the knight is on the opposite colour.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Twelve people each shake $11$ hands, so there are $12 \\times 11 = 132$ handshakes.',
      right: '$\\dfrac{12 \\times 11}{2} = 66$ handshakes.',
      why: 'Every handshake involves two people, so $12 \\times 11$ counts each one twice. Check with $3$ people: $3 \\times 2 = 6$, but a triangle has only $3$ sides.'
    },
    {
      wrong: 'A $5 \\times 5$ grid has $25$ squares.',
      right: 'It has $25 + 16 + 9 + 4 + 1 = 55$ squares of all sizes.',
      why: 'Squares can be larger than one cell. Split the count by side length and count the positions for each size.'
    },
    {
      wrong: 'Pages $10$ to $99$ are $99 - 10 = 89$ pages.',
      right: 'They are $99 - 10 + 1 = 90$ pages, using $180$ digits.',
      why: 'Subtracting counts the gaps between the ends, not the numbers. Test on a short range: $10$ to $12$ is three pages, not two.'
    },
    {
      wrong: 'Working backwards by undoing the first step first: “she halved, then took one, so I double, then add one”.',
      right: 'Undo in reverse order: add one first, then double, giving $2(y + 1)$.',
      why: 'Taking off your shoes and socks happens in the opposite order to putting them on. Undoing “halve then subtract $1$” must undo the subtraction first.'
    },
    {
      wrong: 'Points on a circle joined by all chords give $1, 2, 4, 8, 16$ regions, so $6$ points give $32$.',
      right: 'Six points give $31$ regions. A pattern from small cases is a guess until you explain it.',
      why: 'Many different rules start the same way. Always find the reason the pattern continues, or check one more case.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 's1', level: 1, calc: false,
      prompt: 'In a chess club of $12$ players, every pair of players plays exactly one game against each other. How many games are played?',
      answer: {type: 'number', value: 66},
      hint: 'Each player plays $11$ games, but each game involves two players.',
      solution: ['Each of the $12$ players plays $11$ games, giving $12 \\times 11 = 132$ player-games.', 'Every game has two players, so it was counted twice: $132 \\div 2 = 66$.']
    },
    {
      id: 's2', level: 1, calc: false,
      prompt: 'How many squares of any size are there in a $5 \\times 5$ grid of unit squares?',
      figure: {view: [-0.5, 5.5, -0.5, 5.5], equal: true, items: gridLines(5, 5, 'blue')},
      answer: {type: 'number', value: 55},
      hint: 'Count the $1 \\times 1$ squares, then the $2 \\times 2$ squares, and so on.',
      solution: ['A $k \\times k$ square can be placed in $(6 - k)^2$ positions.', 'The total is $25 + 16 + 9 + 4 + 1 = 55$.']
    },
    {
      id: 's3', level: 1, calc: false,
      prompt: 'The pages of a booklet are numbered from $1$ to $75$. How many digits are printed altogether?',
      answer: {type: 'number', value: 141},
      hint: 'Split the pages into one-digit and two-digit page numbers.',
      solution: ['Pages $1$ to $9$ use $9$ digits.', 'Pages $10$ to $75$ are $75 - 10 + 1 = 66$ pages using $2$ digits each: $132$ digits.', 'Total: $9 + 132 = 141$.']
    },
    {
      id: 's4', level: 1, calc: false,
      prompt: 'Zara thinks of a number. She doubles it, subtracts $5$, and multiplies the result by $3$. Her answer is $51$. What number did she think of?',
      answer: {type: 'number', value: 11},
      hint: 'Start from $51$ and undo the steps in reverse order.',
      solution: ['Undo “multiply by $3$”: $51 \\div 3 = 17$.', 'Undo “subtract $5$”: $17 + 5 = 22$.', 'Undo “double”: $22 \\div 2 = 11$. Check: $(2 \\times 11 - 5) \\times 3 = 51$.']
    },
    {
      id: 's5', level: 1, calc: false,
      prompt: 'A snail is at the bottom of a wall $20$ m high. Each day it climbs $5$ m, and each night it slides back $3$ m. On which day does it first reach the top?',
      answer: {type: 'number', value: 9},
      hint: 'Work out its height each morning. On the last day it does not slide back.',
      solution: ['Each full day and night gains $2$ m, so on the morning of day $k$ the snail is at $2(k - 1)$ m.', 'It reaches the top during day $k$ when $2(k - 1) + 5 \\ge 20$, that is $k - 1 \\ge 7.5$.', 'The first such day is $k = 9$: it starts at $16$ m and climbs to $21$ m. (Answering $10$ forgets that it never slides back once at the top.)']
    },
    {
      id: 's6', level: 1, calc: false,
      prompt: 'Which of these is closest to $\\dfrac{0.49 \\times 401}{0.0999}$?',
      answer: {type: 'mcq', choices: ['$20$', '$200$', '$2000$', '$20\\,000$', '$200\\,000$'], correct: 2,
        why: {0: 'Dividing by $0.0999$ is like multiplying by $10$, so the answer is bigger than the top, not smaller.',
          1: '$0.49 \\times 401 \\approx 200$ is only the top. You still need to divide by about $0.1$.',
          3: 'Check the top: $0.49 \\times 401$ is about $\\tfrac12 \\times 400 = 200$, not $2000$.',
          4: 'That is a hundred times too big: dividing by $0.0999$ multiplies by about $10$, not $1000$.'}},
      hint: 'Round each number: $0.49 \\approx \\tfrac12$, $401 \\approx 400$, $0.0999 \\approx 0.1$.',
      solution: ['$0.49 \\times 401 \\approx \\tfrac12 \\times 400 = 200$.', 'Dividing by $0.0999 \\approx 0.1$ multiplies by about $10$, giving about $2000$.']
    },
    {
      id: 's7', level: 1, calc: false,
      prompt: 'A plus or minus sign is placed in front of each of the numbers $1, 2, 3, \\dots, 10$, and the resulting expression is worked out. Can the result be $0$?',
      answer: {type: 'mcq', choices: ['No, the result is always odd', 'Yes, for example $+1 - 2 + 3 - 4 + \\dots - 10$', 'Yes, but only in one way', 'It depends on the order of the numbers'], correct: 0,
        why: {1: 'Work it out: $+1 - 2 + 3 - 4 + \\dots + 9 - 10 = -5$, not $0$.',
          2: 'No choice of signs works: the parity argument rules all of them out.',
          3: 'Addition does not depend on order, and parity rules out $0$ for every order.'}},
      hint: 'Changing $+k$ into $-k$ changes the total by $2k$. What stays the same?',
      solution: ['With all plus signs the total is $1 + 2 + \\dots + 10 = 55$, which is odd.', 'Switching $+k$ to $-k$ lowers the total by $2k$, an even number, so the total stays odd.', 'Zero is even, so it can never be reached.']
    },
    {
      id: 's8', level: 2, calc: false,
      prompt: 'At a party every guest shook hands once with every other guest, and there were $78$ handshakes. How many guests were there?',
      answer: {type: 'number', value: 13},
      hint: 'You need $\\frac{n(n-1)}{2} = 78$. Guess $n$ near $\\sqrt{2 \\times 78}$.',
      solution: ['With $n$ guests there are $\\frac{n(n-1)}{2}$ handshakes, so $n(n - 1) = 156$.', '$\\sqrt{156}$ is a little more than $12$, and indeed $13 \\times 12 = 156$.', 'So there were $13$ guests.']
    },
    {
      id: 's9', level: 2, calc: false,
      prompt: 'The pages of a book are numbered consecutively from $1$. Exactly $1002$ digits are used. How many pages are there?',
      answer: {type: 'number', value: 370},
      hint: 'Pages $1$ to $99$ use a fixed number of digits. How many are left for three-digit pages?',
      solution: ['Pages $1$ to $9$ use $9$ digits and pages $10$ to $99$ use $180$: $189$ in all.', 'That leaves $1002 - 189 = 813$ digits, enough for $813 \\div 3 = 271$ three-digit pages.', 'The last page is $99 + 271 = 370$.']
    },
    {
      id: 's10', level: 2, calc: false,
      prompt: 'The product of three consecutive positive integers is $2184$. What is their sum?',
      answer: {type: 'number', value: 39},
      hint: 'The middle number is close to the cube root of $2184$. Use $12^3$ and $13^3$ as bounds.',
      solution: ['The middle number $m$ satisfies $m^3 \\approx 2184$, and $12^3 = 1728 < 2184 < 2197 = 13^3$, so try $m = 13$.', '$12 \\times 13 \\times 14 = 156 \\times 14 = 2184$. ✓', 'The sum is $12 + 13 + 14 = 39$.']
    },
    {
      id: 's11', level: 2, calc: false,
      prompt: 'What is the sum of all the digits used when writing the whole numbers from $1$ to $99$?',
      answer: {type: 'number', value: 900},
      hint: 'Include $0$ and pair each number $n$ with $99 - n$, writing both with two digits.',
      solution: ['Write the numbers $00, 01, \\dots, 99$ with two digits each; adding $00$ changes nothing.', 'Pair $n$ with $99 - n$, for example $27$ with $72$. In each place the two digits add to $9$, so each pair has digit sum $18$.', 'There are $50$ pairs, so the total is $50 \\times 18 = 900$.']
    },
    {
      id: 's12', level: 2, calc: false,
      prompt: 'A knight starts on a square of a chessboard and makes exactly $2025$ moves. Which statement is true?',
      answer: {type: 'mcq', choices: ['It cannot be back on its starting square', 'It must be back on its starting square', 'It can be back on its starting square only if it started in a corner', 'It must finish on a square of the same colour as the start'], correct: 0,
        why: {1: 'Nothing forces it back; in fact parity forbids it.',
          2: 'The starting square does not matter: every knight move changes colour.',
          3: 'After an odd number of moves the colour is the opposite one, not the same.'}},
      hint: 'What happens to the colour of the knight’s square on each move?',
      solution: ['Every knight move goes from a light square to a dark square or the other way round.', 'After an odd number of moves the knight is on the opposite colour to its start.', '$2025$ is odd, so it cannot be on its starting square.']
    },
    {
      id: 's13', level: 2, calc: false,
      prompt: 'Three adults and two children must cross a river in a boat that holds either one adult or up to two children (and no other combination). Someone must row the boat on every crossing. What is the least number of crossings needed to get everyone across?',
      answer: {type: 'number', value: 13},
      hint: 'Try one adult first. How many crossings does it take to get one adult over and the boat back to where the children can use it?',
      solution: ['One adult costs $4$ crossings: both children cross, one brings the boat back, the adult crosses, the other child brings the boat back. Everyone except that adult is on the start side again.', 'Only a child can return the boat without undoing progress, so each adult needs this $4$-crossing cycle: $3 \\times 4 = 12$ crossings.', 'Finally the two children cross together: $12 + 1 = 13$. (Small cases agree: $1$ adult needs $5$ crossings, $2$ adults need $9$.)']
    },
    {
      id: 's14', level: 2, calc: false,
      prompt: 'Ten married couples meet at a party. Everyone shakes hands once with everyone else except their own partner. How many handshakes take place?',
      answer: {type: 'number', value: 180},
      hint: 'Count all handshakes among $20$ people, then remove the ones that do not happen.',
      solution: ['If all $20$ people shook hands with each other there would be $\\frac{20 \\times 19}{2} = 190$ handshakes.', 'The $10$ handshakes between partners do not happen.', 'So there are $190 - 10 = 180$ handshakes.']
    },
    {
      id: 's15', level: 3, calc: false,
      prompt: 'How many rectangles of any size (squares included) can be found on an $8 \\times 8$ chessboard?',
      answer: {type: 'number', value: 1296},
      hint: 'A rectangle is fixed by choosing two of the vertical grid lines and two of the horizontal ones.',
      solution: ['The board has $9$ vertical and $9$ horizontal grid lines.', 'A rectangle is chosen by picking $2$ vertical lines and $2$ horizontal lines: $\\binom{9}{2} = 36$ ways each.', 'So there are $36 \\times 36 = 1296$ rectangles.']
    },
    {
      id: 's16', level: 3, calc: false,
      prompt: 'The pages of a book are numbered from $1$ to $200$. How many times is the digit $1$ printed?',
      answer: {type: 'number', value: 140},
      hint: 'Count the $1$s in the units place, the tens place and the hundreds place separately.',
      solution: ['Units place: one $1$ in every ten numbers, $20$ times in $1$ to $200$.', 'Tens place: $10$ to $19$ and $110$ to $119$, so $20$ times.', 'Hundreds place: $100$ to $199$, so $100$ times. Total $20 + 20 + 100 = 140$.']
    },
    {
      id: 's17', level: 3, calc: false,
      prompt: 'Nine lily pads lie in a row. Four green frogs sit on the left four pads, the middle pad is empty, and four brown frogs sit on the right four pads. Green frogs only move right and brown frogs only move left. A move is either a slide onto the next pad, if it is empty, or a jump over exactly one frog onto an empty pad. What is the least number of moves needed for the two groups to swap sides?',
      answer: {type: 'number', value: 24},
      hint: 'Try $1$ frog and $2$ frogs on each side first. Then count jumps and slides separately.',
      solution: ['Small cases give $3$ moves for one frog each side and $8$ for two, suggesting $n(n + 2)$.', 'Every frog travels $5$ pads, $8 \\times 5 = 40$ pads in all. A slide covers $1$ pad and a jump $2$, so the number of moves is $40$ minus the number of jumps.', 'Each green frog must pass each brown frog, and only a jump passes a frog: that is $4 \\times 4 = 16$ green-over-brown or brown-over-green jumps. Jumping a frog of your own colour always leads to a jam (try it with two frogs each side), so a solution has exactly $16$ jumps.', 'So every solution takes $40 - 16 = 24$ moves, which agrees with $4 \\times 6$.']
    },
    {
      id: 's18', level: 3, calc: false,
      prompt: 'Ann, Ben and Cal play three rounds of a game. In each round the loser gives each of the other two players as much money as that player already has. Ann loses the first round, Ben the second and Cal the third. At the end each of them has £$16$. How many pounds did Ann have at the start?',
      answer: {type: 'number', value: 26},
      hint: 'Work backwards from $(16, 16, 16)$. Before a round, the two winners had half of what they have after it.',
      solution: ['Before round $3$ (Cal lost): Ann and Ben had half, $8$ each, and Cal had $16 + 8 + 8 = 32$.', 'Before round $2$ (Ben lost): Ann had $4$, Cal had $16$, and Ben had $8 + 4 + 16 = 28$.', 'Before round $1$ (Ann lost): Ben had $14$, Cal had $8$, and Ann had $4 + 14 + 8 = 26$.', 'Check: the total stays $48$ throughout.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Handshakes, league games and greeting cards, forwards and backwards
      id: 'g-handshake', level: 1,
      make(r) {
        const n = r.int(6, 30);
        const kind = r.pick(['hands', 'league', 'cards', 'inverse', 'home-away']);
        const h = C2(n);
        if (kind === 'hands') return {
          calc: false,
          prompt: `At a meeting of ${n} people, each person shakes hands once with every other person. How many handshakes are there?`,
          answer: {type: 'number', value: h},
          hint: 'Count the handshakes each person makes, then remember that each handshake involves two people.',
          solution: [`Each person shakes $${n - 1}$ hands, giving $${n} \\times ${n - 1} = ${n * (n - 1)}$.`, `Each handshake has been counted twice, so there are $${n * (n - 1)} \\div 2 = ${h}$.`]
        };
        if (kind === 'league') return {
          calc: false,
          prompt: `In a league of ${n} teams, every team plays every other team exactly once. How many matches are played?`,
          answer: {type: 'number', value: h},
          hint: 'Each team plays all the others. Then take care not to count each match twice.',
          solution: [`Each team plays $${n - 1}$ matches, giving $${n} \\times ${n - 1} = ${n * (n - 1)}$ team-matches.`, `Each match involves two teams, so there are $${h}$ matches.`]
        };
        if (kind === 'home-away') return {
          calc: false,
          prompt: `In a league of ${n} teams, every team plays every other team twice, once at home and once away. How many matches are played?`,
          answer: {type: 'number', value: 2 * h},
          hint: 'Count the home matches of each team: every match is somebody’s home match.',
          solution: [`Each team has $${n - 1}$ home matches, one against each other team.`, `Every match is the home match of exactly one team, so there are $${n} \\times ${n - 1} = ${n * (n - 1)}$ matches.`]
        };
        if (kind === 'cards') return {
          calc: false,
          prompt: `Each of ${n} friends sends a greeting card to each of the others. How many cards are sent?`,
          answer: {type: 'number', value: n * (n - 1)},
          hint: 'Unlike a handshake, a card goes one way only. Is anything counted twice?',
          solution: [`Each friend sends $${n - 1}$ cards.`, `Cards from $A$ to $B$ and from $B$ to $A$ are different cards, so nothing is counted twice: $${n} \\times ${n - 1} = ${n * (n - 1)}$.`]
        };
        return {
          calc: false,
          prompt: `At a party each guest shook hands once with every other guest. There were ${h} handshakes. How many guests were there?`,
          answer: {type: 'number', value: n},
          hint: `With $n$ guests there are $\\frac{n(n-1)}{2}$ handshakes. Find $n$ with $n(n - 1) = ${2 * h}$.`,
          solution: [`$\\frac{n(n-1)}{2} = ${h}$ gives $n(n - 1) = ${2 * h}$.`, `Two consecutive numbers multiply to $${2 * h}$: they are $${n - 1}$ and $${n}$, since $\\sqrt{${2 * h}}$ is just under $${n}$.`, `So there were $${n}$ guests.`]
        };
      }
    },
    {
      // Squares (or rectangles) on an m by n board
      id: 'g-squares', level: 2,
      make(r) {
        const m = r.int(2, 7), n = r.int(m, 9);
        const rects = r.chance(0.4);
        const board = `a $${m} \\times ${n}$ grid`;
        if (rects) {
          const a = C2(m + 1), b = C2(n + 1);
          return {
            calc: false,
            prompt: `How many rectangles of any size (squares included) can be found in ${board} of unit squares?`,
            answer: {type: 'number', value: a * b},
            hint: 'A rectangle is fixed by choosing two vertical grid lines and two horizontal grid lines.',
            solution: [`The grid has $${n + 1}$ vertical and $${m + 1}$ horizontal lines.`, `Choose $2$ of each: $\\binom{${n + 1}}{2} = ${b}$ and $\\binom{${m + 1}}{2} = ${a}$.`, `So there are $${b} \\times ${a} = ${a * b}$ rectangles.`]
          };
        }
        const parts = [];
        for (let k = 1; k <= m; k++) parts.push(`${(m - k + 1) * (n - k + 1)}`);
        return {
          calc: false,
          prompt: `How many squares of any size can be found in ${board} of unit squares?`,
          answer: {type: 'number', value: squaresIn(m, n)},
          hint: 'Count by side length. A $k \\times k$ square has a limited number of positions across and up.',
          solution: [`A $k \\times k$ square fits in $(${n + 1} - k)$ positions across and $(${m + 1} - k)$ positions up, for $k = 1$ to $${m}$.`,
            `Sizes $1$ to $${m}$ give $${parts.join(' + ')}$.`, `Total: $${squaresIn(m, n)}$.`]
        };
      }
    },
    {
      // Digits used to number pages, forwards or backwards
      id: 'g-pages', level: 2,
      make(r) {
        const n = r.chance(0.3) ? r.int(40, 99) : r.int(100, 999);
        const D = pageDigits(n);
        const split = n < 100
          ? [`Pages $1$ to $9$ use $9$ digits.`, `Pages $10$ to $${n}$ are $${n - 9}$ pages of $2$ digits: $${2 * (n - 9)}$ digits.`]
          : [`Pages $1$ to $9$ use $9$ digits and pages $10$ to $99$ use $90 \\times 2 = 180$, so $189$ in all.`, `Pages $100$ to $${n}$ are $${n - 99}$ pages of $3$ digits: $${3 * (n - 99)}$ digits.`];
        if (r.chance(0.5)) return {
          calc: false,
          prompt: `The pages of a book are numbered from $1$ to $${n}$. How many digits are printed altogether?`,
          answer: {type: 'number', value: D},
          hint: 'Split the pages by the number of digits in their page numbers.',
          solution: [...split, `Total: $${D}$ digits.`]
        };
        return {
          calc: false,
          prompt: `The pages of a book are numbered consecutively starting from $1$. Altogether $${D}$ digits are printed. How many pages does the book have?`,
          answer: {type: 'number', value: n},
          hint: n < 100 ? 'One-digit pages use $9$ digits. The rest are two-digit pages.' : 'Pages $1$ to $99$ use $189$ digits. The rest are three-digit pages.',
          solution: n < 100
            ? [`Pages $1$ to $9$ use $9$ digits, leaving $${D - 9}$ for two-digit pages.`, `That is $${D - 9} \\div 2 = ${n - 9}$ pages, ending at page $9 + ${n - 9} = ${n}$.`]
            : [`Pages $1$ to $99$ use $9 + 180 = 189$ digits, leaving $${D - 189}$.`, `That is $${D - 189} \\div 3 = ${n - 99}$ three-digit pages, ending at page $99 + ${n - 99} = ${n}$.`]
        };
      }
    },
    {
      // Work backwards through a chain of operations
      id: 'g-backwards', level: 1,
      make(r) {
        const x = r.int(3, 30);
        const ops = [];
        let v = x;
        for (let i = 0; i < 3; i++) {
          const kind = r.pick(['add', 'sub', 'mul', 'div']);
          if (kind === 'add') { const a = r.int(2, 15); ops.push({w: `adds ${a}`, g: `adding $${a}$`, inv: 'subtract', f: y => y - a, t: '-', a}); v += a; }
          else if (kind === 'sub' && v > 6) { const a = r.int(2, Math.min(15, v - 1)); ops.push({w: `subtracts ${a}`, g: `subtracting $${a}$`, inv: 'add', f: y => y + a, t: '+', a}); v -= a; }
          else if (kind === 'div' && v % 2 === 0) { ops.push({w: 'halves the result', g: 'halving', inv: 'double', f: y => 2 * y, t: '\\times', a: 2}); v /= 2; }
          else { const a = r.int(2, 5); ops.push({w: `multiplies by ${a}`, g: `multiplying by $${a}$`, inv: 'divide', f: y => y / a, t: '\\div', a}); v *= a; }
        }
        const who = r.pick(['Priya', 'Tom', 'Leo', 'Ana', 'Sam', 'Iris']);
        const steps = [];
        let y = v;
        for (let i = ops.length - 1; i >= 0; i--) {
          const y2 = ops[i].f(y);
          steps.push(`To undo ${ops[i].g}, ${ops[i].inv}: $${y} ${ops[i].t} ${ops[i].a} = ${y2}$.`);
          y = y2;
        }
        const first = ops[0].w.replace('the result', 'it');
        return {
          calc: false,
          prompt: `${who} thinks of a number, ${first}, then ${ops[1].w}, and finally ${ops[2].w}. The answer is $${v}$. What was the starting number?`,
          answer: {type: 'number', value: x},
          hint: 'Start from the final answer and undo the steps, last step first.',
          solution: [...steps, `So the starting number was $${x}$.`]
        };
      }
    },
    {
      // Snail climbing a wall (climbs by day, slips by night)
      id: 'g-snail', level: 1,
      make(r) {
        let H, u, d;
        do { u = r.int(3, 9); d = r.int(1, u - 1); H = r.int(u + 4, 40); } while ((H - u) % (u - d) === 0 && r.chance(0.5));
        let day = 0, h = 0;
        for (;;) { day++; h += u; if (h >= H) break; h -= d; }
        const [start, who, un] = r.pick([
          ['A snail is at the bottom of a wall', 'it', 'm'],
          ['A frog is at the bottom of a well', 'it', 'm'],
          ['A climber starts at the foot of an icy slope', 'she', 'm'],
          ['A beetle is at the bottom of a glass vase', 'it', 'cm']
        ]);
        const before = (day - 1) * (u - d);
        return {
          calc: false,
          prompt: `${start} $${H}$ ${un} high. Each day ${who} climbs $${u}$ ${un}, and each night ${who} slides back $${d}$ ${un}. On which day does ${who} first reach the top?`,
          answer: {type: 'number', value: day},
          hint: 'Find the height at the start of each day. On the final day it reaches the top before night comes.',
          solution: [`Each day and night together gain $${u} - ${d} = ${u - d}$ ${un}, so at the start of day $k$ the height is $${u - d}(k - 1)$ ${un}.`,
            `The top is reached on day $k$ when $${u - d}(k - 1) + ${u} \\ge ${H}$; there is no slide back after that.`,
            `The first such day is $k = ${day}$: that day starts at $${before}$ ${un} and the climb reaches $${before + u}$ ${un}.`]
        };
      }
    },
    {
      // Diagonals of a polygon, or lines through points in general position
      id: 'g-diagonals', level: 2,
      make(r) {
        const n = r.int(6, 25);
        const kind = r.pick(['diag', 'inverse', 'lines']);
        const dg = n * (n - 3) / 2;
        if (kind === 'diag') return {
          calc: false,
          prompt: `How many diagonals does a convex polygon with $${n}$ sides have?`,
          answer: {type: 'number', value: dg},
          hint: 'From each vertex, how many other vertices can a diagonal go to?',
          solution: [`From each vertex a diagonal can go to any vertex except itself and its two neighbours: $${n - 3}$ choices.`, `That gives $${n} \\times ${n - 3}$, but each diagonal has two ends, so there are $\\frac{${n} \\times ${n - 3}}{2} = ${dg}$.`]
        };
        if (kind === 'inverse') return {
          calc: false,
          prompt: `A convex polygon has exactly $${dg}$ diagonals. How many sides does it have?`,
          answer: {type: 'number', value: n},
          hint: 'An $n$-gon has $\\frac{n(n-3)}{2}$ diagonals.',
          solution: [`$\\frac{n(n-3)}{2} = ${dg}$, so $n(n - 3) = ${2 * dg}$.`, `Two numbers that differ by $3$ multiply to $${2 * dg}$: they are $${n - 3}$ and $${n}$.`, `So the polygon has $${n}$ sides.`]
        };
        return {
          calc: false,
          prompt: `$${n}$ points are marked in the plane, with no three on a straight line. How many straight lines pass through at least two of them?`,
          answer: {type: 'number', value: C2(n)},
          hint: 'Each line is fixed by a pair of the points, and no line contains three of them.',
          solution: [`Every pair of points gives a line, and no two pairs give the same line, because no three points are collinear.`, `So the number of lines is the number of pairs: $\\frac{${n} \\times ${n - 1}}{2} = ${C2(n)}$.`]
        };
      }
    },
    {
      // Signed sums ±1 ±2 … ±n: how many values, how many positive, the smallest non-negative
      id: 'g-plusminus', level: 3,
      make(r) {
        const n = r.int(5, 40);
        const S = n * (n + 1) / 2;
        const kind = r.pick(['count', 'positive', 'smallest']);
        const base = [`With every sign $+$ the total is $1 + 2 + \\dots + ${n} = ${S}$.`,
          `Changing $+k$ to $-k$ lowers the total by $2k$, so every value has the same parity as $${S}$ and lies between $-${S}$ and $${S}$.`,
          `Every such value occurs: the subsets of $\\{1, \\dots, ${n}\\}$ have every sum from $0$ to $${S}$, and making a subset with sum $s$ negative gives $${S} - 2s$.`];
        const pos = Math.ceil(S / 2);
        const ans = kind === 'count' ? S + 1 : kind === 'positive' ? pos : S % 2;
        return {
          calc: false,
          prompt: kind === 'count'
            ? `A sign $+$ or $-$ is put in front of each of $1, 2, 3, \\dots, ${n}$ and the expression is worked out. How many different values can the result take?`
            : kind === 'positive'
              ? `A sign $+$ or $-$ is put in front of each of $1, 2, 3, \\dots, ${n}$. How many different positive values can the expression take?`
              : `A sign $+$ or $-$ is put in front of each of $1, 2, 3, \\dots, ${n}$. What is the smallest non-negative value the expression can take?`,
          answer: {type: 'number', value: ans},
          hint: 'Think about parity: what happens to the total when one sign is changed?',
          solution: [...base, kind === 'count'
            ? `The values are $-${S}, -${S - 2}, \\dots, ${S}$: that is $${S + 1}$ values.`
            : kind === 'positive'
              ? `The positive values are $${S}, ${S - 2}, \\dots, ${S % 2 ? 1 : 2}$: that is $${pos}$ values.`
              : `$${S}$ is ${S % 2 ? 'odd, so $0$ is impossible and the smallest is $1$' : 'even, so $0$ itself can be reached'}.`]
        };
      }
    },
    {
      // Guess and check with bounds: consecutive integers
      id: 'g-consecutive', level: 2,
      make(r) {
        const m = r.int(5, 30);
        if (r.chance(0.5)) {
          const P = (m - 1) * m * (m + 1);
          return {
            calc: false,
            prompt: `The product of three consecutive positive integers is $${tex.num(P)}$. What is their sum?`,
            answer: {type: 'number', value: 3 * m},
            hint: 'The middle number is close to the cube root of the product. Bound it between two cubes.',
            solution: [`The middle number $m$ has $m^3$ just above the product, since $(m - 1)m(m + 1) = m^3 - m$.`, `$${m - 1}^3 = ${tex.num((m - 1) ** 3)}$ and $${m}^3 = ${tex.num(m ** 3)}$, so try $m = ${m}$: $${m - 1} \\times ${m} \\times ${m + 1} = ${tex.num(P)}$. ✓`, `The sum is $3 \\times ${m} = ${3 * m}$.`]
          };
        }
        const Q = 3 * m * m + 2;
        return {
          calc: false,
          prompt: `The squares of three consecutive positive integers add up to $${tex.num(Q)}$. What is the largest of the three integers?`,
          answer: {type: 'number', value: m + 1},
          hint: 'Call the middle number $m$. The sum of the squares is close to $3m^2$.',
          solution: [`$(m - 1)^2 + m^2 + (m + 1)^2 = 3m^2 + 2$.`, `So $3m^2 = ${tex.num(Q - 2)}$ and $m^2 = ${m * m}$, giving $m = ${m}$.`, `The largest integer is $${m + 1}$.`]
        };
      }
    },
    {
      // How many times a digit is printed in numbering pages 1 to N
      id: 'g-digit-count', level: 3,
      make(r) {
        const N = r.int(10, 99) * 10 + r.pick([0, 0, r.int(1, 9)]);
        const d = r.int(1, 9);
        const [u, t, h] = digitPlaces(N, d);
        return {
          calc: false,
          prompt: `The pages of a book are numbered from $1$ to $${N}$. How many times is the digit $${d}$ printed?`,
          answer: {type: 'number', value: u + t + h},
          hint: 'Count the units place, the tens place and the hundreds place separately.',
          solution: [`Units place: one in every ten numbers, giving $${u}$ times.`, `Tens place: blocks of ten numbers like $${d}0$ to $${d}9$ in each hundred, giving $${t}$ times.`,
            `Hundreds place: ${h ? `pages from $${d}00$ onwards up to $${Math.min(N, d * 100 + 99)}$, giving $${h}$ times` : `none, because $${d}00 > ${N}$`}.`, `Total: $${u} + ${t} + ${h} = ${u + t + h}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'When you are stuck',
        layout: 'board',
        beats: [
          {say: 'Here is a secret about contest maths. Most problems are not solved by remembering a formula. They are solved by doing something sensible when you are stuck.',
            do: [{title: 'Problem-solving strategies'}, {text: 'Stuck? Do something sensible.', tone: 'accent'}]},
          {say: 'The mathematician George Polya gave four steps. Understand the problem. Make a plan. Carry it out. Then look back and check.',
            do: [{list: ['Understand the problem', 'Make a plan', 'Carry out the plan', 'Look back and check']}]},
          {say: 'The plan is where strategies come in. Today we will meet the most useful ones, each with a contest problem.',
            do: [{clear: 'board'}, {title: 'The toolkit'}, {list: ['Small cases and a table', 'Draw a diagram', 'Work backwards', 'Guess with bounds', 'Parity and symmetry']}]}
        ]
      },
      {
        chapter: 'Small cases: handshakes',
        layout: 'split',
        figure: {view: [-1.5, 1.5, -1.3, 1.4], equal: true},
        beats: [
          {say: 'Fifteen people each shake hands once with every other person. How many handshakes? Fifteen is too many to draw, so shrink the problem.',
            do: [{title: 'Try small cases'}, {text: '$15$ people, each pair shakes once.'}]},
          {say: 'Draw five people as dots, and each handshake as a line between two dots.',
            do: [{draw: P5.map((p, i) => ({point: p, id: `d${i}`, color: 'yellow'}))}]},
          {say: 'Every pair is joined. Count the lines: there are ten.',
            do: [{draw: [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]].map(([a, b], j) => ({seg: [P5[a], P5[b]], id: `h${j}`, color: 'blue'}))}]},
          {say: 'Do the same for two, three and four people, and make a table. One, three, six, ten.',
            do: [{table: [['people', '$2$', '$3$', '$4$', '$5$'], ['handshakes', '$1$', '$3$', '$6$', '$10$']], id: 'tb'}]},
          {say: 'Now explain it. Each person shakes n minus one hands. But every handshake has two people, so it was counted twice. Halve it.',
            do: [{math: '\\frac{n(n-1)}{2}', id: 'f'}, {highlight: 'd0'}]},
          {say: 'Your turn. Use the formula for fifteen people.',
            do: [{try: 'How many handshakes among $15$ people?', seconds: 7}]},
          {say: 'Fifteen times fourteen is two hundred and ten. Halve it: one hundred and five handshakes.',
            do: [{answer: '$\\frac{15 \\times 14}{2} = 105$'}]}
        ]
      },
      {
        chapter: 'Squares on a chessboard',
        layout: 'split',
        figure: {view: [-0.5, 4.5, -0.5, 4.5], equal: true},
        beats: [
          {say: 'How many squares are on a chessboard? Not sixty four. Squares can be bigger than one cell. Start with a four by four board.',
            do: [{title: 'How many squares?'}, {draw: gridLines(4, 4, 'muted')}]},
          {say: 'One by one squares: sixteen. Two by two squares: this one can slide three places across and three up, so nine.',
            do: [{draw: {rect: [[0, 0], 2, 2], id: 's2', color: 'pink', fill: true}}, {math: '\\begin{array}{c|cccc} \\text{size} & 1 & 2 & 3 & 4 \\\\ \\hline \\text{count} & 16 & 9 & ? & ? \\end{array}', id: 'tb'}]},
          {say: 'Three by three squares fit in two places each way, so four. And there is one big four by four square.',
            do: [{fade: 's2'}, {draw: {rect: [[1, 1], 3, 3], id: 's3', color: 'green', fill: true}}, {replace: 'tb', math: '\\begin{array}{c|cccc} \\text{size} & 1 & 2 & 3 & 4 \\\\ \\hline \\text{count} & 16 & 9 & 4 & 1 \\end{array}'}]},
          {say: 'The counts are square numbers. Sixteen plus nine plus four plus one is thirty.',
            do: [{math: '4^2 + 3^2 + 2^2 + 1^2 = 30', id: 'sum'}]},
          {say: 'On a real eight by eight board, the same pattern gives one squared plus two squared, all the way to eight squared. That is two hundred and four.',
            do: [{math: '1^2 + 2^2 + \\dots + 8^2 = 204', id: 'big'}, {box: 'big'}]}
        ]
      },
      {
        chapter: 'Working backwards',
        layout: 'board',
        beats: [
          {say: 'Mia had a bag of sweets. Each evening she ate half of them, and then one more. After three evenings, one sweet was left. How many did she start with?',
            do: [{title: 'Work backwards'}, {text: 'Each evening: halve, then take one away. After $3$ evenings: $1$ left.'}]},
          {say: 'We know the end, not the start. So run the story backwards. To undo halve then take one, first add one, then double.',
            do: [{math: 'y \\;\\mapsto\\; 2(y + 1)', id: 'u'}, {text: 'Undo the last step first.', tone: 'accent'}]},
          {say: 'One becomes four. Four becomes ten. Ten becomes twenty two.',
            do: [{math: '1 \\to 4 \\to 10 \\to 22', id: 'c'}]},
          {say: 'Look back and check, forwards this time. Twenty two, eat twelve, leaves ten. Eat six, leaves four. Eat three, leaves one. Correct.',
            do: [{math: '22 \\to 10 \\to 4 \\to 1 \\;\\checkmark', id: 'k'}, {box: 'k'}]}
        ]
      },
      {
        chapter: 'Guess with bounds',
        layout: 'board',
        beats: [
          {say: 'Three consecutive whole numbers multiply to 2184. What is their sum? Guessing is fine, as long as you trap the answer first.',
            do: [{title: 'Guess and check, with bounds'}, {math: '(m - 1)\\, m \\,(m + 1) = 2184', id: 'q'}]},
          {say: 'The product is close to the middle number cubed. Twelve cubed is 1728, and thirteen cubed is 2197. So the middle number should be thirteen.',
            do: [{math: '12^3 = 1728 < 2184 < 2197 = 13^3', id: 'b'}]},
          {say: 'Check. Twelve times thirteen is one hundred and fifty six, and times fourteen is 2184. So the sum is thirty nine.',
            do: [{math: '12 \\times 13 \\times 14 = 2184', id: 'c'}, {math: '12 + 13 + 14 = 39', id: 'd'}, {box: 'd'}]},
          {say: 'Estimating also kills wrong answer choices. Nought point four nine times 401, over nought point nought nine nine nine, is about a half, times 400, times ten. Roughly two thousand.',
            do: [{clear: 'board'}, {math: '\\frac{0.49 \\times 401}{0.0999} \\approx \\tfrac12 \\times 400 \\times 10 = 2000', id: 'e'}]}
        ]
      },
      {
        chapter: 'Parity',
        layout: 'board',
        beats: [
          {say: 'Put a plus or a minus in front of each number from one to ten. Can the total ever be zero?',
            do: [{title: 'Odd or even?'}, {math: '\\pm 1 \\pm 2 \\pm 3 \\pm \\cdots \\pm 10 = 0\\;?', id: 'q'}]},
          {say: 'With all plus signs the total is fifty five. Switching plus k to minus k lowers the total by two k, an even number.',
            do: [{math: '1 + 2 + \\cdots + 10 = 55', id: 'a'}, {math: '+k \\to -k: \\text{ total drops by } 2k', id: 'b'}]},
          {say: 'So the total is always odd, like fifty five. Zero is even. It can never be reached, however you choose the signs.',
            do: [{text: 'The total is always **odd**, so it is never $0$.', tone: 'good'}]},
          {say: 'Same idea for a knight on a chessboard. Every move changes the colour of its square, so after an odd number of moves it cannot be back where it started.',
            do: [{clear: 'board'}, {text: 'Knight: light, dark, light, dark, …'}, {math: '\\text{odd number of moves} \\Rightarrow \\text{other colour}', id: 'kn'}]}
        ]
      },
      {
        chapter: 'A pattern trap',
        layout: 'split',
        figure: {view: [-1.5, 1.5, -1.3, 1.4], equal: true},
        beats: [
          {say: 'A warning. Put points on a circle and join every pair with a chord. Count the regions inside.',
            do: [{title: 'Patterns can lie'}, {draw: [{circle: [[0, 0], 1], id: 'c', color: 'muted'}, ...P5.map((p, i) => ({point: p, id: `p${i}`, color: 'yellow'}))]}]},
          {say: 'With one to five points you get one, two, four, eight and sixteen regions. It looks like doubling.',
            do: [{draw: [[0, 2], [0, 3], [1, 3], [1, 4], [2, 4], [0, 1], [1, 2], [2, 3], [3, 4], [4, 0]].map(([a, b], j) => ({seg: [P5[a], P5[b]], id: `ch${j}`, color: 'blue'}))},
              {math: '\\begin{array}{c|cccccc} \\text{points} & 1 & 2 & 3 & 4 & 5 & 6 \\\\ \\hline \\text{regions} & 1 & 2 & 4 & 8 & 16 & ? \\end{array}', id: 'tb'}]},
          {say: 'But six points give thirty one regions, not thirty two. The doubling pattern was a coincidence.',
            do: [{replace: 'tb', math: '\\begin{array}{c|cccccc} \\text{points} & 1 & 2 & 3 & 4 & 5 & 6 \\\\ \\hline \\text{regions} & 1 & 2 & 4 & 8 & 16 & 31 \\end{array}'}, {text: 'Not $32$!', tone: 'warn'}]},
          {say: 'So small cases give you a guess. You still need a reason, like the counted twice argument for handshakes, before you trust it.',
            do: [{text: 'A pattern is a guess until you explain it.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Let us recap. Understand, plan, carry out, look back.',
            do: [{title: 'Recap'}, {text: 'Understand → plan → carry out → look back'}]},
          {say: 'Shrink big numbers to small cases and put the results in a table. Then explain the pattern.',
            do: [{list: ['Small cases, a table, then a reason', 'Diagrams for people, boards and rivers', 'Work backwards from the end', 'Bound your guesses; estimate choices', 'Parity: odd or even never changes']}]},
          {say: 'And always look back. A quick check catches most mistakes before the examiner does.',
            do: [{text: 'Check your answer another way.', tone: 'good'}]}
        ]
      }
    ]
  }
};
