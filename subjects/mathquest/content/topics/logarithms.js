// Logarithms and exponential equations (0606 6.1, 6.2, 6.3): log_a b = c as the inverse of a^c = b, lg and ln,
// the three laws and change of base, solving a^x = b and log equations (with the domain check), and the graphs of
// e^x and ln x with their asymptotes. Straight-line (linearised) models are left to the `linearise` topic and
// differentiating e^x / ln x to `derivative-rules`.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** "\log_{b}" in TeX, or "\lg" for base 10. */
const L = b => (b === 10 ? '\\lg' : `\\log_{${b}}`);
/** A calculator display truncated to 4 dp, e.g. 1.0986…  */
const f4 = x => `${(Math.floor(x * 1e4) / 1e4).toFixed(4)}\\ldots`;
/** Value rounded to 3 s.f. as a string (keeps trailing zeros). */
const s3 = x => Number(x.toPrecision(3)).toPrecision(3);
/** Axes figure for a practice card. */
const axesFig = (view, items) => ({view, axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], items});
/** Is n an exact integer power of b? */
const isPower = (n, b) => { let p = 1; while (p < n) p *= b; return p === n; };

export default {
  id: 'logarithms',
  title: 'Logarithms and exponential equations',
  unit: 'logarithms',
  tier: 'additional',
  requires: ['number-indices', 'functions', 'growth'],
  syllabus: {'0606': ['6.1', '6.2', '6.3']},
  summary: 'Use log laws, solve exponential equations and check domains.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'How long until an investment doubles, or a drug level halves? Those are questions about an unknown power, and logarithms are the tool that unlocks it. They are also how scientists compare quantities as different as earthquakes and sounds.',
    sections: [
      {
        title: 'A logarithm is a power',
        body: [
          'We know $2^5 = 32$. Turn the question round: *which power of $2$ gives $32$?* The answer is called the **logarithm** of $32$ to base $2$, written $\\log_2 32 = 5$.',
          'So $\\log_a b = c$ means exactly the same as $a^c = b$ (with $a > 0$, $a \\ne 1$ and $b > 0$). Every logarithm can be checked by turning it back into an index. For example $\\log_3 \\tfrac{1}{9} = -2$ because $3^{-2} = \\tfrac{1}{9}$.',
          'Two bases have their own calculator buttons: $\\lg x$ means $\\log_{10} x$, and $\\ln x$ means $\\log_{\\mathrm{e}} x$, where $\\mathrm{e} \\approx 2.718$ is the special number that makes growth and decay formulas tidy.'
        ],
        formula: '\\log_a b = c \\iff a^c = b',
        tip: 'Read $\\log_a b$ as "the power of $a$ that makes $b$". Two results are worth knowing cold: $\\log_a 1 = 0$ (because $a^0 = 1$) and $\\log_a a = 1$.'
      },
      {
        title: 'The laws of logarithms',
        body: [
          'Logarithms are indices, so the index laws turn into log laws. Multiplying adds powers ($2^3 \\times 2^4 = 2^7$), so the log of a product is a **sum**. Dividing subtracts powers, so the log of a quotient is a **difference**. A power comes out as a **multiplier**.',
          'To use another base on a calculator, change base: divide the log of the number by the log of the old base. For instance $\\log_5 9 = \\dfrac{\\ln 9}{\\ln 5} \\approx 1.365$.',
          'You can also see why the laws work with $\\log_6 4 + \\log_6 9 = \\log_6 36 = 2$: the logs of $4$ and $9$ add, because $4 \\times 9 = 36 = 6^2$.'
        ],
        formula: '\\log_a xy = \\log_a x + \\log_a y',
        tip: 'The laws work on one base at a time. There is no law for $\\log_a (x + y)$: do not try to split a sum.'
      },
      {
        title: 'Solving equations, and checking the domain',
        body: [
          'To solve $a^x = b$ when the bases cannot be matched, take logs of both sides (any base, usually $\\ln$). The power law brings $x$ down: $x \\ln a = \\ln b$, so $x = \\dfrac{\\ln b}{\\ln a}$.',
          'To solve an equation with logs, combine them into one logarithm, then turn it into an index equation: $\\log_a f(x) = k$ means $f(x) = a^k$.',
          'A logarithm only exists for a **positive** argument. So always write the domain first, then reject any answer that makes an argument zero or negative. These checks matter: squaring-type steps often produce an answer that does not belong.',
          '$y = \\mathrm{e}^x$ and $y = \\ln x$ are inverses, so their graphs mirror each other in the line $y = x$. The graph of $y = \\mathrm{e}^x$ has the **asymptote** $y = 0$ (it never touches the $x$-axis); $y = \\ln x$ has the asymptote $x = 0$ and crosses the $x$-axis at $(1, 0)$. For $y = k\\,\\mathrm{e}^{nx} + a$ the asymptote is $y = a$; for $y = k\\ln(x + b)$ it is $x = -b$.'
        ],
        tip: 'When taking logs of both sides, use the same log on each side, then divide at the end. Keep exact answers as $\\dfrac{\\ln 7}{2\\ln 3}$ until the final rounding.'
      }
    ],
    keyFacts: [
      {label: 'Meaning of a logarithm', tex: '\\log_a b = c \\iff a^c = b'},
      {label: 'Special values', tex: '\\log_a 1 = 0, \\quad \\log_a a = 1'},
      {label: 'Product and quotient laws', tex: '\\log_a xy = \\log_a x + \\log_a y, \\quad \\log_a \\dfrac{x}{y} = \\log_a x - \\log_a y'},
      {label: 'Power law', tex: '\\log_a x^n = n \\log_a x'},
      {label: 'Change of base', tex: '\\log_a b = \\dfrac{\\ln b}{\\ln a}'},
      {label: 'Solving an exponential equation', tex: 'a^x = b \\Rightarrow x = \\dfrac{\\ln b}{\\ln a}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Evaluate without a calculator',
      level: 1,
      question: 'Find the exact value of (a) $\\log_2 32$, (b) $\\log_3 \\tfrac{1}{9}$, (c) $\\log_6 4 + \\log_6 9$.',
      steps: [
        {text: 'A log is a power, so ask: which power of $2$ gives $32$? Count the doublings: $2, 4, 8, 16, 32$.', tex: '2^5 = 32 \\Rightarrow \\log_2 32 = 5'},
        {text: 'Negative powers give reciprocals, and $\\tfrac{1}{9}$ is $\\tfrac{1}{3^2}$. So the power of $3$ is $-2$.', tex: '3^{-2} = \\tfrac{1}{9} \\Rightarrow \\log_3 \\tfrac{1}{9} = -2'},
        {text: 'Same base, so add the logs by multiplying the numbers inside (the product law). Then $36$ is a power of $6$.', tex: '\\log_6 4 + \\log_6 9 = \\log_6 36 = 2'},
        {text: 'Check one by turning it back: $6^2 = 36$. A log always converts back to an index.'}
      ],
      answer: '(a) $5$, (b) $-2$, (c) $2$'
    },
    {
      title: 'Solving $a^x = b$',
      level: 2,
      question: 'Solve $3^{2x} = 7$, giving $x$ correct to 3 significant figures.',
      steps: [
        {text: 'The bases cannot be matched ($7$ is not a power of $3$), so take logs of both sides. $\\ln$ is convenient on a calculator.', tex: '\\ln 3^{2x} = \\ln 7'},
        {text: 'The power law brings the unknown index down in front, where we can reach it.', tex: '2x \\ln 3 = \\ln 7'},
        {text: 'Divide both sides by $2\\ln 3$ (not just by $2$, and not by $\\ln 3$ alone).', tex: 'x = \\dfrac{\\ln 7}{2\\ln 3} = \\dfrac{1.9459\\ldots}{2.1972\\ldots}'},
        {text: 'Round only at the end.', tex: 'x = 0.886 \\text{ (3 s.f.)}'},
        {text: 'Check: $3^{2 \\times 0.886} = 3^{1.772} \\approx 7.0$.'}
      ],
      answer: '$x = 0.886$'
    },
    {
      title: 'A log equation, with a domain check',
      level: 3,
      question: 'Solve $\\lg x + \\lg (x + 3) = 1$.',
      steps: [
        {text: 'Domain first: both $x > 0$ and $x + 3 > 0$ must hold, so $x > 0$.'},
        {text: 'Same base, so combine the logs into one (product law).', tex: '\\lg\\,[x(x + 3)] = 1'},
        {text: 'Turn the log into an index: $\\lg N = 1$ means $N = 10^1$.', tex: 'x(x + 3) = 10 \\Rightarrow x^2 + 3x - 10 = 0'},
        {text: 'Factorise and solve the quadratic.', tex: '(x + 5)(x - 2) = 0 \\Rightarrow x = -5 \\text{ or } x = 2'},
        {text: 'Compare with the domain $x > 0$: $x = -5$ would need $\\lg(-5)$, which does not exist, so reject it.', tex: 'x = 2'},
        {text: 'Check: $\\lg 2 + \\lg 5 = \\lg 10 = 1$.'}
      ],
      answer: '$x = 2$ (only)'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '$\\log_2 (4 + 4) = \\log_2 4 + \\log_2 4 = 4$',
      right: '$\\log_2 (4 + 4) = \\log_2 8 = 3$; only a product splits: $\\log_2 (4 \\times 4) = 2 + 2$',
      why: 'The laws turn products into sums, never sums into sums. Test: $\\log_2 8 = 3$, but $2 + 2 = 4$.'
    },
    {
      wrong: '$\\dfrac{\\ln 8}{\\ln 2} = \\ln \\dfrac{8}{2} = \\ln 4$',
      right: '$\\dfrac{\\ln 8}{\\ln 2} = \\log_2 8 = 3$; whereas $\\ln 8 - \\ln 2 = \\ln 4$',
      why: 'A quotient of logs is a change of base. Subtracting logs is the quotient law. Test with $\\lg 100 \\div \\lg 10 = 2$, but $\\lg(100 \\div 10) = 1$.'
    },
    {
      wrong: '$\\lg x + \\lg (x - 21) = 2 \\Rightarrow x = 25$ or $x = -4$ (both accepted)',
      right: 'The domain is $x > 21$, so only $x = 25$ is kept',
      why: 'Combining logs forgets that each log needed a positive argument. Substitute back: a root making $x$ or $x - 5$ negative is not a solution.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    // ------------------------------- Level 1
    {id: 'q1', level: 1, calc: false,
      prompt: 'Find the value of $\\log_2 32$.',
      answer: {type: 'number', value: 5},
      hint: 'Ask: which power of $2$ gives $32$? Count the doublings.',
      solution: ['$2, 4, 8, 16, 32$ takes five doublings, so $2^5 = 32$.', '$\\log_2 32 = 5$']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'Find the exact value of $\\log_3 \\dfrac{1}{9}$.',
      answer: {type: 'number', value: -2},
      hint: 'Write $\\tfrac{1}{9}$ as a power of $3$. A negative power gives a reciprocal.',
      solution: ['$\\tfrac{1}{9} = \\tfrac{1}{3^2} = 3^{-2}$', '$\\log_3 \\tfrac{1}{9} = -2$']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'Which statement is the same as $\\log_4 64 = 3$?',
      answer: {type: 'mcq', choices: ['$4^3 = 64$', '$3^4 = 64$', '$64^3 = 4$', '$4^{64} = 3$'], correct: 0,
        why: {1: 'That swaps the base and the answer (and $3^4 = 81$ anyway). The base of the log stays the base of the power.',
          2: 'The number inside the log is the result of the power, not the base.',
          3: 'The log value is the power, not the result. $4^{64}$ is a huge number.'}},
      hint: '$\\log_a b = c$ means $a^c = b$: base, then power, gives the number.',
      solution: ['Base $4$, log value $3$ (the power), number $64$.', '$\\log_4 64 = 3 \\iff 4^3 = 64$']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'Given that $\\log_x 81 = 4$, find the value of $x$.',
      answer: {type: 'number', value: 3},
      hint: 'Turn the log into an index equation: $x^4 = 81$.',
      solution: ['$\\log_x 81 = 4$ means $x^4 = 81$.', '$3^4 = 81$, so $x = 3$.']},
    {id: 'q5', level: 1, calc: false,
      prompt: 'Find the value of $\\ln \\mathrm{e}^4 + \\ln 1$.',
      answer: {type: 'number', value: 4},
      hint: '$\\ln$ is the log to base $\\mathrm{e}$, so it undoes powers of $\\mathrm{e}$. What is the log of $1$ in any base?',
      solution: ['$\\ln \\mathrm{e}^4 = 4$ because $\\ln$ and $\\mathrm{e}^x$ are inverses.', '$\\ln 1 = 0$ (since $\\mathrm{e}^0 = 1$).', 'Total: $4 + 0 = 4$.']},

    // ------------------------------- Level 2
    {id: 'q6', level: 2, calc: false,
      prompt: 'Given that $2\\lg 3 + \\lg 5 = \\lg k$, find the value of $k$.',
      answer: {type: 'number', value: 45},
      hint: 'Use the power law on the first term, then add the logs by multiplying.',
      solution: ['$2\\lg 3 = \\lg 3^2 = \\lg 9$', '$\\lg 9 + \\lg 5 = \\lg (9 \\times 5) = \\lg 45$', '$k = 45$']},
    {id: 'q7', level: 2, calc: true,
      prompt: 'Solve $5^x = 40$. Give your answer correct to 3 significant figures.',
      answer: {type: 'number', value: Math.log(40) / Math.log(5), sf: 3},
      hint: 'Take $\\ln$ of both sides, then bring $x$ down with the power law.',
      solution: ['$x \\ln 5 = \\ln 40$', '$x = \\dfrac{\\ln 40}{\\ln 5} = \\dfrac{3.6888\\ldots}{1.6094\\ldots} = 2.2920\\ldots$', '$x = 2.29$ (3 s.f.)']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'Solve $\\log_3 (2x + 1) = 2$.',
      answer: {type: 'number', value: 4},
      hint: 'Turn the log equation into an index equation: what does $2x + 1$ have to equal?',
      solution: ['$2x + 1 = 3^2 = 9$', '$2x = 8$, so $x = 4$.', 'Check: $2(4) + 1 = 9 > 0$ and $\\log_3 9 = 2$.']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'Given that $\\lg 2 = p$ and $\\lg 3 = q$, express $\\lg 18$ in terms of $p$ and $q$.',
      answer: {type: 'expr', value: 'p+2q', vars: ['p', 'q']},
      hint: 'Write $18$ as a product of powers of $2$ and $3$, then use the product and power laws.',
      solution: ['$18 = 2 \\times 3^2$', '$\\lg 18 = \\lg 2 + \\lg 3^2 = \\lg 2 + 2\\lg 3$', '$\\lg 18 = p + 2q$']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'Which expression is equal to $\\log_5 9$?',
      answer: {type: 'mcq', choices: ['$\\dfrac{\\ln 9}{\\ln 5}$', '$\\dfrac{\\ln 5}{\\ln 9}$', '$\\ln 9 - \\ln 5$', '$\\ln \\dfrac{9}{5}$'], correct: 0,
        why: {1: 'Upside down: change of base divides the log of the number by the log of the old base.',
          2: 'Subtracting logs is the quotient law for $\\ln \\dfrac{9}{5}$, not a change of base.',
          3: 'Same slip: $\\ln \\dfrac{9}{5} = \\ln 9 - \\ln 5$. Changing base needs a division of logs.'}},
      hint: 'Check with a simple case: $\\log_2 8 = 3$ and $\\dfrac{\\ln 8}{\\ln 2} = 3$.',
      solution: ['Let $y = \\log_5 9$, so $5^y = 9$.', 'Take $\\ln$: $y\\ln 5 = \\ln 9$, so $y = \\dfrac{\\ln 9}{\\ln 5}$.']},
    {id: 'q11', level: 2, calc: true,
      prompt: 'Solve $\\mathrm{e}^{2x} = 15$. Give your answer correct to 3 significant figures.',
      answer: {type: 'number', value: Math.log(15) / 2, sf: 3},
      hint: '$\\ln$ undoes $\\mathrm{e}$: take $\\ln$ of both sides. Then halve.',
      solution: ['$2x = \\ln 15 = 2.7080\\ldots$', '$x = 1.3540\\ldots$', '$x = 1.35$ (3 s.f.)']},
    {id: 'q12', level: 2, calc: false,
      prompt: 'The graph of $y = 3\\ln(x + 2)$ is shown. Which line is its vertical asymptote?',
      figure: axesFig([-3, 6, -4, 5], [{fn: '3ln(x+2)', color: 'blue'}]),
      answer: {type: 'mcq', choices: ['$x = -2$', '$x = 2$', '$y = -2$', '$x = 0$'], correct: 0,
        why: {1: 'Sign slip: $x + 2 = 0$ gives $x = -2$.',
          2: 'An asymptote of a log curve is vertical, so it is a line $x = \\ldots$.',
          3: '$x = 0$ is the asymptote of $\\ln x$, but this graph has been shifted by $2$ to the left.'}},
      hint: 'The log only exists when its argument is positive. What value of $x$ makes $x + 2 = 0$?',
      solution: ['$\\ln(x + 2)$ needs $x + 2 > 0$.', 'As $x + 2$ gets close to $0$, $\\ln(x + 2)$ falls without limit.', 'The asymptote is $x = -2$.']},

    // ------------------------------- Level 3
    {id: 'q13', level: 3, calc: false,
      prompt: 'Solve $\\log_2 (x - 1) + \\log_2 (x - 3) = 3$.',
      answer: {type: 'number', value: 5},
      hint: 'Find the domain, combine the logs, turn into an index equation, and solve the quadratic. Then check each root against the domain.',
      solution: ['Domain: $x - 1 > 0$ and $x - 3 > 0$, so $x > 3$.', '$\\log_2 [(x - 1)(x - 3)] = 3$, so $(x - 1)(x - 3) = 2^3 = 8$.', '$x^2 - 4x - 5 = 0$, so $(x - 5)(x + 1) = 0$.', '$x = -1$ is outside the domain, so $x = 5$.']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'Solve $9^x - 4 \\times 3^x + 3 = 0$.',
      answer: {type: 'set', values: [0, 1]},
      hint: 'Write $9^x$ as $(3^x)^2$ and let $u = 3^x$. You get a quadratic in $u$.',
      solution: ['Let $u = 3^x$. Then $9^x = (3^x)^2 = u^2$.', '$u^2 - 4u + 3 = 0$, so $(u - 1)(u - 3) = 0$.', '$3^x = 1$ gives $x = 0$; $3^x = 3$ gives $x = 1$.', '$x = 0$ or $x = 1$.']},
    {id: 'q15', level: 3, calc: true,
      prompt: '£2000 is invested at 4% compound interest per year. Find the smallest whole number of years after which the investment is worth more than £3000.',
      answer: {type: 'number', value: 11},
      hint: 'After $n$ years the value is $2000 \\times 1.04^n$. Form an inequality, divide, and take logs. Remember $n$ must be a whole number.',
      solution: ['$2000 \\times 1.04^n > 3000$, so $1.04^n > 1.5$.', '$n \\ln 1.04 > \\ln 1.5$, so $n > \\dfrac{\\ln 1.5}{\\ln 1.04} = 10.34\\ldots$ ($\\ln 1.04 > 0$, so the inequality keeps its direction).', '$n$ must be a whole number, so round up: $n = 11$ years.', 'Check: after $10$ years, $2000 \\times 1.04^{10} \\approx £2960 < £3000$.']},
    {id: 'q16', level: 3, calc: true,
      prompt: 'Solve $3^{x+1} = 2^{x+2}$. Give your answer correct to 3 significant figures.',
      answer: {type: 'number', value: (2 * Math.log(2) - Math.log(3)) / (Math.log(3) - Math.log(2)), sf: 3},
      hint: 'Take $\\ln$ of both sides, bring both powers down, then gather the $x$ terms on one side.',
      solution: ['$(x + 1)\\ln 3 = (x + 2)\\ln 2$', '$x\\ln 3 + \\ln 3 = x\\ln 2 + 2\\ln 2$', '$x(\\ln 3 - \\ln 2) = 2\\ln 2 - \\ln 3$', '$x = \\dfrac{2\\ln 2 - \\ln 3}{\\ln 3 - \\ln 2} = \\dfrac{0.2876\\ldots}{0.4054\\ldots} = 0.7095\\ldots$', '$x = 0.710$ (3 s.f.)']},
    {id: 'q17', level: 3, calc: false,
      prompt: 'Solve $\\ln (x + 1) + \\ln (x - 1) = \\ln 8$.',
      answer: {type: 'number', value: 3},
      hint: 'Combine the left side into one $\\ln$. Equal logs have equal arguments. Then check the domain $x > 1$.',
      solution: ['Domain: $x + 1 > 0$ and $x - 1 > 0$, so $x > 1$.', '$\\ln[(x + 1)(x - 1)] = \\ln 8$, so $x^2 - 1 = 8$.', '$x^2 = 9$, so $x = 3$ or $x = -3$.', '$x = -3$ is outside the domain, so $x = 3$.']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Evaluate log_b N when N = b^k (k may be negative)
      id: 'g-eval', level: 1,
      make(r) {
        const b = r.pick([2, 3, 4, 5, 10]);
        const k = r.nonzero(-3, b === 2 ? 6 : b === 5 ? 3 : 4);
        const N = k > 0 ? tex.num(b ** k) : `\\dfrac{1}{${tex.num(b ** -k)}}`;
        const Lb = b === 10 && r.chance(0.5) ? '\\lg' : L(b);
        return {
          level: 1, calc: false,
          prompt: `Find the exact value of $${Lb} ${N}$.`,
          answer: {type: 'number', value: k},
          hint: `Ask: which power of $${b}$ gives $${N}$?`,
          solution: [`$${k === 1 ? b : `${b}^{${k}}`} = ${N}$`, `$${Lb} ${N} = ${k}$`]
        };
      }
    },
    {
      // Find an unknown base or number from a log statement
      id: 'g-unknown', level: 1,
      make(r) {
        if (r.chance(0.5)) {
          const x = r.int(2, 6), k = r.int(2, 4), N = x ** k;
          return {
            level: 1, calc: false,
            prompt: `Given that $\\log_{x} ${tex.num(N)} = ${k}$, find the value of $x$.`,
            answer: {type: 'number', value: x},
            hint: `Turn the log into an index equation: $x^{${k}} = ${tex.num(N)}$.`,
            solution: [`$\\log_{x} ${tex.num(N)} = ${k}$ means $x^{${k}} = ${tex.num(N)}$.`, `$${x}^{${k}} = ${tex.num(N)}$, so $x = ${x}$.`]
          };
        }
        const b = r.int(2, 5), k = r.int(2, 4), x = b ** k, v = r.pick(['y', 'n', 'x']);
        return {
          level: 1, calc: false,
          prompt: `Given that $\\log_{${b}} ${v} = ${k}$, find the value of $${v}$.`,
          answer: {type: 'number', value: x},
          hint: `Turn the log into an index equation: $${v}$ is the base $${b}$ raised to the power $${k}$.`,
          solution: [`$\\log_{${b}} ${v} = ${k}$ means $${v} = ${b}^{${k}}$.`, `$${v} = ${tex.num(x)}$.`]
        };
      }
    },
    {
      // Sum or difference of two logs to one base that collapses to a whole number
      id: 'g-sumdiff', level: 2,
      make(r) {
        const SUM = [[10, 4, 25], [10, 5, 20], [10, 2, 50], [6, 4, 9], [6, 3, 12], [6, 2, 18], [12, 6, 24], [2, 4, 8], [2, 2, 16], [3, 3, 27], [3, 9, 9], [5, 5, 25], [2, 8, 8], [2, 4, 32], [2, 2, 32], [3, 3, 9], [3, 9, 27], [4, 8, 8], [4, 2, 32], [4, 4, 4], [5, 5, 5], [5, 5, 125], [6, 6, 36], [10, 10, 10], [10, 5, 200], [10, 25, 40], [7, 7, 7], [7, 7, 49], [9, 3, 27], [8, 4, 16], [8, 8, 8]];
        const DIF = [[2, 48, 3], [3, 54, 2], [5, 250, 2], [10, 5000, 5], [6, 432, 2], [2, 80, 5], [10, 500, 5], [4, 128, 2], [2, 96, 3], [2, 40, 5], [3, 81, 3], [3, 162, 2], [5, 625, 5], [5, 500, 4], [10, 2000, 2], [10, 300, 3], [7, 98, 2], [7, 343, 7], [4, 80, 5], [6, 216, 6], [9, 243, 3]];
        const useSum = r.chance(0.5);
        let b, p, q, N, e;
        if (useSum) { [b, p, q] = r.pick(SUM); if (r.chance(0.5)) [p, q] = [q, p]; N = p * q; e = `${L(b)} ${p} + ${L(b)} ${q}`; }
        else { [b, p, q] = r.pick(DIF); N = p / q; e = `${L(b)} ${tex.num(p)} - ${L(b)} ${q}`; }
        const k = Math.round(Math.log(N) / Math.log(b));
        return {
          level: 2, calc: false,
          prompt: `Find the exact value of $${e}$.`,
          answer: {type: 'number', value: k},
          hint: `Same base, so ${useSum ? 'add the logs by multiplying' : 'subtract the logs by dividing'} the numbers. Then ask which power of $${b}$ you get.`,
          solution: [useSum ? `$${e} = ${L(b)}(${p} \\times ${q}) = ${L(b)} ${N}$` : `$${e} = ${L(b)}(${tex.num(p)} \\div ${q}) = ${L(b)} ${N}$`, `$${b}^{${k}} = ${tex.num(N)}$, so the value is $${k}$.`]
        };
      }
    },
    {
      // A multiple of one log minus or plus another, to one base
      id: 'g-powerlaw', level: 2,
      make(r) {
        const F2 = [[3, 6, 4], [2, 8, 16], [2, 12, 36], [5, 10, 4], [10, 20, 4], [6, 12, 4], [2, 10, 25], [4, 8, 4], [2, 12, 9], [2, 6, 9], [3, 12, 16], [3, 9, 3], [3, 18, 12], [5, 15, 9], [5, 20, 16], [5, 10, 20], [10, 30, 9], [10, 40, 16], [10, 50, 25], [6, 18, 9], [4, 16, 4], [4, 24, 9], [7, 14, 4], [7, 21, 9]];
        const F3 = [[2, 4, 8], [3, 6, 8], [5, 10, 8], [10, 20, 8], [2, 6, 27], [2, 12, 27], [2, 4, 2], [2, 8, 4], [4, 8, 8], [5, 10, 40], [10, 30, 27], [3, 9, 27], [6, 12, 8]];
        const a = r.pick([2, 3]);
        const [b, p, q] = a === 2 ? r.pick(F2) : r.pick(F3);
        const N = p ** a / q, k = Math.round(Math.log(N) / Math.log(b));
        const e = `${a}${L(b)} ${p} - ${L(b)} ${q}`;
        return {
          level: 2, calc: false,
          prompt: `Find the exact value of $${e}$.`,
          answer: {type: 'number', value: k},
          hint: `Use the power law to move the ${a} inside first, then subtract the logs by dividing.`,
          solution: [`$${e} = ${L(b)} ${p}^{${a}} - ${L(b)} ${q} = ${L(b)} ${tex.num(p ** a)} - ${L(b)} ${q}$`, `$= ${L(b)}\\dfrac{${tex.num(p ** a)}}{${q}} = ${L(b)} ${tex.num(N)}$`, `$${b}^{${k}} = ${tex.num(N)}$, so the value is $${k}$.`]
        };
      }
    },
    {
      // Solve an exponential equation by taking logs, to 3 s.f.
      id: 'g-expsolve', level: 2,
      make(r) {
        const kind = r.pick(['a', 'a', 'ak', 'e']);
        if (kind === 'e') {
          const k = r.int(2, 5), N = r.int(3, 60), x = Math.log(N) / k;
          return {
            level: 2, calc: true,
            prompt: `Solve $\\mathrm{e}^{${k}x} = ${N}$. Give your answer correct to 3 significant figures.`,
            answer: {type: 'number', value: x, sf: 3},
            hint: '$\\ln$ undoes $\\mathrm{e}$: take $\\ln$ of both sides, then divide.',
            solution: [`$${k}x = \\ln ${N} = ${f4(Math.log(N))}$`, `$x = ${f4(x)}$`, `$x = ${s3(x)}$ (3 s.f.)`]
          };
        }
        const a = r.pick([2, 3, 4, 5, 6, 7, 9]), k = kind === 'a' ? 1 : r.int(2, 3);
        let N = r.int(5, 150);
        while (isPower(N, a)) N++;
        const x = Math.log(N) / (k * Math.log(a));
        const v = r.pick(['x', 'x', 'n', 't']);
        const pw = k === 1 ? v : `${k}${v}`;
        return {
          level: 2, calc: true,
          prompt: `Solve $${a}^{${pw}} = ${N}$. Give your answer correct to 3 significant figures.`,
          answer: {type: 'number', value: x, sf: 3},
          hint: 'Take $\\ln$ of both sides and use the power law to bring the index down in front.',
          solution: [`$${pw}\\ln ${a} = \\ln ${N}$`, `$${v} = \\dfrac{\\ln ${N}}{${k === 1 ? '' : `${k}`}\\ln ${a}} = \\dfrac{${f4(Math.log(N))}}{${f4(k * Math.log(a))}} = ${f4(x)}$`, `$${v} = ${s3(x)}$ (3 s.f.)`]
        };
      }
    },
    {
      // Solve log_b(px + q) = k, whole-number answer
      id: 'g-logeq', level: 2,
      make(r) {
        const b = r.pick([2, 3, 4, 5]), k = r.int(2, b === 2 ? 4 : 3), B = b ** k;
        let p, q, x;
        for (let t = 0; ; t++) {
          p = r.int(2, 4); q = r.nonzero(-6, 6);
          if ((B - q) % p === 0 && (B - q) / p >= 1) { x = (B - q) / p; break; }
          if (t > 200) { p = 2; q = B % 2 === 0 ? 2 : 1; x = (B - q) / p; break; }
        }
        const arg = `${p}x ${q < 0 ? '-' : '+'} ${Math.abs(q)}`;
        return {
          level: 2, calc: false,
          prompt: `Solve $\\log_{${b}} (${arg}) = ${k}$.`,
          answer: {type: 'number', value: x},
          hint: `Turn the log equation into an index equation: the bracket equals $${b}^{${k}}$.`,
          solution: [`$${arg} = ${b}^{${k}} = ${B}$`, `$${p}x = ${B - q}$, so $x = ${x}$.`, `Check: $${p}(${x}) ${q < 0 ? '-' : '+'} ${Math.abs(q)} = ${B} > 0$.`]
        };
      }
    },
    {
      // Asymptotes and intercepts of y = k e^{nx} + a and y = k ln(x + b)
      id: 'g-graph', level: 2,
      make(r) {
        const kind = r.pick(['asyE', 'icptE', 'asyL', 'xL']);
        if (kind === 'asyE' || kind === 'icptE') {
          const k = r.pick([2, 3, -2, -3, 4]), n = r.pick([1, 2, 1, 2]), a = r.nonzero(-4, 4);
          const eq = `y = ${k}\\mathrm{e}^{${n === 1 ? '' : n}x} ${a < 0 ? '-' : '+'} ${Math.abs(a)}`;
          const fn = `${k}exp(${n}x)${a < 0 ? '-' : '+'}${Math.abs(a)}`;
          const fig = axesFig([-4, 4, -8, 8], [{fn, color: 'blue'}]);
          if (kind === 'asyE') {
            return {
              level: 2, calc: false, figure: fig,
              prompt: `The graph of $${eq}$ is shown. The curve has a horizontal asymptote $y = c$. Find the value of $c$.`,
              answer: {type: 'number', value: a},
              hint: `As $x$ becomes very negative, $\\mathrm{e}^{${n === 1 ? '' : n}x}$ gets close to $0$. What is $y$ then?`,
              solution: [`As $x \\to -\\infty$, $\\mathrm{e}^{${n === 1 ? '' : n}x} \\to 0$.`, `So $y \\to ${k}(0) ${a < 0 ? '-' : '+'} ${Math.abs(a)} = ${a}$.`, `The asymptote is $y = ${a}$, so $c = ${a}$.`]
            };
          }
          return {
            level: 2, calc: false, figure: fig,
            prompt: `The graph of $${eq}$ is shown. Find the $y$-coordinate of the point where it crosses the $y$-axis.`,
            answer: {type: 'number', value: k + a},
            hint: 'On the $y$-axis $x = 0$. Remember $\\mathrm{e}^0 = 1$.',
            solution: [`When $x = 0$: $\\mathrm{e}^0 = 1$.`, `$y = ${k}(1) ${a < 0 ? '-' : '+'} ${Math.abs(a)} = ${k + a}$.`]
          };
        }
        const k = r.pick([2, 3, -2, 1, -1]), b = r.nonzero(-3, 4);
        const eq = `y = ${k === 1 ? '' : k === -1 ? '-' : k}\\ln (x ${b < 0 ? '-' : '+'} ${Math.abs(b)})`;
        const fn = `${k}ln(x${b < 0 ? '-' : '+'}${Math.abs(b)})`;
        const fig = axesFig([Math.min(-1, -b - 1), Math.max(5, 1 - b + 4), -5, 5], [{fn, color: 'blue'}]);
        if (kind === 'asyL') {
          return {
            level: 2, calc: false, figure: fig,
            prompt: `The graph of $${eq}$ is shown. The curve has a vertical asymptote $x = c$. Find the value of $c$.`,
            answer: {type: 'number', value: -b},
            hint: `The argument of the log must be positive. For which $x$ is it exactly $0$?`,
            solution: [`The log needs $x ${b < 0 ? '-' : '+'} ${Math.abs(b)} > 0$.`, `The curve approaches the line where $x ${b < 0 ? '-' : '+'} ${Math.abs(b)} = 0$, that is $x = ${-b}$.`, `So $c = ${-b}$.`]
          };
        }
        return {
          level: 2, calc: false, figure: fig,
          prompt: `The graph of $${eq}$ is shown. Find the $x$-coordinate of the point where it crosses the $x$-axis.`,
          answer: {type: 'number', value: 1 - b},
          hint: 'On the $x$-axis $y = 0$. What is the argument of $\\ln$ when $\\ln$ equals $0$?',
          solution: [`$y = 0$ means $\\ln (x ${b < 0 ? '-' : '+'} ${Math.abs(b)}) = 0$, so $x ${b < 0 ? '-' : '+'} ${Math.abs(b)} = 1$.`, `$x = ${1 - b}$.`]
        };
      }
    },
    {
      // Two logs combined, whole-number root, with the domain check
      id: 'g-twologs', level: 3,
      make(r) {
        const T = [[2, 3, 2, 2], [2, 4, 2, 6], [2, 5, 4, 4], [2, 6, 4, 12], [3, 3, 3, 6], [10, 1, 2, 3], [10, 2, 5, 15], [10, 2, 4, 21], [4, 2, 2, 6], [4, 3, 4, 12], [6, 2, 3, 9], [6, 2, 4, 5]];
        const [b, k, n, d] = r.pick(T);
        const N = b ** k, minus = r.chance(0.5);
        if (!minus) {
          return {
            level: 3, calc: false,
            prompt: `Solve $${L(b)} x + ${L(b)} (x + ${d}) = ${k}$.`,
            answer: {type: 'number', value: n},
            hint: 'Write the domain, combine the logs, form a quadratic, and reject any root outside the domain.',
            solution: [`Domain: $x > 0$ (both $x > 0$ and $x + ${d} > 0$).`, `$${L(b)}[x(x + ${d})] = ${k}$, so $x^2 + ${d}x = ${k === 1 ? b : `${b}^{${k}}`} = ${N}$.`, `$x^2 + ${d}x - ${N} = 0$, so $(x - ${n})(x + ${n + d}) = 0$.`, `$x = ${n}$ or $x = -${n + d}$. Only $x = ${n}$ satisfies $x > 0$.`]
          };
        }
        return {
          level: 3, calc: false,
          prompt: `Solve $${L(b)} x + ${L(b)} (x - ${d}) = ${k}$.`,
          answer: {type: 'number', value: n + d},
          hint: 'Write the domain, combine the logs, form a quadratic, and reject any root outside the domain.',
          solution: [`Domain: $x > ${d}$ (both $x > 0$ and $x - ${d} > 0$).`, `$${L(b)}[x(x - ${d})] = ${k}$, so $x^2 - ${d}x = ${k === 1 ? b : `${b}^{${k}}`} = ${N}$.`, `$x^2 - ${d}x - ${N} = 0$, so $(x - ${n + d})(x + ${n}) = 0$.`, `$x = ${n + d}$ or $x = -${n}$. Only $x = ${n + d}$ satisfies $x > ${d}$.`]
        };
      }
    },
    {
      // Growth or decay: smallest whole number of years
      id: 'g-years', level: 3,
      make(r) {
        const grow = r.chance(0.5);
        let P, rate, t, n, mult;
        for (let tries = 0; ; tries++) {
          if (grow) { P = r.pick([500, 1000, 2000, 2500, 5000]); rate = r.pick([3, 4, 5, 6, 8]); t = r.pick([1.5, 2, 3]); mult = 1 + rate / 100; }
          else { P = r.pick([8000, 12000, 16000, 20000]); rate = r.pick([10, 12, 15, 20]); t = r.pick([0.5, 0.25]); mult = 1 - rate / 100; }
          n = Math.log(t) / Math.log(mult);
          const fr = n - Math.floor(n);
          if (fr > 0.08 && fr < 0.92) break;
          if (tries > 300) break;
        }
        const T = Math.round(P * t), nn = Math.ceil(n), m = roundTo(mult, 2);
        const prompt = grow
          ? `£$${tex.num(P)}$ is invested at ${rate}% compound interest per year. Find the smallest whole number of years after which the investment is worth more than £$${tex.num(T)}$.`
          : `A van costing £$${tex.num(P)}$ loses ${rate}% of its value each year. Find the smallest whole number of years after which it is worth less than £$${tex.num(T)}$.`;
        return {
          level: 3, calc: true,
          prompt,
          answer: {type: 'number', value: nn},
          hint: `After $n$ years the value is $${tex.num(P)} \\times ${m}^n$. Make an inequality, divide, take logs${grow ? '' : ', and be careful dividing by a negative'}.`,
          solution: grow
            ? [`$${tex.num(P)} \\times ${m}^n > ${tex.num(T)}$, so $${m}^n > ${t}$.`, `$n\\ln ${m} > \\ln ${t}$, so $n > \\dfrac{\\ln ${t}}{\\ln ${m}} = ${f4(n)}$ ($\\ln ${m} > 0$, so the inequality keeps its direction).`, `$n$ must be a whole number, so round up: $n = ${nn}$ years.`]
            : [`$${tex.num(P)} \\times ${m}^n < ${tex.num(T)}$, so $${m}^n < ${t}$.`, `$n\\ln ${m} < \\ln ${t}$. Here $\\ln ${m} < 0$, so dividing reverses the inequality: $n > \\dfrac{\\ln ${t}}{\\ln ${m}} = ${f4(n)}$.`, `$n$ must be a whole number, so round up: $n = ${nn}$ years.`]
        };
      }
    },
    {
      // A quadratic in a^x with two whole-number roots
      id: 'g-quadexp', level: 3,
      make(r) {
        const a = r.pick([2, 2, 3, 3, 4, 5]);
        const i = r.int(0, a === 2 ? 3 : a === 3 ? 2 : 1), j = r.int(i + 1, a === 2 ? 4 : a === 3 ? 3 : 2);
        const p = a ** i, q = a ** j, s = p + q, pq = p * q;
        const v = r.pick(['x', 'x', 't']);
        return {
          level: 3, calc: false,
          prompt: `Solve $${a}^{2${v}} - ${s} \\times ${a}^{${v}} + ${pq} = 0$.`,
          answer: {type: 'set', values: [i, j], var: v},
          hint: `Write $${a}^{2${v}}$ as $(${a}^{${v}})^2$ and let $u = ${a}^{${v}}$. You get a quadratic in $u$.`,
          solution: [`Let $u = ${a}^{${v}}$, so $${a}^{2${v}} = u^2$.`, `$u^2 - ${s}u + ${pq} = 0$, so $(u - ${p})(u - ${q}) = 0$.`, `$${a}^{${v}} = ${p}$ gives $${v} = ${i}$; $${a}^{${v}} = ${q}$ gives $${v} = ${j}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'A power in reverse',
        layout: 'split',
        figure: {view: [-1, 6.5, -3, 36], axes: true, grid: true, ticks: [1, 8], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Doubling is fast. Start at one and double five times: you reach thirty two.',
            do: [{title: 'Logarithms'}, {draw: {fn: '2^x', id: 'c', color: 'blue', label: '$y = 2^x$'}}, {math: '2^5 = 32', id: 'p'}]},
          {say: 'Now turn the question round. How many doublings does it take to reach thirty two?',
            do: [{draw: [{point: [5, 32], id: 'pt', color: 'yellow'}, {seg: [[5, 32], [5, 0]], color: 'pink', dashed: true}, {seg: [[0, 32], [5, 32]], color: 'muted', dashed: true}]}, {math: '2^{?} = 32', id: 'q'}]},
          {say: 'That missing power has a name. It is the logarithm of thirty two, to base two.',
            do: [{math: '\\log_2 32 = 5', id: 'l'}, {box: 'l'}]},
          {say: 'So a logarithm is simply an index: the power you need.',
            do: [{text: 'A logarithm is a **power**.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'What the notation means',
        layout: 'board',
        beats: [
          {say: 'Here is the rule. Log to base a of b equals c means exactly that a to the power c equals b.',
            do: [{title: 'Log or index: same fact'}, {math: '\\log_a b = c \\iff a^c = b', id: 'r'}, {box: 'r'}]},
          {say: 'Check it with ten. Log base ten of a thousand is three, because ten cubed is a thousand.',
            do: [{math: '\\log_{10} 1000 = 3 \\quad 10^3 = 1000', id: 'e1'}]},
          {say: 'Logs can be negative. Log base three of one ninth is minus two, since three to the minus two is one ninth.',
            do: [{math: '\\log_3 \\tfrac{1}{9} = -2 \\quad 3^{-2} = \\tfrac{1}{9}', id: 'e2'}]},
          {say: 'Two results to remember. The log of one is zero, and the log of the base itself is one.',
            do: [{math: '\\log_a 1 = 0 \\quad \\log_a a = 1', id: 'e3'}]},
          {say: 'Two bases have buttons. L g means base ten, and l n means base e, which is about two point seven one eight.',
            do: [{math: '\\lg x = \\log_{10} x \\quad \\ln x = \\log_{\\mathrm{e}} x', id: 'e4'}]}
        ]
      },
      {
        chapter: 'Mirror images',
        layout: 'split',
        figure: {view: [-3, 5, -3, 5], equal: true, axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Graph y equals e to the x. It stays above the x axis, getting closer and closer on the left.',
            do: [{title: 'Exponential and log graphs'}, {draw: {fn: 'exp(x)', id: 'ex', color: 'blue', domain: [-3, 1.65]}}, {math: 'y = \\mathrm{e}^x', id: 'm1'}]},
          {say: 'That closeness is called an asymptote. Here the asymptote is the x axis itself.',
            do: [{text: 'Asymptote: $y = 0$', tone: 'muted'}, {highlight: 'ex'}]},
          {say: 'Now l n x. It is the same curve reflected in the dashed line y equals x.',
            do: [{draw: [{fn: 'x', id: 'mir', color: 'muted', dashed: true}, {fn: 'ln(x)', id: 'ln', color: 'pink', domain: [0.05, 5]}]}, {math: 'y = \\ln x', id: 'm2'}]},
          {say: 'That is what inverse means. L n undoes e to the x, and e to the x undoes l n.',
            do: [{math: '\\ln(\\mathrm{e}^x) = x', id: 'i1'}, {math: '\\mathrm{e}^{\\ln x} = x', id: 'i2'}]},
          {say: 'Notice l n x only exists for x above zero. The y axis is its asymptote, and it crosses the x axis at one.',
            do: [{draw: {point: [1, 0], id: 'one', color: 'yellow'}}, {highlight: 'one'}, {text: 'Domain: $x > 0$', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Three laws',
        layout: 'board',
        beats: [
          {say: 'Logs are indices, so index laws become log laws. Multiplying adds powers, so the log of a product is a sum.',
            do: [{title: 'The laws of logs'}, {math: '\\log_a (xy) = \\log_a x + \\log_a y', id: 'l1'}]},
          {say: 'Dividing subtracts powers, so the log of a quotient is a difference.',
            do: [{math: '\\log_a \\dfrac{x}{y} = \\log_a x - \\log_a y', id: 'l2'}]},
          {say: 'And a power comes out of the log as a multiplier.',
            do: [{math: '\\log_a x^n = n\\log_a x', id: 'l3'}]},
          {say: 'To change base, divide. Log base a of b is l n b over l n a.',
            do: [{math: '\\log_a b = \\dfrac{\\ln b}{\\ln a}', id: 'l4'}]},
          {say: 'A quick use. Log base six of four plus log base six of nine is log base six of thirty six, which is two.',
            do: [{math: '\\log_6 4 + \\log_6 9 = \\log_6 36 = 2', id: 'u1'}, {box: 'u1'}]}
        ]
      },
      {
        chapter: 'Solving a power equation',
        layout: 'board',
        beats: [
          {say: 'Now solve three to the two x equals seven. The bases cannot be matched, so take l n of both sides.',
            do: [{title: 'Taking logs'}, {math: '3^{2x} = 7', id: 's1'}, {math: '\\ln 3^{2x} = \\ln 7', id: 's2'}]},
          {say: 'The power law brings the two x down in front, where we can reach it.',
            do: [{math: '2x \\ln 3 = \\ln 7', id: 's3'}]},
          {say: 'Divide by two l n three. A calculator gives zero point eight eight six.',
            do: [{math: 'x = \\dfrac{\\ln 7}{2\\ln 3} = 0.886', id: 's4'}, {box: 's4'}]},
          {say: 'Your turn. Solve four to the x equals thirty. Give three significant figures.',
            do: [{clear: 'board'}, {math: '4^x = 30', id: 't1'}, {try: 'Solve $4^x = 30$ to 3 s.f.', seconds: 9}]},
          {say: 'Take logs: x is l n thirty over l n four, which is two point four five.',
            do: [{answer: '$x = \\dfrac{\\ln 30}{\\ln 4} = 2.45$'}]}
        ]
      },
      {
        chapter: 'Log equations and the domain',
        layout: 'split',
        figure: {view: [-6, 5, -3, 3.5], equal: true, axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Now solve l g x plus l g of x plus three equals one. Combine the logs first.',
            do: [{title: 'Log equations'}, {math: '\\lg x + \\lg (x + 3) = 1', id: 'a1'}, {math: '\\lg [x(x + 3)] = 1', id: 'a2'}]},
          {say: 'Here is the left side as a graph. It only exists for x above zero. Nothing is drawn to the left.',
            do: [{draw: [{fn: 'log(x)+log(x+3)', id: 'cur', color: 'blue', domain: [0.02, 5]}, {fn: '1', id: 'one', color: 'yellow', label: '$y = 1$', labelAt: -4}]}]},
          {say: 'Ten to the one is ten, so x times x plus three equals ten.',
            do: [{math: 'x^2 + 3x - 10 = 0', id: 'a3'}]},
          {say: 'That factorises: x plus five, times x minus two. So x is minus five, or two.',
            do: [{math: '(x + 5)(x - 2) = 0', id: 'a4'}, {math: 'x = -5 \\text{ or } x = 2', id: 'a5'}]},
          {say: 'But minus five is outside the domain, and the graph agrees. The line meets the curve once, at x equals two.',
            do: [{draw: {point: [2, 1], id: 'sol', color: 'pink'}}, {highlight: 'sol'}, {math: 'x = 2', id: 'a6'}, {box: 'a6'}]}
        ]
      },
      {
        chapter: 'Exam-style: how many years?',
        layout: 'board',
        beats: [
          {say: 'An exam question. Two thousand pounds earns four percent a year. After how many whole years is it worth more than three thousand?',
            do: [{title: 'Compound interest'}, {math: '2000 \\times 1.04^n > 3000', id: 'x1'}]},
          {say: 'Divide by two thousand. One point oh four to the n is more than one point five.',
            do: [{math: '1.04^n > 1.5', id: 'x2'}]},
          {say: 'Take l n of both sides. The power n comes down.',
            do: [{math: 'n \\ln 1.04 > \\ln 1.5', id: 'x3'}]},
          {say: 'Divide by l n one point oh four, which is positive, so the inequality keeps its direction. n is more than ten point three four.',
            do: [{math: 'n > \\dfrac{\\ln 1.5}{\\ln 1.04} = 10.34', id: 'x4'}]},
          {say: 'The years must be whole, so round up: eleven. After ten years it is only about two thousand nine hundred and sixty.',
            do: [{math: 'n = 11 \\text{ years}', id: 'x5'}, {box: 'x5'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'board',
        beats: [
          {say: 'Three slips to avoid. First: the log of a sum is not the sum of the logs.',
            do: [{title: 'Watch out'}, {math: '\\log_2 (4 + 4) = \\log_2 4 + \\log_2 4', id: 'w1', note: 'wrong'}, {strike: 'w1'}]},
          {say: 'Test it. Log base two of eight is three, but two plus two is four. Only products turn into sums.',
            do: [{math: '\\log_2 8 = 3 \\ne 2 + 2', id: 'w2', note: 'a sum does not split'}]},
          {say: 'Second: a quotient of logs is a change of base, not a log of a quotient. Subtracting logs is the quotient law.',
            do: [{math: '\\ln 8 / \\ln 2 = \\ln 4', id: 'w3', note: 'wrong'}, {strike: 'w3'}, {math: '\\dfrac{\\ln 8}{\\ln 2} = \\log_2 8 = 3', id: 'w4'}]},
          {say: 'Third: always check answers against the domain. A log of zero or a negative number does not exist.',
            do: [{text: 'Reject any root that makes a log argument $\\le 0$.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-3, 5, -3, 5], equal: true, axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'To recap: log base a of b is the power of a that gives b.',
            do: [{title: 'Recap'}, {math: '\\log_a b = c \\iff a^c = b', id: 'k1'}, {draw: [{fn: 'exp(x)', color: 'blue', domain: [-3, 1.65]}, {fn: 'x', color: 'muted', dashed: true}, {fn: 'ln(x)', color: 'pink', domain: [0.05, 5]}]}]},
          {say: 'Use the three laws to combine logs, and take logs of both sides to solve for an unknown power.',
            do: [{list: ['Product, quotient and power laws', 'Take $\\ln$ to solve $a^x = b$', 'Change base by dividing']}]},
          {say: 'And always check the domain. E to the x and l n x are mirror images in the line y equals x.',
            do: [{text: 'Domain check: every log argument $> 0$', tone: 'warn'}]}
        ]
      }
    ]
  }
};
