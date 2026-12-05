// Logic puzzles (Vertex foundation tier): knights and knaves (truth-tellers and liars) solved by testing every
// case, statements nobody can make and how to negate "and"/"or", lists of statements that count their own
// falsehoods, who-did-it puzzles with one truthful suspect, ordering and ranking clues, clocks and calendars,
// balance-scale weighings (three outcomes, so 3^k coins in k weighings), the bag-of-fakes single weighing, and
// bridge-and-torch crossings. Every generator builds its puzzle and checks by brute force that the answer is
// unique before asking it.

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const NAMES = ['Ana', 'Ben', 'Cleo', 'Dev', 'Eli', 'Fay', 'Gus', 'Hana', 'Ivo', 'Jade', 'Kit', 'Leo', 'Mia', 'Nat', 'Omar', 'Pia'];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const type = k => (k ? 'knight' : 'knave');
const KN = k => (k ? 'K' : 'N');
const perms = a => (a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])));
/** All knight/knave assignments of n people (true = knight) satisfying every (speaker, claim) pair. */
function consistent(n, says) {
  const out = [];
  for (let m = 0; m < 1 << n; m++) {
    const K = Array.from({length: n}, (_, i) => !!((m >> i) & 1));
    if (says.every(([s, f]) => f(K) === K[s])) out.push(K);
  }
  return out;
}
/** Fewest weighings that find one heavier (or lighter) coin among n: least k with 3^k ≥ n. */
const weighings = n => { let k = 0; while (3 ** k < n) k++; return k; };
/** Shortest total time for everyone to cross with a torch, at most two at a time (Dijkstra on states). */
function crossTime(ts) {
  const n = ts.length, full = (1 << n) - 1, best = new Map(), queue = [[0, 0, 0]];
  best.set(0, 0);
  while (queue.length) {
    queue.sort((a, b) => a[0] - b[0]);
    const [d, m, side] = queue.shift();
    if (d > (best.get(m * 2 + side) ?? Infinity)) continue;
    if (m === full) return d;
    const here = [...Array(n).keys()].filter(i => (side === 0) === !((m >> i) & 1));
    const moves = [];
    for (let i = 0; i < here.length; i++) { moves.push([here[i]]); for (let j = i + 1; j < here.length; j++) moves.push([here[i], here[j]]); }
    for (const mv of moves) {
      let nm = m; for (const i of mv) nm ^= 1 << i;
      const nd = d + Math.max(...mv.map(i => ts[i])), key = nm * 2 + 1 - side;
      if (nd < (best.get(key) ?? Infinity)) { best.set(key, nd); queue.push([nd, nm, 1 - side]); }
    }
  }
  return Infinity;
}
/** Knight counts consistent with a circle of n where everyone makes the same claim about their two neighbours. */
function circleCounts(n, claim) {
  const counts = [], examples = {};
  for (let m = 0; m < 1 << n; m++) {
    const K = i => !!((m >> (((i % n) + n) % n)) & 1);
    let ok = true;
    for (let i = 0; i < n && ok; i++) if (claim(K(i - 1), K(i + 1)) !== K(i)) ok = false;
    if (ok) { let c = 0; for (let i = 0; i < n; i++) if (K(i)) c++; counts.push(c); if (!(c in examples)) examples[c] = Array.from({length: n}, (_, i) => KN(K(i))).join('\\,'); }
  }
  return {min: Math.min(...counts), max: Math.max(...counts), examples};
}
const word = n => ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] ?? String(n);
const ordinal = n => ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth'][n];

// Video figures: five finishing places, a balance scale with coins.
const PLACE_X = [0.3, 2.25, 4.2, 6.15, 8.1];
const place = (i, txt, id, color = 'blue') => ({rect: [[PLACE_X[i], 1], 1.6, 1.4], color, ...(txt ? {label: txt} : {}), id});
const BALANCE = [
  {poly: [[4.4, 0], [5.6, 0], [5, 1.6]], color: 'muted', fill: true, id: 'stand'},
  {seg: [[1.2, 1.6], [8.8, 1.6]], color: 'white', id: 'beam'},
  {seg: [[0.4, 1.1], [2.8, 1.1]], color: 'white', id: 'panL'},
  {seg: [[7.2, 1.1], [9.6, 1.1]], color: 'white', id: 'panR'},
  {seg: [[1.6, 1.1], [1.2, 1.6]], color: 'muted'}, {seg: [[8.4, 1.1], [8.8, 1.6]], color: 'muted'}
];
const coin = (x, y, color, id) => ({circle: [[x, y], 0.32], color, fill: true, id});
const coinsAt = (x0, y, color, ids) => ids.map((id, i) => coin(x0 + 0.75 * i, y, color, id));

