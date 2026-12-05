// Functional equations: substituting special values (0, 1, x = y, y = −x, swapping x and 1/x or −x),
// finding f(0) and splitting into cases, injectivity and surjectivity, Cauchy's equation over the integers
// and rationals (and reducing other equations to it), recursions on the integers solved by telescoping,
// and always checking a candidate. Typed answers: a value f(a), a number of solutions, or f(x) itself.
import {tex, plain, simplify} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** The fraction p/q ready to be multiplied: negative ones get brackets. */
const par = (p, q) => (p < 0 ? `\\left(${tex.frac(p, q)}\\right)` : tex.frac(p, q));
/** Digits of n in base b, most significant first. */
const digits = (n, b) => { const d = []; while (n > 0) { d.unshift(n % b); n = Math.floor(n / b); } return d; };

export default {
  id: 'al-functional',
  title: 'Functional equations',
  unit: 'algebra',
  tier: 'olympiad',
  requires: ['al-polynomials', 'al-inequalities'],
  contests: ['BMO1', 'BMO2', 'USAMO', 'IMO', 'AIME'],
  summary: 'Find an unknown function from an equation it satisfies, by substituting clever values, spotting structure like Cauchy’s equation, and always checking the answer.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'In a functional equation the unknown is a whole function. “Find all $f$ with $f(x)f(y) - f(xy) = x + y$” means: which rules for $f$ make that true for **every** pair $x, y$? The equation is a machine that produces as many facts as you like, one for each substitution. The art is choosing substitutions that make terms collapse, and the discipline is checking at the end that your candidate really works.',
    sections: [
      {
        title: 'Substitute special values',
        body: [
          'Start with the values that make things vanish or repeat: $x = 0$, $y = 0$, $x = y$, $y = -x$, $y = 1$. Each one is a new equation, usually simpler than the original.',
          'For $f(x)f(y) - f(xy) = x + y$: putting $x = y = 0$ gives $f(0)^2 - f(0) = 0$, so $f(0) = 0$ or $f(0) = 1$. Putting $y = 0$ gives $f(0)\\bigl(f(x) - 1\\bigr) = x$. If $f(0) = 0$ this says $0 = x$ for every $x$, which is absurd; so $f(0) = 1$ and $f(x) = x + 1$.',
          'When the equation links $f(x)$ to $f\\left(\\tfrac1x\\right)$ or to $f(-x)$, substitute the partner too. You get **two** equations in the two unknowns $f(x)$ and $f\\left(\\tfrac1x\\right)$, and you solve them like simultaneous equations.'
        ],
        tip: 'Write down every substitution you try, even the useless ones. Patterns appear when you can see several at once.'
      },
      {
        title: 'Check the candidate',
        body: [
          'Substitutions give **necessary** conditions: “if $f$ is a solution, then $f(x) = x + 1$.” They do not prove that $x + 1$ is a solution. Finish by putting your candidate back into the original equation: $(x + 1)(y + 1) - (xy + 1) = x + y$. ✓',
          'Skipping this step is the most common way to lose marks. Some equations have no solutions at all, and the derivation looks just as convincing.'
        ]
      },
      {
        title: 'Cauchy’s equation',
        body: [
          '**Cauchy’s functional equation** is $f(x + y) = f(x) + f(y)$. Putting $x = y = 0$ gives $f(0) = 0$; then $y = -x$ gives $f(-x) = -f(x)$.',
          'By induction $f(n) = nf(1)$ for every positive integer $n$, and so for every integer. For a fraction, $q\\,f\\left(\\tfrac{p}{q}\\right) = f(p) = p\\,f(1)$, so over the **rationals** the only solutions are $f(x) = cx$ with $c = f(1)$. (Over the reals you also need a mild extra condition such as monotonic or continuous.)',
          'Many equations reduce to Cauchy’s. If $f(x + y) = f(x) + f(y) + 2xy$, then $g(x) = f(x) - x^2$ satisfies $g(x + y) = g(x) + g(y)$. Similarly $f(xy) = f(x) + f(y)$ behaves like a logarithm and $f(x + y) = f(x)f(y)$ like a power.'
        ],
        formula: 'f(x + y) = f(x) + f(y) \\text{ on } \\mathbb{Q} \\;\\Longrightarrow\\; f(x) = cx'
      },
      {
        title: 'Injective and surjective',
        body: [
          '$f$ is **injective** if $f(a) = f(b)$ forces $a = b$; it is **surjective** if every value is hit. Proving one of these lets you cancel $f$ or substitute “the value whose image is $0$”.',
          'In $f\\bigl(x + f(y)\\bigr) = f(x) + y$: if $f(a) = f(b)$, the left side is the same for $y = a$ and $y = b$, so $a = b$, and $f$ is injective. Now $y = 0$ gives $f\\bigl(x + f(0)\\bigr) = f(x)$, and injectivity gives $f(0) = 0$.'
        ]
      },
      {
        title: 'Recursions on the integers',
        body: [
          'An equation like $f(n + 1) = f(n) + 2n + 1$ with $f(0) = 0$ determines $f$ one step at a time. Adding the steps from $0$ to $n - 1$ makes the left side **telescope**: $f(n) - f(0) = 1 + 3 + \\dots + (2n - 1) = n^2$.',
          'Guess the closed form from small cases, then prove it by induction, which is just checking that it obeys the step and the starting value.',
          'Rules like $f(2n) = f(n)$, $f(2n + 1) = f(n) + 1$ read the binary digits of $n$: here $f(n)$ counts the $1$s in base $2$.'
        ],
        formula: 'f(n) = f(0) + \\sum_{k=0}^{n-1} \\bigl(f(k + 1) - f(k)\\bigr)'
      }
    ],
    keyFacts: [
      {label: 'First moves', tex: 'x = 0,\\; y = 0,\\; x = y,\\; y = -x,\\; y = 1'},
      {label: 'Cauchy’s equation on $\\mathbb{Q}$', tex: 'f(x + y) = f(x) + f(y) \\Rightarrow f(x) = cx'},
      {label: 'Reduce to Cauchy', tex: 'f(x + y) = f(x) + f(y) + 2xy \\Rightarrow f(x) - x^2 \\text{ is additive}'},
      {label: 'Injective', tex: 'f(a) = f(b) \\Rightarrow a = b'},
      {label: 'Telescoping a recursion', tex: 'f(n) = f(0) + \\textstyle\\sum_{k<n} \\bigl(f(k+1) - f(k)\\bigr)'},
      {label: 'Always', tex: '\\text{substitute the candidate back in}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Find $f(0)$ first',
      level: 1,
      question: 'Find all functions $f:\\mathbb{R} \\to \\mathbb{R}$ with $f(x)f(y) - f(xy) = x + y$ for all real $x, y$, and hence find $f(2025)$.',
      steps: [
        {text: 'Put $x = y = 0$ to learn about the single number $f(0)$; the right-hand side becomes $0$.', tex: 'f(0)^2 - f(0) = 0 \\;\\Rightarrow\\; f(0) = 0 \\text{ or } 1'},
        {text: 'Put $y = 0$ to bring a general $x$ back in while keeping $f(0)$.', tex: 'f(x)f(0) - f(0) = x'},
        {text: 'If $f(0) = 0$ the left side is $0$ for every $x$, but the right side is $x$: impossible for $x = 1$. So $f(0) = 1$.', tex: 'f(x) - 1 = x \\;\\Rightarrow\\; f(x) = x + 1'},
        {text: 'Substitutions only show what $f$ must be. Check it really works.', tex: '(x + 1)(y + 1) - (xy + 1) = x + y \\;\\checkmark'}
      ],
      answer: '$f(x) = x + 1$ is the only solution, so $f(2025) = 2026$.'
    },
    {
      title: 'Swap $x$ and $\\tfrac1x$',
      level: 2,
      question: 'For every $x \\ne 0$, $f(x) + 2f\\left(\\tfrac1x\\right) = 3x$. Find $f(2)$.',
      steps: [
        {text: 'The equation links $f(x)$ to $f\\left(\\tfrac1x\\right)$, so substitute $x = 2$ and its partner $x = \\tfrac12$.', tex: 'f(2) + 2f\\left(\\tfrac12\\right) = 6, \\qquad f\\left(\\tfrac12\\right) + 2f(2) = \\tfrac32'},
        {text: 'These are simultaneous equations. Double the second and subtract the first to eliminate $f\\left(\\tfrac12\\right)$.', tex: '3f(2) = 3 - 6 = -3'},
        {text: 'So $f(2) = -1$. Doing the same with a general $x$ gives $f(x) = \\tfrac{2}{x} - x$, and $\\tfrac22 - 2 = -1$ agrees.', tex: 'f(2) = -1'}
      ],
      answer: '$f(2) = -1$'
    },
    {
      title: 'Reduce to Cauchy’s equation',
      level: 2,
      question: '$f:\\mathbb{Z} \\to \\mathbb{Z}$ satisfies $f(x + y) = f(x) + f(y) + 2xy$ for all integers $x, y$, and $f(1) = 3$. Find $f(5)$.',
      steps: [
        {text: 'The extra $2xy$ is exactly what $(x + y)^2$ produces, so subtract $x^2$ to remove it.', tex: 'g(x) = f(x) - x^2'},
        {text: 'Then $g(x + y) = f(x + y) - (x + y)^2 = f(x) + f(y) + 2xy - x^2 - 2xy - y^2 = g(x) + g(y)$: Cauchy’s equation.', tex: 'g(x + y) = g(x) + g(y)'},
        {text: 'On the integers, Cauchy gives $g(n) = n\\,g(1)$, and $g(1) = 3 - 1 = 2$.', tex: 'f(n) = n^2 + 2n'},
        {text: 'Check: $(x + y)^2 + 2(x + y) = (x^2 + 2x) + (y^2 + 2y) + 2xy$. ✓ So $f(5) = 25 + 10$.', tex: 'f(5) = 35'}
      ],
      answer: '$f(5) = 35$'
    },
    {
      title: 'A telescoping recursion',
      level: 1,
      question: '$f(1) = 4$ and $f(n + 1) = f(n) + 2n + 3$ for every positive integer $n$. Find $f(20)$.',
      steps: [
        {text: 'Compute a few values to see a pattern: $f(1) = 4$, $f(2) = 9$, $f(3) = 16$, $f(4) = 25$.', tex: '4,\\; 9,\\; 16,\\; 25'},
        {text: 'Guess $f(n) = (n + 1)^2$. It has the right start, and it obeys the step because $(n + 2)^2 - (n + 1)^2 = 2n + 3$. By induction the guess is right for all $n$.', tex: 'f(n) = (n + 1)^2'},
        {text: 'Put $n = 20$.', tex: 'f(20) = 21^2 = 441'}
      ],
      answer: '$f(20) = 441$'
    },
    {
      title: 'Injectivity does the work',
      level: 3,
      question: 'How many functions $f:\\mathbb{Q} \\to \\mathbb{Q}$ satisfy $f\\bigl(x + f(y)\\bigr) = f(x) + y$ for all rationals $x, y$?',
      steps: [
        {text: '$f$ is injective: if $f(a) = f(b)$, then the left side is the same for $y = a$ and $y = b$, so $f(x) + a = f(x) + b$.', tex: 'f(a) = f(b) \\Rightarrow a = b'},
        {text: 'Put $y = 0$: $f\\bigl(x + f(0)\\bigr) = f(x)$. By injectivity $x + f(0) = x$, so $f(0) = 0$. Then $x = 0$ gives $f(f(y)) = y$.', tex: 'f(0) = 0, \\quad f(f(y)) = y'},
        {text: 'Replace $y$ by $f(y)$ in the original equation and use $f(f(y)) = y$: this is Cauchy’s equation.', tex: 'f(x + y) = f(x) + f(y)'},
        {text: 'Over $\\mathbb{Q}$, $f(x) = cx$. Then $f(f(y)) = c^2 y = y$, so $c = 1$ or $c = -1$. Both check: $-(x - y) = -x + y$.', tex: 'f(x) = x \\text{ or } f(x) = -x'}
      ],
      answer: 'Exactly $2$ functions.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Deriving $f(x) = x + 1$ from substitutions and stopping there.',
      right: 'Substitute $f(x) = x + 1$ back into the original equation and confirm both sides agree for all $x, y$.',
      why: 'Substitutions give conditions a solution must satisfy. Only the check shows that a solution exists at all.'
    },
    {
      wrong: '“Assume $f(x) = ax + b$” and solve for $a$ and $b$.',
      right: 'Use substitutions (or Cauchy’s equation) to **prove** the form of $f$; a guessed form can be used only to spot the answer.',
      why: 'Assuming the form may miss solutions that are not linear (such as $f(x) = x^2$) or invent a linear one that the real problem rules out.'
    },
    {
      wrong: 'From $f(0)\\bigl(f(x) - 1\\bigr) = x$, dividing straight away by $f(0)$.',
      right: 'First deal with the case $f(0) = 0$ separately; only then divide.',
      why: 'Dividing by something that might be zero silently throws away a case. Here that case is impossible, but you must say why.'
    },
    {
      wrong: 'Over the reals, “$f(x + y) = f(x) + f(y)$, so $f(x) = cx$.”',
      right: 'This is proved for rational $x$. For all real $x$ you need an extra fact, such as $f$ being increasing, continuous, or bounded on an interval.',
      why: 'Without an extra condition there are wild, non-linear solutions over the reals (built with a Hamel basis), even though none can be written down explicitly.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: '$f:\\mathbb{R} \\to \\mathbb{R}$ satisfies $f(x + y) = f(x) + f(y)$ for all real $x, y$. Find $f(0)$.',
      answer: {type: 'number', value: 0},
      hint: 'Put $x = y = 0$.',
      solution: ['With $x = y = 0$: $f(0) = f(0) + f(0)$.', 'Subtract $f(0)$ from both sides: $f(0) = 0$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'A function on the positive integers has $f(1) = 5$ and $f(n + 1) = f(n) + 3$ for every $n$. Find $f(100)$.',
      answer: {type: 'number', value: 302},
      hint: 'How many steps of $+3$ take you from $f(1)$ to $f(100)$?',
      solution: ['Each step adds $3$, and there are $99$ steps from $1$ to $100$.', '$f(100) = 5 + 99 \\times 3 = 302$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: '$f$ is defined on the positive reals, with $f(xy) = f(x) + f(y)$ for all $x, y > 0$ and $f(2) = 3$. Find $f(32)$.',
      answer: {type: 'number', value: 15},
      hint: 'Write $32$ as a product of $2$s.',
      solution: ['$f(4) = f(2) + f(2) = 6$, and in general $f(2^n) = n f(2)$ by induction.', '$32 = 2^5$, so $f(32) = 5 \\times 3 = 15$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: '$f:\\mathbb{R} \\to \\mathbb{R}$ satisfies $f(x + y) = f(x)f(y)$ for all real $x, y$, and $f(2) = 5$. Find $f(6)$.',
      answer: {type: 'number', value: 125},
      hint: '$6 = 2 + 2 + 2$.',
      solution: ['$f(4) = f(2 + 2) = f(2)^2 = 25$.', '$f(6) = f(4 + 2) = 25 \\times 5 = 125$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Which function satisfies $f(x + y) = f(x) + f(y) + 1$ for all real $x$ and $y$?',
      answer: {type: 'mcq', choices: ['$f(x) = x - 1$', '$f(x) = x + 1$', '$f(x) = 2x$', '$f(x) = x^2$'], correct: 0,
        why: {1: 'Left: $x + y + 1$. Right: $(x + 1) + (y + 1) + 1 = x + y + 3$. They differ.', 2: 'Left: $2x + 2y$. Right: $2x + 2y + 1$.', 3: 'Left: $x^2 + 2xy + y^2$. Right: $x^2 + y^2 + 1$, which differs unless $2xy = 1$.'}},
      hint: 'Check each candidate by substituting it into both sides. Also, $x = y = 0$ tells you $f(0)$.',
      solution: ['$x = y = 0$ gives $f(0) = 2f(0) + 1$, so $f(0) = -1$, which only the first choice has.', 'Check: $(x + y) - 1 = (x - 1) + (y - 1) + 1$. ✓']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'For every real $x$, $f(x) + 2f(-x) = 3x + 6$. Find $f(5)$.',
      answer: {type: 'number', value: -13},
      hint: 'Put $x = 5$ and $x = -5$, and solve the two equations together.',
      solution: ['$x = 5$: $f(5) + 2f(-5) = 21$. $x = -5$: $f(-5) + 2f(5) = -9$.', 'Double the second and subtract the first: $3f(5) = -18 - 21 = -39$.', 'So $f(5) = -13$. (In general $f(x) = 2 - 3x$, which checks.)']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: '$f:\\mathbb{Q} \\to \\mathbb{Q}$ satisfies $f(x + y) = f(x) + f(y)$ for all rationals $x, y$, and $f(4) = 6$. Find $f\\left(\\tfrac{10}{3}\\right)$.',
      answer: {type: 'number', value: 5},
      hint: 'Over the rationals Cauchy’s equation forces $f(x) = cx$. Find $c$.',
      solution: ['By Cauchy’s equation $f(n) = nf(1)$, so $f(1) = \\tfrac64 = \\tfrac32$.', '$3f\\left(\\tfrac{10}{3}\\right) = f(10) = 15$, so $f\\left(\\tfrac{10}{3}\\right) = 5$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: '$f(0) = 3$ and $f(n + 1) = f(n) + 2n + 1$ for every non-negative integer $n$. Find $f(12)$.',
      answer: {type: 'number', value: 147},
      hint: 'Add up the steps: $1 + 3 + 5 + \\dots$.',
      solution: ['Telescoping, $f(12) - f(0) = 1 + 3 + \\dots + 23$, the first $12$ odd numbers.', 'That sum is $12^2 = 144$, so $f(12) = 3 + 144 = 147$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'For every $x \\ne 0$, $2f(x) - f\\left(\\tfrac1x\\right) = x$. Find $f(2)$.',
      answer: {type: 'number', value: 3 / 2},
      hint: 'Use $x = 2$ and $x = \\tfrac12$.',
      solution: ['$x = 2$: $2f(2) - f\\left(\\tfrac12\\right) = 2$. $x = \\tfrac12$: $2f\\left(\\tfrac12\\right) - f(2) = \\tfrac12$.', 'Double the first and add the second: $3f(2) = 4 + \\tfrac12 = \\tfrac92$.', 'So $f(2) = \\tfrac32$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: '$f:\\mathbb{Z} \\to \\mathbb{Z}$ satisfies $f(x + y) = f(x) + f(y) + 6xy$ for all integers $x, y$, and $f(1) = 5$. Find $f(10)$.',
      answer: {type: 'number', value: 320},
      hint: 'Which multiple of $x^2$ produces the extra $6xy$? Subtract it to get Cauchy’s equation.',
      solution: ['Let $g(x) = f(x) - 3x^2$. Then $g(x + y) = g(x) + g(y)$, since $3(x + y)^2 = 3x^2 + 3y^2 + 6xy$.', 'So $g(n) = n\\,g(1) = 2n$ and $f(n) = 3n^2 + 2n$.', '$f(10) = 300 + 20 = 320$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Find the function $f:\\mathbb{R} \\to \\mathbb{R}$ such that $f(x)f(y) - f(xy) = 2x + 2y + 2$ for all real $x, y$. Give $f(x)$.',
      answer: {type: 'expr', value: 'x+2'},
      hint: 'Find the possible values of $f(0)$ from $x = y = 0$, then put $y = 0$ in each case.',
      solution: ['$x = y = 0$: $f(0)^2 - f(0) = 2$, so $f(0) = 2$ or $f(0) = -1$.', '$y = 0$: $f(0)\\bigl(f(x) - 1\\bigr) = 2x + 2$. If $f(0) = -1$ then $f(x) = -2x - 1$, but this fails the original equation at $x = y = 1$: $f(1) = -3$ gives $9 - (-3) = 12 \\ne 6$.', 'If $f(0) = 2$ then $f(x) = x + 2$, and indeed $(x + 2)(y + 2) - (xy + 2) = 2x + 2y + 2$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'A function on the positive integers has $f(1) = 1$, $f(2n) = f(n)$ and $f(2n + 1) = f(n) + 1$. Find $f(2025)$.',
      answer: {type: 'number', value: 8},
      hint: 'Halving $n$ deletes its last binary digit. What do the rules count?',
      solution: ['Writing $n$ in base $2$, $2n$ appends a $0$ and $2n + 1$ appends a $1$, so $f(n)$ counts the $1$s in the binary form of $n$.', '$2025 = 1024 + 512 + 256 + 128 + 64 + 32 + 8 + 1 = 11111101001_2$.', 'That has $8$ ones, so $f(2025) = 8$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: '$f:\\mathbb{R} \\to \\mathbb{R}$ satisfies $f(f(x)) = 2x + 3$ for every real $x$, and $f(0) = 1$. Find $f(9)$.',
      answer: {type: 'number', value: 13},
      hint: 'Apply $f$ to both sides of $f(0) = 1$, and keep going.',
      solution: ['$f(1) = f(f(0)) = 3$. Then $f(3) = f(f(1)) = 2 + 3 = 5$.', '$f(5) = f(f(3)) = 6 + 3 = 9$, and $f(9) = f(f(5)) = 10 + 3 = 13$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'For every real $x \\ne 0, 1$, $f(x) + f\\left(\\dfrac{x - 1}{x}\\right) = 1 + x$. Find $f(2)$.',
      answer: {type: 'number', value: 3 / 4},
      hint: 'Apply the map $x \\mapsto \\tfrac{x - 1}{x}$ repeatedly, starting from $2$. It comes back after three steps.',
      solution: ['$2 \\mapsto \\tfrac12 \\mapsto -1 \\mapsto 2$. So $f(2) + f\\left(\\tfrac12\\right) = 3$, $f\\left(\\tfrac12\\right) + f(-1) = \\tfrac32$, $f(-1) + f(2) = 0$.', 'Adding all three: $2\\bigl(f(2) + f(\\tfrac12) + f(-1)\\bigr) = \\tfrac92$, so the three values sum to $\\tfrac94$.', 'Subtract the second equation: $f(2) = \\tfrac94 - \\tfrac32 = \\tfrac34$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'How many functions $f:\\mathbb{Q} \\to \\mathbb{Q}$ satisfy $f\\bigl(x + f(y)\\bigr) = f(x) + y$ for all rationals $x, y$?',
      answer: {type: 'number', value: 2},
      hint: 'Show $f$ is injective, find $f(0)$, then reach Cauchy’s equation.',
      solution: ['If $f(a) = f(b)$ then $y = a$ and $y = b$ give the same left side, so $a = b$: $f$ is injective.', '$y = 0$ and injectivity give $f(0) = 0$; then $x = 0$ gives $f(f(y)) = y$. Replacing $y$ by $f(y)$ gives $f(x + y) = f(x) + f(y)$.', 'So $f(x) = cx$ with $c^2 = 1$: $f(x) = x$ and $f(x) = -x$, and both check. There are $2$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'How many functions $f:\\mathbb{R} \\to \\mathbb{R}$ satisfy both $f(x + y) = f(x) + f(y)$ and $f(xy) = f(x)f(y)$ for all real $x, y$?',
      answer: {type: 'number', value: 2},
      hint: 'From $f(x^2) = f(x)^2$, what can you say about $f$ on non-negative numbers? Use that to show $f$ is increasing.',
      solution: ['$f(x^2) = f(x)^2 \\ge 0$, so $f(t) \\ge 0$ for $t \\ge 0$. Then for $y > x$, $f(y) - f(x) = f(y - x) \\ge 0$, so $f$ is increasing.', 'An increasing solution of Cauchy’s equation is $f(x) = cx$ (squeeze each real between rationals).', 'Then $cxy = c^2xy$ gives $c = 0$ or $c = 1$: $f(x) = 0$ and $f(x) = x$. There are $2$.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: '$f$ maps positive integers to positive integers, is strictly increasing, and satisfies $f(f(n)) = 3n$ for every $n$. Find $f(10)$.',
      answer: {type: 'number', value: 19},
      hint: 'First pin down $f(1)$: it cannot be $1$, and $f(f(1)) = 3$. Then follow the chain $1 \\to 2 \\to 3 \\to 6 \\to 9 \\to 18 \\to 27$.',
      solution: ['If $f(1) = 1$ then $f(f(1)) = 1 \\ne 3$, so $f(1) \\ge 2$; and $f(1) < f(f(1)) = 3$, so $f(1) = 2$. Then $f(2) = 3$, $f(3) = 6$, $f(6) = 9$, $f(9) = 18$, $f(18) = 27$.', 'The $8$ values $f(10) < f(11) < \\dots < f(17)$ are integers strictly between $f(9) = 18$ and $f(18) = 27$.', 'There are exactly $8$ such integers, $19, \\dots, 26$, so $f(10) = 19$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Cauchy's equation over Q: f(a) = b, find f(t)
      id: 'g-cauchy', level: 1,
      make(r) {
        const a = r.int(2, 6), b = r.nonzero(-12, 12);
        let tn, td;
        do {
          [tn, td] = r.chance(0.5) ? [r.int(2, 15), 1] : simplify(r.int(1, 11), r.int(2, 5));
        } while ((td === 1 && (tn === a || tn === 1)));
        const t = tn / td;
        const [cn, cd] = simplify(b, a);
        const val = b * t / a;
        return {
          calc: false,
          prompt: `$f:\\mathbb{Q} \\to \\mathbb{Q}$ satisfies $f(x + y) = f(x) + f(y)$ for all rationals $x, y$, and $f(${a}) = ${b}$. Find $f\\left(${tex.frac(tn, td)}\\right)$.`,
          answer: {type: 'number', value: val},
          hint: 'Over the rationals Cauchy’s equation forces $f(x) = cx$, where $c = f(1)$.',
          solution: [`By induction $f(n) = nf(1)$, so $${a}f(1) = ${b}$ and $f(1) = ${tex.frac(cn, cd)}$.`,
            td === 1 ? `So $f(${tn}) = ${tn} \\times ${par(cn, cd)} = ${tex.frac(b * tn, a)}$.` : `$${td}\\,f\\left(${tex.frac(tn, td)}\\right) = f(${tn}) = ${tex.frac(b * tn, a)}$, so $f\\left(${tex.frac(tn, td)}\\right) = ${tex.frac(b * tn, a * td)}$.`]
        };
      }
    },
    {
      // Arithmetic or geometric recursion
      id: 'g-step', level: 1,
      make(r) {
        if (r.chance(0.6)) {
          const d = r.nonzero(-7, 9), a = r.int(0, 3), c = r.int(-10, 20), N = r.int(a + 10, a + 120);
          return {
            calc: false,
            prompt: `A function on the integers has $f(${a}) = ${c}$ and $f(n + 1) = f(n) ${d < 0 ? '-' : '+'} ${Math.abs(d)}$ for every $n$. Find $f(${N})$.`,
            answer: {type: 'number', value: c + (N - a) * d},
            hint: `Count the steps from $${a}$ to $${N}$.`,
            solution: [`There are $${N - a}$ steps, each changing $f$ by $${d}$.`, `$f(${N}) = ${c} ${d < 0 ? '-' : '+'} ${N - a} \\times ${Math.abs(d)} = ${c + (N - a) * d}$.`]
          };
        }
        const k = r.pick([2, 3, -2]), c = r.int(1, 5), N = r.int(4, k === 3 ? 6 : 8);
        return {
          calc: false,
          prompt: `$f(0) = ${c}$ and $f(n + 1) = ${k}f(n)$ for every non-negative integer $n$. Find $f(${N})$.`,
          answer: {type: 'number', value: c * k ** N},
          hint: 'Each step multiplies by the same number.',
          solution: [`By induction $f(n) = ${c} \\times (${k})^n$.`, `$f(${N}) = ${c} \\times (${k})^{${N}} = ${tex.num(c * k ** N)}$.`]
        };
      }
    },
    {
      // f(n + 1) = f(n) + 2an + b: telescoping to a quadratic
      id: 'g-telescope', level: 2,
      make(r) {
        const a = r.int(1, 3), b = r.nonzero(-3, 5), c = r.int(-5, 10), N = r.int(6, 25);
        const f = n => a * n * (n - 1) + b * n + c;
        const step = `${2 * a === 1 ? '' : 2 * a}n${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b)}` : ''}`;
        return {
          calc: false,
          prompt: `$f(0) = ${c}$ and $f(n + 1) = f(n) + ${step}$ for every non-negative integer $n$. Find $f(${N})$.`,
          answer: {type: 'number', value: f(N)},
          hint: 'Add the steps from $n = 0$ to $n = N - 1$: the left side telescopes.',
          solution: [`$f(${N}) - f(0) = \\sum_{k=0}^{${N - 1}} (${2 * a}k ${b < 0 ? '-' : '+'} ${Math.abs(b)}) = ${2 * a} \\times \\tfrac{${N - 1} \\times ${N}}{2} ${b < 0 ? '-' : '+'} ${Math.abs(b)} \\times ${N}$.`,
            `That is $${a * N * (N - 1)} ${b < 0 ? '-' : '+'} ${Math.abs(b * N)} = ${a * N * (N - 1) + b * N}$, so $f(${N}) = ${f(N)}$.`]
        };
      }
    },
    {
      // Swap x with −x or 1/x and solve two equations
      id: 'g-swap', level: 2,
      make(r) {
        const k = r.pick([2, 3, -2, -3, 4]);
        if (r.chance(0.5)) {
          const p = r.nonzero(-6, 6), q = r.int(-8, 8), t = r.nonzero(-5, 5);
          // f(x) + k f(−x) = px + q  ⇒  f(x) = px/(1 − k) + q/(1 + k)
          const val = p * t / (1 - k) + q / (1 + k);
          const rhs = (x) => p * x + q;
          return {
            calc: false,
            prompt: `For every real $x$, $f(x) ${k < 0 ? '-' : '+'} ${Math.abs(k)}f(-x) = ${tex.poly([p, q])}$. Find $f(${t})$.`,
            answer: {type: 'number', value: val},
            hint: `Put $x = ${t}$ and $x = ${-t}$, then solve for $f(${t})$.`,
            solution: [`$x = ${t}$: $f(${t}) ${k < 0 ? '-' : '+'} ${Math.abs(k)}f(${-t}) = ${rhs(t)}$. $x = ${-t}$: $f(${-t}) ${k < 0 ? '-' : '+'} ${Math.abs(k)}f(${t}) = ${rhs(-t)}$.`,
              `Multiply the second by $${k}$ and subtract it from the first: $${1 - k * k}f(${t}) = ${rhs(t) - k * rhs(-t)}$.`,
              `So $f(${t}) = ${tex.frac(rhs(t) - k * rhs(-t), 1 - k * k)}$.`]
          };
        }
        const m = r.nonzero(-6, 6), t = r.pick([2, 3, 4, 5, -2, -3]);
        const A = m * t, B = m / t;   // f(t) + k f(1/t) = A; f(1/t) + k f(t) = B
        const val = (A - k * B) / (1 - k * k);
        return {
          calc: false,
          prompt: `For every $x \\ne 0$, $f(x) ${k < 0 ? '-' : '+'} ${Math.abs(k)}f\\left(\\tfrac1x\\right) = ${m === 1 ? '' : m === -1 ? '-' : m}x$. Find $f(${t})$.`,
          answer: {type: 'number', value: val},
          hint: `Put $x = ${t}$ and $x = ${tex.frac(1, t)}$, then solve for $f(${t})$.`,
          solution: [`$x = ${t}$: $f(${t}) ${k < 0 ? '-' : '+'} ${Math.abs(k)}f\\left(${tex.frac(1, t)}\\right) = ${tex.num(A)}$. $x = ${tex.frac(1, t)}$: $f\\left(${tex.frac(1, t)}\\right) ${k < 0 ? '-' : '+'} ${Math.abs(k)}f(${t}) = ${tex.frac(m, t)}$.`,
            `Multiply the second by $${k}$ and subtract it from the first: $${1 - k * k}f(${t}) = ${tex.frac(m * t * t - k * m, t)}$.`,
            `So $f(${t}) = ${tex.frac(m * t * t - k * m, t * (1 - k * k))}$.`]
        };
      }
    },
    {
      // Logarithm-like f(xy) = f(x) + f(y), or power-like f(x + y) = f(x)f(y)
      id: 'g-log-exp', level: 2,
      make(r) {
        if (r.chance(0.5)) {
          const a = r.pick([2, 3, 5]), b = r.nonzero(-6, 6), e = r.pick([-3, -2, -1, 2, 3, 4, 5, 0.5]);
          const askVal = e === 0.5 ? `f\\left(\\sqrt{${a}}\\right)` : e < 0 ? `f\\left(\\tfrac{1}{${a ** -e}}\\right)` : `f(${a ** e})`;
          const last = e === 0.5
            ? `$f(${a}) = f(\\sqrt{${a}}) + f(\\sqrt{${a}})$, so $${askVal} = ${tex.frac(b, 2)}$.`
            : e === -1 ? `$${askVal} = -f(${a}) = ${e * b}$.`
            : e < 0 ? `$${askVal} = -f(${a}^{${-e}}) = -${-e} \\times ${b < 0 ? `(${b})` : b} = ${e * b}$.` : `$${askVal} = f(${a}^{${e}}) = ${e} \\times ${b < 0 ? `(${b})` : b} = ${e * b}$.`;
          return {
            calc: false,
            prompt: `$f$ is defined on the positive reals, with $f(xy) = f(x) + f(y)$ for all $x, y > 0$ and $f(${a}) = ${b}$. Find $${askVal}$.`,
            answer: {type: 'number', value: e * b},
            hint: 'Find $f(1)$ first. Then think of $f$ as a logarithm: products become sums.',
            solution: ['$x = y = 1$ gives $f(1) = 2f(1)$, so $f(1) = 0$; then $f(x) + f\\left(\\tfrac1x\\right) = f(1) = 0$.',
              `By induction $f(${a}^k) = k f(${a}) = ${tex.coef(b, 'k', true)}$ for positive integers $k$.`, last]
          };
        }
        const a = r.pick([2, 3, 4, 5]), n = r.pick([-3, -2, -1, 2, 3, 4]);
        const val = a ** n;
        return {
          calc: false,
          prompt: `$f:\\mathbb{R} \\to \\mathbb{R}$ is never zero, satisfies $f(x + y) = f(x)f(y)$ for all real $x, y$, and $f(1) = ${a}$. Find $f(${n})$.`,
          answer: {type: 'number', value: val},
          hint: 'Find $f(0)$ first, then use $f(x)f(-x) = f(0)$.',
          solution: ['$x = y = 0$: $f(0) = f(0)^2$, and $f(0) \\ne 0$, so $f(0) = 1$. Then $f(x)f(-x) = 1$.',
            `By induction $f(n) = ${a}^n$ for $n \\ge 0$, and $f(-n) = \\dfrac{1}{${a}^n}$.`,
            `So $f(${n}) = ${tex.frac(n >= 0 ? a ** n : 1, n >= 0 ? 1 : a ** -n)}$.`]
        };
      }
    },
    {
      // f(x + y) = f(x) + f(y) + kxy on the integers: reduce to Cauchy
      id: 'g-cauchy-plus', level: 3,
      make(r) {
        const h = r.nonzero(-3, 4), k = 2 * h, c = r.int(-6, 9), N = r.pick([r.int(3, 12), -r.int(2, 6)]);
        const lin = c - h;   // f(n) = h n² + (c − h) n
        const val = h * N * N + lin * N;
        return {
          calc: false,
          prompt: `$f:\\mathbb{Z} \\to \\mathbb{Z}$ satisfies $f(x + y) = f(x) + f(y) ${k < 0 ? '-' : '+'} ${Math.abs(k)}xy$ for all integers $x, y$, and $f(1) = ${c}$. Find $f(${N})$.`,
          answer: {type: 'number', value: val},
          hint: `Subtract a multiple of $x^2$ that absorbs the $${k}xy$ term; what is left satisfies Cauchy’s equation.`,
          solution: [`Let $g(x) = f(x) ${h < 0 ? '+' : '-'} ${Math.abs(h) === 1 ? '' : Math.abs(h)}x^2$. Since $${h === 1 ? '' : h === -1 ? '-' : h}(x + y)^2 = ${h === 1 ? '' : h === -1 ? '-' : h}x^2 ${h < 0 ? '-' : '+'} ${Math.abs(h) === 1 ? '' : Math.abs(h)}y^2 ${k < 0 ? '-' : '+'} ${Math.abs(k)}xy$, we get $g(x + y) = g(x) + g(y)$.`,
            `On the integers $g(n) = n\\,g(1)$ with $g(1) = ${c} ${h < 0 ? '+' : '-'} ${Math.abs(h)} = ${lin}$, so $f(n) = ${tex.poly([h, lin, 0], 'n')}$.`,
            `$f(${N}) = ${tex.num(val)}$.`]
        };
      }
    },
    {
      // f(x)f(y) − f(xy) = t(x + y) + t² − t has the single solution f(x) = x + t
      id: 'g-product', level: 3,
      make(r) {
        let t;
        do { t = r.int(-5, 6); } while (t === 0 || t === 1);
        const C = t * t - t;
        const rhs = `${tex.coef(t, 'x', true)} ${t < 0 ? '-' : '+'} ${tex.coef(Math.abs(t), 'y', true)} ${C < 0 ? '-' : '+'} ${Math.abs(C)}`;
        const askExpr = r.chance(0.5);
        const N = r.int(2, 2030);
        const other = 1 - t;   // the second root of f(0)² − f(0) = C
        return {
          calc: false,
          prompt: askExpr
            ? `Find the function $f:\\mathbb{R} \\to \\mathbb{R}$ such that $f(x)f(y) - f(xy) = ${rhs}$ for all real $x, y$. Give $f(x)$.`
            : `$f:\\mathbb{R} \\to \\mathbb{R}$ satisfies $f(x)f(y) - f(xy) = ${rhs}$ for all real $x, y$. Find $f(${N})$.`,
          answer: askExpr ? {type: 'expr', value: plain.poly([1, t])} : {type: 'number', value: N + t},
          hint: 'Put $x = y = 0$ to find the possible values of $f(0)$, then $y = 0$ in each case.',
          solution: [`$x = y = 0$: $f(0)^2 - f(0) = ${C}$, so $f(0) = ${t}$ or $f(0) = ${other}$.`,
            `$y = 0$: $f(0)\\bigl(f(x) - 1\\bigr) = ${tex.coef(t, 'x', true)} ${C < 0 ? '-' : '+'} ${Math.abs(C)}$. With $f(0) = ${other}$ this gives a linear $f$ whose $x$-coefficient is $${tex.frac(t, other)}$, and comparing the $xy$ terms of the original equation needs that coefficient squared to equal itself: it is neither $0$ nor $1$, so this case fails.`,
            `With $f(0) = ${t}$: $f(x) = 1 + x ${t - 1 < 0 ? '-' : '+'} ${Math.abs(t - 1)} = ${tex.poly([1, t])}$. Check: $(x ${t < 0 ? '-' : '+'} ${Math.abs(t)})(y ${t < 0 ? '-' : '+'} ${Math.abs(t)}) - (xy ${t < 0 ? '-' : '+'} ${Math.abs(t)}) = ${rhs}$. ✓`,
            ...(askExpr ? [] : [`So $f(${N}) = ${N + t}$.`])]
        };
      }
    },
    {
      // Digit-reading recursions: f(bn + j) = f(n) + j is the base-b digit sum
      id: 'g-digits', level: 3,
      make(r) {
        const b = r.pick([2, 2, 3]), N = r.int(100, 3000);
        const ds = digits(N, b), sum = ds.reduce((s, d) => s + d, 0);
        const rules = b === 2
          ? '$f(1) = 1$, $f(2n) = f(n)$ and $f(2n + 1) = f(n) + 1$ for every positive integer $n$'
          : '$f(0) = 0$, $f(3n) = f(n)$, $f(3n + 1) = f(n) + 1$ and $f(3n + 2) = f(n) + 2$ for every non-negative integer $n$';
        return {
          calc: false,
          prompt: `A function on the ${b === 2 ? 'positive' : 'non-negative'} integers satisfies ${rules}. Find $f(${N})$.`,
          answer: {type: 'number', value: sum},
          hint: `Write $n$ in base $${b}$. What happens to its digits when you go from $n$ to $${b}n + j$?`,
          solution: [`Going from $n$ to $${b}n + j$ appends the digit $j$ in base $${b}$, and $f$ adds $j$. So $f(n)$ is the sum of the base-$${b}$ digits of $n$.`,
            `$${N} = ${ds.join('')}_{${b}}$.`,
            `The digit sum is $${sum}$, so $f(${N}) = ${sum}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'The unknown is a function',
        layout: 'board',
        beats: [
          {say: 'In an ordinary equation the unknown is a number. In a functional equation the unknown is a whole function.',
            do: [{title: 'Functional equations'}, {math: 'f(x + y) = f(x) + f(y)', id: 'a'}]},
          {say: 'The equation must hold for every x and every y. So it is really infinitely many equations, one for each choice. We get to pick the useful ones.',
            do: [{text: 'True for **all** $x, y$: choose the substitutions', tone: 'accent'}]},
          {say: 'The plan has three steps. Substitute special values. Spot the structure. And always check the answer in the original equation.',
            do: [{list: ['Substitute $0$, $1$, $x = y$, $y = -x$', 'Spot structure (Cauchy, recursion)', 'Check the candidate']}]}
        ]
      },
      {
        chapter: 'Special values',
        layout: 'board',
        beats: [
          {say: 'Find every function with f of x times f of y, minus f of x y, equal to x plus y.',
            do: [{title: 'Find $f(0)$ first'}, {math: 'f(x)f(y) - f(xy) = x + y', id: 'a'}]},
          {say: 'Put x and y both equal to zero. Then f of zero squared, minus f of zero, is zero. So f of zero is zero or one.',
            do: [{math: 'f(0)^2 - f(0) = 0', id: 'b'}, {math: 'f(0) = 0 \\text{ or } 1', id: 'c'}]},
          {say: 'Now put just y equal to zero. That brings back a general x.',
            do: [{clear: 'board'}, {math: 'f(0)\\bigl(f(x) - 1\\bigr) = x', id: 'd'}]},
          {say: 'If f of zero were zero, the left side would be zero for every x. But the right side is x. Impossible. So f of zero is one, and f of x is x plus one.',
            do: [{math: 'f(0) = 0 \\;\\Rightarrow\\; 0 = x', id: 'e'}, {strike: 'e'}, {math: 'f(x) = x + 1', id: 'f'}]},
          {say: 'Last step: check. x plus one, times y plus one, minus x y plus one, really is x plus y.',
            do: [{math: '(x + 1)(y + 1) - (xy + 1) = x + y \\;\\checkmark', id: 'g'}, {box: 'g'}]}
        ]
      },
      {
        chapter: 'Swapping partners',
        layout: 'board',
        beats: [
          {say: 'Here f of x plus two f of one over x equals three x. The equation pairs each x with its reciprocal.',
            do: [{title: 'Swap $x$ and $\\tfrac1x$'}, {math: 'f(x) + 2f\\left(\\tfrac1x\\right) = 3x', id: 'a'}]},
          {say: 'So replace x by one over x everywhere. Now we have two equations with two unknowns.',
            do: [{math: 'f\\left(\\tfrac1x\\right) + 2f(x) = \\tfrac3x', id: 'b'}]},
          {say: 'Double the second equation and subtract the first. The f of one over x terms cancel, leaving three f of x.',
            do: [{math: '3f(x) = \\tfrac6x - 3x', id: 'c'}, {math: 'f(x) = \\tfrac2x - x', id: 'd'}, {box: 'd'}]},
          {say: 'So f of two is one minus two, which is minus one. Check it in the original if you like.',
            do: [{math: 'f(2) = 1 - 2 = -1', id: 'e'}]}
        ]
      },
      {
        chapter: 'Cauchy’s equation',
        layout: 'split',
        figure: {view: [-2.5, 3.5, -3.5, 5.5], axes: true, grid: true},
        beats: [
          {say: 'The most famous functional equation is Cauchy’s. f of x plus y equals f of x plus f of y.',
            do: [{title: 'Cauchy’s equation'}, {math: 'f(x + y) = f(x) + f(y)', id: 'a'}]},
          {say: 'Put both variables to zero: f of zero equals two f of zero, so f of zero is zero. Then y equal to minus x shows f is odd.',
            do: [{math: 'f(0) = 0, \\quad f(-x) = -f(x)', id: 'b'}, {draw: {point: [0, 0], id: 'o', color: 'pink'}}]},
          {say: 'Let c be f of one. Then f of two is f of one plus f of one, two c. By induction, f of n is n times c.',
            do: [{math: 'f(n) = nc', id: 'c'}, {draw: [{point: [1, 1.5], color: 'pink'}, {point: [2, 3], color: 'pink'}, {point: [3, 4.5], color: 'pink'}, {point: [-1, -1.5], color: 'pink'}, {point: [-2, -3], color: 'pink'}]}]},
          {say: 'For a fraction p over q, add q copies of it to get p. So q times f of p over q is p c, and f of p over q is c times p over q.',
            do: [{math: 'q\\,f\\left(\\tfrac{p}{q}\\right) = f(p) = pc', id: 'd'}, {draw: [{point: [0.5, 0.75], color: 'yellow'}, {point: [1.5, 2.25], color: 'yellow'}, {point: [-0.5, -0.75], color: 'yellow'}]}]},
          {say: 'Every rational point lies on one straight line through the origin. On the rationals, f of x is c x.',
            do: [{draw: {fn: '1.5*x', id: 'L', color: 'blue', label: '$y = cx$'}}, {math: 'f(x) = cx \\text{ on } \\mathbb{Q}', id: 'e'}, {box: 'e'}]},
          {say: 'Other equations hide Cauchy inside. If f of x plus y has an extra two x y, subtract x squared, and what is left is additive.',
            do: [{clear: 'board'}, {math: 'f(x + y) = f(x) + f(y) + 2xy', id: 'f'}, {math: 'g(x) = f(x) - x^2 \\text{ is additive}', id: 'g'}]}
        ]
      },
      {
        chapter: 'Recursions',
        layout: 'split',
        figure: {view: [0, 6, 0, 27], axes: 'x'},
        beats: [
          {say: 'On the integers, an equation can build f one step at a time. Suppose f of zero is zero, and f of n plus one is f of n plus two n plus one.',
            do: [{title: 'Step by step'}, {math: 'f(0) = 0, \\quad f(n + 1) = f(n) + 2n + 1', id: 'a'}]},
          {say: 'The steps are one, three, five, seven, nine. Each bar is the last one plus the next odd number.',
            do: [{draw: {bars: {values: [0, 1, 4, 9, 16, 25], labels: ['0', '1', '2', '3', '4', '5']}, id: 'B', color: 'blue'}}, {math: '0,\\ 1,\\ 4,\\ 9,\\ 16,\\ 25', id: 'b'}]},
          {say: 'Add up all the steps. The left side telescopes, and the sum of the first n odd numbers is n squared.',
            do: [{math: 'f(n) - f(0) = 1 + 3 + \\dots + (2n - 1) = n^2', id: 'c'}, {box: 'c'}]},
          {say: 'Your turn. Same step rule, but now f of zero is seven. What is f of ten?',
            do: [{clear: 'board'}, {math: 'f(0) = 7, \\quad f(n + 1) = f(n) + 2n + 1', id: 'd'}, {try: 'Find $f(10)$.', seconds: 7}]},
          {say: 'The steps add up to ten squared, one hundred. So f of ten is one hundred and seven.',
            do: [{answer: '$f(10) = 7 + 10^2 = 107$'}]}
        ]
      },
      {
        chapter: 'Injectivity',
        layout: 'board',
        beats: [
          {say: 'A harder one. Find every f from the rationals to the rationals such that f of the sum x plus f of y equals f of x, plus y.',
            do: [{title: 'Injective functions'}, {math: 'f\\bigl(x + f(y)\\bigr) = f(x) + y', id: 'a'}]},
          {say: 'First, f is injective. If f of a equals f of b, the left side is the same for y equal a and y equal b, so a equals b.',
            do: [{math: 'f(a) = f(b) \\;\\Rightarrow\\; a = b', id: 'b'}]},
          {say: 'Put y equal to zero. Then f of x plus f of zero equals f of x. Injectivity says f of zero is zero. And x equal to zero gives f of f of y equals y.',
            do: [{math: 'f(0) = 0, \\quad f(f(y)) = y', id: 'c'}]},
          {say: 'Now replace y by f of y. That turns the equation into Cauchy’s equation, so f of x is c x.',
            do: [{clear: 'board'}, {math: 'f(x + y) = f(x) + f(y) \\;\\Rightarrow\\; f(x) = cx', id: 'd'}]},
          {say: 'Finally f of f of y is c squared y, which must be y. So c is one or minus one. Both work: there are exactly two solutions.',
            do: [{math: 'c^2 = 1: \\quad f(x) = x \\text{ or } -x', id: 'e'}, {box: 'e'}]}
        ]
      },
      {
        chapter: 'Traps',
        layout: 'board',
        beats: [
          {say: 'Trap one: never assume f is linear. That guess can miss solutions, or invent ones the problem rules out.',
            do: [{title: 'Common traps'}, {text: '“Let $f(x) = ax + b$” proves nothing', tone: 'warn'}]},
          {say: 'Trap two: do not divide by f of zero, or by anything that might be zero, without handling that case first.',
            do: [{text: 'Split into cases before dividing', tone: 'warn'}]},
          {say: 'Trap three: forgetting the check. Substitutions only tell you what f must be. Only the check proves it works.',
            do: [{text: 'Always substitute the answer back in', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Recap. Substitute zero, one, x equal y, and y equal minus x. Find f of zero, and split into cases.',
            do: [{title: 'Recap'}, {list: ['Special values: $0$, $1$, $x = y$, $y = -x$', 'Swap partners like $x$ and $\\tfrac1x$', 'Cauchy: $f(x) = cx$ on $\\mathbb{Q}$', 'Telescope recursions', 'Prove injectivity to cancel $f$', 'Check the answer']}]},
          {say: 'Look for Cauchy’s equation, telescope recursions, use injectivity to cancel f, and always check your answer in the original equation.',
            do: [{math: 'f(x + y) = f(x) + f(y) \\Rightarrow f(x) = cx', id: 'z'}, {box: 'z'}]}
        ]
      }
    ]
  }
};
