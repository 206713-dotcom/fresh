// Investigating patterns (0607 AO2: recognise patterns, make and justify generalisations, test conjectures):
// Core-level investigations with linear rules (table, constant first difference, nth term), testing a conjecture on a
// new case, counterexamples and justifying a rule from the structure of the pattern. Quadratic nth terms, modelling
// with data and function models belong to later topics (model-check, function-models).
import {tex, plain} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const rule = (d, c) => `${d}n ${c < 0 ? '-' : '+'} ${Math.abs(c)}`;
const rulePlain = (d, c) => plain.poly([d, c], 'n');
const join = list => list.join(', ');

/** Practice-card figure: a row of n matchstick squares (outlines). */
function stickRow(n) {
  const items = [];
  for (let i = 0; i < n; i++) items.push({rect: [[i, 0], 1, 1], color: i === 0 ? 'blue' : 'green'});
  return {view: [-0.5, n + 0.5, -0.5, 1.5], equal: true, items};
}

/** Practice-card figure: a pond (w up, len across) with a one-tile border of single tiles. */
function pondFigure(w, len, labelled = false) {
  const items = [{rect: [[1, 1], len, w], color: 'blue', fill: true}];
  for (let i = 0; i < len + 2; i++) {
    items.push({rect: [[i, 0], 1, 1], color: 'white'}, {rect: [[i, w + 1], 1, 1], color: 'white'});
  }
  for (let j = 1; j <= w; j++) {
    items.push({rect: [[0, j], 1, 1], color: 'white'}, {rect: [[len + 1, j], 1, 1], color: 'white'});
  }
  if (labelled) {
    items.push({label: [(len + 2) / 2, 0], text: '$n$ (across)', anchor: 's', color: 'blue'},
      {label: [0, (w + 2) / 2], text: `$${w}$`, anchor: 'w', color: 'blue'});
    return {view: [-1.2, len + 2.5, -1.1, w + 2.5], equal: true, items};
  }
  return {view: [-0.5, len + 2.5, -0.5, w + 2.5], equal: true, items};
}

// the 16 border tiles around a 3 by 3 pond (video scene 5)
const ringTiles = [];
for (let i = 0; i < 5; i++) ringTiles.push({rect: [[i, 0], 1, 1], color: 'white'}, {rect: [[i, 4], 1, 1], color: 'white'});
for (let j = 1; j <= 3; j++) ringTiles.push({rect: [[0, j], 1, 1], color: 'white'}, {rect: [[4, j], 1, 1], color: 'white'});

const sq = (i, color) => ({rect: [[i, 0], 1, 1], id: `s${i}`, color});