// ---------------------------------------------------------------------------------------------------
export default {
  id: 'pr-logic',
  title: 'Logic puzzles',
  unit: 'proof',
  tier: 'foundation',
  requires: [],
  contests: ['Math Kangaroo', 'UKMT Junior', 'AMC 8'],
  summary: 'Solve knights-and-knaves, who-did-it, ordering, weighing, calendar and crossing puzzles by testing every case, counting outcomes, and checking that exactly one answer survives.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'A logic puzzle gives you a handful of facts and asks for the one situation that fits them all. There is no formula, but there is a method: list the possible cases, test each against every clue, and keep only the survivors. A good puzzle has exactly one survivor, and a good solver checks that the others really fail.',
    sections: [
      {
        title: 'Knights and knaves',
        body: [
          'On the island, **knights** always tell the truth and **knaves** always lie. So a person’s statement is true exactly when that person is a knight. With two people there are only $4$ cases (knight/knave for each); with three there are $8$. Test them all.',
          'Example: Ana says “Ben is a knave.” Ben says “Ana and I are the same type.” If Ana is a knight, Ben is a knave, so Ben’s claim is false: they differ, which they do. ✓ If Ana is a knave, Ben is a knight, so they must be the same type, but they are not. ✗ So Ana is a knight and Ben a knave.',
          'Some sentences can never be said. Nobody can say “I am a knave”: a knight would be lying and a knave would be telling the truth. So if someone says “I am a knave or Ben is a knight”, the speaker must be a knight (a knave would make the first part true) and then Ben is a knight.'
        ],
        tip: 'Negate carefully. The opposite of “we are both knights” is “**at least one** of us is a knave”, not “we are both knaves”.'
      },
      {
        title: 'Statements that count themselves',
        body: [
          'In a list where statement $k$ says “exactly $k$ of these statements are false”, two different statements contradict each other, so **at most one is true**. If none were true, all $n$ would be false and statement $n$ would be true. So exactly one is true, $n - 1$ are false, and the true one is statement $n - 1$.',
          'If instead statement $k$ says “at least $k$ of these statements are false”, suppose $f$ are false. Then statements $1$ to $f$ are true and the rest false, so $f$ true and $f$ false: $n = 2f$.',
          'Who-did-it puzzles work the same way: try each suspect as the culprit and count how many statements become true. Keep the suspect that matches the rule (“exactly one of them is telling the truth”).'
        ]
      },
      {
        title: 'Ordering and ranking',
        body: [
          'Turn the clues into symbols: “Cy beat Bea” is $C \\to B$, “Al came straight after Eve” glues $E A$ into one block. Chains of “beat” clues give a partial order; blocks and “not first / not last” clues fix the rest.',
          'Count what must be ahead and behind. If exactly two runners must beat Bea and exactly two must finish behind her, Bea is third whatever else happens.'
        ],
        tip: 'Always finish by checking your final order against every clue. Puzzles are designed so that a near miss fails one clue.'
      },
      {
        title: 'Weighing puzzles',
        body: [
          'A balance has **three** outcomes: left heavier, right heavier, or balanced. So a weighing can split the suspects into three groups (left pan, right pan, off the scale) and tell you which group holds a heavier fake.',
          'With $k$ weighings you can find one heavy coin among $3^k$ coins, and no more: after $k$ weighings there are at most $3^k$ different results, and each coin needs its own. So $9$ coins need $2$ weighings and $100$ coins need $5$, since $81 < 100 \\le 243$.',
          'A scale that shows a **weight** gives more: with $10$ bags, one full of fakes that each weigh $1$ g more, take $1$ coin from bag $1$, $2$ from bag $2$, and so on. The excess weight in grams is the number of the fake bag.'
        ],
        formula: 'n \\text{ coins, one heavier} \\Rightarrow \\text{fewest weighings } k \\text{ with } 3^k \\ge n'
      },
      {
        title: 'Crossings, clocks and calendars',
        body: [
          'Bridge and torch: at most two cross together at the slower one’s pace, and the torch must come back. With times $a \\le b \\le c \\le d$ compare two plans. **Fastest escorts:** $d + a + c + a + b$. **Slowest pair together:** $a$ and $b$ cross, $a$ returns, $c$ and $d$ cross, $b$ returns, $a$ and $b$ cross: $b + a + d + b + b$. Take the smaller.',
          'Clocks count **gaps**, not strikes: $4$ strikes have $3$ gaps between them, so if $4$ o’clock takes $6$ seconds, each gap is $2$ seconds and $7$ o’clock takes $6 \\times 2 = 12$ seconds.',
          'Calendars: $365 = 52 \\times 7 + 1$, so a date moves on one weekday each year (two if a 29 February is crossed). A $31$-day month is $4$ weeks and $3$ days, so the first three weekdays of the month occur five times.'
        ],
        formula: '\\min(a + 3b + d, \\; 2a + b + c + d)'
      }
    ],
    keyFacts: [
      {label: 'Knight or knave', tex: '\\text{statement true} \\iff \\text{speaker is a knight}'},
      {label: 'Unsayable', tex: '\\text{“I am a knave”}'},
      {label: 'Negation', tex: '\\neg(P \\text{ and } Q) = \\neg P \\text{ or } \\neg Q'},
      {label: '“Exactly $k$ are false”, $k = 1, \\dots, n$', tex: '\\text{only statement } n - 1 \\text{ is true}'},
      {label: 'Weighings for one heavy coin among $n$', tex: '\\text{least } k \\text{ with } 3^k \\ge n'},
      {label: 'Bridge and torch ($a \\le b \\le c \\le d$)', tex: '\\min(a + 3b + d, \\; 2a + b + c + d)'},
      {label: 'Calendar', tex: '365 = 52 \\times 7 + 1'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Two islanders',
      level: 1,
      question: 'Ana says: “Ben is a knave.” Ben says: “Ana and I are the same type.” Who is the knight?',
      steps: [
        {text: 'Each person is a knight or a knave, so there are only four cases. A statement is true exactly when its speaker is a knight, so test Ana first.', tex: '\\text{Ana knight} \\Rightarrow \\text{Ben knave}'},
        {text: 'If Ana is a knight, her claim is true and Ben is a knave. Then Ben’s claim must be false, so they are different types, which they are. This case is consistent.', tex: '(K, N): \\; \\checkmark'},
        {text: 'If Ana is a knave, her claim is false, so Ben is a knight. Then Ben’s claim is true, so they are the same type. But they are not. Contradiction.', tex: '(N, K): \\; \\times'},
        {text: 'Exactly one case survives, so the answer is forced.', tex: '\\text{Ana is the knight, Ben the knave}'}
      ],
      answer: 'Ana is the knight; Ben is a knave.'
    },
    {
      title: 'Ten statements about themselves',
      level: 2,
      question: 'A list has ten statements. For each $k$ from $1$ to $10$, statement $k$ says: “Exactly $k$ of the statements in this list are false.” Which statement is true?',
      steps: [
        {text: 'Two different statements give different counts of false statements, so they cannot both be true. Hence at most one statement is true.', tex: '\\#\\text{true} \\le 1'},
        {text: 'Could none be true? Then all ten would be false, which is what statement $10$ says, so statement $10$ would be true. Contradiction.', tex: '\\#\\text{true} = 0 \\Rightarrow S_{10} \\text{ true} \\; \\times'},
        {text: 'So exactly one is true and nine are false. The statement that says “exactly $9$ are false” is the true one, and it is consistent: all the others are indeed false.', tex: 'S_9 \\text{ is true}'}
      ],
      answer: 'Statement $9$'
    },
    {
      title: 'A race in order',
      level: 2,
      question: 'Five runners, Al, Bea, Cy, Dot and Eve, finish a race with no ties. Cy beat Bea, and Bea beat Eve. Al finished directly behind Eve. Dot was neither first nor last, and Dot beat Bea. In which position did Bea finish?',
      steps: [
        {text: 'Write the clues as arrows meaning “finished ahead of”, and glue Eve and Al into one block since Al is straight after Eve.', tex: 'C \\to B, \\quad D \\to B, \\quad B \\to [E\\,A]'},
        {text: 'Exactly two runners (Cy, Dot) must be ahead of Bea and exactly two (Eve, Al) behind her. With five runners, Bea’s position is forced.', tex: '\\text{Bea is } 3\\text{rd}'},
        {text: 'Check the rest fits: Dot is not first, so Cy is first and Dot second; then Eve and Al are fourth and fifth. Every clue holds.', tex: 'C, \\; D, \\; B, \\; E, \\; A'}
      ],
      answer: 'Third'
    },
    {
      title: 'One heavy coin among a hundred',
      level: 2,
      question: 'One of $100$ identical-looking coins is a fake that is slightly heavier. Using a balance scale with no weights, what is the smallest number of weighings that is certain to find the fake?',
      steps: [
        {text: 'A weighing has three outcomes, so split the suspects into three groups of nearly equal size: two on the pans, one aside. Whatever happens, at most a third (rounded up) remain suspects.', tex: '100 \\to 34 \\to 12 \\to 4 \\to 2 \\to 1'},
        {text: 'That uses $5$ weighings. Fewer cannot be enough: $4$ weighings have at most $3^4 = 81$ different outcome patterns, but $100$ coins need $100$ different answers.', tex: '3^4 = 81 < 100 \\le 243 = 3^5'},
        {text: 'So the minimum is the least $k$ with $3^k \\ge 100$.', tex: 'k = 5'}
      ],
      answer: '$5$ weighings'
    },
    {
      title: 'Crossing a bridge with one torch',
      level: 3,
      question: 'Four friends must cross a narrow bridge at night. At most two can be on it at once, they have one torch, and anyone crossing must carry it. They take $1$, $3$, $6$ and $8$ minutes to cross; a pair walks at the slower speed. What is the shortest total time?',
      steps: [
        {text: 'The torch has to come back after each crossing except the last, so there are $5$ trips: three forward with two people, two back with one. The obvious plan lets the fastest friend escort everyone.', tex: '8 + 1 + 6 + 1 + 3 = 19'},
        {text: 'That wastes time because the $6$ and the $8$ cross separately. Send them **together** instead, and use the two fast friends to bring the torch back.', tex: '\\{1, 3\\} \\to, \\; 1 \\leftarrow, \\; \\{6, 8\\} \\to, \\; 3 \\leftarrow, \\; \\{1, 3\\} \\to'},
        {text: 'This takes $3 + 1 + 8 + 3 + 3 = 18$ minutes. Checking every possible schedule (a short list) confirms nothing beats $18$; the general rule is $\\min(a + 3b + d, \\, 2a + b + c + d) = \\min(18, 19)$.', tex: '18 \\text{ minutes}'}
      ],
      answer: '$18$ minutes'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Dev is a knave and says “We are both knights”, so we are both knaves.',
      right: 'The statement is false, so **at least one** of them is a knave. Dev is a knave, which already makes it false, so the other person could be either.',
      why: 'The opposite of “$P$ and $Q$” is “not $P$ or not $Q$”. Only the denial of “at least one is a knight” would make both knaves.'
    },
    {
      wrong: 'Finding one case that fits the clues and stopping there.',
      right: 'Test every case. The answer is certain only when all the other cases fail.',
      why: 'Puzzles with two consistent cases have no definite answer, and a hasty solver will not notice. The checking is part of the proof.'
    },
    {
      wrong: 'Each weighing halves the suspects, so $100$ coins need $7$ weighings since $2^7 = 128$.',
      right: 'A balance has three outcomes, so each weighing can cut the suspects to a third: $5$ weighings suffice because $3^5 = 243 \\ge 100$.',
      why: 'Putting only two groups on the pans ignores the coins left off the scale, which are the third outcome (“balanced”).'
    },
    {
      wrong: 'In a bridge-and-torch puzzle the fastest person should always carry the torch back, so the answer is $d + a + c + a + b$.',
      right: 'Also try sending the two slowest together: $b + a + d + b + b$. With times $1, 3, 6, 8$ that gives $18$, beating $19$.',
      why: 'Escorting makes the two slowest cross separately, so both of their times are paid in full. Pairing them pays only the larger.'
    },
    {
      wrong: 'A clock takes $6$ seconds to strike $4$ o’clock, so each strike takes $1.5$ seconds and $7$ o’clock takes $10.5$ seconds.',
      right: 'Count the gaps: $4$ strikes have $3$ gaps of $2$ seconds; $7$ strikes have $6$ gaps, so $12$ seconds.',
      why: 'The time runs from the first strike to the last, which is one fewer gap than strikes (like fence posts and panels).'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'On an island of knights (who always tell the truth) and knaves (who always lie), Eli says: “Fay and I are both knaves.” What are Eli and Fay?',
      answer: {type: 'mcq', choices: ['Eli is a knave and Fay is a knight', 'Eli is a knight and Fay is a knave', 'Both are knights', 'Both are knaves'], correct: 0,
        why: {1: 'A knight would be saying that he himself is a knave, which is a lie.',
          2: 'If Eli were a knight his statement would be true, so he would be a knave.',
          3: 'Then Eli’s statement would be true, but knaves never say anything true.'}},
      hint: 'Could a knight say this?',
      solution: ['A knight cannot say it, because it would make him a knave. So Eli is a knave.', 'Then the statement is false: they are not both knaves.', 'Eli is a knave, so Fay must be a knight.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'A prize is in one of three boxes. Box $1$ is labelled “The prize is in this box.” Box $2$ is labelled “The prize is not in this box.” Box $3$ is labelled “The prize is not in box $1$.” Exactly one label is true. Which box holds the prize?',
      answer: {type: 'number', value: 2},
      hint: 'Try each box in turn and count the true labels.',
      solution: ['Prize in box $1$: labels $1$ and $2$ are true. That is two true labels. ✗', 'Prize in box $2$: label $1$ false, label $2$ false, label $3$ true. Exactly one. ✓', 'Prize in box $3$: labels $2$ and $3$ are true. ✗ So the prize is in box $2$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Nine coins look the same, but one is a fake that is heavier than the others. What is the smallest number of weighings on a balance scale (with no weights) that is certain to find the fake?',
      answer: {type: 'number', value: 2},
      hint: 'Each weighing has three possible results.',
      solution: ['Put $3$ coins on each pan and $3$ aside. The heavier pan, or the aside group if they balance, holds the fake.', 'Then weigh $1$ coin against $1$ of those three in the same way.', 'One weighing has only $3$ results, too few for $9$ coins, so the answer is $2$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A clock takes $6$ seconds to strike $4$ o’clock (four evenly spaced strikes, timed from the first to the last). How many seconds does it take to strike $7$ o’clock?',
      answer: {type: 'number', value: 12},
      hint: 'How many gaps are there between $4$ strikes?',
      solution: ['Four strikes have $3$ gaps, so each gap lasts $6 \\div 3 = 2$ seconds.', 'Seven strikes have $6$ gaps.', 'So $7$ o’clock takes $6 \\times 2 = 12$ seconds.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Amy is taller than Ben. Cal is shorter than Ben. Dee is taller than Amy. Who is the second tallest?',
      answer: {type: 'mcq', choices: ['Amy', 'Ben', 'Cal', 'Dee'], correct: 0,
        why: {1: 'Amy and Dee are both taller than Ben.', 2: 'Cal is shorter than Ben, so Cal is the shortest.', 3: 'Dee is taller than Amy, who is taller than everyone else: Dee is the tallest.'}},
      hint: 'Put all four in one chain from tallest to shortest.',
      solution: ['Dee is taller than Amy, Amy than Ben, and Ben than Cal.', 'So the order is Dee, Amy, Ben, Cal.', 'The second tallest is Amy.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'In a year that is not a leap year, $1$ January is a Monday. On which day of the week is $31$ December?',
      answer: {type: 'mcq', choices: ['Monday', 'Tuesday', 'Sunday', 'Saturday'], correct: 0,
        why: {1: 'Tuesday is $1$ January of the next year: $365$ days on, not $364$.', 2: 'Sunday would be $363$ days after $1$ January, which is $30$ December.', 3: 'That is two days too early.'}},
      hint: '$31$ December is $364$ days after $1$ January.',
      solution: ['$31$ December is day $365$, which is $364$ days after $1$ January.', '$364 = 52 \\times 7$, a whole number of weeks.', 'So $31$ December is a Monday too.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Three islanders, each a knight or a knave, speak. Gus: “Hana is a knave.” Hana: “Ivo is a knave.” Ivo: “Gus and Hana are both knaves.” How many of them are knights?',
      answer: {type: 'number', value: 1},
      hint: 'Ivo’s claim is a good place to start: could it be true?',
      solution: ['If Ivo were a knight, Gus and Hana would both be knaves; but then Gus’s claim “Hana is a knave” would be true. ✗ So Ivo is a knave.', 'Ivo is a knave, so Hana’s claim is true and Hana is a knight. Then Gus’s claim is false, so Gus is a knave.', 'Check Ivo: “both knaves” is false since Hana is a knight. ✓ Exactly one knight.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'A list has eight statements. For each $k$ from $1$ to $8$, statement $k$ says: “At least $k$ of the statements in this list are false.” How many of the statements are true?',
      answer: {type: 'number', value: 4},
      hint: 'Suppose exactly $f$ statements are false. Which ones are true?',
      solution: ['If exactly $f$ are false, statement $k$ is true exactly when $k \\le f$, so statements $1$ to $f$ are the true ones: $f$ true statements.', 'Then $f$ true and $f$ false make $8$ in total, so $f = 4$.', 'So $4$ statements are true (statements $1$ to $4$).']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'One of Ann, Ben, Cat and Dan ate the cake. Ann says: “Cat did it.” Ben says: “It wasn’t me.” Cat says: “Dan did it.” Dan says: “Cat is lying.” Exactly one of them is telling the truth. Who ate the cake?',
      answer: {type: 'mcq', choices: ['Ben', 'Ann', 'Cat', 'Dan'], correct: 0,
        why: {1: 'If Ann did it, Ben and Dan would both be telling the truth.', 2: 'If Cat did it, Ann, Ben and Dan would all be telling the truth.', 3: 'If Dan did it, Ben and Cat would both be telling the truth.'}},
      hint: 'Cat and Dan contradict each other, so exactly one of them tells the truth.',
      solution: ['Dan says Cat is lying, so exactly one of Cat and Dan is truthful. That uses up the one true statement.', 'So Ann and Ben are both lying. Ben lying means Ben did it.', 'Check: Ann false, Ben false, Cat false, Dan true. Exactly one truth. ✓']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'One of $100$ coins is a fake that is slightly lighter than the rest. What is the smallest number of weighings on a balance scale that is certain to find it?',
      answer: {type: 'number', value: 5},
      hint: 'Each weighing has three outcomes. Compare $100$ with powers of $3$.',
      solution: ['Split the suspects into three nearly equal groups each time: $100 \\to 34 \\to 12 \\to 4 \\to 2 \\to 1$ takes $5$ weighings.', 'Four weighings give at most $3^4 = 81$ different results, fewer than the $100$ possible answers.', 'So $5$ is the minimum.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'There are $10$ bags of coins. Real coins weigh $10$ g; one bag is full of fakes weighing $11$ g each. You take $1$ coin from bag $1$, $2$ coins from bag $2$, …, $10$ coins from bag $10$, and weigh them together on a kitchen scale. The total is $553$ g. Which bag holds the fakes?',
      answer: {type: 'number', value: 3},
      hint: 'How much would the coins weigh if all were real?',
      solution: ['There are $1 + 2 + \\dots + 10 = 55$ coins, weighing $550$ g if all are real.', 'Each fake adds $1$ g, and bag $k$ contributed $k$ coins, so the excess in grams is the bag number.', 'The excess is $553 - 550 = 3$, so bag $3$ holds the fakes.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'A month has $31$ days and contains exactly four Mondays and exactly four Fridays. On which day of the week does the month begin?',
      answer: {type: 'mcq', choices: ['Tuesday', 'Monday', 'Wednesday', 'Saturday'], correct: 0,
        why: {1: 'Then days $1$, $8$, $15$, $22$, $29$ are all Mondays: five Mondays.', 2: 'Then days $1, 2, 3$ are Wednesday, Thursday, Friday, giving five Fridays.', 3: 'Then days $1, 2, 3$ are Saturday, Sunday, Monday, giving five Mondays.'}},
      hint: '$31$ days is $4$ weeks and $3$ days. Which weekdays occur five times?',
      solution: ['$31 = 28 + 3$, so the weekdays of days $1, 2, 3$ occur five times and the rest four times.', 'So days $1, 2, 3$ must avoid Monday and Friday: three consecutive weekdays with neither.', 'Only Tuesday, Wednesday, Thursday works, so the month begins on a Tuesday.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'Five swimmers, Pia, Quin, Rob, Sam and Tess, finish a race with no ties. Sam beat Quin, and Quin beat Tess. Pia finished directly ahead of Rob. Rob was not last and Pia was not first. Quin and Rob finished next to each other. In which position did Quin finish?',
      answer: {type: 'number', value: 4},
      hint: 'Pia and Rob form a block. Where can the block go if it is neither at the very start nor at the very end?',
      solution: ['The block “Pia, Rob” cannot start first (Pia not first) or end last (Rob not last), so it is in places $2$–$3$ or $3$–$4$.', 'If it is in $3$–$4$, Sam, Quin, Tess fill places $1, 2, 5$ in that order, and Quin (2nd) is not next to Rob (4th). ✗', 'So Pia and Rob are $2$nd and $3$rd, and Sam, Quin, Tess are $1$st, $4$th, $5$th. Quin is $4$th, next to Rob. ✓']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: 'Four walkers must cross a bridge at night with one torch. At most two can cross at once, the torch must be carried on every crossing, and a pair moves at the slower walker’s pace. They take $2$, $3$, $5$ and $9$ minutes. What is the shortest total time, in minutes?',
      answer: {type: 'number', value: 20},
      hint: 'Compare “fastest escorts everyone” with “the two slowest cross together”.',
      solution: ['Fastest escorts: $9 + 2 + 5 + 2 + 3 = 21$.', 'Slowest pair together: $\\{2, 3\\}$ over ($3$), $2$ back ($2$), $\\{5, 9\\}$ over ($9$), $3$ back ($3$), $\\{2, 3\\}$ over ($3$): $20$.', 'Checking every schedule confirms nothing is faster, so the answer is $20$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Twelve islanders sit around a round table. Each one says: “Both of my neighbours are knaves.” What is the smallest possible number of knights at the table?',
      answer: {type: 'number', value: 4},
      hint: 'A knave’s claim is false, so every knave sits next to at least one knight.',
      solution: ['Every knave has a knight beside them, and each knight has only two neighbours. So the knights together with their neighbours cover all $12$ seats: $3 \\times (\\text{knights}) \\ge 12$.', 'So there are at least $4$ knights.', 'Four is possible: $K\\,N\\,N\\,K\\,N\\,N\\,K\\,N\\,N\\,K\\,N\\,N$. Each knight sits between two knaves (true), and each knave sits next to a knight (so their claim is false). ✓']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'A list has $100$ statements. For each $k$ from $1$ to $100$, statement $k$ says: “Exactly $k$ of the statements in this list are false.” Which statement is true? Give its number.',
      answer: {type: 'number', value: 99},
      hint: 'Can two of the statements be true at once? Can none of them be true?',
      solution: ['Two different statements disagree about the number of false ones, so at most one is true.', 'If none were true, all $100$ would be false and statement $100$ would be true. ✗ So exactly one is true and $99$ are false.', 'That makes statement $99$ the true one.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Five hikers must cross a rope bridge at night with one lamp. At most two can be on the bridge at once, the lamp must be carried on every crossing, and a pair moves at the slower hiker’s pace. Their times are $1$, $2$, $4$, $6$ and $9$ minutes. What is the shortest total time, in minutes?',
      answer: {type: 'number', value: 21},
      hint: 'Get the two slowest over together using the two fastest, then deal with the remaining three.',
      solution: ['First move the two slowest: $\\{1, 2\\}$ over ($2$), $1$ back ($1$), $\\{6, 9\\}$ over ($9$), $2$ back ($2$). That is $14$ minutes, leaving $1$, $2$, $4$ on the start side.', 'Then $\\{1, 4\\}$ over ($4$), $1$ back ($1$), $\\{1, 2\\}$ over ($2$): $7$ more, $21$ in all.', 'A search through every possible schedule shows that no plan takes less than $21$ minutes.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'Ana, Ben and Cleo are each a knight or a knave. Ana says: “Ben and Cleo are the same type.” You ask Cleo: “Are Ana and Ben the same type?” What does Cleo answer?',
      answer: {type: 'mcq', choices: ['Yes', 'No', 'It depends on who the knights are', 'Cleo cannot give an answer'], correct: 0,
        why: {1: 'Try each case consistent with Ana’s statement: Cleo answers “yes” in all four.', 2: 'Check all four consistent cases: the answer is “yes” every time.', 3: 'Every islander can answer a yes/no question about the others.'}},
      hint: 'Ana’s statement leaves four possible cases. Work out Cleo’s answer in each.',
      solution: ['If Ana is a knight, Ben and Cleo match. Both knights: Ana and Ben match, and Cleo truthfully says yes. Both knaves: Ana and Ben differ, and Cleo lies: yes.', 'If Ana is a knave, Ben and Cleo differ. Ben knight, Cleo knave: Ana and Ben differ, Cleo lies: yes. Ben knave, Cleo knight: Ana and Ben match, Cleo says yes.', 'In every case Cleo answers “yes”.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Two islanders: who is the knight?
      id: 'g-two-islanders', level: 1,
      make(r) {
        const T = [
          {t: o => `${o} is a knave.`, f: (K, s, o) => !K[o]},
          {t: o => `${o} is a knight.`, f: (K, s, o) => K[o]},
          {t: () => 'We are both knaves.', f: K => !K[0] && !K[1]},
          {t: () => 'We are both knights.', f: K => K[0] && K[1]},
          {t: () => 'At least one of us is a knave.', f: K => !K[0] || !K[1]},
          {t: () => 'We are the same type.', f: K => K[0] === K[1]},
          {t: () => 'We are different types.', f: K => K[0] !== K[1]},
          {t: o => `I am a knight and ${o} is a knave.`, f: (K, s, o) => K[s] && !K[o]}
        ];
        for (let tries = 0; tries < 300; tries++) {
          const [A, B] = r.pickN(NAMES, 2), names = [A, B];
          const speakers = r.chance(0.6) ? [0, 1] : [0];
          const said = speakers.map(s => ({s, tm: r.pick(T)}));
          const says = said.map(({s, tm}) => [s, K => tm.f(K, s, 1 - s)]);
          const sols = consistent(2, says);
          if (sols.length !== 1) continue;
          const K = sols[0];
          const opts = [[true, false], [false, true], [true, true], [false, false]];
          const choices = [`${A} is a knight and ${B} is a knave`, `${A} is a knave and ${B} is a knight`, 'Both are knights', 'Both are knaves'];
          const correct = opts.findIndex(o => o[0] === K[0] && o[1] === K[1]);
          const breaks = W => { const x = said.find(({s, tm}) => tm.f(W, s, 1 - s) !== W[s]); return x; };
          const why = {}, lines = [];
          opts.forEach((W, i) => {
            const x = breaks(W);
            const desc = `${A} ${type(W[0])}, ${B} ${type(W[1])}`;
            if (x) {
              const val = x.tm.f(W, x.s, 1 - x.s);
              if (i !== correct) why[i] = `Then ${names[x.s]}, a ${type(W[x.s])}, would be saying something ${val ? 'true' : 'false'}.`;
              lines.push(`${desc}: ${names[x.s]}’s statement would be ${val ? 'true' : 'false'}, but ${names[x.s]} is a ${type(W[x.s])}. ✗`);
            } else lines.push(`${desc}: every statement matches its speaker. ✓`);
          });
          const speech = said.map(({s, tm}) => `${names[s]} says: “${tm.t(names[1 - s])}”`).join(' ');
          return {calc: false,
            prompt: `On an island of knights (who always tell the truth) and knaves (who always lie), you meet ${A} and ${B}. ${speech} What are they?`,
            answer: {type: 'mcq', choices, correct, why},
            hint: 'There are only four cases. In each, a statement must be true exactly when its speaker is a knight.',
            solution: [...lines, `Only one case survives: ${correct >= 2 ? choices[correct].toLowerCase() : choices[correct]}.`]};
        }
        return {calc: false, prompt: 'Eli says: “We are both knaves,” about himself and Fay. What are Eli and Fay?',
          answer: {type: 'mcq', choices: ['Eli is a knave and Fay is a knight', 'Eli is a knight and Fay is a knave', 'Both are knights', 'Both are knaves'], correct: 0, why: {1: 'A knight cannot call himself a knave.', 2: 'A knight cannot call himself a knave.', 3: 'Then the statement would be true.'}},
          hint: 'Could a knight say this?', solution: ['A knight cannot say it, so Eli is a knave, the statement is false, and Fay is a knight.']};
      }
    },
    {
      // Weighing puzzles: one heavier (or lighter) coin
      id: 'g-weighings', level: 1,
      make(r) {
        const form = r.int(0, 2), heavy = r.chance(0.5), thing = r.pick(['coins', 'pearls', 'gold bars', 'marbles', 'balls']);
        if (form === 2) {
          const k = r.int(2, 6);
          return {calc: false,
            prompt: `Among some identical-looking ${thing}, exactly one is a fake that is ${heavy ? 'heavier' : 'lighter'} than the others. With a balance scale (no weights) you may use it $${k}$ times. What is the largest number of ${thing} for which you can be certain to find the fake?`,
            answer: {type: 'number', value: 3 ** k},
            hint: 'Each weighing has three possible results.',
            solution: [`Each weighing has $3$ results (left ${heavy ? 'heavier' : 'lighter'}, right ${heavy ? 'heavier' : 'lighter'}, balance), so $${k}$ weighings have at most $3^{${k}}$ result patterns, one per possible fake.`,
              `And $3^{${k}}$ is achievable: split into three equal groups, weigh two of them, and keep the group that must hold the fake.`, `So the answer is $3^{${k}} = ${3 ** k}$.`]};
        }
        const n = r.int(4, 2000), k = weighings(n);
        const chain = []; for (let x = n; x > 1; x = Math.ceil(x / 3)) chain.push(x); chain.push(1);
        return {calc: false,
          prompt: `One of $${n}$ identical-looking ${thing} is a fake that is slightly ${heavy ? 'heavier' : 'lighter'}. What is the smallest number of weighings on a balance scale (with no weights) that is certain to find the fake?`,
          answer: {type: 'number', value: k},
          hint: `Each weighing has three results. Compare $${n}$ with powers of $3$.`,
          solution: [`Split the suspects into three nearly equal groups each time (two on the pans, one aside): $${chain.join(' \\to ')}$, which is $${k}$ weighings.`,
            `${k - 1} weighing${k - 1 === 1 ? '' : 's'} give at most $3^{${k - 1}} = ${3 ** (k - 1)}$ result patterns, fewer than the $${n}$ possible fakes.`,
            `So the minimum is $${k}$, the least $k$ with $3^k \\ge ${n}$.`]};
      }
    },
    {
      // Clock strikes, and weekdays in a month
      id: 'g-clocks-calendars', level: 1,
      make(r) {
        if (r.chance(0.5)) {
          const k = r.int(3, 6), gap = r.int(1, 4), m = r.int(7, 12), t = gap * (k - 1);
          return {calc: false,
            prompt: `A clock takes $${t}$ seconds to strike $${k}$ o’clock (${word(k)} evenly spaced strikes, timed from the first to the last). How many seconds does it take to strike $${m}$ o’clock?`,
            answer: {type: 'number', value: gap * (m - 1)},
            hint: `How many gaps are there between $${k}$ strikes?`,
            solution: [`$${k}$ strikes have $${k - 1}$ gaps, so each gap lasts $${t} \\div ${k - 1} = ${gap}$ second${gap === 1 ? '' : 's'}.`,
              `$${m}$ strikes have $${m - 1}$ gaps.`, `So $${m}$ o’clock takes $${m - 1} \\times ${gap} = ${gap * (m - 1)}$ seconds.`]};
        }
        const len = r.pick([28, 29, 30, 31]), d0 = r.int(0, 6), y = r.int(0, 6);
        let count = 0; for (let d = 0; d < len; d++) if ((d0 + d) % 7 === y) count++;
        const extra = len - 28, first = Array.from({length: extra}, (_, i) => DAYS[(d0 + i) % 7]);
        return {calc: false,
          prompt: `A month has $${len}$ days and its first day is a ${DAYS[d0]}. How many ${DAYS[y]}s are in the month?`,
          answer: {type: 'number', value: count},
          hint: '$28$ days is exactly $4$ weeks. Which weekdays get an extra day?',
          solution: [`The first $28$ days are $4$ whole weeks, containing every weekday $4$ times.`,
            extra ? `The remaining $${extra}$ day${extra === 1 ? ' is' : 's are'} ${first.join(', ')} (the same weekdays as days $1$${extra > 1 ? ` to $${extra}$` : ''}).` : 'There are no remaining days.',
            `So there ${count === 1 ? 'is' : 'are'} $${count}$ ${DAYS[y]}s.`]};
      }
    },
    {
      // Three islanders: how many knights?
      id: 'g-three-islanders', level: 2,
      make(r) {
        for (let tries = 0; tries < 500; tries++) {
          const names = r.pickN(NAMES, 3);
          const says = [], texts = [];
          for (let s = 0; s < 3; s++) {
            const [x, y] = [0, 1, 2].filter(i => i !== s), X = names[x], Y = names[y];
            const opts = [
              [`${X} is a knave.`, K => !K[x]], [`${Y} is a knight.`, K => K[y]],
              [`${X} and ${Y} are both knaves.`, K => !K[x] && !K[y]],
              [`${X} and ${Y} are the same type.`, K => K[x] === K[y]],
              [`Exactly one of ${X} and ${Y} is a knight.`, K => K[x] !== K[y]],
              ['Exactly one of us three is a knight.', K => K.filter(Boolean).length === 1],
              ['Exactly two of us three are knights.', K => K.filter(Boolean).length === 2],
              [`At least one of ${X} and ${Y} is a knave.`, K => !K[x] || !K[y]]
            ];
            const [tx, f] = r.pick(opts);
            says.push([s, f]); texts.push(`${names[s]}: “${tx}”`);
          }
          const sols = consistent(3, says);
          if (sols.length !== 1) continue;
          const K = sols[0], knights = K.filter(Boolean).length, askKnaves = r.chance(0.3);
          const others = [];
          for (let m = 0; m < 8; m++) {
            const W = [0, 1, 2].map(i => !!((m >> i) & 1));
            if (W.every((w, i) => w === K[i])) continue;
            const b = says.find(([s, f]) => f(W) !== W[s]);
            others.push(`$${W.map(KN).join('')}$ (${names[b[0]]})`);
          }
          return {calc: false,
            prompt: `Three islanders, each a knight (always truthful) or a knave (always lying), speak. ${texts.join(' ')} How many of them are ${askKnaves ? 'knaves' : 'knights'}?`,
            answer: {type: 'number', value: askKnaves ? 3 - knights : knights},
            hint: 'There are $8$ cases. Pick one person, suppose they are a knight, follow the consequences, then try knave.',
            solution: [`Write $K$ for knight and $N$ for knave, in the order ${names.join(', ')}. The case $${K.map(KN).join('')}$ works: ${says.map(([s, f]) => `${names[s]}’s claim is ${f(K) ? 'true' : 'false'} and ${names[s]} is a ${type(K[s])}`).join('; ')}.`,
              `Every other case makes some knight say something false or some knave say something true; the first broken statement in each is: ${others.join(', ')}.`,
              `So there ${(askKnaves ? 3 - knights : knights) === 1 ? 'is' : 'are'} exactly $${askKnaves ? 3 - knights : knights}$ ${askKnaves ? 'knave' : 'knight'}${(askKnaves ? 3 - knights : knights) === 1 ? '' : 's'}.`]};
        }
        return {calc: false, prompt: 'Gus: “Hana is a knave.” Hana: “Ivo is a knave.” Ivo: “Gus and Hana are both knaves.” How many knights are there?',
          answer: {type: 'number', value: 1}, hint: 'Start with Ivo.', solution: ['Ivo must be a knave, so Hana is a knight and Gus a knave: one knight.']};
      }
    },
    {
      // Self-referential lists of statements
      id: 'g-statement-lists', level: 2,
      make(r) {
        const form = r.int(0, 2);
        if (form === 0) {
          const n = r.int(4, 30), askWhich = r.chance(0.7);
          return {calc: false,
            prompt: `A list has $${n}$ statements. For each $k$ from $1$ to $${n}$, statement $k$ says: “Exactly $k$ of the statements in this list are false.” ${askWhich ? 'Which statement is true? Give its number.' : 'How many of the statements are false?'}`,
            answer: {type: 'number', value: n - 1},
            hint: 'Can two of the statements be true together? Can none of them be true?',
            solution: ['Two different statements disagree about the number of false statements, so at most one is true.',
              `If none were true, all $${n}$ would be false, and statement $${n}$ would be true. ✗ So exactly one is true and $${n - 1}$ are false.`,
              askWhich ? `The true statement is the one saying “exactly $${n - 1}$ are false”: statement $${n - 1}$.` : `So $${n - 1}$ statements are false (all but statement $${n - 1}$).`]};
        }
        if (form === 1) {
          const n = 2 * r.int(2, 15);
          return {calc: false,
            prompt: `A list has $${n}$ statements. For each $k$ from $1$ to $${n}$, statement $k$ says: “At least $k$ of the statements in this list are false.” How many of the statements are true?`,
            answer: {type: 'number', value: n / 2},
            hint: 'Suppose exactly $f$ statements are false. Which statements are then true?',
            solution: ['If exactly $f$ are false, statement $k$ is true exactly when $k \\le f$, so the true statements are $1$ to $f$: there are $f$ of them.',
              `So $f$ are true and $f$ are false, and $2f = ${n}$.`, `Hence $${n / 2}$ statements are true (statements $1$ to $${n / 2}$).`]};
        }
        const n = 2 * r.int(2, 15) + 1;
        return {calc: false,
          prompt: `A list has $${n}$ statements. For each $k$ from $1$ to $${n}$, statement $k$ says: “At most $k$ of the statements in this list are true.” How many of the statements are true?`,
          answer: {type: 'number', value: (n + 1) / 2},
          hint: 'Suppose exactly $t$ statements are true. Which statements are then true?',
          solution: ['If exactly $t$ are true, statement $k$ is true exactly when $t \\le k$, so the true statements are $t, t + 1, \\dots$ up to the last one.',
            `That is $${n} - t + 1$ statements, which must equal $t$: $2t = ${n + 1}$.`, `So $t = ${(n + 1) / 2}$ statements are true.`]};
      }
    },
    {
      // Ordering puzzle: clues chosen at random until exactly one order fits
      id: 'g-race-order', level: 2,
      make(r) {
        const sport = r.pick([['runners', 'race', 'finished'], ['swimmers', 'race', 'finished'], ['cyclists', 'race', 'finished'], ['rowers', 'race', 'finished']]);
        for (let tries = 0; tries < 200; tries++) {
          const n = r.int(4, 5), names = r.pickN(NAMES, n), hidden = r.shuffle(names);
          const P = (p, x) => p.indexOf(x);
          const cands = [];
          for (const x of names) for (const y of names) {
            if (x === y) continue;
            if (P(hidden, x) < P(hidden, y)) cands.push({t: `${x} beat ${y}.`, f: p => P(p, x) < P(p, y)});
            if (P(hidden, x) + 1 === P(hidden, y)) cands.push({t: `${x} ${sport[2]} directly ahead of ${y}.`, f: p => P(p, x) + 1 === P(p, y)});
            if (x < y && Math.abs(P(hidden, x) - P(hidden, y)) === 1) cands.push({t: `${x} and ${y} ${sport[2]} next to each other.`, f: p => Math.abs(P(p, x) - P(p, y)) === 1});
            if (x < y && Math.abs(P(hidden, x) - P(hidden, y)) === 2) cands.push({t: `Exactly one other competitor finished between ${x} and ${y}.`, f: p => Math.abs(P(p, x) - P(p, y)) === 2});
          }
          for (const x of names) {
            if (P(hidden, x) !== 0) cands.push({t: `${x} was not first.`, f: p => P(p, x) !== 0});
            if (P(hidden, x) !== n - 1) cands.push({t: `${x} was not last.`, f: p => P(p, x) !== n - 1});
          }
          const all = perms(names);
          let clues = [], live = all;
          for (const c of r.shuffle(cands)) {
            const next = live.filter(c.f);
            if (next.length < live.length) { clues.push(c); live = next; }
            if (live.length === 1) break;
          }
          if (live.length !== 1) continue;
          // drop clues that are not needed
          for (let i = clues.length - 1; i >= 0; i--) {
            const rest = clues.filter((_, j) => j !== i);
            if (all.filter(p => rest.every(c => c.f(p))).length === 1) clues = rest;
          }
          if (clues.length < 3 || clues.length > 6) continue;
          const who = r.pick(names), pos = P(hidden, who) + 1;
          return {calc: false,
            prompt: `${word(n).charAt(0).toUpperCase() + word(n).slice(1)} ${sport[0]}, ${names.slice(0, -1).join(', ')} and ${names[n - 1]}, take part in a ${sport[1]} with no ties. ${clues.map(c => c.t).join(' ')} In which position did ${who} finish?`,
            answer: {type: 'number', value: pos},
            hint: 'Start with the most restrictive clues (“directly ahead”, “next to each other”), then place the others around them.',
            solution: ['Write the order as a row of places and try the possible positions for the most restricted competitors first, crossing out any arrangement that breaks a clue.',
              `Exactly one order survives: ${hidden.join(', ')}. Check: ${clues.map(c => c.t.replace(/\.$/, '').replace(/^Exactly/, 'exactly')).join('; ')}. ✓`,
              `So ${who} finished ${ordinal(pos)}.`]};
        }
        return {calc: false, prompt: 'Al, Bea, Cy, Dot and Eve run a race with no ties. Cy beat Bea and Bea beat Eve. Al finished directly behind Eve. Dot was neither first nor last, and Dot beat Bea. In which position did Bea finish?',
          answer: {type: 'number', value: 3}, hint: 'Count who must be ahead of Bea and who must be behind.', solution: ['Cy and Dot are ahead of Bea; Eve and Al are behind. So Bea is third.']};
      }
    },
    {
      // One bag of fakes found with a single weighing on a kitchen scale
      id: 'g-fake-bag', level: 2,
      make(r) {
        const m = r.int(5, 12), w = r.pick([5, 10, 20]), d = r.pick([1, 2]), heavy = r.chance(0.6), b = r.int(1, m);
        const coins = m * (m + 1) / 2, total = w * coins + (heavy ? 1 : -1) * d * b;
        return {calc: false,
          prompt: `There are $${m}$ bags of coins. Real coins weigh $${w}$ g; one bag is full of fakes that each weigh $${heavy ? w + d : w - d}$ g. You take $1$ coin from bag $1$, $2$ coins from bag $2$, and so on up to $${m}$ coins from bag $${m}$, and weigh them all together on a kitchen scale. The total is $${total}$ g. Which bag holds the fakes?`,
          answer: {type: 'number', value: b},
          hint: 'What would the coins weigh if they were all real?',
          solution: [`There are $1 + 2 + \\dots + ${m} = ${coins}$ coins, which would weigh $${w * coins}$ g if all were real.`,
            `Each fake is $${d}$ g ${heavy ? 'too heavy' : 'too light'}, and bag $k$ gave $k$ coins, so the difference is $${d === 1 ? '' : d}k$ grams.`,
            `The difference is $${Math.abs(total - w * coins)}$ g $= ${d} \\times ${b}$, so the fakes are in bag $${b}$.`]};
      }
    },
    {
      // Bridge and torch with four walkers (answer by exhaustive search)
      id: 'g-bridge-torch', level: 3,
      make(r) {
        const ts = r.pickN([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20], 4).sort((x, y) => x - y);
        const [a, b, c, d] = ts, best = crossTime(ts), esc = 2 * a + b + c + d, pair = a + 3 * b + d;
        const story = r.pick([['walkers', 'a bridge', 'torch'], ['hikers', 'a rope bridge', 'lamp'], ['friends', 'a tunnel', 'torch']]);
        return {calc: false,
          prompt: `Four ${story[0]} must cross ${story[1]} at night with one ${story[2]}. At most two can cross at once, the ${story[2]} must be carried on every crossing, and a pair moves at the slower one’s pace. They take $${a}$, $${b}$, $${c}$ and $${d}$ minutes. What is the shortest total time, in minutes?`,
          answer: {type: 'number', value: best},
          hint: 'Compare letting the fastest escort everyone with sending the two slowest across together.',
          solution: [`Fastest escorts everyone: $${d} + ${a} + ${c} + ${a} + ${b} = ${esc}$.`,
            `Two slowest together: $\\{${a}, ${b}\\}$ over, $${a}$ back, $\\{${c}, ${d}\\}$ over, $${b}$ back, $\\{${a}, ${b}\\}$ over: $${b} + ${a} + ${d} + ${b} + ${b} = ${pair}$.`,
            `Checking every possible schedule confirms that the better of these is optimal, so the answer is $${best}$.`]};
      }
    },
    {
      // Round-table knights and knaves: smallest or largest number of knights
      id: 'g-round-table', level: 3,
      make(r) {
        const n = r.int(6, 14), fam = r.int(0, 1), askMax = r.chance(0.5);
        const claim = fam === 0 ? (L, R) => !L && !R : (L, R) => !L || !R;
        const quote = fam === 0 ? 'Both of my neighbours are knaves.' : 'At least one of my neighbours is a knave.';
        const {min, max, examples} = circleCounts(n, claim), ans = askMax ? max : min;
        const why = fam === 0
          ? (askMax ? [`A knight’s claim is true, so no two knights sit together. Around a table of $${n}$ that allows at most $\\lfloor ${n}/2 \\rfloor = ${Math.floor(n / 2)}$ knights.`]
            : ['A knave’s claim is false, so every knave sits next to at least one knight.', `Each knight has only two neighbours, so knights and their neighbours cover all seats: $3 \\times (\\text{knights}) \\ge ${n}$, so there are at least $${Math.ceil(n / 3)}$ knights.`])
          : (askMax ? ['A knight’s claim is true, so every knight sits next to a knave; each knave has only two neighbours, so there are at most twice as many knights as knaves.', `So knights $\\le \\tfrac{2}{3} \\times ${n}$, that is at most $${Math.floor(2 * n / 3)}$.`]
            : [`A knave’s claim is false, so both of a knave’s neighbours are knights: no two knaves sit together. So there are at most $\\lfloor ${n}/2 \\rfloor$ knaves and at least $${Math.ceil(n / 2)}$ knights.`]);
        return {calc: false,
          prompt: `Around a round table sit $${n}$ islanders, each a knight (always truthful) or a knave (always lying). Each one says: “${quote}” What is the ${askMax ? 'largest' : 'smallest'} possible number of knights?`,
          answer: {type: 'number', value: ans},
          hint: fam === 0 ? 'A knight sits between two knaves; a knave sits next to at least one knight.' : 'A knave sits between two knights; a knight sits next to at least one knave.',
          solution: [...why, `$${ans}$ is possible: $${examples[ans]}$ round the table ($K$ knight, $N$ knave) satisfies every claim. So the answer is $${ans}$.`]};
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Knights and knaves',
        layout: 'board',
        beats: [
          {say: 'On this island, knights always tell the truth and knaves always lie. Ana says: Ben is a knave. Ben says: Ana and I are the same type.',
            do: [{title: 'Test every case'}, {text: 'Ana: “Ben is a knave.”'}, {text: 'Ben: “Ana and I are the same type.”'}]},
          {say: 'A statement is true exactly when its speaker is a knight. Suppose Ana is a knight. Then Ben is a knave, so his claim is false: they are different types. And they are. This case works.',
            do: [{math: '\\text{Ana } K \\Rightarrow \\text{Ben } N \\Rightarrow \\text{different} \\;\\checkmark', id: 'a'}]},
          {say: 'Now suppose Ana is a knave. Then Ben is a knight, so they must be the same type. But they are not. Contradiction.',
            do: [{math: '\\text{Ana } N \\Rightarrow \\text{Ben } K \\Rightarrow \\text{same?} \\;\\times', id: 'b'}]},
          {say: 'Lay out all four cases in a table. Exactly one survives: Ana is the knight and Ben is the knave.',
            do: [{clear: 'board'}, {table: [['Ana', 'Ben', 'ok?'], ['$K$', '$K$', '$\\times$'], ['$K$', '$N$', '$\\checkmark$'], ['$N$', '$K$', '$\\times$'], ['$N$', '$N$', '$\\times$']]}]},
          {say: 'The checking matters. An answer is certain only when every other case has failed.',
            do: [{text: 'One survivor means a definite answer.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Things nobody can say',
        layout: 'board',
        beats: [
          {say: 'Nobody on the island can say: I am a knave. A knight would be lying, and a knave would be telling the truth.',
            do: [{title: 'Unsayable statements'}, {math: '\\text{“I am a knave”}: \\text{ impossible}', id: 'a'}]},
          {say: 'Cleo says: I am a knave, or Dev is a knight. If Cleo were a knave, the first part would be true, so the whole claim would be true. Impossible.',
            do: [{text: 'Cleo: “I am a knave, or Dev is a knight.”'}]},
          {say: 'So Cleo is a knight, her claim is true, and since she is not a knave, Dev must be a knight.',
            do: [{math: '\\text{Cleo } K \\Rightarrow \\text{Dev } K', id: 'b'}, {box: 'b'}]},
          {say: 'Negate with care. The opposite of: we are both knights, is: at least one of us is a knave. It is not: we are both knaves.',
            do: [{clear: 'board'}, {math: '\\text{not (both } K) = \\text{at least one } N', id: 'c'}]},
          {say: 'Your turn. Eli says: Fay and I are both knaves. What are Eli and Fay?',
            do: [{try: 'Eli: “Fay and I are both knaves.” Who is what?', seconds: 7}]},
          {say: 'A knight cannot say it, so Eli is a knave. His claim is false, so they are not both knaves: Fay is a knight.',
            do: [{answer: 'Eli is a knave, Fay is a knight'}]}
        ]
      },
      {
        chapter: 'Statements that count',
        layout: 'board',
        beats: [
          {say: 'A list has ten statements. Statement number k says: exactly k of these statements are false. Which one is true?',
            do: [{title: 'Counting true statements'}, {math: 'S_k: \\text{ exactly } k \\text{ of these are false}', id: 'a'}]},
          {say: 'Two different statements disagree about the count, so they cannot both be true. At most one is true.',
            do: [{math: '\\#\\text{true} \\le 1', id: 'b'}]},
          {say: 'If none were true, all ten would be false. But that is what statement ten says, so it would be true. Contradiction.',
            do: [{math: '\\#\\text{true} = 0 \\Rightarrow S_{10} \\text{ true} \\;\\times', id: 'c'}]},
          {say: 'So exactly one statement is true and nine are false. The true one is statement nine.',
            do: [{math: 'S_9 \\text{ is true}', id: 'd'}, {box: 'd'}]}
        ]
      },
      {
        chapter: 'Ordering puzzles',
        layout: 'split',
        figure: {view: [0, 10, 0, 3.6], equal: true},
        beats: [
          {say: 'Five runners finish a race. Cy beat Bea. Bea beat Eve. Al came straight after Eve. Dot was not first or last, and Dot beat Bea. Where did Bea finish?',
            do: [{title: 'Who came where?'}, {draw: [...PLACE_X.map((x, i) => place(i, '', `p${i}`, 'muted')), ...PLACE_X.map((x, i) => ({label: [x + 0.8, 2.95], text: `$${i + 1}$`, color: 'muted'}))]},
              {list: ['$C \\to B$, $\\; B \\to E$', '$E$ then $A$ straight after', '$D \\to B$; $D$ not first or last']}]},
          {say: 'Count. Cy and Dot must be ahead of Bea. Eve and Al must be behind her. Two ahead and two behind: Bea is third.',
            do: [{fade: 'p2'}, {draw: place(2, '$B$', 'q2', 'yellow')}, {math: '\\{C, D\\} \\to B \\to \\{E, A\\}', id: 'a'}]},
          {say: 'Dot is not first, so Cy is first and Dot second. Eve and Al take fourth and fifth, in that order.',
            do: [{fade: 'p0'}, {fade: 'p1'}, {fade: 'p3'}, {fade: 'p4'}, {draw: [place(0, '$C$', 'q0', 'green'), place(1, '$D$', 'q1', 'green'), place(3, '$E$', 'q3', 'green'), place(4, '$A$', 'q4', 'green')]}]},
          {say: 'Finally, check every clue against the order Cy, Dot, Bea, Eve, Al. They all hold, so the answer is third.',
            do: [{math: 'C, \\; D, \\; B, \\; E, \\; A', id: 'b'}, {box: 'b'}]}
        ]
      },
      {
        chapter: 'Weighing puzzles',
        layout: 'split',
        figure: {view: [0, 10, -1.4, 3.4], equal: true},
        beats: [
          {say: 'Nine coins look alike, but one fake is heavier. With a balance scale and no weights, how few weighings are sure to find it?',
            do: [{title: 'Three outcomes'}, {draw: BALANCE}]},
          {say: 'A weighing has three outcomes: left heavier, right heavier, or balanced. So use all three. Put three coins on each pan and keep three aside.',
            do: [{draw: [...coinsAt(0.85, 1.45, 'yellow', ['l1', 'l2', 'l3']), ...coinsAt(7.65, 1.45, 'yellow', ['r1', 'r2', 'r3']), ...coinsAt(4.25, -0.8, 'muted', ['o1', 'o2', 'o3'])]},
              {math: '9 = 3 + 3 + 3', id: 'a'}]},
          {say: 'Whatever happens, the fake is in a known group of three. Weigh one of them against another: again three outcomes. Two weighings.',
            do: [{math: '9 \\to 3 \\to 1', id: 'b'}, {box: 'b'}]},
          {say: 'And one weighing cannot be enough, because it has only three outcomes for nine suspects. In general, k weighings handle up to three to the k coins.',
            do: [{math: 'k \\text{ weighings: up to } 3^k \\text{ coins}', id: 'c'}]},
          {say: 'Your turn. What is the fewest number of weighings that is sure to find one heavy fake among 100 coins?',
            do: [{clear: 'board'}, {try: 'One heavy fake among $100$ coins: fewest weighings?', seconds: 7}]},
          {say: 'Three to the four is 81, which is too few. Three to the five is 243. So five weighings.',
            do: [{answer: '$81 < 100 \\le 243$, so $5$ weighings'}]}
        ]
      },
      {
        chapter: 'Crossing puzzles',
        layout: 'board',
        beats: [
          {say: 'Four friends must cross a bridge at night with one torch. At most two cross at a time, at the slower one’s speed. Their times are 1, 3, 6 and 8 minutes.',
            do: [{title: 'Bridge and torch'}, {math: '\\text{times: } 1, \\; 3, \\; 6, \\; 8', id: 'a'}]},
          {say: 'Plan one: the fastest friend walks everyone across and brings the torch back. Eight, plus one, plus six, plus one, plus three: 19 minutes.',
            do: [{math: '8 + 1 + 6 + 1 + 3 = 19', id: 'b'}]},
          {say: 'Plan two: let the two slowest cross together. One and three cross, one returns, six and eight cross, three returns, one and three cross.',
            do: [{math: '\\{1, 3\\} \\to, \\; 1 \\leftarrow, \\; \\{6, 8\\} \\to, \\; 3 \\leftarrow, \\; \\{1, 3\\} \\to', id: 'c'}]},
          {say: 'That is three, plus one, plus eight, plus three, plus three: 18 minutes. Pairing the slowest means paying for the eight but not the six.',
            do: [{math: '3 + 1 + 8 + 3 + 3 = 18', id: 'd'}, {box: 'd'}]}
        ]
      },
      {
        chapter: 'Clocks and calendars',
        layout: 'board',
        beats: [
          {say: 'A clock takes six seconds to strike four. Four strikes have only three gaps, so each gap is two seconds. Seven strikes have six gaps: twelve seconds.',
            do: [{title: 'Count the gaps'}, {math: '4 \\text{ strikes} = 3 \\text{ gaps}, \\quad 7 \\text{ strikes} = 6 \\text{ gaps} = 12 \\text{ s}', id: 'a'}]},
          {say: 'A year of 365 days is 52 weeks and one day. So each date moves on by one weekday each year, or two when a leap day is crossed.',
            do: [{math: '365 = 52 \\times 7 + 1', id: 'b'}]},
          {say: 'A 31 day month with exactly four Mondays and four Fridays. Its first three days are the weekdays that occur five times, so they must avoid Monday and Friday. Only Tuesday, Wednesday, Thursday works.',
            do: [{math: '31 = 28 + 3 \\;\\Rightarrow\\; \\text{starts on Tuesday}', id: 'c'}, {box: 'c'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. List every case, test each against every clue, and make sure exactly one survives.',
            do: [{title: 'Recap'}, {list: ['Test every case', 'Exactly one survivor']}]},
          {say: 'A statement is true exactly when its speaker is a knight. Nobody can say I am a knave, and the opposite of both is at least one.',
            do: [{list: ['True $\\iff$ knight', 'not (both) = at least one not']}]},
          {say: 'A balance has three outcomes, so k weighings handle three to the k coins. For crossings, try sending the two slowest together. Now try the practice questions.',
            do: [{list: ['$3^k$ coins in $k$ weighings', 'Slowest two cross together']}, {text: 'Next: the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
