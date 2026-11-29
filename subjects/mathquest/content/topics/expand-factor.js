// Expanding and factorising (0580/0607 Core C2.2): single brackets, two brackets in one variable, and
// factorising by taking out the highest common factor. Factorising quadratics is Extended (E2.2.4), so it
// is left to the quadratics topic; the "middle = sum, last = product" pattern is only noticed here.
import {tex, plain, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be multiplied: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** Terms [[coef, power], …] in v written out WITHOUT collecting, e.g. x^{2}-2x+6x-12. */
const terms = (list, v = 'x') => list.map(([c, p], i) => tex.term(c, v, p, i === 0)).join('');
/** A bracket like (x + 3) or (2x − 5) as TeX. */
const br = (a, b, v = 'x') => `(${tex.poly([a, b], v)})`;
/** The same bracket in plain text for answer values. */
const brPlain = (a, b, v = 'x') => `(${plain.poly([a, b], v)})`;

/** A shaded rectangle w × h (drawing units, not to scale) with a label under it and one to its right. */
const rectFigure = (w, h, bottom, side, extra = []) => ({
  view: [-0.5, w + 3.4, -1.3, h + 0.5], equal: true,
  items: [
    {rect: [[0, 0], w, h], color: 'blue', fill: true},
    {label: [w / 2, -0.65], text: bottom},
    {label: [w + 0.3, h / 2], text: side, anchor: 'e'},
    ...extra
  ]
});

// Contexts for g-area-left: a rectangle with a square of side x taken out of one corner.
const CONTEXTS = [
  {big: 'garden', small: 'pond', cut: 'A square pond of side $x$ m is dug in one corner.', left: 'garden that is left', unit: 'm'},
  {big: 'lawn', small: 'patio', cut: 'A square patio of side $x$ m is laid in one corner.', left: 'lawn that is left', unit: 'm'},
  {big: 'floor', small: 'rug', cut: 'A square rug of side $x$ m is placed in one corner.', left: 'floor not covered by the rug', unit: 'm'},
  {big: 'sheet of card', small: 'square', cut: 'A square of side $x$ cm is cut from one corner.', left: 'card that is left', unit: 'cm'}
];

export default {
  id: 'expand-factor',
  title: 'Expanding and factorising',
  unit: 'algebra',
  tier: 'core',
  requires: ['expressions'],
  syllabus: {'0580': ['C2.2', 'E2.2'], '0607': ['C2.2', 'E2.2']},
  summary: 'Multiply out brackets, including two brackets at once, and factorise by taking out the highest common factor.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Expanding and factorising are the same fact read in opposite directions: $3(x + 4) = 3x + 12$. Expanding removes brackets so you can collect like terms; factorising puts them back, which is how you simplify expressions and, later, solve equations.',
    sections: [
      {
        title: 'Expanding a single bracket',
        body: [
          'The term outside a bracket multiplies **every** term inside it. $3(x + 4)$ means three lots of $x + 4$: three $x$s and three $4$s, so $3x + 12$.',
          'A rectangle shows why. A rectangle $3$ tall and $x + 4$ long splits into two parts with areas $3 \\times x$ and $3 \\times 4$. The total area is the same whether you write it as $3(x + 4)$ or as $3x + 12$.',
          'Signs come too: $-2(x - 5) = -2x + 10$, because a negative times a negative is positive. To **expand and simplify** two brackets like $3(x + 2) - 2(x - 1)$, expand each one, then collect like terms: $3x + 6 - 2x + 2 = x + 8$.'
        ],
        formula: 'a(b + c) = ab + ac',
        tip: 'A letter outside the bracket multiplies too, and powers add: $x(x + 3) = x^2 + 3x$ and $2a(3a - b) = 6a^2 - 2ab$.'
      },
      {
        title: 'Expanding two brackets',
        body: [
          'In $(x + 3)(x + 5)$, every term in the first bracket multiplies every term in the second, so there are $2 \\times 2 = 4$ products.',
          'Picture a rectangle $x + 5$ wide and $x + 3$ tall, cut into four parts: $x^2$, $5x$, $3x$ and $15$. Adding them and collecting like terms gives $(x + 3)(x + 5) = x^2 + 8x + 15$.',
          'A grid keeps track of signs: write one bracket along the top and the other down the side, multiply to fill each cell, then add the cells.',
          'A squared bracket is the bracket times itself: $(x + 4)^2 = (x + 4)(x + 4) = x^2 + 8x + 16$. It is **not** $x^2 + 16$: the two middle products are the part people forget.'
        ],
        formula: '(a + b)(c + d) = ac + ad + bc + bd',
        tip: 'For $(x + p)(x + q)$ the middle term is always $(p + q)x$ and the number term is $pq$. Use that to check your answer quickly.'
      },
      {
        title: 'Factorising: take out the highest common factor',
        body: [
          'Factorising reverses expanding. Find the **highest common factor** (HCF) of all the terms: the biggest number, and as many of each letter as every term contains. Write it outside a bracket.',
          'Then ask, for each term, "HCF times what gives this term?" The answers go inside the bracket. For $12x^2 - 18x$ the HCF is $6x$, and $6x \\times 2x = 12x^2$, $6x \\times (-3) = -18x$, so $12x^2 - 18x = 6x(2x - 3)$.',
          '"Factorise fully" means nothing common is left inside the bracket. $3(4x^2 - 6x)$ is factorised, but not fully, because $4x^2$ and $6x$ still share $2x$.'
        ],
        formula: 'ab + ac = a(b + c)',
        tip: 'Always check a factorisation by expanding it again: you should get back exactly what you started with.'
      }
    ],
    keyFacts: [
      {label: 'Expanding a bracket', tex: 'a(b + c) = ab + ac'},
      {label: 'Two brackets: every term times every term', tex: '(a + b)(c + d) = ac + ad + bc + bd'},
      {label: 'Squaring a bracket', tex: '(x + a)^2 = x^2 + 2ax + a^2'},
      {label: 'Brackets with opposite signs', tex: '(x + a)(x - a) = x^2 - a^2'},
      {label: 'Factorising: take out the HCF', tex: 'ab + ac = a(b + c)'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Expand and simplify',
      level: 1,
      question: 'Expand and simplify $3(2x - 5) - 2(x - 4)$.',
      steps: [
        {text: 'Expand the first bracket: the $3$ multiplies **both** terms inside it.', tex: '3(2x - 5) = 6x - 15'},
        {text: 'The second bracket is multiplied by $-2$, not $2$: the minus sign belongs to the number in front, so it changes the sign of both terms.', tex: '-2(x - 4) = -2x + 8'},
        {text: 'Put the pieces together and collect like terms: the $x$ terms together, the numbers together.', tex: '6x - 15 - 2x + 8 = 4x - 7'}
      ],
      answer: '$4x - 7$'
    },
    {
      title: 'Factorise fully',
      level: 2,
      question: 'Factorise fully $12x^2y - 18xy^2$.',
      steps: [
        {text: 'Start with the numbers. The biggest number that divides both $12$ and $18$ is $6$.', tex: '\\text{HCF}(12, 18) = 6'},
        {text: 'Now the letters. Both terms contain at least one $x$ and at least one $y$, so $xy$ is common too.', tex: '\\text{HCF} = 6xy'},
        {text: 'Divide each term by the HCF to find what goes inside the bracket. Keep the minus sign with its term.', tex: '12x^2y = 6xy \\times 2x, \\qquad -18xy^2 = 6xy \\times (-3y)'},
        {text: 'Write the HCF outside the bracket. $2x$ and $3y$ have nothing in common, so it is fully factorised. Expanding gives back $12x^2y - 18xy^2$, which checks it.', tex: '12x^2y - 18xy^2 = 6xy(2x - 3y)'}
      ],
      answer: '$6xy(2x - 3y)$'
    },
    {
      title: 'Exam-style: area left over',
      level: 3,
      question: 'A rectangular garden measures $(x + 6)$ m by $(x + 4)$ m. A square pond of side $x$ m is dug in one corner. Show that the area of garden left is $2(5x + 12)$ m².',
      steps: [
        {text: 'The area of the whole garden is length times width. Expand the two brackets: four products.', tex: '(x + 6)(x + 4) = x^2 + 4x + 6x + 24'},
        {text: 'Collect the like terms in the middle.', tex: '= x^2 + 10x + 24'},
        {text: 'The pond is a square of side $x$, so its area is $x^2$. Subtract it from the garden.', tex: 'x^2 + 10x + 24 - x^2 = 10x + 24'},
        {text: 'The question wants the answer in factorised form. $10$ and $24$ share a factor of $2$, so take it out.', tex: '10x + 24 = 2(5x + 12)'}
      ],
      answer: 'The area left is $10x + 24 = 2(5x + 12)$ m², as required.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Squaring each term of a bracket: $(x + 5)^2 = x^2 + 25$.',
      right: 'Write it as $(x + 5)(x + 5)$ and expand: $x^2 + 5x + 5x + 25 = x^2 + 10x + 25$.',
      why: 'Squaring a bracket means multiplying it by itself, which gives four products. The two middle ones go missing. Test with $x = 1$: $(1 + 5)^2 = 36$, but $1 + 25 = 26$.'
    },
    {
      wrong: 'Losing a sign with a negative outside: $-2(x - 3) = -2x - 6$.',
      right: '$-2 \\times (-3) = +6$, so $-2(x - 3) = -2x + 6$.',
      why: 'The $-2$ multiplies every term in the bracket, sign included, and a negative times a negative is positive.'
    },
    {
      wrong: 'Stopping too early when factorising: $12x^2 + 8x = 4(3x^2 + 2x)$.',
      right: 'Take out everything common, numbers and letters: $12x^2 + 8x = 4x(3x + 2)$.',
      why: 'If the terms inside the bracket still share a factor (here $x$), the expression is not fully factorised.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Expand $4(x + 3)$.',
      answer: {type: 'expr', value: '4x+12', vars: ['x'], form: 'expanded'},
      hint: 'The $4$ multiplies **both** terms inside the bracket.',
      solution: ['$4 \\times x = 4x$ and $4 \\times 3 = 12$.', 'So $4(x + 3) = 4x + 12$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Expand $5(2y - 3)$.',
      answer: {type: 'mcq', choices: ['$10y - 15$', '$10y - 3$', '$7y - 15$', '$10y + 15$'], correct: 0,
        why: {1: 'The $5$ multiplies every term in the bracket, so the $-3$ becomes $-15$ too.',
          2: '$5 \\times 2y$ is five lots of $2y$, which is $10y$. Multiply the numbers; do not add them.',
          3: 'Keep the sign: $5 \\times (-3) = -15$.'}},
      hint: 'Multiply each term in the bracket by $5$, keeping its sign.',
      solution: ['$5 \\times 2y = 10y$ and $5 \\times (-3) = -15$.', 'So $5(2y - 3) = 10y - 15$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Expand $x(x - 7)$.',
      answer: {type: 'expr', value: 'x^2-7x', vars: ['x'], form: 'expanded'},
      hint: 'Multiply each term in the bracket by $x$. What is $x \\times x$?',
      solution: ['$x \\times x = x^2$ and $x \\times (-7) = -7x$.', 'So $x(x - 7) = x^2 - 7x$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Factorise $6x + 15$.',
      answer: {type: 'expr', value: '3(2x+5)', vars: ['x'], form: 'factorised'},
      hint: 'Find the biggest number that divides both $6$ and $15$, and write it outside a bracket.',
      solution: ['The highest common factor of $6$ and $15$ is $3$.', '$6x = 3 \\times 2x$ and $15 = 3 \\times 5$.', 'So $6x + 15 = 3(2x + 5)$.']
    },
    {
      id: 'q5', level: 2, calc: false,
      prompt: 'Expand and simplify $(x + 4)(x + 3)$.',
      answer: {type: 'expr', value: 'x^2+7x+12', vars: ['x'], form: 'expanded'},
      hint: 'There are four products: each term in the first bracket times each term in the second.',
      solution: ['$x \\times x = x^2$, $\\; x \\times 3 = 3x$, $\\; 4 \\times x = 4x$, $\\; 4 \\times 3 = 12$', '$x^2 + 3x + 4x + 12 = x^2 + 7x + 12$']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Expand and simplify $(x - 5)(x + 2)$.',
      answer: {type: 'mcq', choices: ['$x^2 - 3x - 10$', '$x^2 + 3x - 10$', '$x^2 - 10$', '$x^2 - 3x + 10$'], correct: 0,
        why: {1: 'The middle products are $2x$ and $-5x$, which make $-3x$, not $+3x$.',
          2: 'You multiplied the first terms and the last terms but missed the two middle products, $2x$ and $-5x$.',
          3: '$-5 \\times 2 = -10$: a negative times a positive is negative.'}},
      hint: 'Write out all four products, with their signs, before you collect anything.',
      solution: ['$(x - 5)(x + 2) = x^2 + 2x - 5x - 10$', '$= x^2 - 3x - 10$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Factorise fully $8a^2 - 12a$.',
      answer: {type: 'expr', value: '4a(2a-3)', vars: ['a'], form: 'factorised'},
      hint: 'The highest common factor has a number part and a letter part. Do both terms contain $a$?',
      solution: ['The HCF of $8$ and $12$ is $4$, and both terms contain $a$, so the HCF is $4a$.', '$8a^2 = 4a \\times 2a$ and $-12a = 4a \\times (-3)$.', 'So $8a^2 - 12a = 4a(2a - 3)$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Expand and simplify $(2x + 1)(x - 4)$.',
      answer: {type: 'expr', value: '2x^2-7x-4', vars: ['x'], form: 'expanded'},
      hint: 'Multiply each term of $(2x + 1)$ by each term of $(x - 4)$, then collect the two $x$ terms.',
      solution: ['$2x \\times x = 2x^2$, $\\; 2x \\times (-4) = -8x$, $\\; 1 \\times x = x$, $\\; 1 \\times (-4) = -4$', '$2x^2 - 8x + x - 4 = 2x^2 - 7x - 4$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Expand $(x + 6)^2$.',
      answer: {type: 'mcq', choices: ['$x^2 + 12x + 36$', '$x^2 + 36$', '$x^2 + 6x + 36$', '$2x + 12$'], correct: 0,
        why: {1: 'Squaring each term misses the two middle products. $(x + 6)^2$ means $(x + 6)(x + 6)$, which has four products.',
          2: 'There are two middle products, $6x$ and $6x$, so the middle term is $12x$.',
          3: 'Squaring is not doubling: $(x + 6)^2$ means $(x + 6)(x + 6)$, not $2(x + 6)$.'}},
      hint: 'Write $(x + 6)^2$ as $(x + 6)(x + 6)$ and find all four products.',
      solution: ['$(x + 6)(x + 6) = x^2 + 6x + 6x + 36$', '$= x^2 + 12x + 36$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Which of these is $12x^2 + 8x$ factorised **fully**?',
      answer: {type: 'mcq', choices: ['$4x(3x + 2)$', '$4(3x^2 + 2x)$', '$2x(6x + 4)$', '$x(12x + 8)$'], correct: 0,
        why: {1: 'Both terms in the bracket still contain $x$, so $x$ should come out as well.',
          2: '$6x$ and $4$ still share a factor of $2$.',
          3: '$12x$ and $8$ still share a factor of $4$.'}},
      hint: 'In a fully factorised answer, the terms inside the bracket have nothing in common.',
      solution: ['The HCF of $12x^2$ and $8x$ is $4x$.', '$12x^2 + 8x = 4x(3x + 2)$, and $3x$ and $2$ have no common factor.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Expand and simplify $3(x + 2) - 5(x - 1)$.',
      answer: {type: 'expr', value: '-2x+11', vars: ['x'], form: 'expanded'},
      hint: 'Expand each bracket separately. The second one is multiplied by $-5$, not by $5$.',
      solution: ['$3(x + 2) = 3x + 6$', '$-5(x - 1) = -5x + 5$', '$3x + 6 - 5x + 5 = -2x + 11$']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'The rectangle has length $(2x + 3)$ cm and width $(x - 1)$ cm. Write an expression for its area. Expand and simplify your answer.',
      figure: rectFigure(6, 2.6, '$(2x + 3)$ cm', '$(x - 1)$ cm'),
      answer: {type: 'expr', value: '2x^2+x-3', vars: ['x'], form: 'expanded'},
      hint: 'The area of a rectangle is length times width, so multiply the two brackets.',
      solution: ['Area $= (2x + 3)(x - 1)$', '$= 2x^2 - 2x + 3x - 3$', '$= 2x^2 + x - 3$ cm²']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'Factorise fully $18a^2b - 24ab^2$.',
      answer: {type: 'expr', value: '6ab(3a-4b)', vars: ['a', 'b'], form: 'factorised'},
      hint: 'Find the HCF of the numbers first. Then see which letters appear in **both** terms, and how many times.',
      solution: ['Numbers: the HCF of $18$ and $24$ is $6$.', 'Letters: both terms contain at least one $a$ and one $b$, so $ab$ comes out.', '$18a^2b = 6ab \\times 3a$ and $-24ab^2 = 6ab \\times (-4b)$.', 'So $18a^2b - 24ab^2 = 6ab(3a - 4b)$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Expand and simplify $(x + 3)^2 - (x - 1)^2$. Then factorise your answer fully.',
      answer: {type: 'expr', value: '8(x+1)', vars: ['x'], form: 'factorised'},
      hint: 'Expand each squared bracket as two brackets. Put the second result in brackets before you subtract it.',
      solution: ['$(x + 3)^2 = x^2 + 6x + 9$ and $(x - 1)^2 = x^2 - 2x + 1$.', '$(x^2 + 6x + 9) - (x^2 - 2x + 1) = 8x + 8$', '$8x + 8 = 8(x + 1)$']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'A photo is $x$ cm wide and $(x + 4)$ cm tall. Its frame adds a border $2$ cm wide all the way round. Find an expression, in its simplest form, for the area of the border.',
      figure: {view: [-1.6, 6.2, -0.4, 7], equal: true, items: [
        {rect: [[0, 0], 5, 6.6], color: 'orange', fill: true},
        {rect: [[0.8, 0.8], 3.4, 5], color: 'blue', fill: true},
        {label: [2.5, 4.4], text: 'photo', color: 'blue'},
        {label: [2.5, 1.25], text: '$x$'},
        {label: [4.05, 3.3], text: '$x + 4$', anchor: 'w'},
        {seg: [[0, 3.3], [0.8, 3.3]], color: 'white'},
        {label: [-0.1, 3.3], text: '$2$', anchor: 'w'}
      ]},
      answer: {type: 'expr', value: '8x+32', vars: ['x']},
      hint: 'Border = whole frame − photo. The border adds $2$ cm at **both** ends of each side.',
      solution: ['The whole frame is $(x + 4)$ cm wide and $(x + 8)$ cm tall.', 'Frame: $(x + 4)(x + 8) = x^2 + 12x + 32$', 'Photo: $x(x + 4) = x^2 + 4x$', 'Border: $x^2 + 12x + 32 - (x^2 + 4x) = 8x + 32$ cm²']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: '$(x + a)(x + 3) = x^2 + 10x + 21$. Find the value of $a$.',
      answer: {type: 'number', value: 7},
      hint: 'Expand the left-hand side. Which of its terms must match the $21$?',
      solution: ['$(x + a)(x + 3) = x^2 + 3x + ax + 3a$', 'The number terms must match: $3a = 21$, so $a = 7$.', 'Check the $x$ terms: $3x + 7x = 10x$ $\\checkmark$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // a(bx + c), −a(bx + c) or ax(bx + c)
      id: 'g-expand-single', level: 1,
      make(r) {
        const kind = r.pick(['num', 'num', 'neg', 'var']);
        const b = r.int(1, 5), c = r.nonzero(-9, 9);
        if (kind === 'var') {
          const a = r.int(1, 4);
          const outside = tex.coef(a, 'x', true);
          return {
            level: 1, calc: false,
            prompt: `Expand $${outside}${br(b, c)}$.`,
            answer: {type: 'expr', value: plain.poly([a * b, a * c, 0]), vars: ['x'], form: 'expanded'},
            hint: `Multiply each term in the bracket by $${outside}$. Remember that $x \\times x = x^2$.`,
            solution: [`$${outside} \\times ${tex.term(b, 'x')} = ${tex.term(a * b, 'x', 2)}$ and $${outside} \\times ${par(c)} = ${tex.term(a * c, 'x')}$.`,
              `So $${outside}${br(b, c)} = ${tex.poly([a * b, a * c, 0])}$.`]
          };
        }
        const a = kind === 'neg' ? -r.int(2, 6) : r.int(2, 9);
        return {
          level: 1, calc: false,
          prompt: `Expand $${tex.num(a)}${br(b, c)}$.`,
          answer: {type: 'expr', value: plain.poly([a * b, a * c]), vars: ['x'], form: 'expanded'},
          hint: a < 0 ? `Multiply both terms by $${tex.num(a)}$, minus sign included.` : `The $${a}$ multiplies **both** terms inside the bracket.`,
          solution: [`$${tex.num(a)} \\times ${tex.term(b, 'x')} = ${tex.term(a * b, 'x')}$ and $${tex.num(a)} \\times ${par(c)} = ${tex.num(a * c)}$.`,
            `So $${tex.num(a)}${br(b, c)} = ${tex.poly([a * b, a * c])}$.`]
        };
      }
    },
    {
      // kp·v + kq → k(pv + q), with gcd(p, q) = 1 so k is the HCF
      id: 'g-factorise-number', level: 1,
      make(r) {
        const v = r.pick(['x', 'x', 'y', 'a', 'n']);
        const k = r.int(2, 9);
        let p = r.int(1, 6), q = r.nonzero(-9, 9);
        while (gcd(p, q) !== 1) q += q > 0 ? 1 : -1;
        const expr = tex.poly([k * p, k * q], v);
        return {
          level: 1, calc: false,
          prompt: `Factorise $${expr}$.`,
          answer: {type: 'expr', value: `${k}${brPlain(p, q, v)}`, vars: [v], form: 'factorised'},
          hint: `Find the biggest number that divides both $${k * p}$ and $${Math.abs(k * q)}$, and write it outside a bracket.`,
          solution: [`The highest common factor of $${k * p}$ and $${Math.abs(k * q)}$ is $${k}$.`,
            `$${tex.term(k * p, v)} = ${k} \\times ${tex.term(p, v)}$ and $${tex.num(k * q)} = ${k} \\times ${par(q)}$.`,
            `So $${expr} = ${k}${br(p, q, v)}$.`]
        };
      }
    },
    {
      // (ax + p)(x + q), or (x + p)² when the brackets match
      id: 'g-expand-double', level: 2,
      make(r) {
        const a = r.pick([1, 1, 1, 2, 3]);
        const p = r.nonzero(-9, 9), q = r.nonzero(-9, 9);
        const square = a === 1 && p === q;
        const lhs = square ? `${br(1, p)}^2` : `${br(a, p)}${br(1, q)}`;
        const ax = tex.coef(a, 'x', true);
        const mid = a * q + p;
        return {
          level: 2, calc: false,
          prompt: `Expand and simplify $${lhs}$.`,
          answer: {type: 'expr', value: plain.poly([a, mid, p * q]), vars: ['x'], form: 'expanded'},
          hint: square ? `Write it as $${br(1, p)}${br(1, p)}$: every term in one bracket times every term in the other.`
            : 'Every term in the first bracket multiplies every term in the second: four products, then collect like terms.',
          solution: [
            ...(square ? [`$${lhs} = ${br(1, p)}${br(1, p)}$`] : []),
            `$${ax} \\times x = ${tex.term(a, 'x', 2)}$, $\\; ${ax} \\times ${par(q)} = ${tex.term(a * q, 'x')}$, $\\; ${tex.num(p)} \\times x = ${tex.term(p, 'x')}$, $\\; ${tex.num(p)} \\times ${par(q)} = ${tex.num(p * q)}$`,
            `$${terms([[a, 2], [a * q, 1], [p, 1], [p * q, 0]])}$`,
            mid === 0 ? `The $x$ terms cancel, so the answer is $${tex.poly([a, 0, p * q])}$.` : `Collect the $x$ terms: $${tex.poly([a, mid, p * q])}$`
          ]
        };
      }
    },
    {
      // HCF with letters: kx(px + q) or kab(pa + qb)
      id: 'g-factorise-hcf', level: 2,
      make(r) {
        const k = r.int(2, 6), p = r.int(1, 5);
        let q = r.nonzero(-7, 7);
        while (gcd(p, q) !== 1) q += q > 0 ? 1 : -1;
        if (r.chance(0.6)) {
          const expr = tex.poly([k * p, k * q, 0]);
          return {
            level: 2, calc: false,
            prompt: `Factorise fully $${expr}$.`,
            answer: {type: 'expr', value: `${k}x${brPlain(p, q)}`, vars: ['x'], form: 'factorised'},
            hint: 'The highest common factor has a number part and a letter part. Does every term contain $x$?',
            solution: [`The HCF of $${k * p}$ and $${Math.abs(k * q)}$ is $${k}$, and both terms contain $x$, so the HCF is $${k}x$.`,
              `$${tex.term(k * p, 'x', 2)} = ${k}x \\times ${tex.term(p, 'x')}$ and $${tex.term(k * q, 'x')} = ${k}x \\times ${par(q)}$.`,
              `So $${expr} = ${k}x${br(p, q)}$.`]
          };
        }
        const expr = `${tex.coef(k * p, 'a^2b', true)}${tex.coef(k * q, 'ab^2')}`;
        const inside = `${tex.coef(p, 'a', true)}${tex.coef(q, 'b')}`;
        return {
          level: 2, calc: false,
          prompt: `Factorise fully $${expr}$.`,
          answer: {type: 'expr', value: `${k}ab(${plain.coef(p, 'a', true)}${plain.coef(q, 'b')})`, vars: ['a', 'b'], form: 'factorised'},
          hint: 'Find the HCF of the numbers, then check which letters appear in **both** terms.',
          solution: [`Numbers: the HCF of $${k * p}$ and $${Math.abs(k * q)}$ is $${k}$.`,
            'Letters: both terms contain at least one $a$ and one $b$, so $ab$ comes out too.',
            `$${tex.coef(k * p, 'a^2b', true)} = ${k}ab \\times ${tex.coef(p, 'a', true)}$ and $${tex.coef(k * q, 'ab^2', true)} = ${k}ab \\times ${q < 0 ? `(${tex.coef(q, 'b', true)})` : tex.coef(q, 'b', true)}$.`,
            `So $${expr} = ${k}ab(${inside})$.`]
        };
      }
    },
    {
      // A(px + B) ± C(qx + D)
      id: 'g-expand-simplify', level: 2,
      make(r) {
        const A = r.int(2, 6), p = r.pick([1, 1, 2, 3]), B = r.nonzero(-8, 8);
        let C = r.pick([-5, -4, -3, -2, 2, 3, 4]);
        const q = r.pick([1, 1, 2]), D = r.nonzero(-8, 8);
        if (A * p + C * q === 0) C = C > 0 ? C + 1 : C - 1;
        const X = A * p + C * q, K = A * B + C * D;
        const second = `${C < 0 ? '-' : '+'} ${Math.abs(C)}${br(q, D)}`;
        return {
          level: 2, calc: false,
          prompt: `Expand and simplify $${A}${br(p, B)} ${second}$.`,
          answer: {type: 'expr', value: plain.poly([X, K]), vars: ['x'], form: 'expanded'},
          hint: C < 0 ? `Expand each bracket separately. The second one is multiplied by $${C}$, not by $${-C}$.` : 'Expand each bracket separately, then collect the $x$ terms and the numbers.',
          solution: [`$${A}${br(p, B)} = ${tex.poly([A * p, A * B])}$`,
            `$${tex.num(C)}${br(q, D)} = ${tex.poly([C * q, C * D])}$`,
            `$${terms([[A * p, 1], [A * B, 0], [C * q, 1], [C * D, 0]])} = ${tex.poly([X, K])}$`]
        };
      }
    },
    {
      // (x + p)(x + q) rectangle with a square x by x removed → (p + q)x + pq
      id: 'g-area-left', level: 3,
      make(r) {
        const ctx = r.pick(CONTEXTS);
        const p = r.int(2, 9);
        let q = r.int(2, 8);
        if (q === p) q++;
        const u = ctx.unit;
        return {
          level: 3, calc: false,
          prompt: `A rectangular ${ctx.big} measures $(x + ${p})$ ${u} by $(x + ${q})$ ${u}. ${ctx.cut} Find an expression, in its simplest form, for the area of ${ctx.left}.`,
          figure: {view: [-0.5, 10.4, -1.3, 6.6], equal: true, items: [
            {rect: [[0, 0], 7, 5], color: 'green', fill: true},
            {rect: [[0, 1.7], 3.3, 3.3], color: 'blue', fill: true, label: '$x$'},
            {label: [3.5, -0.65], text: `$x + ${p}$`},
            {label: [7.3, 2.5], text: `$x + ${q}$`, anchor: 'e'}
          ]},
          answer: {type: 'expr', value: plain.poly([p + q, p * q]), vars: ['x']},
          hint: `Area left = area of the ${ctx.big} − area of the ${ctx.small}. Start by expanding $(x + ${p})(x + ${q})$.`,
          solution: [`Whole ${ctx.big}: $(x + ${p})(x + ${q}) = x^2 + ${q}x + ${p}x + ${p * q} = x^2 + ${p + q}x + ${p * q}$`,
            `${ctx.small[0].toUpperCase()}${ctx.small.slice(1)}: $x \\times x = x^2$`,
            `Area left $= x^2 + ${p + q}x + ${p * q} - x^2 = ${p + q}x + ${p * q}$ ${u}²`]
        };
      }
    },
    {
      // (x + p)² ± (x + q)²
      id: 'g-squares', level: 3,
      make(r) {
        const p = r.nonzero(-7, 7);
        let q = r.nonzero(-7, 7);
        if (q === p) q = q === 7 ? -2 : q + 1;
        const minus = r.chance(0.7);
        const sq = n => `${br(1, n)}^2`;
        const exp = n => tex.poly([1, 2 * n, n * n]);
        const X2 = minus ? 0 : 2, X = minus ? 2 * (p - q) : 2 * (p + q), K = minus ? p * p - q * q : p * p + q * q;
        return {
          level: 3, calc: false,
          prompt: `Expand and simplify $${sq(p)} ${minus ? '-' : '+'} ${sq(q)}$.`,
          answer: {type: 'expr', value: plain.poly([X2, X, K]), vars: ['x'], form: 'expanded'},
          hint: `Expand each squared bracket as two brackets, e.g. $${sq(p)} = ${br(1, p)}${br(1, p)}$.${minus ? ' Put the second result in brackets before you subtract it.' : ''}`,
          solution: [`$${sq(p)} = ${exp(p)}$`, `$${sq(q)} = ${exp(q)}$`,
            `$(${exp(p)}) ${minus ? '-' : '+'} (${exp(q)}) = ${tex.poly([X2, X, K])}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Area-model colour code used throughout: x² blue, x terms green (like terms share a colour), numbers pink.
  // Scale: x is drawn 4.5 units long and each 1 of a number is 0.6 units, so 3 → 1.8 and 5 → 3.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'board',
        beats: [
          {say: 'What does three times the bracket x plus four mean? Three lots of x plus four, added together.',
            do: [{title: 'Expanding and factorising'}, {math: '3(x + 4) = (x + 4) + (x + 4) + (x + 4)', id: 'lots'}]},
          {say: 'Collect them: three x plus twelve. Taking the bracket away like this is called expanding.',
            do: [{math: '= 3x + 12', id: 'res'}, {box: 'res'}]},
          {say: 'Going back the other way is called factorising. Same fact, opposite directions.',
            do: [{math: '3(x + 4) \\xrightarrow{\\quad\\text{expand}\\quad} 3x + 12', id: 'e'}, {math: '3x + 12 \\xrightarrow{\\quad\\text{factorise}\\quad} 3(x + 4)', id: 'f'}]}
        ]
      },
      {
        chapter: 'Picture it',
        layout: 'figure',
        figure: {view: [-1.2, 11.2, -0.7, 4.1], equal: true},
        beats: [
          {say: 'Picture three times x plus four as a rectangle: three tall, and x plus four long.',
            do: [{title: 'A bracket is a rectangle'},
              {draw: [{rect: [[0, 0], 10, 3], color: 'white'}, {label: [5, 3.45], text: '$x + 4$', id: 'top'}, {label: [-0.45, 1.5], text: '$3$'}]}]},
          {say: 'Split the long side into its two parts: x and four.',
            do: [{fade: 'top'}, {draw: [{seg: [[6, 0], [6, 3]], color: 'muted', dashed: true}, {label: [3, 3.45], text: '$x$'}, {label: [8, 3.45], text: '$4$'}]}]},
          {say: 'The left part is three by x, so its area is three x.',
            do: [{draw: {rect: [[0, 0], 6, 3], id: 'p1', color: 'green', fill: true, label: '$3x$'}}]},
          {say: 'The right part is three by four: area twelve.',
            do: [{draw: {rect: [[6, 0], 4, 3], id: 'p2', color: 'pink', fill: true, label: '$12$'}}]},
          {say: 'Same rectangle, same area: three times x plus four is three x plus twelve. The three multiplies every term.',
            do: [{math: '3(x + 4) = 3x + 12', id: 'eq', note: 'the $3$ multiplies **every** term'}, {highlight: 'p1'}, {highlight: 'p2'}]}
        ]
      },
      {
        chapter: 'Two brackets',
        layout: 'split',
        figure: {view: [-0.9, 7.9, -0.3, 7.1], equal: true},
        beats: [
          {say: 'Now two brackets: x plus three, times x plus five. As a rectangle: x plus five across, x plus three down.',
            do: [{title: 'Two brackets'}, {math: '(x + 3)(x + 5)', id: 'q'},
              {draw: [{rect: [[0, 0], 7.5, 6.3], color: 'white'}, {label: [2.25, 6.75], text: '$x$'}, {label: [6, 6.75], text: '$5$'},
                {label: [-0.45, 4.05], text: '$x$'}, {label: [-0.45, 0.9], text: '$3$'}]}]},
          {say: 'Cutting along both brackets makes four smaller rectangles: four multiplications.',
            do: [{draw: [{seg: [[4.5, 0], [4.5, 6.3]], color: 'muted', dashed: true}, {seg: [[0, 1.8], [7.5, 1.8]], color: 'muted', dashed: true}]}]},
          {say: 'Top row: x times x is x squared, and x times five is five x.',
            do: [{draw: [{rect: [[0, 1.8], 4.5, 4.5], id: 'xx', color: 'blue', fill: true, label: '$x^2$'},
              {rect: [[4.5, 1.8], 3, 4.5], id: 'c5', color: 'green', fill: true, label: '$5x$'}]}]},
          {say: 'Bottom row: three times x is three x, and three times five is fifteen.',
            do: [{draw: [{rect: [[0, 0], 4.5, 1.8], id: 'c3', color: 'green', fill: true, label: '$3x$'},
              {rect: [[4.5, 0], 3, 1.8], id: 'n', color: 'pink', fill: true, label: '$15$'}]}]},
          {say: 'The whole area is the four parts added: x squared, plus five x, plus three x, plus fifteen.',
            do: [{math: '= x^2 + 5x + 3x + 15', id: 'four'}]},
          {say: 'Five x and three x are like terms, both green. Collect them: x squared plus eight x plus fifteen.',
            do: [{highlight: 'c5'}, {highlight: 'c3'}, {math: '= x^2 + 8x + 15', id: 'ans'}, {box: 'ans'}]},
          {say: 'Notice: eight is three plus five, and fifteen is three times five.',
            do: [{text: 'Middle: $3 + 5 = 8$. Last: $3 \\times 5 = 15$.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'board',
        beats: [
          {say: 'Now one with a minus sign: two x minus one, times x plus four. A grid keeps track of the products.',
            do: [{title: 'The grid method'}, {math: '(2x - 1)(x + 4)', id: 'q'}]},
          {say: 'One bracket across the top, the other down the side. Each term keeps its sign.',
            do: [{math: '\\begin{array}{c|c|c} \\times & \\quad 2x \\quad & \\quad -1 \\quad \\\\ \\hline x & \\phantom{2x^2} & \\phantom{-x} \\\\ \\hline 4 & \\phantom{8x} & \\phantom{-4} \\end{array}', id: 'grid'}]},
          {say: 'First row: two x times x is two x squared. Minus one times x is minus x.',
            do: [{replace: 'grid', math: '\\begin{array}{c|c|c} \\times & \\quad 2x \\quad & \\quad -1 \\quad \\\\ \\hline x & \\cblue{2x^2} & \\cgreen{-x} \\\\ \\hline 4 & \\phantom{8x} & \\phantom{-4} \\end{array}'}]},
          {say: 'Second row: two x times four is eight x. Minus one times four is minus four.',
            do: [{replace: 'grid', math: '\\begin{array}{c|c|c} \\times & \\quad 2x \\quad & \\quad -1 \\quad \\\\ \\hline x & \\cblue{2x^2} & \\cgreen{-x} \\\\ \\hline 4 & \\cgreen{8x} & \\cpink{-4} \\end{array}'}]},
          {say: 'Add the four cells, then collect like terms: minus x plus eight x is seven x.',
            do: [{math: '= 2x^2 - x + 8x - 4', id: 'sum'}, {math: '= 2x^2 + 7x - 4', id: 'ans'}, {box: 'ans'}]},
          {say: 'Quick check with x equals one: one times five is five, and two plus seven minus four is five too.',
            do: [{math: 'x = 1\\text{:}\\quad (1)(5) = 5 \\quad\\text{and}\\quad 2 + 7 - 4 = 5 \\quad\\checkmark', id: 'chk'}]},
          {say: 'Your turn. Expand and simplify x minus three, times x plus seven.',
            do: [{clear: 'board'}, {math: '(x - 3)(x + 7)', id: 'tq'}, {try: 'Expand and simplify $(x - 3)(x + 7)$.', seconds: 7}]},
          {say: 'x squared, plus seven x, minus three x, minus twenty one. Collected: x squared plus four x minus twenty one.',
            do: [{answer: '$x^2 + 7x - 3x - 21 = x^2 + 4x - 21$'}]}
        ]
      },
      {
        chapter: 'Common mistake',
        layout: 'split',
        figure: {view: [-1.1, 8, -0.5, 8.4], equal: true},
        beats: [
          {say: 'A very common mistake. Is x plus five, all squared, equal to x squared plus twenty five?',
            do: [{title: 'Squaring a bracket'}, {math: '(x + 5)^2 = x^2 + 25 \\quad ?', id: 'wrong'},
              {draw: [{rect: [[0, 0], 7.5, 7.5], color: 'white'}, {seg: [[4.5, 0], [4.5, 7.5]], color: 'muted', dashed: true}, {seg: [[0, 3], [7.5, 3]], color: 'muted', dashed: true},
                {label: [2.25, 7.95], text: '$x$'}, {label: [6, 7.95], text: '$5$'}, {label: [-0.45, 5.25], text: '$x$'}, {label: [-0.45, 1.5], text: '$5$'}]}]},
          {say: 'Draw the square. x squared is the big corner, and twenty five is the small one.',
            do: [{draw: [{rect: [[0, 3], 4.5, 4.5], color: 'blue', fill: true, label: '$x^2$'}, {rect: [[4.5, 0], 3, 3], color: 'pink', fill: true, label: '$25$'}]}]},
          {say: 'But two pieces are missing: five x, and another five x.',
            do: [{draw: [{rect: [[4.5, 3], 3, 4.5], id: 'm1', color: 'green', fill: true, label: '$5x$'}, {rect: [[0, 0], 4.5, 3], id: 'm2', color: 'green', fill: true, label: '$5x$'}]},
              {highlight: 'm1'}, {highlight: 'm2'}]},
          {say: 'So write the bracket twice and expand: x squared plus ten x plus twenty five.',
            do: [{strike: 'wrong'}, {math: '(x + 5)^2 = (x + 5)(x + 5)', id: 'twice'}, {math: '= x^2 + 10x + 25', id: 'right'}, {box: 'right'}]},
          {say: 'Check with x equals one. Six squared is thirty six, and one plus ten plus twenty five is thirty six, not twenty six.',
            do: [{math: '6^2 = 36 = 1 + 10 + 25', id: 'chk', note: 'check with $x = 1$'}]}
        ]
      },
      {
        chapter: 'Factorising',
        layout: 'board',
        beats: [
          {say: 'Factorising runs the other way: it puts the bracket back. Let\'s factorise twelve x squared minus eighteen x.',
            do: [{title: 'Factorising'}, {math: '12x^2 - 18x', id: 'q'}]},
          {say: 'First, the highest common factor. Six divides twelve and eighteen, and both terms contain x. So it is six x.',
            do: [{math: '\\text{HCF} = 6x', id: 'hcf', note: '$6$ divides $12$ and $18$; both terms contain $x$'}]},
          {say: 'Six x times what gives each term? Six x times two x, and six x times minus three.',
            do: [{math: '12x^2 = \\cblue{6x} \\times 2x \\qquad -18x = \\cblue{6x} \\times (-3)', id: 'div'}]},
          {say: 'Those go inside the bracket: six x, times two x minus three. Expand it to check.',
            do: [{math: '12x^2 - 18x = 6x(2x - 3)', id: 'ans', note: 'expand to check'}, {box: 'ans'}]},
          {say: 'Take out everything common. This one is not fully factorised: two x is still common inside the bracket.',
            do: [{math: '3(4x^2 - 6x)', id: 'part', note: 'not fully: $2x$ is still common inside'}, {strike: 'part'}]},
          {say: 'Your turn. Factorise fully fifteen y squared plus ten y.',
            do: [{clear: 'board'}, {math: '15y^2 + 10y', id: 'tq'}, {try: 'Factorise fully $15y^2 + 10y$.', seconds: 7}]},
          {say: 'The highest common factor is five y. So the answer is five y, times three y plus two.',
            do: [{answer: '$15y^2 + 10y = 5y(3y + 2)$'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-1.6, 8.4, -0.9, 7.3], equal: true},
        beats: [
          {say: 'Exam style. A garden measures x plus six by x plus four metres. A square pond, x metres wide, is dug in one corner.',
            do: [{title: 'Exam-style'},
              {draw: [{rect: [[0, 0], 8.1, 6.9], id: 'garden', color: 'green', fill: true}, {label: [4.05, -0.45], text: '$x + 6$'}, {label: [-0.2, 3.45], text: '$x + 4$', anchor: 'w'}]},
              {draw: [{rect: [[0, 2.4], 4.5, 4.5], id: 'pond', color: 'blue', fill: true, label: 'pond'}, {label: [2.25, 2.0], text: '$x$'}, {label: [4.85, 4.65], text: '$x$'}]}]},
          {say: 'Show that the area of garden left is two lots of five x plus twelve.',
            do: [{text: 'Show that the area left is $2(5x + 12)$ m².', id: 'task'}]},
          {say: 'The whole garden: expand the brackets and collect, to get x squared plus ten x plus twenty four.',
            do: [{highlight: 'garden'}, {math: '(x + 6)(x + 4) = x^2 + 4x + 6x + 24', id: 'g1'}, {math: '= x^2 + 10x + 24', id: 'g2'}]},
          {say: 'Take away the pond, x squared. That leaves ten x plus twenty four.',
            do: [{highlight: 'pond'}, {math: 'x^2 + 10x + 24 - x^2 = 10x + 24', id: 'left'}]},
          {say: 'Ten and twenty four share a factor of two. Take it out, and that is exactly what we had to show.',
            do: [{math: '= 2(5x + 12)', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. Expand by multiplying every term in the bracket; two brackets give four products. Factorise by taking out the highest common factor, then expand to check.',
            do: [{title: 'Recap'}, {list: ['Expand: multiply **every** term inside the bracket', 'Two brackets: four products, then collect like terms', 'Factorise: take out the HCF, then expand to check']}]},
          {say: 'And a squared bracket has four products too. It is never just the two squares.',
            do: [{math: '(x + a)^2 = x^2 + 2ax + a^2', id: 'sq'}, {box: 'sq'}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
