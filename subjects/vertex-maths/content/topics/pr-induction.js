// Induction and contradiction: the structure of an induction proof (base case and step), sum formulas,
// divisibility by induction, inequalities that hold from some point on, strong induction (stamps, linear
// recurrences), proof by contradiction (√2, infinitely many primes) and the extremal principle. Typed answers
// are the values a proof establishes; mcq questions ask which step of a proof is missing or wrong.
import {tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const bgcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
const bfact = n => { let f = 1n; for (let i = 2n; i <= n; i++) f *= i; return f; };
const choose = (n, k) => { let c = 1; for (let i = 0; i < k; i++) c = c * (n - i) / (i + 1); return c; };
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return Math.abs(a); };
/** Domino chain for the video: rectangles, the "knocks over" arrows and labels. */
const DOMINO_X = [0.5, 1.65, 2.8, 3.95, 5.1, 6.25, 7.4];

export default {
  id: 'pr-induction',
  title: 'Induction & contradiction',
  unit: 'proof',
  tier: 'olympiad',
  requires: ['al-sequences'],
  contests: ['BMO1', 'BMO2', 'USAMO', 'IMO', 'Putnam'],
  summary: 'Prove statements for every whole number with induction, prove impossibility by contradiction, and use the extremal principle to start an argument from the biggest or smallest case.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Olympiad answers are proofs, and most proofs use one of a handful of shapes. Induction proves a statement for every $n$ by proving the first case and showing each case implies the next. Contradiction assumes the opposite and derives nonsense. The extremal principle looks at the largest or smallest object and shows it cannot behave badly. Knowing the shapes tells you what to write before you know the details.',
    sections: [
      {
        title: 'The domino picture',
        body: [
          'To prove a statement $P(n)$ for every $n \\ge 1$ by **induction**: prove the **base case** $P(1)$, then prove the **inductive step**: if $P(k)$ is true for some $k \\ge 1$, then $P(k + 1)$ is true. Like a line of dominoes, the first falls, and each one knocks over the next, so they all fall.',
          'Example: $1 + 3 + 5 + \\dots + (2n - 1) = n^2$. Base: $1 = 1^2$. Step: if the first $k$ odd numbers add up to $k^2$, then adding the next one, $2k + 1$, gives $k^2 + 2k + 1 = (k + 1)^2$.',
          'In the step you **assume** $P(k)$ (the inductive hypothesis) and must **use** it. You may not assume $P(k + 1)$: that is what you are proving.'
        ],
        formula: 'P(1) \\;\\text{ and }\\; \\bigl(P(k) \\Rightarrow P(k + 1)\\bigr) \\;\\Longrightarrow\\; P(n) \\text{ for all } n \\ge 1',
        tip: 'Write the target $P(k + 1)$ out in full before you start the step. Then you know where the algebra has to land.'
      },
      {
        title: 'Divisibility and inequalities',
        body: [
          'For divisibility, rewrite the $(k + 1)$ case in terms of the $k$ case. To show $7 \\mid 3^{2n} - 2^n$: $9^{k + 1} - 2^{k + 1} = 9\\,(9^k - 2^k) + 7 \\cdot 2^k$. The first part is a multiple of $7$ by hypothesis and the second obviously is.',
          'Inequalities often hold only **from some point on**. $2^n > n^2$ fails at $n = 2, 3, 4$ and holds for every $n \\ge 5$. The step $2^{k + 1} = 2 \\cdot 2^k > 2k^2 \\ge (k + 1)^2$ needs $k^2 \\ge 2k + 1$, true for $k \\ge 3$; the base case is $n = 5$.',
          'So an induction can start anywhere: base case $P(N)$, step valid for $k \\ge N$.'
        ],
        formula: '9^{k+1} - 2^{k+1} = 9\\,(9^k - 2^k) + 7 \\cdot 2^k'
      },
      {
        title: 'Strong induction',
        body: [
          'In **strong induction** the step may use **all** the earlier cases $P(N), \\dots, P(k)$, not just $P(k)$. You need as many base cases as the step reaches back.',
          'Every amount of at least $8$p can be paid with $3$p and $5$p stamps. Base cases: $8 = 3 + 5$, $9 = 3 + 3 + 3$, $10 = 5 + 5$. Step: for $n \\ge 11$, the amount $n - 3 \\ge 8$ can be paid by hypothesis; add one $3$p stamp. Three base cases, because the step jumps back $3$.',
          'Recurrences such as $a_n = 5a_{n-1} - 6a_{n-2}$ need two base cases, since each term depends on the two before it.'
        ]
      },
      {
        title: 'Proof by contradiction',
        body: [
          'Assume the statement is **false** and derive something impossible. Then the statement must be true.',
          '$\\sqrt2$ is irrational: suppose $\\sqrt2 = \\tfrac{p}{q}$ in lowest terms. Then $p^2 = 2q^2$, so $p$ is even, $p = 2m$; then $q^2 = 2m^2$, so $q$ is even too, contradicting “lowest terms”.',
          'There are infinitely many primes (Euclid): suppose $p_1, \\dots, p_k$ are all of them, and let $N = p_1 p_2 \\cdots p_k + 1$. Each $p_i$ leaves remainder $1$ when dividing $N$, so a prime factor of $N$ is missing from the list. Note that $N$ itself need not be prime: $2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1 = 30031 = 59 \\times 509$.'
        ],
        tip: 'Negate carefully. The opposite of “every $x$ has property $A$” is “**some** $x$ does not”, not “no $x$ does”.'
      },
      {
        title: 'The extremal principle',
        body: [
          'In a finite (or well-ordered) situation, look at the **largest** or **smallest** object: the biggest number, the closest pair, the shortest path. Its extremeness often forces something useful.',
          'If numbers sit around a circle and each is the average of its two neighbours, take the largest, $M$. Its neighbours average to $M$ but neither exceeds $M$, so both equal $M$. Repeat around the circle: every number is $M$.',
          'Infinite descent is the same idea: if a solution would produce a strictly smaller positive integer solution, take the smallest one for a contradiction.'
        ]
      }
    ],
    keyFacts: [
      {label: 'Induction', tex: 'P(N) \\text{ and } \\bigl(P(k) \\Rightarrow P(k+1)\\bigr) \\text{ for } k \\ge N'},
      {label: 'Strong induction', tex: 'P(N), \\dots, P(k) \\Rightarrow P(k + 1)'},
      {label: 'Divisibility step', tex: 'a^{k+1} - b^{k+1} = a(a^k - b^k) + (a - b)b^k'},
      {label: 'Standard sums', tex: '\\textstyle\\sum k = \\tfrac{n(n+1)}{2}, \\;\\sum k^2 = \\tfrac{n(n+1)(2n+1)}{6}'},
      {label: 'Contradiction', tex: '\\neg P \\Rightarrow \\text{impossible} \\;\\therefore\\; P'},
      {label: 'Extremal principle', tex: '\\text{consider the largest or smallest case}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A sum formula',
      level: 1,
      question: 'Prove that $1^2 + 2^2 + \\dots + n^2 = \\dfrac{n(n + 1)(2n + 1)}{6}$ for every $n \\ge 1$, and use it to find $1^2 + 2^2 + \\dots + 30^2$.',
      steps: [
        {text: 'Base case $n = 1$: the left side is $1$ and the right side is $\\tfrac{1 \\cdot 2 \\cdot 3}{6} = 1$.', tex: '1 = 1 \\;\\checkmark'},
        {text: 'Inductive step: assume the formula for $n = k$, and add the next term $(k + 1)^2$ to both sides. The target is the formula with $k + 1$ in place of $n$.', tex: '\\frac{k(k + 1)(2k + 1)}{6} + (k + 1)^2 = \\frac{(k + 1)\\bigl(2k^2 + 7k + 6\\bigr)}{6}'},
        {text: 'Factorise the bracket: $2k^2 + 7k + 6 = (k + 2)(2k + 3)$, which is exactly the target.', tex: '= \\frac{(k + 1)(k + 2)(2(k + 1) + 1)}{6}'},
        {text: 'So the formula holds for every $n$. At $n = 30$:', tex: '\\frac{30 \\cdot 31 \\cdot 61}{6} = 9455'}
      ],
      answer: '$1^2 + \\dots + 30^2 = 9455$'
    },
    {
      title: 'Divisibility by induction',
      level: 2,
      question: 'Prove that $7$ divides $3^{2n} - 2^n$ for every $n \\ge 1$.',
      steps: [
        {text: 'Base case $n = 1$: $9 - 2 = 7$.', tex: '7 \\mid 7 \\;\\checkmark'},
        {text: 'Assume $7 \\mid 9^k - 2^k$. Write the next case so that the hypothesis appears: take out a factor $9$, and correct for the $2^{k+1}$.', tex: '9^{k+1} - 2^{k+1} = 9\\,(9^k - 2^k) + 9 \\cdot 2^k - 2 \\cdot 2^k'},
        {text: 'The correction is $7 \\cdot 2^k$. Both parts are multiples of $7$, so their sum is.', tex: '= 9\\,(9^k - 2^k) + 7 \\cdot 2^k'}
      ],
      answer: 'By induction, $7 \\mid 3^{2n} - 2^n$ for all $n \\ge 1$.'
    },
    {
      title: 'An inequality from some point on',
      level: 2,
      question: 'Find the smallest $N$ such that $2^n > n^2$ for **every** $n \\ge N$.',
      steps: [
        {text: 'Test small cases: $n = 1$: $2 > 1$; $n = 2$: $4 = 4$; $n = 3$: $8 < 9$; $n = 4$: $16 = 16$; $n = 5$: $32 > 25$. The last failure is $n = 4$, so the answer is at least $5$.'},
        {text: 'Step: assume $2^k > k^2$ with $k \\ge 5$. Doubling, $2^{k+1} > 2k^2$. It is enough that $2k^2 \\ge (k + 1)^2$, that is $k^2 \\ge 2k + 1$.', tex: '2^{k+1} > 2k^2 \\ge (k + 1)^2'},
        {text: '$k^2 - 2k - 1 = (k - 1)^2 - 2 \\ge 0$ for $k \\ge 3$, so the step works from $k = 5$ on, and the base case is $n = 5$.'}
      ],
      answer: '$N = 5$'
    },
    {
      title: 'Strong induction with stamps',
      level: 2,
      question: 'Stamps come in $3$p and $5$p. Find the largest amount that **cannot** be paid exactly, and prove every larger amount can.',
      steps: [
        {text: 'List small amounts: $1, 2, 4, 7$ are impossible; $3, 5, 6, 8, 9, 10$ are possible.', tex: '7 \\text{ is impossible}'},
        {text: 'Base cases $8 = 3 + 5$, $9 = 3 + 3 + 3$, $10 = 5 + 5$. We need three, because the step goes back by $3$.'},
        {text: 'Strong step: for $n \\ge 11$, the amount $n - 3$ is at least $8$, so it can be paid by hypothesis. Add one $3$p stamp to pay $n$.', tex: 'n = (n - 3) + 3'}
      ],
      answer: 'The largest impossible amount is $7$p.'
    },
    {
      title: 'The extremal principle',
      level: 3,
      question: 'Real numbers are written at the vertices of a regular $100$-gon, and each is the average of its two neighbours. One of them is $3$. Find the sum of all $100$ numbers.',
      steps: [
        {text: 'There are finitely many numbers, so one of them is the largest; call it $M$. Its neighbours $a$ and $b$ satisfy $\\tfrac{a + b}{2} = M$ with $a, b \\le M$.', tex: 'a + b = 2M, \\quad a, b \\le M \\;\\Rightarrow\\; a = b = M'},
        {text: 'So the neighbours of a largest number are also largest. Apply the same argument to them, and walk around the polygon: every number equals $M$.'},
        {text: 'One number is $3$, so all are $3$.', tex: '100 \\times 3 = 300'}
      ],
      answer: 'The sum is $300$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Proving only the inductive step: “if $1 + 2 + \\dots + k = \\tfrac{k^2 + k + 2}{2}$ then the same holds for $k + 1$”, so the formula is true.',
      right: 'Also check a base case. Here $n = 1$ gives $1 \\ne 2$, so the formula is false for every $n$, even though the step is valid.',
      why: 'The step only says each domino knocks over the next. If the first never falls, nothing does.'
    },
    {
      wrong: 'In the step, writing the $(k + 1)$ statement and “simplifying until it becomes true”.',
      right: 'Start from what you know (the $k$ case) and derive the $(k + 1)$ case, or show the two sides of the $(k + 1)$ case are equal by valid steps.',
      why: 'Working backwards from the conclusion assumes what you want to prove; a chain that ends in $0 = 0$ proves nothing unless every step reverses.'
    },
    {
      wrong: 'A strong induction for stamps of $3$p and $5$p with the single base case $8$p.',
      right: 'Use three base cases, $8$, $9$ and $10$, because the step reduces $n$ to $n - 3$.',
      why: 'With only $8$ checked, the step reaches $11, 14, \\dots$ but never $9$ or $10$.'
    },
    {
      wrong: 'To prove $2^n > n^2$, “the step $2^{k+1} > 2k^2 \\ge (k + 1)^2$ works, so it is true for all $n \\ge 1$”.',
      right: 'The step needs $k \\ge 3$, and the claim fails at $n = 2, 3, 4$. Start at the base case $n = 5$.',
      why: 'Every inequality used in the step has its own range of validity, and the base case must lie in it.'
    },
    {
      wrong: 'To disprove “every element is positive”, assuming “every element is negative”.',
      right: 'The negation is “**some** element is not positive”.',
      why: 'A proof by contradiction must start from the exact negation, or the contradiction proves nothing.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Induction proves that $1^2 + 2^2 + \\dots + n^2 = \\dfrac{n(n + 1)(2n + 1)}{6}$. Find $1^2 + 2^2 + \\dots + 20^2$.',
      answer: {type: 'number', value: 2870},
      hint: 'Put $n = 20$ and cancel before multiplying.',
      solution: ['$\\dfrac{20 \\cdot 21 \\cdot 41}{6} = 70 \\cdot 41$.', 'That is $2870$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Find $\\dfrac{1}{1 \\cdot 2} + \\dfrac{1}{2 \\cdot 3} + \\dfrac{1}{3 \\cdot 4} + \\dots + \\dfrac{1}{99 \\cdot 100}$.',
      answer: {type: 'number', value: 99 / 100},
      hint: 'Work out the sum for $n = 1, 2, 3$ terms, guess a formula, then check it by induction.',
      solution: ['The partial sums are $\\tfrac12, \\tfrac23, \\tfrac34, \\dots$, suggesting $\\tfrac{n}{n + 1}$.', 'Step: $\\tfrac{k}{k + 1} + \\tfrac{1}{(k + 1)(k + 2)} = \\tfrac{k(k + 2) + 1}{(k + 1)(k + 2)} = \\tfrac{k + 1}{k + 2}$.', 'With $n = 99$ the sum is $\\tfrac{99}{100}$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'You want to prove $n! > 2^n$ for all integers $n \\ge 4$ by induction. Which base case should you check?',
      answer: {type: 'mcq', choices: ['$n = 4$: $24 > 16$', '$n = 1$: $1 > 2$', '$n = 0$: $1 > 1$', '$n = 5$: $120 > 32$'], correct: 0,
        why: {1: 'The claim is only for $n \\ge 4$, and in any case $1 > 2$ is false.', 2: 'The claim starts at $n = 4$; and $1 > 1$ is false anyway.', 3: 'Starting at $5$ leaves the case $n = 4$ unproved.'}},
      hint: 'The base case is the first value the claim is about.',
      solution: ['The claim starts at $n = 4$, so check $4! = 24 > 16 = 2^4$.', 'The step $(k + 1)! = (k + 1)k! > 2 \\cdot 2^k$ works for every $k \\ge 1$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A sequence has $a_1 = 1$ and $a_{n + 1} = 2a_n + 1$. Find $a_{10}$.',
      answer: {type: 'number', value: 1023},
      hint: 'Compute a few terms, guess a formula, and prove it by induction.',
      solution: ['$1, 3, 7, 15, \\dots$ suggests $a_n = 2^n - 1$.', 'Step: $2(2^k - 1) + 1 = 2^{k + 1} - 1$. ✓', '$a_{10} = 2^{10} - 1 = 1023$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'In the inductive step of a proof that $1 + 2 + \\dots + n = \\tfrac{n(n + 1)}{2}$, you assume the formula holds for $n = k$. What must you then show?',
      answer: {type: 'mcq', choices: ['$1 + 2 + \\dots + (k + 1) = \\tfrac{(k + 1)(k + 2)}{2}$', '$1 + 2 + \\dots + k = \\tfrac{k(k + 1)}{2}$', '$1 = \\tfrac{1 \\cdot 2}{2}$', '$1 + 2 + \\dots + 2k = k(2k + 1)$'], correct: 0,
        why: {1: 'That is the assumption, not what you need to prove.', 2: 'That is the base case, which is a separate part of the proof.', 3: 'Jumping from $k$ to $2k$ would not cover every $n$ (it reaches only some values).'}},
      hint: 'Each domino must knock over the **next** one.',
      solution: ['The step proves $P(k) \\Rightarrow P(k + 1)$.', 'So you show the formula with $n = k + 1$: $1 + \\dots + (k + 1) = \\tfrac{(k + 1)(k + 2)}{2}$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'There is a prime $p$ that divides $2^{n + 2} + 3^{2n + 1}$ for every non-negative integer $n$. Find $p$.',
      answer: {type: 'number', value: 7},
      hint: 'Try $n = 0$ first: the answer must divide that value.',
      solution: ['$n = 0$ gives $4 + 3 = 7$, so $p = 7$ is the only possibility.', 'Induction: if $u_n = 2^{n+2} + 3^{2n+1}$ then $u_{n+1} = 2 \\cdot 2^{n+2} + 9 \\cdot 3^{2n+1} = 2u_n + 7 \\cdot 3^{2n+1}$.', 'So $7 \\mid u_n$ implies $7 \\mid u_{n+1}$, and $p = 7$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find the largest integer $d$ such that $d$ divides $5^n - 4n - 1$ for every positive integer $n$.',
      answer: {type: 'number', value: 16},
      hint: 'Compute the value for $n = 2$; then find a relation between consecutive terms.',
      solution: ['$n = 2$ gives $25 - 9 = 16$, so $d \\le 16$.', 'Let $u_n = 5^n - 4n - 1$. Then $u_{n+1} - 5u_n = -4(n + 1) - 1 + 20n + 5 = 16n$, so $u_{n+1} = 5u_n + 16n$.', 'Since $u_1 = 0$, induction gives $16 \\mid u_n$ for all $n$. So $d = 16$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Find the smallest $N$ such that $n! > 3^n$ for **every** integer $n \\ge N$.',
      answer: {type: 'number', value: 7},
      hint: 'Check $n = 6$ and $n = 7$ carefully, then think about the step.',
      solution: ['$6! = 720 < 729 = 3^6$, but $7! = 5040 > 2187 = 3^7$.', 'Step: if $k! > 3^k$ and $k \\ge 2$ then $(k + 1)! = (k + 1)k! > 3 \\cdot 3^k$.', 'So the claim holds for all $n \\ge 7$ and fails at $6$: $N = 7$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'A café sells muffins only in boxes of $5$ and $7$. Find the smallest $N$ such that every order of $N$ or more muffins can be made up exactly.',
      answer: {type: 'number', value: 24},
      hint: 'Find the largest impossible order. Then strong induction with five base cases finishes it.',
      solution: ['$23$ is impossible: $23, 16, 9, 2$ (removing $7$s) are never multiples of $5$.', 'Base cases: $24 = 7 + 7 + 5 + 5$, $25 = 5 \\cdot 5$, $26 = 7 + 7 + 7 + 5$, $27 = 7 + 5 \\cdot 4$, $28 = 7 \\cdot 4$.', 'Strong step: for $n \\ge 29$, $n - 5 \\ge 24$ can be made, so add a box of $5$. Hence $N = 24$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'A student “proves” that $1 + 2 + \\dots + n = \\dfrac{n^2 + n + 2}{2}$ for all $n \\ge 1$ by showing that if it holds for $n = k$, it holds for $n = k + 1$. What is wrong?',
      answer: {type: 'mcq', choices: ['The base case fails: $n = 1$ gives $1 \\ne 2$', 'The inductive step is invalid', 'Induction cannot be used for sums', 'Nothing: the formula is correct'], correct: 0,
        why: {1: 'The step is actually fine: $\\tfrac{k^2 + k + 2}{2} + (k + 1) = \\tfrac{(k + 1)^2 + (k + 1) + 2}{2}$.', 2: 'Sum formulas are the classic use of induction.', 3: 'At $n = 1$ the right side is $2$ but the sum is $1$.'}},
      hint: 'Test the smallest case.',
      solution: ['The step is valid, but at $n = 1$ the formula gives $2$, not $1$.', 'With no true starting case the induction never gets going; in fact the formula is off by $1$ for every $n$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'A famous false proof claims all horses are the same colour. Step: in a group of $k + 1$ horses, the first $k$ are one colour and the last $k$ are one colour; these groups overlap, so all $k + 1$ match. For which step does this argument fail?',
      answer: {type: 'mcq', choices: ['From $1$ horse to $2$ horses', 'From $2$ horses to $3$ horses', 'From $99$ horses to $100$ horses', 'It never fails; the base case is the problem'], correct: 0,
        why: {1: 'With $3$ horses the groups $\\{1, 2\\}$ and $\\{2, 3\\}$ share horse $2$, so that step works.', 2: 'For large groups the overlap is large and the step works.', 3: 'The base case (one horse is one colour) is true.'}},
      hint: 'When $k + 1 = 2$, what do the “first $k$” and the “last $k$” horses have in common?',
      solution: ['For $k = 1$ the first group is horse $1$ and the last group is horse $2$.', 'They do not overlap, so nothing links their colours: the step $P(1) \\Rightarrow P(2)$ fails, and the whole chain breaks there.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Ten straight lines are drawn in the plane, no two parallel and no three through one point. Into how many regions do they divide the plane?',
      answer: {type: 'number', value: 56},
      hint: 'The $k$th line crosses the previous $k - 1$ lines. How many regions does it cut in two?',
      solution: ['The $k$th line meets $k - 1$ lines in $k - 1$ points, splitting it into $k$ pieces; each piece cuts a region in two, adding $k$ regions.', 'Starting from $1$ region, after $n$ lines there are $1 + (1 + 2 + \\dots + n) = 1 + \\tfrac{n(n + 1)}{2}$ (by induction).', 'For $n = 10$: $1 + 55 = 56$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'A sequence has $a_1 = 1$, $a_2 = 5$ and $a_n = 5a_{n-1} - 6a_{n-2}$ for $n \\ge 3$. Find $a_6$.',
      answer: {type: 'number', value: 665},
      hint: 'Either iterate, or guess $a_n = 3^n - 2^n$ and prove it by strong induction (two base cases).',
      solution: ['$3^n - 2^n$ matches $a_1 = 1$ and $a_2 = 5$.', 'Step: $5(3^{k} - 2^{k}) - 6(3^{k-1} - 2^{k-1}) = 3^{k-1}(15 - 6) - 2^{k-1}(10 - 6) = 3^{k+1} - 2^{k+1}$.', '$a_6 = 729 - 64 = 665$.']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: 'To prove $\\sqrt2$ is irrational, suppose $\\sqrt2 = \\tfrac{p}{q}$ with $p, q$ positive integers having no common factor. Which conclusion gives the contradiction?',
      answer: {type: 'mcq', choices: ['$p$ and $q$ are both even', '$p^2 = 2q^2$', '$p$ is even', '$q > p$'], correct: 0,
        why: {1: 'That is a step on the way, not a contradiction by itself.', 2: 'An even $p$ alone is no contradiction: $q$ could be odd.', 3: 'This is false ($p > q$ since $\\sqrt2 > 1$) and is not the point of the argument.'}},
      hint: 'The assumption that can break is “no common factor”.',
      solution: ['$p^2 = 2q^2$ makes $p^2$ even, so $p$ is even: $p = 2m$.', 'Then $4m^2 = 2q^2$, so $q^2 = 2m^2$ and $q$ is even.', 'Both even contradicts “no common factor”.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'In Euclid’s proof that there are infinitely many primes, one forms $N = 2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1 = 30031$. This $N$ is not prime. Find its smallest prime factor.',
      answer: {type: 'number', value: 59},
      hint: 'No prime up to $13$ can divide $N$ (why?). Test the next primes in turn.',
      solution: ['Each of $2, 3, 5, 7, 11, 13$ leaves remainder $1$, so test $17, 19, 23, \\dots$: $17 \\times 1766 = 30022$, $19 \\times 1580 = 30020$, and so on, all leave remainders.', '$59 \\times 509 = 30031$, and no prime below $59$ divides $30031$.', 'So the smallest prime factor is $59$: a new prime, just as the proof promises.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Real numbers are written at the vertices of a regular $2025$-gon so that each is the average of its two neighbours. One of the numbers is $7$. Find the sum of all $2025$ numbers.',
      answer: {type: 'number', value: 14175},
      hint: 'Look at the largest number. What can its neighbours be?',
      solution: ['Let $M$ be the largest number. Its neighbours average to $M$ and neither exceeds $M$, so both equal $M$.', 'Walking around the polygon, every number equals $M$; since one is $7$, all are $7$.', 'The sum is $2025 \\times 7 = 14175$.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Find the smallest positive integer $N$ such that $2^n > n^3$ for **every** integer $n \\ge N$.',
      answer: {type: 'number', value: 10},
      hint: 'The inequality is true at $n = 1$ but then fails for a while. Find the last failure, and check the step from there.',
      solution: ['$2^9 = 512 < 729 = 9^3$, but $2^{10} = 1024 > 1000 = 10^3$.', 'Step: if $2^k > k^3$ with $k \\ge 10$, then $2^{k+1} > 2k^3 \\ge (k + 1)^3$, because $\\left(1 + \\tfrac1k\\right)^3 \\le 1.1^3 < 2$.', 'So the claim holds for all $n \\ge 10$ and fails at $9$: $N = 10$.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'Find the largest integer $d$ such that $n^5 - n$ is divisible by $d$ for every integer $n$.',
      answer: {type: 'number', value: 30},
      hint: 'Try $n = 2$ to bound $d$. Then prove divisibility by $2$, $3$ and $5$ separately.',
      solution: ['$n = 2$ gives $30$, so $d \\le 30$.', '$n^5 - n = (n - 1)n(n + 1)(n^2 + 1)$ contains three consecutive integers, so $6$ divides it.', 'For $5$, induction: $(k + 1)^5 - (k + 1) - (k^5 - k) = 5k^4 + 10k^3 + 10k^2 + 5k$, a multiple of $5$. So $d = 30$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Sum formulas proved by induction, evaluated at N
      id: 'g-sums', level: 1,
      make(r) {
        const kind = r.pick(['odd', 'squares', 'cubes', 'tele', 'nat']);
        const N = kind === 'cubes' ? r.int(5, 15) : r.int(8, 40);
        const spec = {
          odd: {ask: `1 + 3 + 5 + \\dots + ${2 * N - 1}`, val: N * N, f: 'n^2', sol: `There are $${N}$ odd numbers, so the sum is $${N}^2 = ${N * N}$.`},
          nat: {ask: `1 + 2 + 3 + \\dots + ${N}`, val: N * (N + 1) / 2, f: '\\tfrac{n(n + 1)}{2}', sol: `$\\tfrac{${N} \\times ${N + 1}}{2} = ${N * (N + 1) / 2}$.`},
          squares: {ask: `1^2 + 2^2 + \\dots + ${N}^2`, val: N * (N + 1) * (2 * N + 1) / 6, f: '\\tfrac{n(n + 1)(2n + 1)}{6}', sol: `$\\tfrac{${N} \\times ${N + 1} \\times ${2 * N + 1}}{6} = ${tex.num(N * (N + 1) * (2 * N + 1) / 6)}$.`},
          cubes: {ask: `1^3 + 2^3 + \\dots + ${N}^3`, val: (N * (N + 1) / 2) ** 2, f: '\\left(\\tfrac{n(n + 1)}{2}\\right)^2', sol: `$\\left(\\tfrac{${N} \\times ${N + 1}}{2}\\right)^2 = ${N * (N + 1) / 2}^2 = ${tex.num((N * (N + 1) / 2) ** 2)}$.`},
          tele: {ask: `\\dfrac{1}{1 \\cdot 2} + \\dfrac{1}{2 \\cdot 3} + \\dots + \\dfrac{1}{${N} \\cdot ${N + 1}}`, val: N / (N + 1), f: '\\tfrac{n}{n + 1}', sol: `With $n = ${N}$ the sum is $${tex.frac(N, N + 1)}$.`}
        }[kind];
        return {
          calc: false,
          prompt: `Find $${spec.ask}$.`,
          answer: {type: 'number', value: spec.val},
          hint: 'Find (or recall) the formula for $n$ terms, which induction proves, then put in the number of terms.',
          solution: [`By induction, the sum of the first $n$ terms is $${spec.f}$: check $n = 1$, then add the next term and simplify.`, spec.sol]
        };
      }
    },
    {
      // a_{n+1} = c a_n + d: closed form by induction, value a_N
      id: 'g-recur', level: 1,
      make(r) {
        const c = r.pick([2, 3]);
        let d, s;
        do { d = r.nonzero(-3, 5); s = r.int(1, 6); } while (s * (c - 1) + d === 0);   // avoid a constant sequence
        const N = r.int(5, c === 2 ? 11 : 7);
        let a = s;
        for (let n = 1; n < N; n++) a = c * a + d;
        const fix = d / (1 - c);   // a_n − fix = (s − fix) c^{n−1}
        return {
          calc: false,
          prompt: `A sequence has $a_1 = ${s}$ and $a_{n + 1} = ${c}a_n ${d < 0 ? '-' : '+'} ${Math.abs(d)}$. Find $a_{${N}}$.`,
          answer: {type: 'number', value: a},
          hint: `Look at $a_n ${fix < 0 ? '+' : '-'} ${tex.frac(Math.abs(d), Math.abs(1 - c))}$: it is multiplied by $${c}$ each step.`,
          solution: [`If $b_n = a_n ${fix < 0 ? '+' : '-'} ${tex.frac(Math.abs(d), Math.abs(1 - c))}$, then $b_{n+1} = ${c}b_n$, so by induction $b_n = ${c}^{n - 1}b_1$.`,
            `$a_n = ${tex.frac(s * (c - 1) + d, c - 1)} \\times ${c}^{n - 1} ${fix < 0 ? '-' : '+'} ${tex.frac(Math.abs(d), Math.abs(1 - c))}$.`,
            `$a_{${N}} = ${tex.num(a)}$.`]
        };
      }
    },
    {
      // A prime that divides c·a^n + d·b^n for every n
      id: 'g-divisor', level: 2,
      make(r) {
        const p = r.pick([5, 7, 11, 13]), b = r.int(2, 6), a = b + p, c = r.int(1, p - 1), d = p - c;
        const term = (k, base) => `${k === 1 ? '' : `${k} \\cdot `}${base}^n`;
        return {
          calc: false,
          prompt: `There is a prime $p$ that divides $${term(c, a)} + ${term(d, b)}$ for every non-negative integer $n$. Find $p$.`,
          answer: {type: 'number', value: p},
          hint: 'Put $n = 0$: the prime must divide that value.',
          solution: [`At $n = 0$ the value is $${c} + ${d} = ${p}$, so $p = ${p}$ is the only candidate.`,
            `Let $u_n = ${term(c, a)} + ${term(d, b)}$. Then $u_{n+1} = ${a}u_n - (${a} - ${b}) \\cdot ${term(d, b)} = ${a}u_n - ${p} \\cdot ${term(d, b)}$.`,
            `So if $${p} \\mid u_n$ then $${p} \\mid u_{n+1}$, and by induction $p = ${p}$ divides every term.`]
        };
      }
    },
    {
      // The smallest N from which an inequality holds for ever
      id: 'g-threshold', level: 2,
      make(r) {
        const kind = r.pick(['lin', 'fact', 'pow']);
        let holds, text, name, step;
        if (kind === 'lin') {
          const a = r.int(3, 20), b = r.int(0, 30);
          const pb = v => (v ? ` + ${v}` : '');
          holds = n => 2n ** BigInt(n) > BigInt(a * n + b);
          text = `2^n > ${a}n${pb(b)}`;
          name = n => [`2^{${n}} = ${tex.num(2 ** n)}`, `${a * n + b}`];
          step = () => `Step: if $2^k > ${a}k${pb(b)}$, then $2^{k+1} > ${2 * a}k${pb(2 * b)} \\ge ${a}(k + 1)${pb(b)}$, because $${a}k${pb(b)} \\ge ${a}$ for $k \\ge 1$.`;
        } else if (kind === 'fact') {
          const a = r.int(2, 6);
          holds = n => bfact(BigInt(n)) > BigInt(a) ** BigInt(n);
          text = `n! > ${a}^n`;
          name = n => [`${n}! = ${tex.num(Number(bfact(BigInt(n))))}`, `${a}^{${n}} = ${tex.num(a ** n)}`];
          step = N => `Step: if $k! > ${a}^k$ with $k \\ge ${N}$, then $(k + 1)! = (k + 1) \\cdot k! > ${a} \\cdot ${a}^k = ${a}^{k+1}$, because $k + 1 > ${a}$.`;
        } else {
          const [a, k] = r.pick([[2, 2], [2, 3], [2, 4], [3, 3], [3, 4], [3, 5], [4, 5]]);
          holds = n => BigInt(a) ** BigInt(n) > BigInt(n) ** BigInt(k);
          text = `${a}^n > n^{${k}}`;
          name = n => [`${a}^{${n}} = ${tex.num(a ** n)}`, `${n}^{${k}} = ${tex.num(n ** k)}`];
          step = N => `Step: if $${a}^k > k^{${k}}$ with $k \\ge ${N}$, then $${a}^{k+1} > ${a}k^{${k}} > (k + 1)^{${k}}$, because $\\left(\\tfrac{k + 1}{k}\\right)^{${k}} \\le \\left(\\tfrac{${N + 1}}{${N}}\\right)^{${k}} < ${a}$.`;
        }
        let last = 0;
        for (let n = 1; n <= 80; n++) if (!holds(n)) last = n;
        const N = last + 1;
        const [l0, r0] = last ? name(last) : ['', ''];
        const [l1, r1] = name(N);
        return {
          calc: false,
          prompt: `Find the smallest positive integer $N$ such that $${text}$ for **every** integer $n \\ge N$.`,
          answer: {type: 'number', value: N},
          hint: 'Find the last value of $n$ where the inequality fails, then check that the inductive step works from the next value on.',
          solution: [last ? `At $n = ${last}$ it fails: $${l0} \\le ${r0}$. At $n = ${N}$ it holds: $${l1} > ${r1}$.` : `It already holds at $n = 1$: $${l1} > ${r1}$.`,
            step(N),
            `So by induction it holds for all $n \\ge ${N}$, and $N = ${N}$.`]
        };
      }
    },
    {
      // Strong induction: the largest amount that cannot be made from two coin sizes
      id: 'g-frobenius', level: 2,
      make(r) {
        let a, b;
        do { a = r.int(3, 8); b = r.int(a + 1, 12); } while (gcd(a, b) !== 1);
        const F = a * b - a - b, story = r.pick([
          [`Stamps come in values of $${a}$p and $${b}$p.`, 'postage'],
          [`A game awards either $${a}$ or $${b}$ points per move.`, 'score'],
          [`Pencils are sold only in packs of $${a}$ and $${b}$.`, 'order']
        ]);
        const askLargest = r.chance(0.5);
        return {
          calc: false,
          prompt: askLargest
            ? `${story[0]} What is the largest ${story[1]} that **cannot** be made exactly?`
            : `${story[0]} Find the smallest $N$ such that every ${story[1]} of $N$ or more can be made exactly.`,
          answer: {type: 'number', value: askLargest ? F : F + 1},
          hint: `Strong induction: if you can make $${a}$ consecutive values, you can make everything after them by adding $${a}$s.`,
          solution: [`$${F}$ cannot be made: subtracting $${b}$ repeatedly from $${F}$ never reaches a multiple of $${a}$ (the values $${Array.from({length: Math.floor(F / b) + 1}, (_, i) => F - i * b).join(', ')}$).`,
            `The $${a}$ values $${F + 1}, \\dots, ${F + a}$ can all be made, which are the base cases.`,
            `Strong step: for $n > ${F + a}$, $n - ${a}$ can be made, so add one $${a}$. ${askLargest ? `The answer is $${F}$.` : `So $N = ${F + 1}$.`}`]
        };
      }
    },
    {
      // Counting regions, proved by adding one object at a time
      id: 'g-regions', level: 3,
      make(r) {
        const kind = r.pick(['lines', 'circles', 'chords']);
        if (kind === 'lines') {
          const n = r.int(4, 20);
          return {
            calc: false,
            prompt: `$${n}$ straight lines are drawn in the plane, no two parallel and no three through one point. Into how many regions do they divide the plane?`,
            answer: {type: 'number', value: 1 + n * (n + 1) / 2},
            hint: 'The $k$th line is cut by the earlier lines into $k$ pieces, and each piece splits a region.',
            solution: ['Adding the $k$th line adds $k$ regions, so by induction $n$ lines give $1 + (1 + 2 + \\dots + n) = 1 + \\tfrac{n(n + 1)}{2}$ regions.', `For $n = ${n}$: $1 + ${n * (n + 1) / 2} = ${1 + n * (n + 1) / 2}$.`]
          };
        }
        if (kind === 'circles') {
          const n = r.int(3, 15);
          return {
            calc: false,
            prompt: `$${n}$ circles are drawn in the plane so that every two meet in exactly two points and no three pass through one point. Into how many regions do they divide the plane?`,
            answer: {type: 'number', value: n * n - n + 2},
            hint: 'The $k$th circle meets the earlier ones in $2(k - 1)$ points, which cut it into that many arcs.',
            solution: ['One circle makes $2$ regions. The $k$th circle ($k \\ge 2$) is cut into $2(k - 1)$ arcs, each splitting a region, so it adds $2(k - 1)$.', 'By induction, $n$ circles give $2 + 2(1 + 2 + \\dots + (n - 1)) = n^2 - n + 2$ regions.', `For $n = ${n}$: $${n * n - n + 2}$.`]
          };
        }
        const n = r.int(5, 12);
        const val = 1 + choose(n, 2) + choose(n, 4);
        return {
          calc: false,
          prompt: `$${n}$ points are placed on a circle and every pair is joined by a chord, with no three chords meeting at one interior point. Into how many regions is the disc divided? (Beware: the pattern $1, 2, 4, 8, 16$ does not continue.)`,
          answer: {type: 'number', value: val},
          hint: 'Each chord adds one region plus one for every crossing on it. Count chords and crossings.',
          solution: ['Draw the chords one at a time: a chord crossed $c$ times adds $c + 1$ regions.', `So the number of regions is $1 + (\\text{chords}) + (\\text{crossings}) = 1 + \\binom{${n}}{2} + \\binom{${n}}{4}$, since each crossing comes from $4$ of the points.`, `$1 + ${choose(n, 2)} + ${choose(n, 4)} = ${val}$.`]
        };
      }
    },
    {
      // Second-order recurrence with closed form p^n ± q^n (two base cases)
      id: 'g-linrec', level: 3,
      make(r) {
        let p, q;
        do { p = r.pick([2, 3, 4, -2]); q = r.pick([1, 2, 3, -1, -2]); } while (p === q || p + q === 0);
        const sg = r.pick([1, -1]);
        const a = n => p ** n + sg * q ** n;
        const s = p + q, t = p * q, N = r.int(5, 8);
        const pw = v => (v === 1 ? '1' : `${v < 0 ? `(${v})` : v}^n`);
        const name = `${pw(p)} ${sg > 0 ? '+' : '-'} ${pw(q)}`;
        return {
          calc: false,
          prompt: `A sequence has $a_1 = ${a(1)}$, $a_2 = ${a(2)}$ and $a_n = ${tex.coef(s, 'a_{n-1}', true)} ${tex.coef(-t, 'a_{n-2}')}$ for $n \\ge 3$. Find $a_{${N}}$.`,
          answer: {type: 'number', value: a(N)},
          hint: 'Either iterate carefully, or find numbers $r$ with $r^2 = ' + `${tex.coef(s, 'r', true)} ${tex.coef(-t, '')}` + '$ and prove a closed form by strong induction.',
          solution: [`The roots of $r^2 = ${tex.coef(s, 'r', true)} ${tex.coef(-t, '')}$ are $${p}$ and $${q}$, and $a_n = ${name}$ fits $a_1$ and $a_2$.`,
            `Strong induction (two base cases): if it holds for $n - 1$ and $n - 2$, then since $${p < 0 ? `(${p})` : p}^2 = ${tex.coef(s, '', true)}\\cdot${p < 0 ? `(${p})` : p} ${tex.coef(-t, '')}$ and similarly for $${q}$, it holds for $n$.`,
            `$a_{${N}} = ${name.replace(/\^n/g, `^{${N}}`)} = ${tex.num(a(N))}$.`]
        };
      }
    },
    {
      // Largest fixed divisor: n^k − n, or a product of m consecutive integers
      id: 'g-fixed-div', level: 3,
      make(r) {
        if (r.chance(0.6)) {
          const k = r.pick([3, 5, 7, 9, 11, 13, 15, 17, 19]);
          let d = 0n;
          for (let n = 2n; n <= 40n; n++) d = bgcd(d, n ** BigInt(k) - n);
          const D = Number(d);
          const ps = [2, 3, 5, 7, 11, 13, 17, 19].filter(p => D % p === 0);
          return {
            calc: false,
            prompt: `Find the largest integer $d$ such that $n^{${k}} - n$ is divisible by $d$ for every integer $n$.`,
            answer: {type: 'number', value: D},
            hint: 'Fermat’s little theorem: a prime $p$ divides $n^k - n$ for all $n$ exactly when $p - 1$ divides $k - 1$. Also check no prime squared can divide every value.',
            solution: [`A prime $p$ divides every $n^{${k}} - n$ exactly when $(p - 1) \\mid ${k - 1}$ (by Fermat, provable by induction on $n$); here that gives $p = ${ps.join(', ')}$.`,
              `No square of a prime divides every value: at $n = p$, $p^{${k}} - p$ is divisible by $p$ only once.`,
              `So $d = ${ps.join(' \\times ')} = ${D}$.`]
          };
        }
        const m = r.int(3, 6);
        let f = 1;
        for (let i = 2; i <= m; i++) f *= i;
        const prod = Array.from({length: m}, (_, i) => (i === 0 ? 'n' : `(n + ${i})`)).join('');
        return {
          calc: false,
          prompt: `Find the largest integer $d$ such that $${prod}$ is divisible by $d$ for every positive integer $n$.`,
          answer: {type: 'number', value: f},
          hint: 'Try $n = 1$ first. Then compare with a binomial coefficient.',
          solution: [`At $n = 1$ the product is $${m}! = ${f}$, so $d \\le ${f}$.`,
            `$\\dfrac{${prod}}{${m}!} = \\dbinom{n + ${m - 1}}{${m}}$ is a whole number (it counts choices), so $${f}$ always divides the product.`,
            `So $d = ${f}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Falling dominoes',
        layout: 'split',
        figure: {view: [0, 9, -1, 3.6]},
        beats: [
          {say: 'Imagine an endless line of dominoes. How can you be sure that every single one falls?',
            do: [{title: 'Induction'}, {draw: DOMINO_X.map((x, i) => ({rect: [[x, 0], 0.4, 2], id: `d${i}`, color: 'blue', fill: true}))},
              {draw: DOMINO_X.map((x, i) => ({label: [x + 0.2, -0.45], text: i < 5 ? `$${i + 1}$` : i === 5 ? '$\\dots$' : '$k$'}))}]},
          {say: 'Two facts are enough. First, the first domino falls. That is the base case.',
            do: [{highlight: 'd0'}, {text: '**Base case:** $P(1)$ is true', tone: 'good'}]},
          {say: 'Second, whenever one domino falls, it knocks over the next one. That is the inductive step.',
            do: [{draw: DOMINO_X.slice(0, 6).map((x, i) => ({vector: [[x + 0.3, 2.45], [x + 1.25, 2.45]], id: `v${i}`, color: 'yellow'}))},
              {text: '**Step:** $P(k) \\Rightarrow P(k + 1)$', tone: 'accent'}]},
          {say: 'Put together, the first falls, so the second falls, so the third, and so on forever. Every domino falls.',
            do: [{math: 'P(1),\\; P(2),\\; P(3),\\; \\dots', id: 'a'}, {box: 'a'}]},
          {say: 'Both parts matter. Without the base case nothing starts. Without the step, nothing spreads.',
            do: [{fade: 'd0'}, {text: 'Miss either part and the proof fails', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'A sum formula',
        layout: 'board',
        beats: [
          {say: 'Claim: the first n odd numbers add up to n squared.',
            do: [{title: 'Odd numbers'}, {math: '1 + 3 + 5 + \\dots + (2n - 1) = n^2', id: 'a'}]},
          {say: 'Base case, n equals one. The sum is just one, and one squared is one.',
            do: [{math: 'n = 1: \\quad 1 = 1^2 \\;\\checkmark', id: 'b'}]},
          {say: 'For the step, assume the first k odd numbers add up to k squared. Now add the next odd number, two k plus one.',
            do: [{clear: 'board'}, {math: '\\underbrace{1 + \\dots + (2k - 1)}_{k^2} + (2k + 1)', id: 'c'}]},
          {say: 'k squared plus two k plus one is k plus one, squared. That is exactly the claim for k plus one.',
            do: [{math: '= k^2 + 2k + 1 = (k + 1)^2', id: 'd'}, {box: 'd'}]}
        ]
      },
      {
        chapter: 'Divisibility',
        layout: 'board',
        beats: [
          {say: 'Prove that seven divides three to the power two n, minus two to the n, for every n. That is nine to the n, minus two to the n.',
            do: [{title: 'Divisibility'}, {math: '7 \\mid 9^n - 2^n', id: 'a'}]},
          {say: 'Base case: nine minus two is seven. Good.',
            do: [{math: 'n = 1: \\quad 9 - 2 = 7', id: 'b'}]},
          {say: 'For the step, make the old expression appear. Take out a factor of nine, then fix the error in the powers of two.',
            do: [{clear: 'board'}, {math: '9^{k+1} - 2^{k+1} = 9\\,(9^k - 2^k) + 9 \\cdot 2^k - 2 \\cdot 2^k', id: 'c'}]},
          {say: 'The error term is seven times two to the k. The first part is a multiple of seven by assumption, and so is the second. Done.',
            do: [{math: '= 9\\,\\cblue{(9^k - 2^k)} + \\cyellow{7 \\cdot 2^k}', id: 'd'}, {box: 'd'}]}
        ]
      },
      {
        chapter: 'Inequalities',
        layout: 'board',
        beats: [
          {say: 'Inequalities often hold only from some point on. Compare two to the n with n squared.',
            do: [{title: 'From some point on'}, {table: [['$n$', '$1$', '$2$', '$3$', '$4$', '$5$', '$6$'], ['$2^n$', '$2$', '$4$', '$8$', '$16$', '$32$', '$64$'], ['$n^2$', '$1$', '$4$', '$9$', '$16$', '$25$', '$36$']], id: 't'}]},
          {say: 'Your turn. From which n onwards is two to the n always bigger than n squared?',
            do: [{try: 'Find the smallest $N$ with $2^n > n^2$ for all $n \\ge N$.', seconds: 7}]},
          {say: 'It fails at two, three and four, and holds at five. So the answer is five, provided the step works from there.',
            do: [{answer: '$N = 5$'}]},
          {say: 'The step: double both sides. Two to the k plus one is more than two k squared, and two k squared is at least k plus one squared once k is three or more.',
            do: [{clear: 'board'}, {math: '2^{k+1} > 2k^2 \\ge (k + 1)^2 \\quad (k \\ge 3)', id: 'a'}, {box: 'a'}]}
        ]
      },
      {
        chapter: 'Strong induction',
        layout: 'split',
        figure: {view: [7.2, 17.8, -1.6, 3.4]},
        beats: [
          {say: 'Stamps come in three pence and five pence. Which amounts can you pay exactly? Seven is impossible. But eight, nine and ten all work.',
            do: [{title: 'Stamps: $3$p and $5$p'}, {draw: [{seg: [[7.5, 0], [17.5, 0]], color: 'muted'}, ...[8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map(n => ({label: [n, -0.6], text: `$${n}$`}))]},
              {draw: [{point: [8, 0], id: 'b8', color: 'green'}, {point: [9, 0], id: 'b9', color: 'green'}, {point: [10, 0], id: 'b10', color: 'green'}]},
              {math: '8 = 3 + 5, \\; 9 = 3 + 3 + 3, \\; 10 = 5 + 5', id: 'a'}]},
          {say: 'Now jump. Any amount from eleven up is an earlier amount plus one three pence stamp.',
            do: [{draw: [{vector: [[8, 0.25], [11, 0.25]], color: 'yellow'}, {vector: [[9, 0.9], [12, 0.9]], color: 'yellow'}, {vector: [[10, 1.55], [13, 1.55]], color: 'yellow'}]},
              {draw: [{point: [11, 0], color: 'blue'}, {point: [12, 0], color: 'blue'}, {point: [13, 0], color: 'blue'}]}]},
          {say: 'And again, from those to the next three. The step uses a case three back, not just the one before, so this is strong induction.',
            do: [{draw: [{vector: [[11, 0.25], [14, 0.25]], color: 'yellow'}, {vector: [[12, 0.9], [15, 0.9]], color: 'yellow'}, {vector: [[13, 1.55], [16, 1.55]], color: 'yellow'}, {vector: [[14, 2.2], [17, 2.2]], color: 'yellow'}]},
              {draw: [{point: [14, 0], color: 'blue'}, {point: [15, 0], color: 'blue'}, {point: [16, 0], color: 'blue'}, {point: [17, 0], color: 'blue'}]},
              {math: 'n = (n - 3) + 3', id: 'b'}]},
          {say: 'Because the step reaches back three, you need three base cases. With only eight checked, nine and ten would never be covered.',
            do: [{clear: 'board'}, {text: 'Step reaches back $3$, so check $3$ base cases', tone: 'warn'}, {highlight: 'b9'}, {highlight: 'b10'}]}
        ]
      },
      {
        chapter: 'Contradiction',
        layout: 'board',
        beats: [
          {say: 'Proof by contradiction: assume the opposite, and reach something impossible. The classic is the square root of two.',
            do: [{title: 'Proof by contradiction'}, {math: '\\sqrt2 = \\frac{p}{q} \\text{ in lowest terms}', id: 'a'}]},
          {say: 'Square it. p squared is two q squared, so p is even. Write p as two m. Then q squared is two m squared, so q is even too.',
            do: [{math: 'p^2 = 2q^2 \\Rightarrow p = 2m \\Rightarrow q^2 = 2m^2', id: 'b'}]},
          {say: 'Both even, but we said lowest terms. Contradiction. So the square root of two is irrational.',
            do: [{text: '$p$, $q$ both even: **contradiction**', tone: 'warn'}]},
          {say: 'Euclid used the same shape for primes. Suppose there are only finitely many. Multiply them all and add one.',
            do: [{clear: 'board'}, {math: 'N = p_1 p_2 \\cdots p_k + 1', id: 'c'}]},
          {say: 'Every listed prime leaves remainder one, so a prime factor of N is missing from the list. Careful: N need not be prime. Two times three times five times seven times eleven times thirteen, plus one, is fifty nine times five hundred and nine.',
            do: [{math: '30031 = 59 \\times 509', id: 'd'}, {box: 'd'}]}
        ]
      },
      {
        chapter: 'The extremal principle',
        layout: 'split',
        figure: {view: [-3, 3, -3, 3], equal: true},
        beats: [
          {say: 'Numbers sit around a circle, and each one is the average of its two neighbours. Show they are all equal.',
            do: [{title: 'Look at the largest'}, {draw: {poly: [[0, 2.2], [1.905, 1.1], [1.905, -1.1], [0, -2.2], [-1.905, -1.1], [-1.905, 1.1]], id: 'hex', color: 'blue'}},
              {draw: [{point: [0, 2.2], id: 'top', color: 'pink', label: '$M$', anchor: 'n'}, {point: [1.905, 1.1], color: 'white', label: '$b$', anchor: 'e'}, {point: [-1.905, 1.1], color: 'white', label: '$a$', anchor: 'w'},
                {point: [1.905, -1.1], color: 'white'}, {point: [0, -2.2], color: 'white'}, {point: [-1.905, -1.1], color: 'white'}]}]},
          {say: 'There are finitely many numbers, so one is the largest. Call it M. Its neighbours average to M.',
            do: [{math: 'a + b = 2M', id: 'a'}, {highlight: 'top'}]},
          {say: 'But neither neighbour can be bigger than M. The only way two numbers at most M can average to M is if both equal M.',
            do: [{math: 'a, b \\le M \\;\\Rightarrow\\; a = b = M', id: 'b'}, {box: 'b'}]},
          {say: 'Now the neighbours are largest too, so their neighbours are M as well. The M spreads all the way round.',
            do: [{draw: [{point: [1.905, 1.1], color: 'pink'}, {point: [-1.905, 1.1], color: 'pink'}, {point: [1.905, -1.1], color: 'pink'}, {point: [-1.905, -1.1], color: 'pink'}, {point: [0, -2.2], color: 'pink'}]},
              {text: 'Every number equals $M$', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Traps',
        layout: 'board',
        beats: [
          {say: 'A famous false proof says all horses are the same colour. The step from k to k plus one uses two overlapping groups of k.',
            do: [{title: 'Spot the flaw'}, {text: '“All horses are the same colour”', tone: 'warn'}]},
          {say: 'But from one horse to two, the groups are horse one and horse two. They do not overlap at all, so the chain breaks at the very first link.',
            do: [{math: '\\{1\\} \\cap \\{2\\} = \\varnothing', id: 'a'}, {box: 'a'}]},
          {say: 'Other traps: forgetting the base case, assuming the statement you want to prove, and too few base cases in strong induction.',
            do: [{list: ['Always check the base case', 'Use $P(k)$, never assume $P(k + 1)$', 'Enough base cases for strong induction']}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Recap. Induction: a base case, and a step from k to k plus one. Strong induction may use all earlier cases, with enough base cases.',
            do: [{title: 'Recap'}, {list: ['Induction: base case + step', 'Strong induction: enough base cases', 'Contradiction: assume the exact negation', 'Extremal: look at the largest or smallest']}]},
          {say: 'Contradiction: assume the exact opposite and reach the impossible. And the extremal principle: start with the biggest or smallest case.',
            do: [{math: 'P(1) \\;\\wedge\\; \\bigl(P(k) \\Rightarrow P(k + 1)\\bigr)', id: 'z'}, {box: 'z'}]}
        ]
      }
    ]
  }
};
