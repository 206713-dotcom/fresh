// The binomial expansion (0606 12.1, 12.2): expand (a + b)^n for positive integer n, use the general term
// binom(n, r) a^(n-r) b^r to find a given term, a coefficient or the term independent of x. Greatest term and
// properties of coefficients are not required by the syllabus. Rational powers belong to A Level, not here.
import {tex, plain} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** Binomial coefficient nCr as a number. */
const C = (n, r) => { let v = 1; for (let i = 1; i <= r; i++) v = (v * (n - r + i)) / i; return Math.round(v); };
/** A number ready to be substituted: −3 → (−3). */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** \binom{n}{r} for TeX. */
const bin = (n, r) => `\\binom{${n}}{${r}}`;
/** (base)^k in TeX, hiding a power of 1. */
const pw = (base, k) => (k === 1 ? `(${base})` : `(${base})^{${k}}`);
const ORD = {2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth'};
/** Labels for row k of Pascal's triangle, centred, at height y (spacing 2 across, 1 down). */
const pascalRow = k => Array.from({length: k + 1}, (_, j) => ({label: [-k + 2 * j, 5 - k], text: `$${C(k, j)}$`}));

export default {
  id: 'binomial',
  title: 'The binomial expansion',
  unit: 'series',
  tier: 'additional',
  requires: ['arrangements', 'algebra-indices'],
  syllabus: {'0606': ['12.1', '12.2']},
  summary: 'Expand brackets raised to a power in one go, and pick out any term, coefficient or constant term.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Multiplying out $(x + 2)^{10}$ by hand means ten brackets and hundreds of products. The binomial theorem writes the whole expansion down at once, and lets you pick out just the one term you need, which is how it is used in probability and in approximating powers.',
    sections: [
      {
        title: 'The pattern in the coefficients',
        body: [
          'Expand $(a + b)^n$ for small $n$ and look only at the coefficients: $1, 1$ for $n = 1$; $1, 2, 1$ for $n = 2$; $1, 3, 3, 1$ for $n = 3$. These rows make **Pascal\'s triangle**, where each number is the sum of the two above it.',
          'In every expansion the powers of $a$ go **down** by one each term and the powers of $b$ go **up** by one, and the two powers always add to $n$. There are $n + 1$ terms.'
        ],
        tip: 'Pascal\'s triangle is fine up to about $n = 6$. For $(x + 2)^{10}$ it would take ten rows, so use the formula below instead.'
      },
      {
        title: 'Why: choosing from brackets',
        body: [
          'In $(a + b)^3 = (a + b)(a + b)(a + b)$ each term is made by picking $a$ or $b$ from every bracket. To get a term with exactly one $b$, you choose **which** of the three brackets gives the $b$: three ways. That is why the term is $3a^2b$.',
          'The number of ways to choose $r$ brackets from $n$ is $\\dbinom{n}{r}$, read "$n$ choose $r$". You can write it ${}^nC_r$ as well, and it is on your calculator as the **nCr** button.'
        ],
        formula: '\\binom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}'
      },
      {
        title: 'The binomial theorem and the general term',
        body: [
          'For a positive whole number $n$, the term with $r$ copies of $b$ is $\\dbinom{n}{r}a^{n-r}b^{r}$. Because $r$ starts at $0$, this is the term **number** $r + 1$: the 4th term uses $r = 3$.',
          'When $a$ or $b$ has a coefficient or a minus sign, put it in brackets and raise the whole thing to the power. For $(2x - 3)^5$ the part $b = -3$ gives $(-3)^r$, which changes sign with $r$.'
        ],
        formula: '(a + b)^n = a^n + \\binom{n}{1}a^{n-1}b + \\binom{n}{2}a^{n-2}b^2 + \\cdots + b^n',
        tip: 'The powers of $a$ and $b$ in each term add up to $n$. If they do not, something has gone wrong.'
      },
      {
        title: 'Finding one term, or the term without $x$',
        body: [
          'To find the coefficient of $x^m$: write the general term, work out the power of $x$ in terms of $r$, set it equal to $m$ and solve for $r$. Then substitute that $r$.',
          'The **term independent of $x$** (the constant term) is the one where the power of $x$ is $0$. In $\\left(2x - \\dfrac{1}{x}\\right)^6$ the power of $x$ is $(6 - r) - r = 6 - 2r$, which is $0$ when $r = 3$.'
        ],
        tip: 'Check that $r$ is a whole number from $0$ to $n$. If it is not, that power of $x$ does not appear at all.'
      }
    ],
    keyFacts: [
      {label: 'Binomial theorem, positive integer $n$', tex: '(a + b)^n = a^n + \\binom{n}{1}a^{n-1}b + \\binom{n}{2}a^{n-2}b^2 + \\cdots + b^n'},
      {label: 'General term: the $(r + 1)$th term, $0 \\le r \\le n$', tex: '\\binom{n}{r}a^{n-r}b^{r}'},
      {label: 'Binomial coefficient', tex: '\\binom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}'},
      {label: 'Symmetry of the coefficients', tex: '\\binom{n}{r} = \\binom{n}{n - r}'},
      {label: 'Term independent of $x$', tex: '\\text{power of } x \\text{ in the general term} = 0'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Expanding a bracket to the power 4',
      level: 1,
      question: 'Expand $(x + 2)^4$.',
      steps: [
        {text: 'The power is $4$, so use row $4$ of Pascal\'s triangle for the coefficients: there are five terms.', tex: '1,\\ 4,\\ 6,\\ 4,\\ 1'},
        {text: 'Take $a = x$ and $b = 2$. The powers of $x$ go down from $4$ to $0$ while the powers of $2$ go up from $0$ to $4$.', tex: '1\\cdot x^4 + 4\\cdot x^3 \\cdot 2 + 6\\cdot x^2 \\cdot 2^2 + 4\\cdot x \\cdot 2^3 + 1 \\cdot 2^4'},
        {text: 'Work out each product, keeping the coefficient, the power of $x$ and the power of $2$ together.', tex: '= x^4 + 8x^3 + 24x^2 + 32x + 16'},
        {text: 'Check with $x = 1$: the bracket gives $3^4 = 81$ and the expansion gives $1 + 8 + 24 + 32 + 16 = 81$.'}
      ],
      answer: '$x^4 + 8x^3 + 24x^2 + 32x + 16$'
    },
    {
      title: 'A coefficient with a negative term',
      level: 2,
      question: 'Find the coefficient of $x^3$ in the expansion of $(2x - 3)^5$.',
      steps: [
        {text: 'Take $a = 2x$, $b = -3$ and $n = 5$. The general term is:', tex: '\\binom{5}{r}(2x)^{5-r}(-3)^r'},
        {text: 'The power of $x$ comes from $(2x)^{5-r}$. We want $x^3$, so $5 - r = 3$ and $r = 2$. (Not $r = 3$: $r$ counts the copies of $b$, not of $x$.)'},
        {text: 'Substitute $r = 2$, keeping the brackets so that $2$ is cubed as well as $x$.', tex: '\\binom{5}{2}(2x)^3(-3)^2 = 10 \\times 8x^3 \\times 9'},
        {text: 'Multiply the numbers. The sign is positive because $(-3)^2 = +9$.', tex: '= 720x^3'}
      ],
      answer: 'The coefficient is $720$.'
    },
    {
      title: 'Exam-style: finding an unknown',
      level: 3,
      question: 'The coefficient of $x^2$ in the expansion of $(3 + kx)^4$ is $216$. Find the value of $k$, given that $k > 0$.',
      steps: [
        {text: 'Here $a = 3$ and $b = kx$, so the $x^2$ term needs two copies of $kx$: $r = 2$.', tex: '\\binom{4}{2}(3)^{2}(kx)^{2}'},
        {text: 'Work out the number parts: $\\binom{4}{2} = 6$ and $3^2 = 9$. Then the coefficient of $x^2$ is:', tex: '6 \\times 9 \\times k^2 = 54k^2'},
        {text: 'The question says this equals $216$.', tex: '54k^2 = 216 \\quad\\Rightarrow\\quad k^2 = 4'},
        {text: 'Square root both sides, then use $k > 0$ to reject $-2$.', tex: 'k = 2'},
        {text: 'Check: $(3 + 2x)^4$ has $x^2$ term $6 \\times 9 \\times 4 x^2 = 216x^2$.'}
      ],
      answer: '$k = 2$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Writing $(x + 2)^3 = x^3 + 2^3 = x^3 + 8$.',
      right: '$(x + 2)^3 = x^3 + 6x^2 + 12x + 8$.',
      why: 'Powers do not distribute over addition. Test with $x = 1$: $(1 + 2)^3 = 27$, but $1^3 + 2^3 = 9$. The middle terms are the other ways of choosing from the brackets.'
    },
    {
      wrong: 'Forgetting to power the coefficient or the sign: the $x^3$ term of $(2x - 3)^5$ as $10 \\times 2x^3 \\times (-3)^2$, or $(-3)^2$ as $-9$.',
      right: '$10 \\times (2x)^3 \\times (-3)^2 = 10 \\times 8x^3 \\times 9 = 720x^3$.',
      why: 'The whole of $2x$ is raised to the power, so the $2$ becomes $2^3 = 8$. And a negative number squared is positive, so keep it in brackets.'
    },
    {
      wrong: 'Using $r = 3$ to find the $x^3$ term in $(x + 2)^5$, or calling the 3rd term $r = 3$.',
      right: '$r$ counts the copies of $b$, here the $2$. The $x^3$ term has two copies of $2$, so $r = 2$. The 3rd term has $r = 2$ as well.',
      why: '$r$ starts at $0$ for the first term, so term number $= r + 1$. Always ask "how many copies of $b$?", not "what is the power of $x$?".'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Evaluate $\\dbinom{6}{2}$.',
      answer: {type: 'number', value: 15},
      hint: 'Use $\\dfrac{n!}{r!(n - r)!}$ and cancel, or the nCr button on your calculator.',
      solution: ['$\\dbinom{6}{2} = \\dfrac{6!}{2!\\,4!} = \\dfrac{6 \\times 5}{2 \\times 1}$', '$= 15$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Expand $(x + 1)^4$.',
      answer: {type: 'expr', value: 'x^4+4x^3+6x^2+4x+1', vars: ['x'], form: 'expanded'},
      hint: 'Row $4$ of Pascal\'s triangle gives the coefficients. Every power of $1$ is just $1$.',
      solution: ['The coefficients for power $4$ are $1, 4, 6, 4, 1$.', 'Powers of $1$ change nothing, so $(x + 1)^4 = x^4 + 4x^3 + 6x^2 + 4x + 1$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Row $5$ of Pascal\'s triangle is $1, 5, 10, 10, 5, 1$. Write down the coefficient of $x^3$ in the expansion of $(1 + x)^5$.',
      answer: {type: 'number', value: 10},
      hint: 'The powers of $x$ are $0, 1, 2, 3, 4, 5$, matching the six numbers in the row.',
      solution: ['The terms are $1,\\ 5x,\\ 10x^2,\\ 10x^3,\\ 5x^4,\\ x^5$.', 'The coefficient of $x^3$ is $10$ (also $\\dbinom{5}{3} = 10$).']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Which is the correct expansion of $(x + y)^3$?',
      answer: {type: 'mcq', choices: ['$x^3 + 3x^2y + 3xy^2 + y^3$', '$x^3 + y^3$', '$x^3 + x^2y + xy^2 + y^3$', '$x^3 + 3x^2y + 3xy^2 + 3y^3$'], correct: 0,
        why: {1: 'Powers do not distribute over addition: this misses the middle terms.',
          2: 'The coefficients are missing. Row $3$ of Pascal\'s triangle is $1, 3, 3, 1$, not $1, 1, 1, 1$.',
          3: 'The last term is only $y^3$: its coefficient is $\\binom{3}{3} = 1$, as at the start of the row.'}},
      hint: 'The coefficients come from row $3$ of Pascal\'s triangle, and they are symmetrical.',
      solution: ['Row $3$ is $1, 3, 3, 1$.', 'Powers of $x$ go down and powers of $y$ go up: $x^3 + 3x^2y + 3xy^2 + y^3$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'How many terms are there in the expansion of $(a + b)^9$?',
      answer: {type: 'number', value: 10},
      hint: 'The powers of $b$ run from $b^0$ up to $b^9$.',
      solution: ['The powers of $b$ are $0, 1, 2, \\ldots, 9$.', 'That is $9 + 1 = 10$ terms.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Expand $(x - 2)^4$.',
      answer: {type: 'expr', value: 'x^4-8x^3+24x^2-32x+16', vars: ['x'], form: 'expanded'},
      hint: 'Use $b = -2$, so the signs alternate: odd powers of $-2$ are negative.',
      solution: ['Coefficients $1, 4, 6, 4, 1$ with $b = -2$: $b^0, b^1, b^2, b^3, b^4 = 1, -2, 4, -8, 16$.', '$x^4 + 4(-2)x^3 + 6(4)x^2 + 4(-8)x + 16$', '$= x^4 - 8x^3 + 24x^2 - 32x + 16$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find the coefficient of $x^2$ in the expansion of $(1 + 2x)^6$.',
      answer: {type: 'number', value: 60},
      hint: 'Two copies of $2x$, so $r = 2$. Remember to square the $2$ as well as the $x$.',
      solution: ['$\\dbinom{6}{2}(1)^4(2x)^2 = 15 \\times 1 \\times 4x^2$', 'The coefficient is $60$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Find the coefficient of $x^2$ in the expansion of $(3 + x)^5$.',
      answer: {type: 'number', value: 270},
      hint: 'The $x^2$ term has two copies of $x$ and three copies of $3$.',
      solution: ['$x^2$ means $r = 2$: $\\dbinom{5}{2}(3)^3(x)^2$', '$= 10 \\times 27 \\times x^2 = 270x^2$. The coefficient is $270$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Find the coefficient of $x$ in the expansion of $(3 - 2x)^4$.',
      answer: {type: 'number', value: -216},
      hint: 'One copy of $-2x$ and three copies of $3$. Keep the minus sign.',
      solution: ['$r = 1$: $\\dbinom{4}{1}(3)^3(-2x)^1$', '$= 4 \\times 27 \\times (-2x) = -216x$. The coefficient is $-216$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'What is the coefficient of $x^2$ in the expansion of $(2 + x)^5$?',
      answer: {type: 'mcq', choices: ['$80$', '$40$', '$10$', '$160$'], correct: 0,
        why: {1: 'You used $2^2$. The $x^2$ term has two copies of $x$ and so $5 - 2 = 3$ copies of $2$: $2^3 = 8$.',
          2: 'You forgot the powers of $2$. The $\\binom{5}{2} = 10$ must be multiplied by $2^3 = 8$.',
          3: 'You used $2^4$. The powers of $2$ and $x$ must add to $5$: with $x^2$, the power of $2$ is $3$.'}},
      hint: 'The term is $\\dbinom{5}{2}\\times 2^{5-2}\\times x^2$.',
      solution: ['$r = 2$ copies of $x$: $\\dbinom{5}{2}(2)^3 x^2 = 10 \\times 8x^2$', 'The coefficient is $80$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Find the fourth term in the expansion of $(x + 2)^6$ in descending powers of $x$.',
      answer: {type: 'expr', value: '160x^3', vars: ['x']},
      hint: 'The fourth term has $r = 3$, because $r$ starts at $0$.',
      solution: ['Fourth term: $r = 3$, so $\\dbinom{6}{3}x^{3}(2)^3$.', '$= 20 \\times 8 \\times x^3 = 160x^3$.']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'Find the term independent of $x$ in the expansion of $\\left(x^2 + \\dfrac{1}{x}\\right)^6$.',
      answer: {type: 'number', value: 15},
      hint: 'The general term has $x^{2(6 - r)}$ from the first part and $x^{-r}$ from the second. Add the powers and set them equal to $0$.',
      solution: ['General term: $\\dbinom{6}{r}(x^2)^{6-r}\\left(\\dfrac{1}{x}\\right)^{r}$, with power of $x$: $12 - 2r - r = 12 - 3r$.', '$12 - 3r = 0$, so $r = 4$.', 'The term is $\\dbinom{6}{4} \\times 1 = 15$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'Find the coefficient of $x^3$ in the expansion of $(1 + x)(1 + 2x)^4$.',
      answer: {type: 'number', value: 56},
      hint: 'Expand $(1 + 2x)^4$ first. The $x^3$ term of the product comes from $1 \\times$ (an $x^3$ term) and $x \\times$ (an $x^2$ term).',
      solution: ['$(1 + 2x)^4 = 1 + 8x + 24x^2 + 32x^3 + 16x^4$.', 'From $1 \\times 32x^3$ we get $32x^3$. From $x \\times 24x^2$ we get $24x^3$.', 'Total: $32 + 24 = 56$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Find the term independent of $x$ in the expansion of $\\left(2x - \\dfrac{1}{x}\\right)^6$.',
      answer: {type: 'number', value: -160},
      hint: 'The power of $x$ in the general term is $(6 - r) - r$. Take care with the sign of $\\left(-\\dfrac{1}{x}\\right)^r$.',
      solution: ['General term: $\\dbinom{6}{r}(2x)^{6-r}\\left(-\\dfrac{1}{x}\\right)^{r}$, with power of $x$: $6 - 2r$.', '$6 - 2r = 0$, so $r = 3$.', '$\\dbinom{6}{3}(2x)^3\\left(-\\dfrac{1}{x}\\right)^3 = 20 \\times 8x^3 \\times \\left(-\\dfrac{1}{x^3}\\right) = -160$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Evaluating a binomial coefficient
      id: 'g-ncr', level: 1,
      make(r) {
        const n = r.int(5, 11), k = r.int(2, n - 2), v = C(n, k);
        const form = r.pick([bin(n, k), `{}^{${n}}C_{${k}}`]);
        return {
          level: 1, calc: false,
          prompt: `Evaluate $${form}$.`,
          answer: {type: 'number', value: v},
          hint: `Use $\\dfrac{n!}{r!(n - r)!}$ and cancel, or the nCr button. Remember $\\dbinom{${n}}{${k}} = \\dbinom{${n}}{${n - k}}$.`,
          solution: [`$${form} = \\dfrac{${n}!}{${k}!\\,${n - k}!}$`, `$= ${v}$`]
        };
      }
    },
    {
      // Expand a small power of a two-term bracket
      id: 'g-expand', level: 1,
      make(r) {
        const n = r.pick([3, 4]), b = r.nonzero(-5, 5), v = r.pick(['x', 'x', 'y', 'a']);
        const row = Array.from({length: n + 1}, (_, i) => C(n, i));
        const coefs = row.map((c, i) => c * b ** i);
        return {
          level: 1, calc: false,
          prompt: `Expand $(${v}${tex.signed(b)})^{${n}}$.`,
          answer: {type: 'expr', value: plain.poly(coefs, v), vars: [v], form: 'expanded'},
          hint: `The coefficients come from row $${n}$ of Pascal's triangle. Multiply each by the matching power of $${tex.num(b)}$.`,
          solution: [`The coefficients are $${row.join(',\\ ')}$.`,
            `Coefficient $\\times$ power of ${b < 0 ? `$(${b})$` : `$${b}$`}: $${row.map((c, i) => `${c} \\times ${par(b ** i)}`).join(',\\ ')}$`,
            `$(${v}${tex.signed(b)})^{${n}} = ${tex.poly(coefs, v)}$`]
        };
      }
    },
    {
      // Coefficient of x^m in (a + bx)^n
      id: 'g-coef', level: 2,
      make(r) {
        const n = r.int(4, 5), m = r.int(1, 3), a = r.int(1, 2), b = r.nonzero(-3, 3), v = r.pick(['x', 'x', 'y']);
        const c = C(n, m), val = c * a ** (n - m) * b ** m;
        return {
          level: 2, calc: false,
          prompt: `Find the coefficient of $${tex.term(1, v, m)}$ in the expansion of $(${a}${tex.coef(b, v)})^{${n}}$.`,
          answer: {type: 'number', value: val},
          hint: `The $${tex.term(1, v, m)}$ term has ${m} cop${m === 1 ? 'y' : 'ies'} of the second part, so $r = ${m}$. Raise the whole second part, number and sign, to the power.`,
          solution: [`$r = ${m}$: $${bin(n, m)}${pw(a, n - m)}${pw(tex.coef(b, v, true), m)}$`,
            `$= ${c} \\times ${tex.num(a ** (n - m))} \\times ${par(b ** m)}\\,${tex.term(1, v, m)}$`,
            `The coefficient is $${tex.num(val)}$.`]
        };
      }
    },
    {
      // A named term (second, third, fourth...) in descending powers
      id: 'g-term', level: 2,
      make(r) {
        const n = r.int(4, 6), k = r.int(2, 4), b = r.nonzero(-2, 2), rr = k - 1;
        const val = C(n, rr) * b ** rr;
        return {
          level: 2, calc: false,
          prompt: `Find the ${ORD[k]} term in the expansion of $(x${tex.signed(b)})^{${n}}$ in descending powers of $x$.`,
          answer: {type: 'expr', value: plain.term(val, 'x', n - rr), vars: ['x']},
          hint: `The ${ORD[k]} term has $r = ${rr}$, because $r$ starts at $0$ for the first term.`,
          solution: [`${ORD[k][0].toUpperCase() + ORD[k].slice(1)} term: $r = ${rr}$, so $${bin(n, rr)}${tex.term(1, 'x', n - rr)}${pw(b, rr)}$.`,
            `$= ${C(n, rr)} \\times ${par(b ** rr)}\\,${tex.term(1, 'x', n - rr)}$`,
            `$= ${tex.term(val, 'x', n - rr)}$`]
        };
      }
    },
    {
      // Term independent of x
      id: 'g-const', level: 3,
      make(r) {
        const [p, q, n] = r.pick([[1, 1, 4], [1, 1, 6], [2, 1, 3], [2, 1, 6], [1, 2, 3], [1, 2, 6], [3, 1, 4]]);
        const k = (p * n) / (p + q);
        const b = k >= 3 ? r.pick([-2, -1, 1, 2]) : r.nonzero(-3, 3);
        const val = C(n, k) * b ** k;
        const xp = p === 1 ? 'x' : `x^{${p}}`, xq = q === 1 ? 'x' : `x^{${q}}`;
        return {
          level: 3, calc: false,
          prompt: `Find the term independent of $x$ in the expansion of $\\left(${xp} ${b < 0 ? '-' : '+'} \\dfrac{${Math.abs(b)}}{${xq}}\\right)^{${n}}$.`,
          answer: {type: 'number', value: val},
          hint: `Write the power of $x$ in the general term in terms of $r$, set it equal to $0$ and solve for $r$.`,
          solution: [`General term: $${bin(n, 'r')}(${xp})^{${n} - r}\\left(\\dfrac{${b}}{${xq}}\\right)^{r}$.`,
            `Power of $x$: $${p}(${n} - r) - ${q === 1 ? '' : q}r = ${p * n} - ${p + q}r$. Setting this to $0$ gives $r = ${k}$.`,
            `Term: $${bin(n, k)} \\times ${pw(b, k)} = ${C(n, k)} \\times ${par(b ** k)} = ${tex.num(val)}$.`]
        };
      }
    },
    {
      // Find the unknown a from a given coefficient
      id: 'g-find-a', level: 3,
      make(r) {
        const m = r.pick([2, 2, 3]), n = r.int(4, 8), a = m === 2 ? r.int(2, 7) : r.int(2, 4);
        const c = C(n, m), target = c * a ** m;
        return {
          level: 3, calc: false,
          prompt: `The coefficient of $x^{${m}}$ in the expansion of $(1 + ax)^{${n}}$ is $${tex.num(target)}$. Find the value of $a$, given that $a > 0$.`,
          answer: {type: 'number', value: a},
          hint: `The $x^{${m}}$ term uses $r = ${m}$. Write its coefficient in terms of $a$, then set it equal to $${tex.num(target)}$.`,
          solution: [`$r = ${m}$: $${bin(n, m)}(ax)^{${m}} =${c}a^{${m}}x^{${m}}$.`,
            `$${c}a^{${m}} = ${tex.num(target)}$, so $a^{${m}} = ${tex.num(a ** m)}$.`,
            `Since $a > 0$, $a = ${a}$.`]
        };
      }
    },
    {
      // A product of a bracket and a power
      id: 'g-product', level: 3,
      make(r) {
        const n = r.int(4, 5), b = r.pick([-2, -1, 1, 2, 3]);
        let c = r.nonzero(-2, 2);
        while (c === b || C(n, 2) * b * b + c * n * b === 0) c = r.nonzero(-2, 2);
        const c2 = C(n, 2) * b * b, c1 = n * b, val = c2 + c * c1;
        return {
          level: 3, calc: false,
          prompt: `Find the coefficient of $x^2$ in the expansion of $(1${tex.coef(c, 'x')})(1${tex.coef(b, 'x')})^{${n}}$.`,
          answer: {type: 'number', value: val},
          hint: `Expand $(1${tex.coef(b, 'x')})^{${n}}$ as far as the $x^2$ term. The $x^2$ term of the product comes from $1 \\times x^2$-term and from $${tex.coef(c, 'x', true)} \\times x$-term.`,
          solution: [`$(1${tex.coef(b, 'x')})^{${n}} = 1${tex.coef(c1, 'x')}${tex.coef(c2, 'x^{2}')} + \\cdots$`,
            `$x^2$ terms: $1 \\times ${par(c2)}x^2$ and $${tex.coef(c, 'x', true)} \\times ${par(c1)}x$.`,
            `$${par(c2)} + ${par(c * c1)} = ${tex.num(val)}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Pascal\'s pattern',
        layout: 'figure',
        figure: {view: [-6.5, 6.5, -0.7, 6.8], equal: true},
        beats: [
          {say: 'How would you expand x plus two, to the power ten? Ten brackets is far too slow. A pattern does the work.',
            do: [{title: 'The binomial expansion'}, {math: '(x + 2)^{10}', id: 'q'}, {draw: pascalRow(0)}]},
          {say: 'Take a plus b. To the power zero, the answer is one. To the power one, the coefficients are one, one.',
            do: [{draw: [...pascalRow(0), ...pascalRow(1)]}]},
          {say: 'To the power two, the coefficients are one, two, one. Then one, three, three, one.',
            do: [{draw: [...pascalRow(2), ...pascalRow(3)]}]},
          {say: 'Each number is the sum of the two above it. Then one, four, six, four, one, and one, five, ten, ten, five, one.',
            do: [{draw: [...pascalRow(4), ...pascalRow(5)]}]},
          {say: 'This is Pascal\'s triangle. Row n gives the coefficients for the power n, but row ten is slow. We want a formula.',
            do: [{math: '\\text{row } n \\to (a + b)^n', id: 'r'}]}
        ]
      },
      {
        chapter: 'Choosing from brackets',
        layout: 'figure',
        figure: {view: [-1, 11, -3.7, 2.2], equal: true},
        beats: [
          {say: 'Why does it work? Take x plus two, cubed: three brackets multiplied together.',
            do: [{title: 'Choosing from brackets'},
              {draw: [{rect: [[0, 0], 2.6, 1.5], color: 'blue', label: '$x + 2$'}, {rect: [[3.4, 0], 2.6, 1.5], color: 'blue', label: '$x + 2$'}, {rect: [[6.8, 0], 2.6, 1.5], color: 'blue', label: '$x + 2$'}]}]},
          {say: 'Pick x from every bracket and you get x cubed. There is only one way to do that.',
            do: [{draw: [{label: [1.3, -0.6], text: '$x$'}, {label: [4.7, -0.6], text: '$x$'}, {label: [8.1, -0.6], text: '$x$'}, {label: [10.2, -0.6], text: '$x^3$', color: 'yellow'}]}]},
          {say: 'Now pick the two from just one bracket. It could be the first, the second or the third. Three ways, each giving two x squared.',
            do: [{draw: [{label: [1.3, -1.4], text: '$2$', color: 'pink'}, {label: [4.7, -1.4], text: '$x$'}, {label: [8.1, -1.4], text: '$x$'},
              {label: [1.3, -2.2], text: '$x$'}, {label: [4.7, -2.2], text: '$2$', color: 'pink'}, {label: [8.1, -2.2], text: '$x$'},
              {label: [1.3, -3.0], text: '$x$'}, {label: [4.7, -3.0], text: '$x$'}, {label: [8.1, -3.0], text: '$2$', color: 'pink'},
              {label: [10.2, -2.2], text: '$3 \\times 2x^2$', color: 'yellow'}]}]},
          {say: 'The three counts the ways to choose which bracket gives the two. That is what n choose r counts.',
            do: [{math: '\\binom{3}{1} = 3', id: 'c'}]}
        ]
      },
      {
        chapter: 'The formula',
        layout: 'split',
        figure: {view: [-3, 3, -0.7, 6.2]},
        beats: [
          {say: 'Here is row five, with each entry written as n choose r. Five choose one is five, and so on.',
            do: [{title: 'The binomial theorem'}, {math: '\\binom{n}{r} = \\dfrac{n!}{r!(n-r)!}', id: 'nr'},
              {draw: [0, 1, 2, 3, 4, 5].flatMap(j => [{label: [-1.4, 5.4 - j], text: `$\\binom{5}{${j}}$`, color: 'yellow'}, {label: [0, 5.4 - j], text: '$=$'}, {label: [1.4, 5.4 - j], text: `$${C(5, j)}$`}])}]},
          {say: 'Five choose two is five times four, over two times one. Ten. Your calculator has a button for it.',
            do: [{math: '\\binom{5}{2} = \\dfrac{5 \\times 4}{2 \\times 1} = 10', id: 'ex'}]},
          {say: 'Now the formula. The term with r lots of b is n choose r, times a to the n minus r, times b to the r.',
            do: [{clear: 'board'}, {math: '(a + b)^n = a^n + \\binom{n}{1}a^{n-1}b', id: 'f1'}, {math: '\\quad + \\binom{n}{2}a^{n-2}b^2 + \\cdots + b^n', id: 'f2'}]},
          {say: 'The powers of a go down, the powers of b go up, and they always add to n.',
            do: [{highlight: 'f1'}, {text: 'powers always add to $n$', tone: 'accent'}]},
          {say: 'The general term uses r. It is term number r plus one, because r starts at zero.',
            do: [{math: '\\binom{n}{r}a^{n-r}b^{r}', id: 'gt', note: 'term number $r + 1$'}, {box: 'gt'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'board',
        beats: [
          {say: 'Let\'s find the coefficient of x cubed in two x minus three, to the power five.',
            do: [{title: 'Finding a coefficient'}, {math: '(2x - 3)^5', id: 'q'}, {text: 'Coefficient of $x^3$?'}]},
          {say: 'Call two x the first part and minus three the second. For x cubed we need two x three times, so minus three twice. So r is two.',
            do: [{math: 'a = 2x,\\quad b = -3', id: 'ab'}, {math: 'x^3 \\Rightarrow r = 2', id: 'r'}]},
          {say: 'Substitute, keeping brackets: two x cubed, and minus three squared.',
            do: [{math: '\\binom{5}{2}(2x)^3(-3)^2', id: 's1'}]},
          {say: 'Ten, times eight x cubed, times nine. That is seven hundred and twenty x cubed.',
            do: [{math: '= 10 \\times 8x^3 \\times 9', id: 's2'}, {math: '= 720x^3', id: 'ans'}, {box: 'ans'}]},
          {say: 'The sign is positive because minus three, squared, is positive.',
            do: [{text: 'check the sign: $(-3)^2 = +9$', tone: 'good'}]}
        ]
      },
      {
        chapter: 'The term without x',
        layout: 'split',
        figure: {view: [-1, 7.5, -7.5, 7.5], axes: true, grid: true, ticks: 1, axisLabels: ['r', 'power']},
        beats: [
          {say: 'Now find the term without x in two x minus one over x, to the power six.',
            do: [{title: 'Term independent of $x$'}, {math: '\\left(2x - \\dfrac{1}{x}\\right)^6', id: 'q'}]},
          {say: 'Look only at the powers of x. Two x gives x to the six minus r, and one over x takes away r more.',
            do: [{math: 'x^{6-r} \\times x^{-r} = x^{6-2r}', id: 'p'}]},
          {say: 'Plot that power against r. It falls by two with every step.',
            do: [{draw: [{seg: [[0, 6], [6, -6]], color: 'blue', dashed: true}, {point: [0, 6], color: 'blue'}, {point: [1, 4], color: 'blue'}, {point: [2, 2], color: 'blue'}, {point: [4, -2], color: 'blue'}, {point: [5, -4], color: 'blue'}, {point: [6, -6], color: 'blue'}]}]},
          {say: 'No x means the power is zero. The line reaches zero when r is three.',
            do: [{draw: {point: [3, 0], id: 'z', color: 'pink'}}, {highlight: 'z'}, {math: '6 - 2r = 0 \\Rightarrow r = 3', id: 'r3'}]},
          {say: 'So the term is six choose three, times two x cubed, times minus one over x, cubed.',
            do: [{clear: 'board'}, {math: '\\binom{6}{3}(2x)^3\\left(-\\dfrac{1}{x}\\right)^3', id: 't'}]},
          {say: 'Twenty, times eight x cubed, times minus one over x cubed. The x cancels, leaving minus one hundred and sixty.',
            do: [{math: '= 20 \\times 8x^3 \\times \\left(-\\dfrac{1}{x^3}\\right) = -160', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'board',
        beats: [
          {say: 'Your turn. Find the coefficient of x squared in one plus three x, to the power five.',
            do: [{title: 'Your turn'}, {math: '(1 + 3x)^5', id: 'tq'}, {try: 'Find the coefficient of $x^2$ in $(1 + 3x)^5$.', seconds: 8}]},
          {say: 'Five choose two is ten, times three squared, nine. That makes ninety.',
            do: [{answer: '$\\binom{5}{2} \\times 3^2 = 10 \\times 9 = 90$'}]},
          {say: 'Now an exam question. The coefficient of x squared in three plus k x, to the power four, is two hundred and sixteen. Find k, positive.',
            do: [{clear: 'board'}, {math: '(3 + kx)^4', id: 'e'}, {text: 'Coefficient of $x^2$ is $216$, $k > 0$. Find $k$.'}]},
          {say: 'Two copies of k x means r is two. Four choose two is six, times nine, times k squared.',
            do: [{math: '\\binom{4}{2} \\times 3^2 \\times k^2 = 54k^2', id: 'c'}]},
          {say: 'Set that equal to two hundred and sixteen. Then k squared is four, and k is positive, so k is two.',
            do: [{math: '54k^2 = 216 \\Rightarrow k^2 = 4', id: 'e1'}, {math: 'k = 2', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Common mistake',
        layout: 'split',
        figure: {view: [-0.3, 2.3, 0, 32], axes: false, grid: false},
        beats: [
          {say: 'The most common slip is to write x plus two, cubed, as x cubed plus two cubed.',
            do: [{title: 'Powers do not distribute'}, {math: '(x + 2)^3 = x^3 + 2^3', id: 'w', note: 'wrong'}]},
          {say: 'Test it with x equal to one. The bracket is three, and three cubed is twenty-seven.',
            do: [{math: '(1 + 2)^3 = 27', id: 't1'}]},
          {say: 'But one cubed plus two cubed is only nine, far short of twenty-seven.',
            do: [{math: '1^3 + 2^3 = 9', id: 't2'}, {strike: 'w'},
              {draw: {bars: {values: [27, 9], labels: ['$(1+2)^3$', '$1^3+2^3$'], showValues: true}, color: 'blue'}}]},
          {say: 'The middle terms were missing. The correct expansion is x cubed, plus six x squared, plus twelve x, plus eight.',
            do: [{clear: 'board'}, {math: '(x + 2)^3 = x^3 + 6x^2 + 12x + 8', id: 'ok'}, {box: 'ok'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. Pascal\'s triangle suits small powers, but n choose r finds any coefficient directly.',
            do: [{title: 'Recap'}, {math: '\\binom{n}{r} = \\dfrac{n!}{r!(n-r)!}', id: 'nc'}]},
          {say: 'The general term is n choose r, times a to the n minus r, times b to the r.',
            do: [{math: '\\binom{n}{r}a^{n-r}b^{r}', id: 'gt'}, {box: 'gt'}]},
          {say: 'Remember: r counts the copies of b and starts at zero. Keep brackets round coefficients and negatives.',
            do: [{list: ['$r$ counts copies of $b$, from $0$', 'brackets round coefficients and signs']}]},
          {say: 'For a constant term, find the power of x in terms of r, set it to zero, and solve.',
            do: [{text: 'No $x$: power of $x = 0$, solve for $r$', tone: 'accent'}]}
        ]
      }
    ]
  }
};