export default {
  id: 'investigation',
  title: 'Investigating patterns',
  unit: 'modelling',
  tier: 'intl-core',
  requires: ['sequences', 'expressions'],
  syllabus: {'0607': ['C2.7']},
  summary: 'Build a table, test a conjecture and justify an investigation rule.',

  learn: {
    intro: 'Investigation questions give you a pattern and ask for a rule that works for every case, such as the number of sticks for 100 squares, without drawing them all. The skill is to find a rule, test it, and say why it must be true.',
    sections: [
      {
        title: 'Make a table and spot the jump',
        body: [
          'Start with small cases and record them **in order** in a table: case number $n$ along the top, the count underneath. A systematic table turns a picture into numbers you can compare.',
          'Now look at the **differences** between neighbouring counts. If the difference is always the same number $d$, the pattern adds $d$ each time, so the rule begins with $dn$. Then test $n = 1$: whatever is missing from $d \\times 1$ to reach the first count is the constant you add.',
          'If the differences are not constant, check the **ratio** too. For $2, 6, 18, 54$ each count is multiplied by $3$, so the pattern is not linear and has no rule of the form $dn + c$.'
        ],
        formula: 'u_n = dn + c, \\quad d = \\text{constant difference}, \\quad c = u_1 - d',
        tip: 'Never write the first count as the constant. For 8, 13, 18 the jump is 5 and the rule is $5n + 3$, not $5n + 8$: test $n = 1$ and you get 13, not 8.'
      },
      {
        title: 'Test your conjecture',
        body: [
          'A rule you find from the first few cases is a **conjecture**: an educated guess. Test it on a case you did **not** use to find it. If the prediction matches the real count, you have more evidence.',
          'But matching cases is never a proof. One case that does not match, a **counterexample**, is enough to disprove a conjecture. For instance, joining points on a circle gives 1, 2, 4, 8, 16 regions, which looks like doubling, but the next count is 31, not 32.'
        ],
        tip: 'Pick a test case that is far from the ones you used, such as $n = 10$, where a wrong rule is more likely to show itself.'
      },
      {
        title: 'Justify with the structure',
        body: [
          'To show a rule works for **every** $n$, explain how the pattern grows. In a row of squares made from sticks, the first square needs 4 sticks and each new square shares a side and adds 3 more. So the total is $4 + 3(n - 1) = 3n + 1$.',
          'In a border pattern, count each part of the picture: for a square pond of side $n$, the top and bottom rows each have $n + 2$ tiles and the two sides have $n$ tiles each, giving $2(n + 2) + 2n = 4n + 4$. A justification names the parts of the picture and adds them up.'
        ],
        formula: '\\text{first case} + (n - 1) \\times \\text{extra each time} = dn + c'
      },
      {
        title: 'Using a rule once you have it',
        body: [
          'A rule lets you predict: substitute $n$ to find a count, or put the count in and solve for $n$. If $3n + 1 = 61$ then $3n = 60$ and $n = 20$. When $n$ comes out as a fraction or a negative number, that count is **not** possible in the pattern.'
        ]
      }
    ],
    keyFacts: [
      {label: 'Linear pattern rule', tex: 'u_n = dn + c, \\; c = u_1 - d'},
      {label: 'Constant difference', tex: 'd = u_{n+1} - u_n'},
      {label: 'First case plus extras', tex: 'u_n = u_1 + d(n - 1)'},
      {label: 'Border of a square pond, side n', tex: '2(n + 2) + 2n = 4n + 4'}
    ]
  },

  examples: [
    {
      title: 'Sticks in a row of squares',
      level: 1,
      question: 'A row of $n$ squares is made from sticks. One square uses 4 sticks, two squares use 7, three use 10 and four use 13. Find the rule for the number of sticks, then use it for 100 squares.',
      steps: [
        {text: 'Record the counts in order so the pattern is visible.', tex: '\\begin{array}{c|cccc} n & 1 & 2 & 3 & 4 \\\\ \\hline \\text{sticks} & 4 & 7 & 10 & 13 \\end{array}'},
        {text: 'The difference is the same every time, so the rule is linear and begins with $3n$.', tex: '+3, \\; +3, \\; +3'},
        {text: 'Test $n = 1$: $3n$ gives 3 but the count is 4, so we must add 1.', tex: '\\text{sticks} = 3n + 1'},
        {text: 'Justify it from the structure: the first square takes 4 sticks, and each further square shares a side and adds 3.', tex: '4 + 3(n - 1) = 3n + 1'},
        {text: 'Substitute $n = 100$.', tex: '3(100) + 1 = 301'}
      ],
      answer: '$3n + 1$; 301 sticks for 100 squares.'
    },
    {
      title: 'Finding which case',
      level: 2,
      question: 'Triangles are made from sticks. One triangle uses 3 sticks, two use 5 and three use 7, because each new triangle shares a side. Find the rule, and find how many triangles can be made with exactly 51 sticks.',
      steps: [
        {text: 'The counts go up by 2 each time, so the rule starts with $2n$. At $n = 1$ we need 3, so add 1.', tex: 'u_n = 2n + 1'},
        {text: 'Test on a new case: four triangles should need 9 sticks. Drawing a fourth triangle adds 2 sticks to 7, giving 9, so the rule works.', tex: '2(4) + 1 = 9 \\checkmark'},
        {text: 'To find the case with 51 sticks, set the rule equal to 51.', tex: '2n + 1 = 51'},
        {text: 'Subtract 1, then divide by 2. A whole number means 51 sticks really is possible.', tex: '2n = 50, \\quad n = 25'}
      ],
      answer: '$2n + 1$; 25 triangles.'
    },
    {
      title: 'A border of tiles',
      level: 3,
      question: 'A square pond measures $n$ tiles by $n$ tiles. A border of single square tiles goes all the way round it. For ponds with $n = 1, 2, 3$ the borders need 8, 12 and 16 tiles. (a) Find a rule for the number of tiles. (b) Show why it works for every $n$. (c) A border uses 100 tiles. Find $n$.',
      steps: [
        {text: 'The counts go up by 4 each time, so start with $4n$. At $n = 1$ we have 4 but need 8, so add 4.', tex: 'T = 4n + 4'},
        {text: 'Justify with the picture. The top row and the bottom row each stretch across the pond and both corners: $n + 2$ tiles each.', tex: '2(n + 2)'},
        {text: 'The left and right sides sit between the corners, so each has $n$ tiles.', tex: '2(n + 2) + 2n = 2n + 4 + 2n = 4n + 4'},
        {text: 'The picture gives the same rule as the table, so we can trust it for all $n$.'},
        {text: 'Set the rule equal to 100 and solve.', tex: '4n + 4 = 100 \\Rightarrow 4n = 96 \\Rightarrow n = 24'}
      ],
      answer: '$4n + 4$; $n = 24$.'
    }
  ],

  mistakes: [
    {
      wrong: '8, 13, 18, ... so the rule is $5n + 8$.',
      right: 'The rule is $5n + 3$. The constant is the first count minus the difference: $8 - 5 = 3$.',
      why: 'Test $n = 1$: $5(1) + 8 = 13$, but the first count is 8. The first term is the value at $n = 1$, not the constant in the rule.'
    },
    {
      wrong: 'The rule fits the first five cases, so it is proved.',
      right: 'A rule fitting cases is only evidence. Justify it from the structure of the pattern, or find a counterexample.',
      why: 'Regions made by joining points on a circle go 1, 2, 4, 8, 16, which looks like doubling. The next count is 31, not 32, so "doubling" was false.'
    },
    {
      wrong: 'I tested the rule on the same cases I used to find it, and it worked.',
      right: 'Test on a new case, ideally further along, such as $n = 10$.',
      why: 'A rule built from a table always fits that table. Only a case you did not use can show whether it really predicts.'
    }
  ],

  questions: [
    {id: 'q1', level: 1, calc: false,
      prompt: 'A pattern has $5, 9, 13, 17, \\ldots$ dots in cases 1, 2, 3, 4. How many dots are in case 5?',
      answer: {type: 'number', value: 21},
      hint: 'Find the difference between neighbouring counts and keep adding it.',
      solution: ['The counts go up by $4$ each time.', '$17 + 4 = 21$ dots.']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'The first four counts in a pattern are $7, 10, 13, 16$. Find the rule for the number of items in case $n$.',
      answer: {type: 'expr', value: '3n+4', vars: ['n']},
      hint: 'The constant difference is the number in front of $n$. Then test $n = 1$.',
      solution: ['The difference is $3$, so the rule starts $3n$.', 'At $n = 1$: $3(1) = 3$, but the count is $7$, so add $4$.', 'Rule: $3n + 4$.']},
    {id: 'q3', level: 1, calc: false, figure: stickRow(3),
      prompt: 'A row of $n$ squares needs $3n + 1$ sticks (3 squares are shown, using 10 sticks). How many sticks are needed for 12 squares?',
      answer: {type: 'number', value: 37},
      hint: 'Substitute $n = 12$ into the rule.',
      solution: ['$3n + 1$ with $n = 12$.', '$3 \\times 12 + 1 = 36 + 1 = 37$ sticks.']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'The counts in a pattern are $6, 11, 16, 21$ for $n = 1, 2, 3, 4$. Which rule fits?',
      answer: {type: 'mcq', choices: ['$5n + 1$', '$5n + 6$', '$6n$', '$n + 5$'], correct: 0,
        why: {1: 'You used the first count as the constant. At $n = 1$ this gives $11$, not $6$.',
          2: 'The difference is $5$, not $6$. At $n = 2$ this rule gives $12$, not $11$.',
          3: 'The difference is $5$, so the number in front of $n$ is $5$, not $1$. This gives $6, 7, 8, 9$.'}},
      hint: 'Find the difference, then test $n = 1$ in each rule.',
      solution: ['The counts increase by $5$, so the rule starts $5n$.', 'At $n = 1$: $5(1) = 5$, but the count is $6$, so add $1$.', 'Rule: $5n + 1$.']},
    {id: 'q5', level: 2, calc: false,
      prompt: 'Case $n$ of a pattern has $3n - 2$ dots. Which case has exactly 100 dots?',
      answer: {type: 'number', value: 34},
      hint: 'Set $3n - 2 = 100$ and solve for $n$.',
      solution: ['$3n - 2 = 100$', '$3n = 102$', '$n = 34$ (case 34).']},
    {id: 'q6', level: 2, calc: false,
      prompt: 'The first triangle in a stick pattern uses 3 sticks. Each new triangle shares exactly one existing side, so it adds 2 sticks. Find an expression for the number of sticks for $n$ triangles.',
      answer: {type: 'expr', value: '2n+1', vars: ['n']},
      hint: 'First triangle, then $n - 1$ more triangles that each add the same number.',
      solution: ['Total $= 3 + 2(n - 1)$.', '$= 3 + 2n - 2 = 2n + 1$.']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'A conjecture says case $n$ contains $n^2 + 2n$ objects. You count 34 objects in case 5. What does this show?',
      answer: {type: 'mcq', choices: ['Case 5 contradicts the conjecture, because it predicts 35.', 'Case 5 confirms the conjecture, because it predicts 34.', 'Case 5 confirms the conjecture, because earlier cases matched.', 'Case 5 is irrelevant, because 5 is odd.'], correct: 0,
        why: {1: 'Substitute: $5^2 + 2(5) = 35$, not 34.',
          2: 'Earlier cases matching does not protect the rule: one failing case disproves it.',
          3: 'Odd numbers are not special here. Every case should obey the rule.'}},
      hint: 'Substitute $n = 5$ into the conjecture and compare with 34.',
      solution: ['$5^2 + 2(5) = 25 + 10 = 35$.', 'The real count is 34, so the conjecture fails: this case is a counterexample.']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'The first four counts in a pattern are $2, 6, 18, 54$. If each count is the same multiple of the one before, what is the count in case 5?',
      answer: {type: 'number', value: 162},
      hint: 'Divide a count by the one before it. This pattern multiplies instead of adding.',
      solution: ['$6 \\div 2 = 3$ and $18 \\div 6 = 3$, so each count is multiplied by $3$.', '$54 \\times 3 = 162$.']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'Case $n$ of a pattern uses $2n + 5$ sticks. Find $n$ when 61 sticks are used.',
      answer: {type: 'number', value: 28},
      hint: 'Put $2n + 5 = 61$ and undo the steps.',
      solution: ['$2n + 5 = 61$', '$2n = 56$', '$n = 28$.']},
    {id: 'q10', level: 2, calc: false, figure: stickRow(3),
      prompt: 'Squares are made in a row from sticks. Three squares are shown and use 10 sticks. Each extra square shares a side and adds 3 sticks. How many sticks are needed for 20 squares?',
      answer: {type: 'number', value: 61},
      hint: 'Start from the 3 squares and count how many more squares there are.',
      solution: ['17 more squares are added, each adding $3$ sticks.', '$10 + 3 \\times 17 = 10 + 51 = 61$ sticks. (Rule: $3n + 1$, and $3 \\times 20 + 1 = 61$.)']},
    {id: 'q11', level: 3, calc: false, figure: pondFigure(3, 3),
      prompt: 'A square pond measures $n$ tiles by $n$ tiles and is surrounded by a border of single tiles (the diagram shows $n = 3$, with 16 border tiles). Find an expression, in terms of $n$, for the number of border tiles.',
      answer: {type: 'expr', value: '4n+4', vars: ['n']},
      hint: 'Count the top and bottom rows together, including the corners, then the two sides.',
      solution: ['Top and bottom rows each have $n + 2$ tiles: $2(n + 2)$.', 'The two sides each have $n$ tiles: $2n$.', 'Total $= 2(n + 2) + 2n = 4n + 4$. Check $n = 3$: $16$.']},
    {id: 'q12', level: 3, calc: false, figure: pondFigure(3, 3),
      prompt: 'A square pond has side $n$ tiles. Its border of single tiles uses $4n + 4$ tiles. A pond has a border of exactly 120 tiles. Find $n$.',
      answer: {type: 'number', value: 29},
      hint: 'Set $4n + 4 = 120$.',
      solution: ['$4n + 4 = 120$', '$4n = 116$', '$n = 29$.']},
    {id: 'q13', level: 3, calc: false,
      prompt: 'Rectangles of dots are made. Case 1 is $1$ by $2$ (2 dots), case 2 is $2$ by $3$ (6 dots), case 3 is $3$ by $4$ (12 dots). Case $n$ is $n$ by $(n + 1)$. Write an expression for the number of dots in case $n$.',
      answer: {type: 'expr', value: 'n^2+n', vars: ['n']},
      hint: 'The number of dots in a rectangle is rows times columns.',
      solution: ['Case $n$ has $n$ rows and $n + 1$ columns.', 'Dots $= n(n + 1) = n^2 + n$.', 'Check case 3: $3 \\times 4 = 12$.']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'A pupil finds the rule $3n + 1$ for a row of squares from the first four cases. Which is the best way to show the rule works for all positive integers $n$?',
      answer: {type: 'mcq', choices: ['Explain that the first square needs 4 sticks and each further square adds 3 sticks.', 'Check that it works for $n = 1$.', 'Check it for $n = 100$ only.', 'Round the first four counts and compare them.'], correct: 0,
        why: {1: 'One case cannot justify a rule for every $n$.',
          2: 'One big case is still a single case: a wrong rule can match it by chance.',
          3: 'Rounding has nothing to do with it; the counts are exact whole numbers.'}},
      hint: 'A justification uses how the pattern grows, not just checking numbers.',
      solution: ['The structure is: first square $4$ sticks, then $3$ more for each further square.', '$4 + 3(n - 1) = 3n + 1$ for every $n$.']},
    {id: 'q15', level: 3, calc: false,
      prompt: 'Pattern A uses $3n + 1$ sticks for case $n$. Pattern B uses $5n - 3$ sticks for case $n$. Find the value of $n$ for which both patterns use the same number of sticks.',
      answer: {type: 'number', value: 2},
      hint: 'Make the two rules equal and solve for $n$.',
      solution: ['$3n + 1 = 5n - 3$', '$4 = 2n$, so $n = 2$.', 'Check: both use $7$ sticks.']},
    {id: 'q16', level: 3, calc: false,
      prompt: 'A pupil says $n^2 + n + 11$ is a prime number for every positive integer $n$. The values for $n = 1, 2, \\ldots, 9$ are $13, 17, 23, 31, 41, 53, 67, 83, 101$, which are all prime. Find the smallest $n$ for which the pupil is wrong.',
      answer: {type: 'number', value: 10},
      hint: 'Keep substituting $n = 10, 11, \\ldots$ until you find a value that is not prime, and check whether it factorises.',
      solution: ['$n = 10$: $100 + 10 + 11 = 121$.', '$121 = 11 \\times 11$, which is not prime.', 'So $n = 10$ is a counterexample, and the smallest one.']}
  ],

  generators: [
    {
      // Find the nth term of a linear pattern from four counts
      id: 'g-nth-term', level: 1,
      make(r) {
        const d = r.int(2, 7), c = r.pick([-3, -2, -1, 1, 2, 3, 4, 5, 6]);
        if (d + c < 1) return this.make(r);
        const t = [1, 2, 3, 4].map(n => d * n + c);
        const noun = r.pick(['tiles', 'dots', 'sticks', 'counters']);
        return {
          level: 1, calc: false,
          prompt: `A pattern of ${noun} uses $${join(t)}$ ${noun} in cases $1, 2, 3, 4$. Find the rule for the number of ${noun} in case $n$.`,
          answer: {type: 'expr', value: rulePlain(d, c), vars: ['n']},
          hint: 'The constant difference is the number in front of $n$. Then test $n = 1$ to find the constant.',
          solution: [`The counts go up by $${d}$ each time, so the rule starts $${d}n$.`, `At $n = 1$: $${d}(1) = ${d}$, but the count is $${t[0]}$, so the constant is $${t[0]} - ${d} = ${c}$.`, `Rule: $${rule(d, c)}$.`]
        };
      }
    },
    {
      // Use a given rule for a case number
      id: 'g-use-rule', level: 1,
      make(r) {
        const d = r.int(2, 7), c = r.pick([-2, -1, 1, 2, 3, 4, 5]), n = r.int(8, 30);
        if (d + c < 1) return this.make(r);
        const what = r.pick(['sticks', 'tiles', 'dots', 'counters']);
        const v = d * n + c;
        return {
          level: 1, calc: false,
          prompt: `Case $n$ of a pattern uses $${rule(d, c)}$ ${what}. How many ${what} are used in case $${n}$?`,
          answer: {type: 'number', value: v},
          hint: `Replace $n$ with $${n}$ and work out $${d} \\times ${n}$ first.`,
          solution: [`$${rule(d, c)}$ with $n = ${n}$.`, `$${d} \\times ${n} ${c < 0 ? '-' : '+'} ${Math.abs(c)} = ${d * n} ${c < 0 ? '-' : '+'} ${Math.abs(c)} = ${v}$ ${what}.`]
        };
      }
    },
    {
      // Rule from "first case and the same extra each time"
      id: 'g-first-extra', level: 2,
      make(r) {
        const d = r.int(2, 6), s = r.int(3, 12);
        if (s <= d) return this.make(r);
        const c = s - d;
        const shape = r.pick(['shape', 'tile', 'frame', 'panel']);
        return {
          level: 2, calc: false,
          prompt: `Identical ${shape}s are joined in a row. The first ${shape} needs $${s}$ sticks and each new ${shape} adds $${d}$ more sticks. Find an expression for the number of sticks for $n$ ${shape}s.`,
          answer: {type: 'expr', value: rulePlain(d, c), vars: ['n']},
          hint: 'The first shape, then $n - 1$ more shapes that each add the same number.',
          solution: [`Total $= ${s} + ${d}(n - 1)$.`, `$= ${s} + ${d}n - ${d}$.`, `$= ${rule(d, c)}$.`]
        };
      }
    },
    {
      // Which case gives a stated count?
      id: 'g-which-case', level: 2,
      make(r) {
        const d = r.int(2, 7), c = r.pick([-3, -2, -1, 1, 2, 3, 4, 5]), k = r.int(6, 40);
        if (d + c < 1) return this.make(r);
        const T = d * k + c;
        const what = r.pick(['sticks', 'tiles', 'dots']);
        return {
          level: 2, calc: false,
          prompt: `Case $n$ of a pattern uses $${rule(d, c)}$ ${what}. Which case uses exactly $${T}$ ${what}?`,
          answer: {type: 'number', value: k},
          hint: `Set $${rule(d, c)} = ${T}$ and undo the steps.`,
          solution: [`$${rule(d, c)} = ${T}$`, `$${d}n = ${T} ${c < 0 ? '+' : '-'} ${Math.abs(c)} = ${T - c}$`, `$n = ${k}$.`]
        };
      }
    },
    {
      // Border of a rectangular pond: rule 2n + 2w + 4, as an expression or a count
      id: 'g-border', level: 3,
      make(r) {
        const w = r.int(1, 4), asExpr = r.chance(0.5);
        const c = 2 * w + 4;
        const base = `A rectangular pond is $${w}$ tile${w === 1 ? '' : 's'} wide (up the page) and $n$ tiles long (across the page). A border of single tiles goes all the way round it. The diagram shows $n = 3$.`;
        const fig = pondFigure(w, 3, true);
        const sol = [`The top and bottom rows each have $n + 2$ tiles: $2(n + 2)$.`, `The two sides each have $${w}$ tile${w === 1 ? '' : 's'}: $${2 * w}$.`, `Total $= 2(n + 2) + ${2 * w} = 2n + ${c}$.`];
        if (asExpr) {
          return {level: 3, calc: false, figure: fig,
            prompt: `${base} Find an expression for the number of border tiles.`,
            answer: {type: 'expr', value: rulePlain(2, c), vars: ['n']},
            hint: 'Count the top and bottom rows including the corners, then the two sides.',
            solution: sol};
        }
        const k = r.int(10, 30), T = 2 * k + c;
        return {level: 3, calc: false, figure: fig,
          prompt: `${base} The border of one pond uses exactly $${T}$ tiles. Find $n$.`,
          answer: {type: 'number', value: k},
          hint: 'First find the rule for the border, then set it equal to the total.',
          solution: [...sol, `$2n + ${c} = ${T}$, so $2n = ${T - c}$ and $n = ${k}$.`]};
      }
    },
    {
      // When do two linear patterns use the same count?
      id: 'g-equal', level: 3,
      make(r) {
        const d2 = r.int(2, 4), e = r.int(1, 3), d1 = d2 + e, c1 = r.int(1, 4), n0 = r.int(3, 9);
        const c2 = c1 + e * n0, v = d1 * n0 + c1;
        return {
          level: 3, calc: false,
          prompt: `Pattern A uses $${rule(d1, c1)}$ sticks for case $n$. Pattern B uses $${rule(d2, c2)}$ sticks for case $n$. Find the value of $n$ for which both patterns use the same number of sticks.`,
          answer: {type: 'number', value: n0},
          hint: 'Make the two rules equal to each other and solve for $n$.',
          solution: [`$${rule(d1, c1)} = ${rule(d2, c2)}$`, e === 1 ? `Collect the $n$ terms and the numbers: $n = ${c2 - c1}$.` : `Collect the $n$ terms and the numbers: $${e}n = ${c2 - c1}$, so $n = ${n0}$.`, `Check: both use $${v}$ sticks.`]
        };
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'Spot a pattern',
        layout: 'split',
        figure: {view: [-0.15, 4.15, -0.6, 1.6], equal: true},
        beats: [
          {say: 'Here is a row of squares made from matchsticks. How many sticks for a hundred squares? Let’s find out without counting them all.',
            do: [{title: 'Matchstick squares'}, {draw: sq(0, 'blue')}]},
          {say: 'One square: four sticks. Add a second square. It shares a side, so it needs only three new sticks. Seven altogether.',
            do: [{draw: sq(1, 'green')}, {math: '1 \\text{ square}: 4 \\text{ sticks}', id: 'a'}, {math: '2 \\text{ squares}: 7 \\text{ sticks}', id: 'b'}]},
          {say: 'Three squares need ten sticks. Four squares need thirteen.',
            do: [{draw: [sq(2, 'green'), sq(3, 'green')]}, {math: '3 \\text{ squares}: 10 \\text{ sticks}', id: 'c'}, {math: '4 \\text{ squares}: 13 \\text{ sticks}', id: 'd'}]},
          {say: 'Put the counts in a table, in order. Now the pattern is much easier to see.',
            do: [{clear: 'board'}, {title: 'Matchstick squares'}, {math: '\\begin{array}{c|cccc} n & 1 & 2 & 3 & 4 \\\\ \\hline \\text{sticks} & 4 & 7 & 10 & 13 \\end{array}', id: 'tab'}]},
          {say: 'Our goal is a rule that gives the number of sticks for any n, whether that is ten squares, or a hundred.',
            do: [{text: 'Goal: a rule for $n$ squares.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Find the rule',
        layout: 'board',
        beats: [
          {say: 'Look at the jumps from one count to the next. Plus three, plus three, plus three.',
            do: [{title: 'The constant difference'}, {math: '4 \\xrightarrow{+3} 7 \\xrightarrow{+3} 10 \\xrightarrow{+3} 13', id: 'j'}]},
          {say: 'The same jump every time means a straight-line rule. The jump is three, so the rule starts with three n.',
            do: [{math: '\\text{sticks} = 3n + \\ldots', id: 'r1'}]},
          {say: 'Test n equals one. Three n gives three, but we need four. So we add one.',
            do: [{math: '3(1) = 3 \\quad \\text{but we need } 4', id: 'r2', note: 'add $1$'}]},
          {say: 'The rule is three n plus one. Check n equals two: three twos are six, plus one is seven. Correct.',
            do: [{math: '\\text{sticks} = 3n + 1', id: 'r3'}, {box: 'r3'}, {math: 'n = 2: \\; 3(2) + 1 = 7 \\checkmark', id: 'r4'}]}
        ]
      },
      {
        chapter: 'Test and justify',
        layout: 'split',
        figure: {view: [-0.15, 5.15, -0.6, 1.6], equal: true},
        beats: [
          {say: 'A rule from four cases is still only a guess. So test it on a new case. Five squares: the rule predicts sixteen sticks.',
            do: [{title: 'Test it'}, {draw: [sq(0, 'blue'), sq(1, 'green'), sq(2, 'green'), sq(3, 'green')]}, {draw: sq(4, 'orange')}, {math: 'n = 5: \\; 3(5) + 1 = 16', id: 't'}]},
          {say: 'Count them: four, seven, ten, thirteen, sixteen. The prediction was right. That is evidence, but not yet a proof.',
            do: [{text: 'Matching a new case is **evidence**, not proof.', tone: 'accent'}]},
          {say: 'To justify the rule, use the structure. The first square needs four sticks, and every extra square adds three.',
            do: [{clear: 'board'}, {title: 'Justify it'}, {draw: [{label: [1.5, 1], text: '$+3$', anchor: 'n', color: 'green'}, {label: [2.5, 1], text: '$+3$', anchor: 'n', color: 'green'}, {label: [3.5, 1], text: '$+3$', anchor: 'n', color: 'green'}, {label: [4.5, 1], text: '$+3$', anchor: 'n', color: 'green'}, {label: [0.5, 1], text: '$4$', anchor: 'n', color: 'blue'}]}]},
          {say: 'Four, plus three lots of n minus one. Multiply out, and we get three n plus one, for every n.',
            do: [{math: '4 + 3(n - 1)', id: 'u1'}, {math: '= 4 + 3n - 3', id: 'u2'}, {math: '= 3n + 1', id: 'u3'}, {box: 'u3'}]},
          {say: 'So a hundred squares need three hundred and one sticks.',
            do: [{math: 'n = 100: \\; 3(100) + 1 = 301', id: 'u4'}, {box: 'u4'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'board',
        beats: [
          {say: 'Your turn. A pattern has five, nine, thirteen, seventeen sticks. Find the rule.',
            do: [{title: 'Your turn'}, {math: '5, \\; 9, \\; 13, \\; 17, \\; \\ldots', id: 'q'}, {try: 'Find the rule for the $n$th term of $5, 9, 13, 17$.', seconds: 7}]},
          {say: 'The jump is four, so four n. At n equals one that gives four, and we need five. So four n plus one.',
            do: [{answer: '$4n + 1$: difference $4$, then add $1$ so that $n = 1$ gives $5$.'}]},
          {say: 'Always test it on a new case. At n equals five, four times five is twenty, plus one is twenty one. The pattern really does continue by adding four.',
            do: [{clear: 'board'}, {math: 'n = 5: \\; 4(5) + 1 = 21', id: 'chk', note: 'a new case'}, {box: 'chk'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.6, 5.6, -0.6, 5.6], equal: true},
        beats: [
          {say: 'Now an exam question. A square pond has a border of square tiles. Here the pond is three by three, and sixteen tiles surround it.',
            do: [{title: 'A border of tiles'}, {draw: {rect: [[1, 1], 3, 3], color: 'blue', fill: true, label: '$n \\times n$'}}, {draw: ringTiles}]},
          {say: 'Try ponds of side one, two and three. The tiles needed are eight, twelve, and sixteen.',
            do: [{math: '\\begin{array}{c|ccc} n & 1 & 2 & 3 \\\\ \\hline T & 8 & 12 & 16 \\end{array}', id: 'tab'}]},
          {say: 'The jump is four, and at n equals one, four n gives four, so we add four. The rule is four n plus four.',
            do: [{math: 'T = 4n + 4', id: 'r'}, {box: 'r'}]},
          {say: 'Now justify it from the picture. The top and bottom rows each hold n plus two tiles, corners included.',
            do: [{clear: 'board'}, {title: 'Justify it'}, {draw: [{rect: [[0, 4], 5, 1], color: 'green', fill: true, label: '$n + 2$'}, {rect: [[0, 0], 5, 1], color: 'green', fill: true, label: '$n + 2$'}]}, {math: '\\cgreen{2(n + 2)}', id: 'j1'}]},
          {say: 'The two sides sit between the corners, so each holds n tiles.',
            do: [{draw: [{rect: [[0, 1], 1, 3], color: 'pink', fill: true, label: '$n$'}, {rect: [[4, 1], 1, 3], color: 'pink', fill: true, label: '$n$'}]}, {math: '\\cgreen{2(n + 2)} + \\cpink{2n}', id: 'j2'}]},
          {say: 'Add them: two n plus four, plus two n, is four n plus four. The picture matches the table.',
            do: [{math: '= 4n + 4', id: 'j3'}, {box: 'j3'}]},
          {say: 'A border of one hundred tiles? Four n plus four equals one hundred. So four n is ninety six, and n is twenty four.',
            do: [{clear: 'board'}, {math: '4n + 4 = 100', id: 's1'}, {math: '4n = 96, \\quad n = 24', id: 's3'}, {box: 's3'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'board',
        beats: [
          {say: 'Two mistakes to avoid. A pattern has eight, thirteen, eighteen. Do not write five n plus eight, using the first count as the constant.',
            do: [{title: 'Mistake one'}, {math: '8, \\; 13, \\; 18, \\; \\ldots', id: 'm0'}, {math: '5n + 8', id: 'w', note: 'wrong'}]},
          {say: 'Test n equals one. Five n plus eight gives thirteen, not eight. The rule is five n plus three.',
            do: [{strike: 'w'}, {math: '5(1) + 8 = 13 \\neq 8', id: 'm1'}, {math: '5n + 3', id: 'm2'}, {box: 'm2'}]},
          {say: 'Second mistake: assuming a pattern continues because it fits so far. Joining points on a circle makes one, two, four, eight, sixteen regions.',
            do: [{clear: 'board'}, {title: 'Mistake two'}, {math: '1, \\; 2, \\; 4, \\; 8, \\; 16, \\; \\ldots', id: 'c1'}]},
          {say: 'Doubling predicts thirty two next, but the real count is thirty one. One counterexample is enough to disprove a conjecture.',
            do: [{math: '\\text{predicted } 32, \\; \\text{actual } 31', id: 'c2', note: 'counterexample'}, {strike: 'c1'}]},
          {say: 'That is why we justify a rule from the structure, not just from a few matching cases.',
            do: [{text: 'Matching cases is evidence. **Structure** is proof.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.15, 5.15, -0.6, 1.6], equal: true},
        beats: [
          {say: 'Recap. Step one: build a table, in order.',
            do: [{title: 'Recap'}, {draw: [sq(0, 'blue'), sq(1, 'green'), sq(2, 'green'), sq(3, 'green'), sq(4, 'green')]}, {math: '1.\\; \\text{table in order}', id: 'a'}]},
          {say: 'Step two: find the constant jump. That is the number in front of n. Then adjust using the first count.',
            do: [{math: '2.\\; \\text{jump } d, \\; u_n = dn + c', id: 'b'}]},
          {say: 'Step three: test the rule on a case you did not use.',
            do: [{math: '3.\\; \\text{test a new case}', id: 'c'}]},
          {say: 'Step four: justify it from the structure. The first case, plus the same extra each time.',
            do: [{draw: [{label: [1.5, 1], text: '$+3$', anchor: 'n', color: 'green'}, {label: [2.5, 1], text: '$+3$', anchor: 'n', color: 'green'}, {label: [3.5, 1], text: '$+3$', anchor: 'n', color: 'green'}, {label: [4.5, 1], text: '$+3$', anchor: 'n', color: 'green'}, {label: [0.5, 1], text: '$4$', anchor: 'n', color: 'blue'}]}, {math: '4.\\; \\text{justify from structure}', id: 'd'}]},
          {say: 'Do all four, and you can predict any case with confidence.',
            do: [{box: 'd'}]}
        ]
      }
    ]
  }
};
