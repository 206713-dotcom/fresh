// Fractions, decimals and percentages (0580 C1.4, C1.5, C1.6; 0607 C1.4, C1.5, C1.6): fraction language
// (proper, improper, mixed), equivalence and simplest form, converting between terminating decimals, fractions
// and percentages, ordering, the four operations with fractions and mixed numbers, and fractions of amounts.
// Recurring-decimal notation and conversion are Extended (E1.4), left to `recurring`; percentage change,
// interest and money are left to `percent-change`.
import {tex, gcd, lcm, simplify} from '../../js/gen.js';

// Helpers
/** \frac{p}{q} exactly as written (not simplified). */
const fr = (p, q) => `\\frac{${p}}{${q}}`;
/** p/q in simplest form as TeX: a whole number, a proper fraction or a mixed number. */
function mix(p, q) {
  const [a, b] = simplify(p, q);
  if (b === 1) return `${a}`;
  const w = Math.floor(a / b);
  return w ? `${w}\\frac{${a - w * b}}{${b}}` : fr(a, b);
}
/** The end of a calculation that reached p/q: " = simplest = mixed number", skipping steps that change nothing. */
function finish(p, q) {
  const [a, b] = simplify(p, q);
  const out = [];
  if (a !== p || b !== q) out.push(b === 1 ? `${a}` : fr(a, b));
  if (b !== 1 && a > b) out.push(mix(a, b));
  return out.map(s => ` = ${s}`).join('');
}
/** Answer spec for the exact value p/q: a fraction (proper or improper) or mixed number in lowest terms. */
function fracAns(p, q) {
  const [a, b] = simplify(p, q);
  return {type: 'number', value: a / b, exact: b === 1 ? `${a}` : `${a}/${b}`, form: 'fraction'};
}
/** Numerators 1…n−1 that make a fraction in lowest terms with denominator n. */
const coprimes = n => Array.from({length: n - 1}, (_, i) => i + 1).filter(k => gcd(k, n) === 1);
/** Decimal for TeX: exact when it terminates within 3 places, else truncated with "…" (0.666…). */
const dec = v => (Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-9 ? tex.num(v) : `${(Math.floor(v * 1000) / 1000).toFixed(3)}\\ldots`);

/** A bar of n equal cells (W wide, h tall, bottom-left at [x, y]); cells listed in `on` are filled. */
function bar(n, y, on, {x = 0, W = 8, h = 1.2, color = 'blue'} = {}) {
  const w = W / n, set = new Set(on);
  return Array.from({length: n}, (_, i) => (set.has(i)
    ? {rect: [[x + i * w, y], w, h], color, fill: true}
    : {rect: [[x + i * w, y], w, h], color: 'white'}));
}
const first = k => Array.from({length: k}, (_, i) => i);
/** One open polyline: the outline of a bar (W × h, bottom-left [0, y]) and its n − 1 inner cut lines. */
function bottle() {
  return [{rect: [[0, 0], 9, 1.4], color: 'white'}, ...[0, 4, 8].map(x => ({seg: [[x, -0.18], [x, 0]], color: 'white'})),
    ...[[0, '$0$'], [4, '$1$'], [8, '$2$'], [9, '$2\\frac{1}{4}$']].map(([x, t]) => ({label: [x, -0.25], text: t, anchor: 's', color: 'muted'}))];
}
function barPath(n, y, W = 8, h = 1.2) {
  const pts = [[0, y], [W, y], [W, y + h], [0, y + h], [0, y]];
  for (let i = 1; i < n; i++) for (const t of (i % 2 ? [y, y + h] : [y + h, y])) pts.push([i * W / n, t]);
  return pts;
}
/** Zig-zag polyline through the inner grid lines of an n × n square of side L (vertical or horizontal). */
function gridLines(n, L, vertical) {
  const pts = [];
  for (let i = 1; i < n; i++) for (const t of (i % 2 ? [0, L] : [L, 0])) pts.push(vertical ? [i * L / n, t] : [t, i * L / n]);
  return pts;
}
/** Practice-card rectangle of rows × cols unit squares; cells listed (row-major, top row first) are shaded. */
function cellsFigure(rows, cols, on) {
  const set = new Set(on), items = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const cell = [[c, rows - 1 - r], 1, 1];
    items.push(set.has(r * cols + c) ? {rect: cell, color: 'blue', fill: true} : {rect: cell, color: 'white'});
  }
  return {view: [-0.2, cols + 0.2, -0.2, rows + 0.2], equal: true, items};
}

// Contexts for g-fraction-of: N is the whole, F the fraction (TeX in $…$), left = ask for the part not taken.
const OF_CONTEXTS = [
  {unit: '', text: (N, F, left) => `A school has $${N}$ students. ${F} of them walk to school. How many students ${left ? 'do not walk' : 'walk'} to school?`},
  {unit: 'm', text: (N, F, left) => `A rope is $${N}$ m long. ${F} of it is cut off. How long is the piece that is ${left ? 'left' : 'cut off'}?`},
  {unit: 'litres', text: (N, F, left) => `A tank holds $${N}$ litres when it is full. It is ${F} full. ${left ? 'How many more litres are needed to fill it?' : 'How many litres of water are in the tank?'}`},
  {unit: '$', text: (N, F, left) => `Sam earns \\$${N} a week and saves ${F} of it. How much does Sam ${left ? 'spend' : 'save'} each week?`},
  {unit: 'minutes', text: (N, F, left) => `A film lasts $${N}$ minutes. Leila has watched ${F} of it. How many minutes ${left ? 'of the film are left' : 'has she watched'}?`},
  {unit: '', text: (N, F, left) => (left ? `What is left when ${F} of $${N}$ is taken away?` : `Find ${F} of $${N}$.`)}
];
// Contexts for g-context: "spends a/b, then c/d of the remainder".
const SPEND = [
  {who: 'Ali', one: 'a jacket', two: 'shoes'}, {who: 'Mei', one: 'rent', two: 'food'},
  {who: 'Tomas', one: 'a phone', two: 'a case for it'}, {who: 'Chloe', one: 'a holiday', two: 'presents'}
];
const SHARE = [
  {whole: 'students in a school', a: 'walk to school', b: 'come by bus', rest: 'come by car', ask: 'How many students come by car?'},
  {whole: 'tickets sold for a concert', a: 'were adult tickets', b: 'were child tickets', rest: 'were family tickets', ask: 'How many family tickets were sold?'},
  {whole: 'trees in a park', a: 'are oak trees', b: 'are beech trees', rest: 'are pine trees', ask: 'How many pine trees are there?'}
];
const PIECES = [
  {whole: (A) => `A bottle holds $${A}$ litres of juice.`, piece: (B) => `A glass holds $${B}$ of a litre.`, ask: 'How many glasses can be filled completely?'},
  {whole: (A) => `A ribbon is $${A}$ m long.`, piece: (B) => `It is cut into pieces, each $${B}$ m long.`, ask: 'How many complete pieces can be cut?'},
  {whole: (A) => `A bag holds $${A}$ kg of flour.`, piece: (B) => `A cake needs $${B}$ kg of flour.`, ask: 'How many cakes can be made?'}
];

export default {
  id: 'fractions',
  title: 'Fractions, decimals and percentages',
  unit: 'number',
  tier: 'core',
  requires: ['operations'],
  syllabus: {'0580': ['C1.4', 'C1.5', 'C1.6', 'E1.4', 'E1.5', 'E1.6'], '0607': ['C1.4', 'C1.5', 'C1.6', 'E1.4', 'E1.5', 'E1.6']},
  summary: 'Simplify fractions, convert between fractions, decimals and percentages, put them in order, and add, subtract, multiply and divide fractions and mixed numbers.',

  learn: {
    intro: 'Fractions, decimals and percentages are three ways of writing the same amount: $\\frac{3}{4} = 0.75 = 75\\%$. Prices, recipes, test marks and probabilities all use them, so switching between them and calculating exactly with fractions is a skill you will use in almost every other topic.',
    sections: [
      {
        title: 'Fractions and equivalent fractions',
        body: [
          'A fraction is part of a whole that has been cut into **equal** parts. In $\\frac{3}{4}$ the **denominator**, $4$, says how many equal parts the whole is cut into, and the **numerator**, $3$, says how many of those parts you have.',
          'Cut every quarter of a bar in half and you have eighths: $\\frac{3}{4} = \\frac{6}{8}$. The amount has not changed, only the number of pieces. Multiplying (or dividing) the numerator and the denominator by the same number always gives an **equivalent fraction**.',
          'To write a fraction in its **simplest form**, divide the top and the bottom by their highest common factor: $\\frac{18}{24} = \\frac{18 \\div 6}{24 \\div 6} = \\frac{3}{4}$. When the top and bottom have no common factor left, you have finished.',
          'A **proper fraction** is less than $1$. An **improper fraction** has a numerator bigger than its denominator, like $\\frac{13}{5}$, and a **mixed number** writes it as wholes plus a fraction: $13 \\div 5 = 2$ remainder $3$, so $\\frac{13}{5} = 2\\frac{3}{5}$.'
        ],
        formula: '\\frac{a}{b} = \\frac{a \\times k}{b \\times k}',
        tip: 'To turn $2\\frac{3}{5}$ back into an improper fraction, remember each whole is $\\frac{5}{5}$: multiply the whole number by the denominator and add the numerator, $\\frac{2 \\times 5 + 3}{5} = \\frac{13}{5}$. The denominator does not change.'
      },
      {
        title: 'Fractions, decimals and percentages',
        body: [
          '**Per cent** means "out of $100$", so $35\\% = \\frac{35}{100} = 0.35$. To change a decimal into a percentage, multiply by $100$; to change a percentage into a decimal, divide by $100$.',
          'A fraction is a division: $\\frac{3}{8} = 3 \\div 8 = 0.375$. If the denominator divides into $10$, $100$ or $1000$, an equivalent fraction does the same job: $\\frac{3}{8} = \\frac{375}{1000} = 0.375$. Some fractions never stop: $\\frac{2}{3} = 0.666\\ldots$ goes on for ever.',
          'To change a decimal into a fraction, use place value and then simplify: $0.45$ is $45$ hundredths, so $0.45 = \\frac{45}{100} = \\frac{9}{20}$.',
          'To put a mixture of fractions, decimals and percentages in order, change them all into decimals first. For example $\\frac{5}{8} = 0.625$ is less than $65\\% = 0.65$.'
        ],
        tip: 'Know the common ones by heart: $\\frac{1}{2} = 0.5$, $\\frac{1}{4} = 0.25$, $\\frac{3}{4} = 0.75$, $\\frac{1}{5} = 0.2$, $\\frac{1}{8} = 0.125$, $\\frac{1}{10} = 0.1$.'
      },
      {
        title: 'Adding and subtracting',
        body: [
          'You can only add or subtract pieces of the same size, so the denominators must match. Find a **common denominator** (the lowest common multiple of the denominators keeps the numbers small), change each fraction into an equivalent one, then add or subtract the numerators. The denominator stays the same.',
          'For example, $\\frac{5}{6} - \\frac{1}{4} = \\frac{10}{12} - \\frac{3}{12} = \\frac{7}{12}$.',
          'With mixed numbers, the safest method is to change them into improper fractions first. When adding, you can also add the whole numbers and the fractions separately: $2\\frac{1}{2} + 1\\frac{2}{3} = 3 + \\frac{3}{6} + \\frac{4}{6} = 3 + \\frac{7}{6} = 4\\frac{1}{6}$.'
        ],
        tip: 'Never add the denominators. $\\frac{1}{2} + \\frac{1}{3}$ is not $\\frac{2}{5}$: that is even smaller than the $\\frac{1}{2}$ you started with.'
      },
      {
        title: 'Multiplying and dividing',
        body: [
          'To multiply fractions, multiply the numerators and multiply the denominators: $\\frac{2}{3} \\times \\frac{3}{4} = \\frac{6}{12} = \\frac{1}{2}$. Cut a square into quarters one way and thirds the other: two thirds of three quarters is $6$ of the $12$ small pieces.',
          '"Of" means multiply. To find $\\frac{3}{5}$ of $45$, divide by the denominator and multiply by the numerator: $45 \\div 5 = 9$, and $3 \\times 9 = 27$.',
          'To divide by a fraction, multiply by its **reciprocal** (the fraction turned upside down): $\\frac{9}{4} \\div \\frac{3}{8} = \\frac{9}{4} \\times \\frac{8}{3} = \\frac{72}{12} = 6$. That answers the question "how many $\\frac{3}{8}$s fit into $\\frac{9}{4}$?"',
          'Always change mixed numbers into improper fractions before you multiply or divide.'
        ],
        formula: '\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}',
        tip: 'Sense check: multiplying by a proper fraction makes a number smaller, and dividing by one makes it bigger.'
      }
    ],
    keyFacts: [
      {label: 'Equivalent fractions', tex: '\\frac{a}{b} = \\frac{a \\times k}{b \\times k}'},
      {label: 'Mixed number to improper fraction', tex: '2\\tfrac{3}{5} = \\frac{2 \\times 5 + 3}{5} = \\frac{13}{5}'},
      {label: 'Per cent means out of 100', tex: '35\\% = \\frac{35}{100} = 0.35'},
      {label: 'Adding: use a common denominator', tex: '\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}'},
      {label: 'Multiplying fractions', tex: '\\frac{a}{b} \\times \\frac{c}{d} = \\frac{ac}{bd}'},
      {label: 'Dividing: multiply by the reciprocal', tex: '\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}'}
    ]
  },

  examples: [
    {
      title: 'Decimal to percentage and fraction',
      level: 1,
      question: 'Write $0.45$ as a percentage, and as a fraction in its simplest form.',
      steps: [
        {text: 'Per cent means "out of $100$", so multiply the decimal by $100$ to get the percentage.', tex: '0.45 \\times 100 = 45, \\quad\\text{so}\\quad 0.45 = 45\\%'},
        {text: 'For the fraction, use place value. The last digit, $5$, is in the hundredths column, so $0.45$ is $45$ hundredths.', tex: '0.45 = \\frac{45}{100}'},
        {text: 'Simplify by dividing the top and bottom by their highest common factor, $5$. Doing the same to both keeps the value the same.', tex: '\\frac{45}{100} = \\frac{45 \\div 5}{100 \\div 5} = \\frac{9}{20}'},
        {text: 'Check: $9$ and $20$ have no common factor, so this is the simplest form. And $9 \\div 20 = 0.45$, which is where we started.'}
      ],
      answer: '$45\\%$ and $\\frac{9}{20}$'
    },
    {
      title: 'Adding mixed numbers',
      level: 2,
      question: 'Work out $1\\frac{2}{3} + 2\\frac{3}{4}$. Give your answer as a mixed number.',
      steps: [
        {text: 'Change each mixed number into an improper fraction. One whole is $\\frac{3}{3}$, so $1\\frac{2}{3} = \\frac{3 + 2}{3}$; two wholes are $\\frac{8}{4}$, so $2\\frac{3}{4} = \\frac{8 + 3}{4}$.', tex: '1\\tfrac{2}{3} = \\frac{5}{3}, \\qquad 2\\tfrac{3}{4} = \\frac{11}{4}'},
        {text: 'Thirds and quarters are different-sized pieces, so find a common denominator: $12$ is the lowest number that both $3$ and $4$ divide into.', tex: '\\frac{5}{3} = \\frac{20}{12}, \\qquad \\frac{11}{4} = \\frac{33}{12}'},
        {text: 'Now the pieces are the same size, so add the numerators. The denominator stays $12$.', tex: '\\frac{20}{12} + \\frac{33}{12} = \\frac{53}{12}'},
        {text: 'Change back to a mixed number: $53 \\div 12 = 4$ remainder $5$.', tex: '\\frac{53}{12} = 4\\tfrac{5}{12}'},
        {text: 'Sense check: $1\\frac{2}{3}$ is nearly $2$ and $2\\frac{3}{4}$ is nearly $3$, so the answer should be a little less than $5$. It is.'}
      ],
      answer: '$4\\frac{5}{12}$'
    },
    {
      title: 'Exam-style: a fraction of the rest',
      level: 3,
      question: 'A farmer plants $\\frac{2}{5}$ of a field with wheat and $\\frac{1}{3}$ of the remainder with maize. The rest of the field, $12$ hectares, is grass. Find the area of the whole field.',
      steps: [
        {text: 'After the wheat, the remainder is what is left of the whole field, $1$.', tex: '1 - \\frac{2}{5} = \\frac{3}{5}'},
        {text: 'The maize is $\\frac{1}{3}$ **of the remainder**, not of the whole field, so multiply.', tex: '\\frac{1}{3} \\times \\frac{3}{5} = \\frac{3}{15} = \\frac{1}{5}'},
        {text: 'The grass is what is left of the remainder after the maize.', tex: '\\frac{3}{5} - \\frac{1}{5} = \\frac{2}{5}'},
        {text: 'So $\\frac{2}{5}$ of the field is $12$ hectares. Then $\\frac{1}{5}$ is half of that, and the whole field is five fifths.', tex: '\\tfrac{1}{5}\\text{ of the field} = 12 \\div 2 = 6, \\qquad \\text{whole field} = 5 \\times 6 = 30'},
        {text: 'Check: wheat $\\frac{2}{5} \\times 30 = 12$, maize $\\frac{1}{3} \\times 18 = 6$, grass $12$, and $12 + 6 + 12 = 30$ hectares.'}
      ],
      answer: '$30$ hectares'
    }
  ],

  mistakes: [
    {
      wrong: 'Adding the tops and adding the bottoms: $\\frac{1}{2} + \\frac{1}{3} = \\frac{2}{5}$.',
      right: 'Use a common denominator first: $\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$.',
      why: 'The denominator is the size of the pieces, and you can only add pieces of the same size. Test it: $\\frac{1}{2} + \\frac{1}{2}$ would come out as $\\frac{2}{4}$, which is still only a half.'
    },
    {
      wrong: 'Multiplying mixed numbers part by part: $2\\frac{1}{2} \\times 1\\frac{3}{5} = 2 \\times 1 + \\frac{1}{2} \\times \\frac{3}{5} = 2\\frac{3}{10}$.',
      right: 'Change to improper fractions first: $\\frac{5}{2} \\times \\frac{8}{5} = \\frac{40}{10} = 4$.',
      why: '$2\\frac{1}{2} \\times 1\\frac{3}{5}$ means $(2 + \\frac{1}{2})(1 + \\frac{3}{5})$, which has four products, not two, just like expanding brackets. Sense check: multiplying by more than $1$ must give more than $2\\frac{1}{2}$.'
    },
    {
      wrong: 'Taking a fraction of the whole instead of the remainder: "spends $\\frac{1}{4}$, then $\\frac{2}{5}$ of the rest", so $1 - \\frac{1}{4} - \\frac{2}{5} = \\frac{7}{20}$ is left.',
      right: 'The rest is $\\frac{3}{4}$, so the second amount is $\\frac{2}{5} \\times \\frac{3}{4} = \\frac{6}{20}$, which leaves $\\frac{15}{20} - \\frac{6}{20} = \\frac{9}{20}$.',
      why: '"Of the rest" means a fraction of a smaller amount. Always ask "a fraction of what?" before you subtract.'
    }
  ],

  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Write $\\frac{24}{40}$ in its simplest form.',
      answer: fracAns(24, 40),
      hint: 'Find the biggest number that divides both $24$ and $40$, and divide the top and bottom by it.',
      solution: ['The highest common factor of $24$ and $40$ is $8$.', '$\\frac{24}{40} = \\frac{24 \\div 8}{40 \\div 8} = \\frac{3}{5}$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'The rectangle is divided into $15$ equal squares. What fraction of the rectangle is shaded? Give your answer in its simplest form.',
      figure: cellsFigure(3, 5, [0, 3, 6, 7, 11, 14]),
      answer: fracAns(6, 15),
      hint: 'Count the shaded squares: that is the numerator. Then simplify.',
      solution: ['$6$ of the $15$ squares are shaded: $\\frac{6}{15}$.', 'The highest common factor of $6$ and $15$ is $3$: $\\frac{6 \\div 3}{15 \\div 3} = \\frac{2}{5}$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Write $2\\frac{3}{5}$ as an improper fraction.',
      answer: {type: 'mcq', choices: ['$\\frac{13}{5}$', '$\\frac{6}{5}$', '$\\frac{11}{5}$', '$\\frac{23}{5}$'], correct: 0,
        why: {1: 'That is $2 \\times 3$ fifths. Each whole is $\\frac{5}{5}$, so two wholes are $\\frac{10}{5}$; then add the $\\frac{3}{5}$.',
          2: 'You worked out $2 \\times 3 + 5$. It should be whole number times denominator, plus numerator: $2 \\times 5 + 3$.',
          3: 'Putting the digits side by side does not work: $2\\frac{3}{5}$ is less than $3$, but $\\frac{23}{5}$ is more than $4$.'}},
      hint: 'How many fifths make one whole? So how many fifths are there in two wholes?',
      solution: ['One whole is $\\frac{5}{5}$, so two wholes are $\\frac{10}{5}$.', '$\\frac{10}{5} + \\frac{3}{5} = \\frac{13}{5}$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Write $\\frac{3}{8}$ as a decimal.',
      answer: {type: 'number', value: 0.375, form: 'decimal'},
      hint: 'A fraction is a division: divide the numerator by the denominator.',
      solution: ['$\\frac{3}{8} = 3 \\div 8$', 'Short division: $3.000 \\div 8 = 0.375$', 'Or: $\\frac{3}{8} = \\frac{3 \\times 125}{8 \\times 125} = \\frac{375}{1000} = 0.375$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Write $0.085$ as a percentage.',
      answer: {type: 'number', value: 8.5, unit: '%'},
      hint: 'Per cent means "out of a hundred". Multiply the decimal by a hundred.',
      solution: ['$0.085 \\times 100 = 8.5$', 'So $0.085 = 8.5\\%$']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'Write $64\\%$ as a fraction in its simplest form.',
      answer: fracAns(64, 100),
      hint: 'Write it as a number of hundredths first, then simplify.',
      solution: ['$64\\% = \\frac{64}{100}$', 'The highest common factor of $64$ and $100$ is $4$: $\\frac{64 \\div 4}{100 \\div 4} = \\frac{16}{25}$']
    },
    {
      id: 'q7', level: 1, calc: false,
      prompt: 'Find $\\frac{5}{8}$ of $72$ kg.',
      answer: {type: 'number', value: 45, unit: 'kg'},
      hint: 'Find $\\frac{1}{8}$ of $72$ kg first, then multiply by the numerator.',
      solution: ['$\\frac{1}{8}$ of $72 = 72 \\div 8 = 9$', '$\\frac{5}{8}$ of $72 = 5 \\times 9 = 45$ kg']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Work out $\\frac{7}{8} - \\frac{1}{6}$. Give your answer as a fraction in its simplest form.',
      answer: fracAns(17, 24),
      hint: 'Find a number that both $8$ and $6$ divide into, and write both fractions with that denominator.',
      solution: ['The lowest common multiple of $8$ and $6$ is $24$.', '$\\frac{7}{8} = \\frac{21}{24}$ and $\\frac{1}{6} = \\frac{4}{24}$', '$\\frac{21}{24} - \\frac{4}{24} = \\frac{17}{24}$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Work out $\\frac{3}{8} + \\frac{1}{6}$.',
      answer: {type: 'mcq', choices: ['$\\frac{13}{24}$', '$\\frac{4}{14}$', '$\\frac{4}{24}$', '$\\frac{13}{48}$'], correct: 0,
        why: {1: 'You added the tops and added the bottoms. Eighths and sixths are different-sized pieces: change both to twenty-fourths first.',
          2: 'You changed the denominators to $24$ but not the numerators. Multiply the top by the same number as the bottom: $\\frac{3}{8} = \\frac{9}{24}$.',
          3: 'Once both are in twenty-fourths, add only the numerators. The pieces are still twenty-fourths, so the denominator stays $24$.'}},
      hint: 'Find a number that both $8$ and $6$ divide into.',
      solution: ['The lowest common multiple of $8$ and $6$ is $24$.', '$\\frac{3}{8} = \\frac{9}{24}$ and $\\frac{1}{6} = \\frac{4}{24}$', '$\\frac{9}{24} + \\frac{4}{24} = \\frac{13}{24}$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Work out $1\\frac{3}{4} + 2\\frac{5}{6}$.',
      answer: fracAns(55, 12),
      hint: 'Add the whole numbers, then add the fractions using a common denominator.',
      solution: ['Whole numbers: $1 + 2 = 3$', 'Fractions: $\\frac{3}{4} + \\frac{5}{6} = \\frac{9}{12} + \\frac{10}{12} = \\frac{19}{12} = 1\\frac{7}{12}$', '$3 + 1\\frac{7}{12} = 4\\frac{7}{12}$ (or $\\frac{55}{12}$)']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Work out $2\\frac{1}{2} \\times 1\\frac{3}{5}$.',
      answer: {type: 'mcq', choices: ['$4$', '$2\\frac{3}{10}$', '$2\\frac{2}{5}$', '$4\\frac{1}{10}$'], correct: 0,
        why: {1: 'You multiplied the whole numbers and the fractions separately, which misses two of the four products. Change both to improper fractions first.',
          2: '$2\\frac{1}{2}$ is not $\\frac{3}{2}$. Two wholes are $\\frac{4}{2}$, so $2\\frac{1}{2} = \\frac{5}{2}$.',
          3: 'Check the multiplication. Change both to improper fractions, $\\frac{5}{2} \\times \\frac{8}{5}$, and multiply the tops and the bottoms.'}},
      hint: 'Change both mixed numbers into improper fractions before you multiply.',
      solution: ['$2\\frac{1}{2} = \\frac{5}{2}$ and $1\\frac{3}{5} = \\frac{8}{5}$', '$\\frac{5}{2} \\times \\frac{8}{5} = \\frac{40}{10} = 4$']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Work out $\\frac{2}{3} \\div \\frac{4}{5}$.',
      answer: {type: 'mcq', choices: ['$\\frac{5}{6}$', '$\\frac{8}{15}$', '$\\frac{6}{5}$', '$\\frac{15}{8}$'], correct: 0,
        why: {1: 'You multiplied the fractions. To divide, flip the second fraction and then multiply.',
          2: 'You flipped the first fraction. Keep the first one and flip the second: $\\frac{2}{3} \\times \\frac{5}{4}$.',
          3: 'You flipped both fractions. Only the fraction you are dividing by is flipped.'}},
      hint: 'Dividing by $\\frac{4}{5}$ is the same as multiplying by its reciprocal.',
      solution: ['$\\frac{2}{3} \\div \\frac{4}{5} = \\frac{2}{3} \\times \\frac{5}{4}$', '$= \\frac{10}{12} = \\frac{5}{6}$']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'Which of these is the largest? $$0.65 \\qquad \\frac{2}{3} \\qquad 0.7 \\qquad 68\\%$$',
      answer: {type: 'mcq', choices: ['$0.7$', '$0.65$', '$68\\%$', '$\\frac{2}{3}$'], correct: 0,
        why: {1: '$0.65$ has more digits, but $0.7 = 0.70$, and $70$ hundredths is more than $65$ hundredths.',
          2: '$68\\% = 0.68$, which is less than $0.7 = 0.70$.',
          3: '$\\frac{2}{3} = 2 \\div 3 = 0.666\\ldots$, which is less than $0.7$.'}},
      hint: 'Change them all into decimals, and give each one two decimal places to compare.',
      solution: ['As decimals: $0.65$, $\\frac{2}{3} = 0.666\\ldots$, $0.7 = 0.70$, $68\\% = 0.68$', 'In order: $0.65 < 0.666\\ldots < 0.68 < 0.70$', 'The largest is $0.7$.']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: '$\\frac{3}{5}$ of a number is $48$. What is the number?',
      answer: {type: 'number', value: 80},
      hint: 'If three fifths is $48$, what is one fifth?',
      solution: ['$\\frac{3}{5}$ of the number is $48$, so $\\frac{1}{5}$ of it is $48 \\div 3 = 16$.', 'The whole number is five fifths: $5 \\times 16 = 80$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'A bottle holds $3\\frac{1}{2}$ litres of juice. A glass holds $\\frac{2}{5}$ of a litre. How many glasses can be filled completely from the bottle?',
      answer: {type: 'number', value: 8},
      hint: 'Divide the amount in the bottle by the amount in one glass. Can a part-filled glass count?',
      solution: ['$3\\frac{1}{2} = \\frac{7}{2}$', '$\\frac{7}{2} \\div \\frac{2}{5} = \\frac{7}{2} \\times \\frac{5}{2} = \\frac{35}{4} = 8\\frac{3}{4}$', 'Only $8$ glasses can be filled completely (the ninth is only $\\frac{3}{4}$ full).']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Without using a calculator, work out $2\\frac{1}{4} - 1\\frac{5}{6}$. Show all your working and give your answer as a fraction in its simplest form.',
      answer: fracAns(5, 12),
      hint: 'Change both into improper fractions, then use a common denominator.',
      solution: ['$2\\frac{1}{4} = \\frac{9}{4}$ and $1\\frac{5}{6} = \\frac{11}{6}$', 'The lowest common multiple of $4$ and $6$ is $12$: $\\frac{9}{4} = \\frac{27}{12}$ and $\\frac{11}{6} = \\frac{22}{12}$', '$\\frac{27}{12} - \\frac{22}{12} = \\frac{5}{12}$']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'There are $840$ students in a school. $\\frac{3}{8}$ of them walk to school and $0.35$ of them come by bus. The rest come by car. How many students come by car?',
      answer: {type: 'number', value: 231},
      hint: 'Work out how many walk and how many come by bus, then subtract both from the total.',
      solution: ['Walk: $\\frac{3}{8}$ of $840 = 840 \\div 8 \\times 3 = 105 \\times 3 = 315$', 'Bus: $0.35 \\times 840 = 294$', 'Car: $840 - 315 - 294 = 231$ students']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'Ali spends $\\frac{1}{3}$ of his money on a jacket and $\\frac{3}{4}$ of the remainder on shoes. He has \\$20 left. How much money did he have at the start?',
      answer: {type: 'number', value: 120, unit: '$'},
      hint: 'The shoes cost $\\frac{3}{4}$ of what was left after the jacket, not $\\frac{3}{4}$ of all his money.',
      solution: ['After the jacket, $1 - \\frac{1}{3} = \\frac{2}{3}$ of his money is left.', 'Shoes: $\\frac{3}{4} \\times \\frac{2}{3} = \\frac{6}{12} = \\frac{1}{2}$ of his money.', 'Left: $\\frac{2}{3} - \\frac{1}{2} = \\frac{4}{6} - \\frac{3}{6} = \\frac{1}{6}$ of his money.', '$\\frac{1}{6}$ of his money is \\$20, so he started with $6 \\times 20 = 120$ dollars (\\$120).']
    }
  ],

  generators: [
    {
      // Equivalent fractions: simplify, fill in a missing number, or read a shaded bar
      id: 'g-equivalent', level: 1,
      make(r) {
        const kind = r.pick(['simplify', 'simplify', 'missing', 'bar']);
        if (kind === 'bar') {
          const n = r.pick([6, 8, 9, 10, 12, 15]);
          const k = r.pick(Array.from({length: n - 2}, (_, i) => i + 2).filter(j => gcd(j, n) > 1));
          const g = gcd(k, n), on = r.shuffle(first(n)).slice(0, k);
          return {
            level: 1, calc: false,
            prompt: `The bar is divided into $${n}$ equal parts. What fraction of the bar is shaded? Give your answer in its simplest form.`,
            figure: {view: [-0.2, 10.2, -0.2, 1.7], equal: true, aspect: 3.5, items: bar(n, 0, on, {W: 10, h: 1.5})},
            answer: fracAns(k, n),
            hint: 'Count the shaded parts: that is the numerator. The total number of parts is the denominator. Then simplify.',
            solution: [`$${k}$ of the $${n}$ parts are shaded: $${fr(k, n)}$.`, `The highest common factor of $${k}$ and $${n}$ is $${g}$: $${fr(`${k} \\div ${g}`, `${n} \\div ${g}`)} = ${fr(k / g, n / g)}$`]
          };
        }
        const b = r.int(3, 12), a = r.pick(coprimes(b)), k = r.int(2, 9);
        if (kind === 'missing') {
          const top = r.chance(0.6);
          const rhs = top ? fr('\\square', k * b) : fr(k * a, '\\square');
          return {
            level: 1, calc: false,
            prompt: `Find the missing number. $$${fr(a, b)} = ${rhs}$$`,
            answer: {type: 'number', value: top ? k * a : k * b},
            hint: top ? `What has the denominator $${b}$ been multiplied by to make $${k * b}$?` : `What has the numerator $${a}$ been multiplied by to make $${k * a}$?`,
            solution: top
              ? [`$${b} \\times ${k} = ${k * b}$, so the numerator must be multiplied by $${k}$ too.`, `$${a} \\times ${k} = ${k * a}$, so $${fr(a, b)} = ${fr(k * a, k * b)}$.`]
              : [`$${a} \\times ${k} = ${k * a}$, so the denominator must be multiplied by $${k}$ too.`, `$${b} \\times ${k} = ${k * b}$, so $${fr(a, b)} = ${fr(k * a, k * b)}$.`]
          };
        }
        const p = k * a, q = k * b;
        return {
          level: 1, calc: false,
          prompt: r.pick([`Write $${fr(p, q)}$ in its simplest form.`, `Simplify $${fr(p, q)}$ fully.`, `Write $${fr(p, q)}$ as a fraction in its lowest terms.`]),
          answer: fracAns(p, q),
          hint: `Find the highest common factor of $${p}$ and $${q}$, and divide the top and bottom by it.`,
          solution: [`The highest common factor of $${p}$ and $${q}$ is $${k}$.`, `$${fr(p, q)} = ${fr(`${p} \\div ${k}`, `${q} \\div ${k}`)} = ${fr(a, b)}$`]
        };
      }
    },
    {
      // Converting between fractions, terminating decimals and percentages (all six directions)
      id: 'g-convert', level: 1,
      make(r) {
        const q = r.pick([4, 4, 5, 5, 8, 8, 20, 20, 25, 50, 10]);
        const p = r.pick(coprimes(q));
        const d = p / q, pc = 100 * p / q, D = tex.num(d), P = tex.num(pc);
        const pow = 10 % q === 0 ? 10 : 100 % q === 0 ? 100 : 1000, m = pow / q;
        const toDec = m === 1 ? `$${fr(p, q)} = ${D}$` : `$${fr(p, q)} = ${fr(`${p} \\times ${m}`, `${q} \\times ${m}`)} = ${fr(p * m, pow)} = ${D}$`;
        const dir = r.pick(['f2d', 'f2p', 'd2f', 'p2f', 'd2p', 'p2d']);
        const simp = (n, base) => {
          const g = gcd(n, base);
          return g === 1 ? `$${fr(n, base)}$ cannot be simplified.` : `The highest common factor of $${n}$ and $${base}$ is $${g}$: $${fr(n, base)} = ${fr(p, q)}$`;
        };
        if (dir === 'f2d') return {
          level: 1, calc: false, prompt: `Write $${fr(p, q)}$ as a decimal.`,
          answer: {type: 'number', value: d, form: 'decimal'},
          hint: 'A fraction is the numerator divided by the denominator. Or find an equivalent fraction over $10$, $100$ or $1000$.',
          solution: [`$${fr(p, q)} = ${p} \\div ${q}$`, toDec]
        };
        if (dir === 'f2p') return {
          level: 1, calc: false, prompt: `Write $${fr(p, q)}$ as a percentage.`,
          answer: {type: 'number', value: pc, unit: '%'},
          hint: 'Change the fraction to a decimal first, then multiply by $100$.',
          solution: [toDec, `$${D} \\times 100 = ${P}$, so $${fr(p, q)} = ${P}\\%$`]
        };
        if (dir === 'd2f') {
          const places = String(d).split('.')[1].length, base = 10 ** places, n = Math.round(d * base);
          return {
            level: 1, calc: false, prompt: `Write $${D}$ as a fraction in its simplest form.`,
            answer: fracAns(p, q),
            hint: 'Use place value: write it as tenths, hundredths or thousandths. Then simplify.',
            solution: [`The last digit is in the ${{10: 'tenths', 100: 'hundredths', 1000: 'thousandths'}[base]} column, so $${D} = ${fr(n, base)}$.`, simp(n, base)]
          };
        }
        if (dir === 'p2f') {
          const whole = Number.isInteger(pc), n = whole ? pc : pc * 10, base = whole ? 100 : 1000;
          return {
            level: 1, calc: false, prompt: `Write $${P}\\%$ as a fraction in its simplest form.`,
            answer: fracAns(p, q),
            hint: 'Per cent means out of $100$: write it as a fraction over $100$, then simplify.',
            solution: [whole ? `$${P}\\% = ${fr(n, 100)}$` : `$${P}\\% = ${fr(P, 100)} = ${fr(n, 1000)}$`, simp(n, base)]
          };
        }
        if (dir === 'd2p') return {
          level: 1, calc: false, prompt: `Write $${D}$ as a percentage.`,
          answer: {type: 'number', value: pc, unit: '%'},
          hint: 'Per cent means out of $100$, so multiply the decimal by $100$.',
          solution: [`$${D} \\times 100 = ${P}$`, `So $${D} = ${P}\\%$`]
        };
        return {
          level: 1, calc: false, prompt: `Write $${P}\\%$ as a decimal.`,
          answer: {type: 'number', value: d, form: 'decimal'},
          hint: 'Per cent means out of $100$, so divide by $100$.',
          solution: [`$${P} \\div 100 = ${D}$`, `So $${P}\\% = ${D}$`]
        };
      }
    },
    {
      // A fraction of an amount, in context; sometimes the part that is left
      id: 'g-fraction-of', level: 1,
      make(r) {
        const b = r.pick([3, 4, 5, 6, 7, 8, 9, 10, 12]), a = r.pick(coprimes(b)), m = r.int(2, 12), N = b * m;
        const ctx = r.pick(OF_CONTEXTS), left = r.chance(0.35);
        const k = left ? b - a : a, ans = k * m;
        const u = ctx.unit === '$' ? '' : ctx.unit ? ` ${ctx.unit}` : '';
        const money = x => (ctx.unit === '$' ? `\\$${x}` : `$${x}$${u}`);
        return {
          level: 1, calc: false,
          prompt: ctx.text(N, `$${fr(a, b)}$`, left),
          answer: {type: 'number', value: ans, ...(ctx.unit ? {unit: ctx.unit} : {})},
          hint: `Find $${fr(1, b)}$ first by dividing by $${b}$, then multiply by the numerator.${left ? ' Which fraction is left over?' : ''}`,
          solution: [
            ...(left ? [`The fraction left is $1 - ${fr(a, b)} = ${fr(k, b)}$.`] : []),
            `$${fr(1, b)}$ of $${N}$ is $${N} \\div ${b} = ${m}$.`,
            k === 1 ? `So the answer is ${money(ans)}.` : `$${fr(k, b)}$ of $${N}$ is $${k} \\times ${m} = ${ans}$, so the answer is ${money(ans)}.`
          ]
        };
      }
    },
    {
      // Adding and subtracting fractions with different denominators
      id: 'g-add-sub', level: 2,
      make(r) {
        let b, d;
        do { b = r.int(2, 12); d = r.int(2, 12); } while (b === d || lcm(b, d) > 60);
        let [p, q, s, t] = [r.pick(coprimes(b)), b, r.pick(coprimes(d)), d];
        const plus = r.chance(0.5);
        if (!plus && p / q < s / t) [p, q, s, t] = [s, t, p, q];
        const L = lcm(q, t), A = p * L / q, C = s * L / t, N = plus ? A + C : A - C, op = plus ? '+' : '-';
        const conv = [[p, q, A], [s, t, C]].filter(([, den]) => den !== L).map(([n, den, n2]) => `$${fr(n, den)} = ${fr(n2, L)}$`);
        return {
          level: 2, calc: false,
          prompt: `Work out $${fr(p, q)} ${op} ${fr(s, t)}$.${r.chance(0.5) ? ' Give your answer in its simplest form.' : ''}`,
          answer: fracAns(N, L),
          hint: `Find a number that both $${q}$ and $${t}$ divide into, and change both fractions to that denominator.`,
          solution: [`The lowest common multiple of $${q}$ and $${t}$ is $${L}$.`, `Change ${conv.join(' and ')}.`,
            `$${fr(A, L)} ${op} ${fr(C, L)} = ${fr(N, L)}${finish(N, L)}$`]
        };
      }
    },
    {
      // Multiplying and dividing fractions, sometimes with a mixed number
      id: 'g-mul-div', level: 2,
      make(r) {
        const div = r.chance(0.5), w = r.chance(0.35) ? r.int(1, 3) : 0;
        const b = r.int(2, 9), a = r.pick(coprimes(b));
        let d = r.int(2, 9), c = r.pick(coprimes(d));
        if (div && !w && c * b === a * d) { d = d === 9 ? 7 : d + 1; c = 1; }
        const P = w * b + a, A = w ? `${w}\\frac{${a}}{${b}}` : fr(a, b), B = fr(c, d);
        const [n2, d2] = div ? [d, c] : [c, d], N = P * n2, D = b * d2;
        const of = !w && !div && r.chance(0.3);
        return {
          level: 2, calc: false,
          prompt: of ? `Find $${A}$ of $${B}$.` : `Work out $${A} ${div ? '\\div' : '\\times'} ${B}$.`,
          answer: fracAns(N, D),
          hint: w ? 'Change the mixed number into an improper fraction first.' : div ? 'Keep the first fraction, flip the second one, then multiply.' : 'Multiply the numerators together and the denominators together, then simplify.',
          solution: [
            ...(w ? [`$${A} = ${fr(P, b)}$`] : []),
            ...(of ? ['"Of" means multiply.'] : []),
            ...(div ? [`Dividing by $${B}$ is the same as multiplying by $${fr(d, c)}$.`] : []),
            `$${fr(P, b)} \\times ${fr(n2, d2)} = ${fr(`${P} \\times ${n2}`, `${b} \\times ${d2}`)} = ${fr(N, D)}${finish(N, D)}$`
          ]
        };
      }
    },
    {
      // Which is largest / smallest: a mixture of fractions, decimals and percentages (MCQ)
      id: 'g-order', level: 2,
      make(r) {
        const pool = [];
        for (const q of [3, 4, 5, 6, 8, 9, 10, 12, 20, 25]) for (const p of coprimes(q)) if (p / q > 0.15 && p / q < 0.95) pool.push([p, q]);
        let pick = null;
        while (!pick) {
          const c = r.float(0.3, 0.8, 2);
          const near = r.shuffle(pool.filter(([p, q]) => Math.abs(p / q - c) <= 0.1)), got = [];
          for (const f of near) if (got.every(g => Math.abs(g[0] / g[1] - f[0] / f[1]) >= 0.012)) got.push(f);
          if (got.length >= 4 && got.slice(0, 4).some(([, q]) => 100 % q === 0 || q === 8)) pick = got.slice(0, 4);
        }
        const forms = ['decimal', 'percent', 'fraction'];
        let k = r.int(0, 2);
        const show = pick.map(([p, q]) => {
          const ends = 1000 % q === 0;
          const f = ends ? forms[k++ % 3] : 'fraction';
          return {v: p / q, s: f === 'decimal' ? tex.num(p / q) : f === 'percent' ? `${tex.num(100 * p / q)}\\%` : fr(p, q)};
        });
        if (show.every(x => x.s.startsWith('\\frac'))) { const i = pick.findIndex(([, q]) => 1000 % q === 0); show[i].s = tex.num(show[i].v); }
        const big = r.chance(0.6), word = big ? 'largest' : 'smallest';
        const best = show.reduce((m, x) => ((big ? x.v > m.v : x.v < m.v) ? x : m));
        const order = [...show].sort((x, y) => x.v - y.v);
        const choices = show.map(x => `$${x.s}$`), correct = show.indexOf(best);
        const why = {}, asDec = x => (x.s === dec(x.v) ? x.s : `${x.s} = ${dec(x.v)}`);
        show.forEach((x, i) => {
          if (i !== correct) why[i] = `$${asDec(x)}$ is ${big ? 'less' : 'more'} than $${asDec(best)}$.`;
        });
        return {
          level: 2, calc: false,
          prompt: `Which of these is the ${word}? $$${show.map(x => x.s).join(' \\qquad ')}$$`,
          answer: {type: 'mcq', choices, correct, why},
          hint: 'Change them all into decimals, then compare them place by place.',
          solution: [`As decimals: ${show.map(x => (x.s === dec(x.v) ? `$${x.s}$` : `$${x.s} = ${dec(x.v)}$`)).join(', ')}`,
            `Smallest first: $${order.map(x => x.s).join(' < ')}$`, `The ${word} is $${best.s}$.`]
        };
      }
    },
    {
      // Exam-style non-calculator work with two mixed numbers
      id: 'g-mixed-calc', level: 3,
      make(r) {
        const op = r.pick(['+', '-', 'x', '/']);
        const mk = () => { const q = r.int(2, 6), w = r.int(1, 3), a = r.pick(coprimes(q)); return {w, a, q, P: w * q + a, t: `${w}\\frac{${a}}{${q}}`}; };
        let A = mk(), B = mk();
        while (A.P * B.q === B.P * A.q) B = mk();   // never the same number twice (÷ would give 1, − would give 0)
        if (op === '-' && A.P / A.q <= B.P / B.q) [A, B] = [B, A];
        if (op === '-' && A.P * B.q === B.P * A.q) A = {...A, w: A.w + 1, P: A.P + A.q, t: `${A.w + 1}\\frac{${A.a}}{${A.q}}`};
        const sym = {'+': '+', '-': '-', x: '\\times', '/': '\\div'}[op];
        const lines = [`$${A.t} = ${fr(A.P, A.q)}$ and $${B.t} = ${fr(B.P, B.q)}$`];
        let N, D;
        if (op === '+' || op === '-') {
          D = lcm(A.q, B.q);
          const x = A.P * D / A.q, y = B.P * D / B.q;
          N = op === '+' ? x + y : x - y;
          lines.push(A.q === B.q ? 'The denominators already match.' : `The lowest common multiple of $${A.q}$ and $${B.q}$ is $${D}$: $${fr(A.P, A.q)} = ${fr(x, D)}$ and $${fr(B.P, B.q)} = ${fr(y, D)}$`,
            `$${fr(x, D)} ${sym} ${fr(y, D)} = ${fr(N, D)}${finish(N, D)}$`);
        } else {
          const [n2, d2] = op === 'x' ? [B.P, B.q] : [B.q, B.P];
          N = A.P * n2; D = A.q * d2;
          if (op === '/') lines.push(`Dividing by $${fr(B.P, B.q)}$ is the same as multiplying by $${fr(B.q, B.P)}$.`);
          lines.push(`$${fr(A.P, A.q)} \\times ${fr(n2, d2)} = ${fr(N, D)}${finish(N, D)}$`);
        }
        return {
          level: 3, calc: false,
          prompt: `Without using a calculator, work out $${A.t} ${sym} ${B.t}$. Show all your working and give your answer in its simplest form.`,
          answer: fracAns(N, D),
          hint: op === '+' || op === '-' ? 'Change both into improper fractions, then use a common denominator.'
            : op === 'x' ? 'Change both into improper fractions first, then multiply tops and bottoms.' : 'Change both into improper fractions, then flip the second one and multiply.',
          solution: lines
        };
      }
    },
    {
      // Exam-style problems: a fraction of the remainder, how many pieces fit, a mixture of forms
      id: 'g-context', level: 3,
      make(r) {
        const kind = r.pick(['rest', 'rest', 'pieces', 'share']);
        if (kind === 'rest') {
          const b = r.pick([3, 4, 5, 6, 8]), a = r.pick(coprimes(b).filter(x => x / b <= 0.5));
          const d = r.pick([2, 3, 4, 5]), c = r.pick(coprimes(d));
          const [u, v] = simplify((b - a) * (d - c), b * d);
          const [s1, s2] = simplify(c * (b - a), d * b);
          const lines = [`After the first part, $1 - ${fr(a, b)} = ${fr(b - a, b)}$ is left.`,
            `The second part is $${fr(c, d)}$ of the remainder: $${fr(c, d)} \\times ${fr(b - a, b)} = ${fr(c * (b - a), d * b)}${finish(c * (b - a), d * b)}$ of the whole.`,
            `What is left: $${fr(b - a, b)} - ${fr(s1, s2)} = ${fr(u, v)}$ of the whole.`];
          const ctx = r.pick(SPEND);
          if (r.chance(0.5)) return {
            level: 3, calc: false,
            prompt: `${ctx.who} spends $${fr(a, b)}$ of the money on ${ctx.one} and $${fr(c, d)}$ of the remainder on ${ctx.two}. What fraction of the money is left?`,
            answer: fracAns(u, v),
            hint: `The second amount is $${fr(c, d)}$ of what is left after ${ctx.one}, not of all the money.`,
            solution: lines
          };
          const m = r.int(2, 9), X = u * m, T = v * m;
          const field = r.chance(0.5);
          return {
            level: 3, calc: false,
            prompt: field ? `A farmer plants $${fr(a, b)}$ of a field with wheat and $${fr(c, d)}$ of the remainder with maize. The rest of the field, $${X}$ hectares, is grass. Find the area of the whole field.`
              : `${ctx.who} spends $${fr(a, b)}$ of the money on ${ctx.one} and $${fr(c, d)}$ of the remainder on ${ctx.two}. ${ctx.who} has \\$${X} left. How much money did ${ctx.who} have at the start?`,
            answer: {type: 'number', value: T, unit: field ? 'hectares' : '$'},
            hint: 'First work out what fraction of the whole is left. Remember that the second fraction is of the remainder.',
            solution: [...lines, u === 1 ? `$${fr(1, v)}$ of the whole is $${X}$, so the whole is $${v} \\times ${X} = ${T}$${field ? ' hectares' : ` (\\$${T})`}.`
              : `$${fr(u, v)}$ of the whole is $${X}$, so $${fr(1, v)}$ is $${X} \\div ${u} = ${m}$ and the whole is $${v} \\times ${m} = ${T}$${field ? ' hectares' : ` (\\$${T})`}.`]
          };
        }
        if (kind === 'pieces') {
          let q, w, a, d, c, Q;
          do {
            q = r.pick([2, 4, 3]); w = r.int(2, 5); a = r.pick(coprimes(q)); d = r.pick([3, 4, 5, 8, 10]); c = r.pick(coprimes(d).filter(x => x / d <= 0.8));
            Q = (w * q + a) * d / (q * c);
          } while (Q < 3 || Q > 30);
          const P = w * q + a, ctx = r.pick(PIECES), n = Math.floor(Q + 1e-9), exact = Math.abs(Q - n) < 1e-9;
          return {
            level: 3, calc: false,
            prompt: `${ctx.whole(`${w}\\frac{${a}}{${q}}`)} ${ctx.piece(fr(c, d))} ${ctx.ask}`,
            answer: {type: 'number', value: n},
            hint: 'Divide the whole amount by the size of one piece. Only complete pieces count.',
            solution: [`$${w}\\frac{${a}}{${q}} = ${fr(P, q)}$`,
              `$${fr(P, q)} \\div ${fr(c, d)} = ${fr(P, q)} \\times ${fr(d, c)} = ${fr(P * d, q * c)}${finish(P * d, q * c)}$`,
              exact ? `It divides exactly: the answer is $${n}$.` : `Only whole pieces count, so the answer is $${n}$.`]
          };
        }
        const ctx = r.pick(SHARE);
        const [a, b] = r.pick([[1, 3], [1, 4], [3, 8], [1, 6], [2, 5], [1, 5], [3, 10]]);
        const pc = r.pick([10, 15, 20, 25, 30, 35, 40, 45].filter(x => a / b + x / 100 <= 0.85));
        const base = lcm(b, 100 / gcd(pc, 100)), N = base * r.int(Math.ceil(120 / base), Math.floor(960 / base));
        const n1 = N / b * a, n2 = N * pc / 100, asDec = r.chance(0.5), second = asDec ? tex.num(pc / 100) : `${pc}\\%`;
        return {
          level: 3, calc: false,
          prompt: `There are $${N}$ ${ctx.whole}. $${fr(a, b)}$ of them ${ctx.a} and $${second}$ of them ${ctx.b}. The rest ${ctx.rest}. ${ctx.ask}`,
          answer: {type: 'number', value: N - n1 - n2},
          hint: 'Work out each of the first two groups, then subtract both from the total.',
          solution: [a === 1 ? `$${fr(1, b)}$ of $${N} = ${N} \\div ${b} = ${n1}$` : `$${fr(a, b)}$ of $${N} = ${N} \\div ${b} \\times ${a} = ${n1}$`,
            asDec ? `$${second} \\times ${N} = ${n2}$` : `$${pc}\\%$ of $${N} = ${tex.num(pc / 100)} \\times ${N} = ${n2}$`,
            `The rest: $${N} - ${n1} - ${n2} = ${N - n1 - n2}$`]
        };
      }
    }
  ],

  // Colour code: shaded parts blue (a second fraction green or pink), the bar outline white, cut lines muted.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-0.5, 10.5, -0.5, 11.4], equal: true},
        beats: [
          {say: 'Per cent means out of a hundred. This square is cut into one hundred equal small squares.',
            do: [{title: 'Three ways to write one amount'},
              {draw: [{rect: [[0, 0], 10, 10], color: 'white'}, {poly: gridLines(10, 10, true), open: true, color: 'muted'}, {poly: gridLines(10, 10, false), open: true, color: 'muted'}]}]},
          {say: 'Seventy five of them are shaded. That is seventy five percent: seventy five hundredths of the square.',
            do: [{draw: [{rect: [[0, 0], 10, 5], color: 'blue', fill: true}, {rect: [[0, 5], 5, 5], color: 'blue', fill: true}]}, {math: '75\\% = \\frac{75}{100}', id: 'p'}]},
          {say: 'As a decimal, seventy five hundredths is nought point seven five.',
            do: [{math: '= 0.75', id: 'd', note: '$7$ tenths and $5$ hundredths'}]},
          {say: 'Now split the square into four big quarters. Three of the four are shaded, so it is also three quarters.',
            do: [{draw: [{seg: [[5, 0], [5, 10]], color: 'white'}, {seg: [[0, 5], [10, 5]], color: 'white'}, {label: [7.5, 7.5], text: '$\\frac{1}{4}$ not shaded', anchor: 'c', color: 'muted'}]},
              {math: '= \\frac{3}{4}', id: 'f'}]},
          {say: 'Three quarters, nought point seven five and seventy five percent: three ways to write exactly the same amount.',
            do: [{math: '\\frac{3}{4} = 0.75 = 75\\%', id: 'all'}, {box: 'all'}]}
        ]
      },
      {
        chapter: 'Equivalent fractions',
        layout: 'split',
        figure: {view: [-0.3, 9.9, 0.3, 7.3], equal: true},
        beats: [
          {say: 'Here is three quarters as a bar. The denominator, four, is the number of equal parts. The numerator, three, is how many are shaded.',
            do: [{title: 'Equivalent fractions'}, {draw: [...bar(4, 5.6, first(3)), {label: [8.3, 6.2], text: '$\\dfrac{3}{4}$', anchor: 'e'}]}, {math: '\\frac{3}{4}', id: 'eq'}]},
          {say: 'Cut every quarter in half. Now six of the eight parts are shaded: six eighths. The shaded amount has not changed.',
            do: [{draw: [...bar(8, 3.4, first(6)), {label: [8.3, 4], text: '$\\dfrac{6}{8}$', anchor: 'e'}]}, {replace: 'eq', math: '\\frac{3}{4} = \\frac{6}{8}'}]},
          {say: 'Cut each quarter into three instead, and you get nine twelfths. These are equivalent fractions: all equal.',
            do: [{draw: [...bar(12, 1.2, first(9)), {label: [8.3, 1.8], text: '$\\dfrac{9}{12}$', anchor: 'e'}]}, {replace: 'eq', math: '\\frac{3}{4} = \\frac{6}{8} = \\frac{9}{12}'}]},
          {say: 'To make an equivalent fraction, multiply the top and the bottom by the same number.',
            do: [{math: '\\frac{3 \\times 3}{4 \\times 3} = \\frac{9}{12}', id: 'mult', note: 'same number, top and bottom'}]},
          {say: 'Dividing simplifies. Six divides both eighteen and twenty four, so eighteen over twenty four is three quarters, in its simplest form.',
            do: [{math: '\\frac{18}{24} = \\frac{18 \\div 6}{24 \\div 6} = \\frac{3}{4}', id: 'simp', note: 'divide by the HCF'}, {box: 'simp'}]}
        ]
      },
      {
        chapter: 'Putting them in order',
        layout: 'figure',
        figure: {view: [-1, 13, -1.4, 1.6], equal: true},
        beats: [
          {say: 'Put these in order, smallest first: five eighths, nought point six, sixty five percent and two thirds. First, change them all into decimals.',
            do: [{title: 'Putting them in order'},{text: 'Order $\\frac{5}{8}$, $0.6$, $65\\%$ and $\\frac{2}{3}$, smallest first.', id: 'ask'},
              {draw: [{seg: [[-0.6, 0], [12.6, 0]], color: 'white'}, ...[0, 4, 8, 12].map(x => ({seg: [[x, -0.18], [x, 0.18]], color: 'white'})),
                ...['0.55', '0.60', '0.65', '0.70'].map((t, i) => ({label: [4 * i, -0.3], text: `$${t}$`, anchor: 's', color: 'muted'}))]}]},
          {say: 'A fraction is a division. Five eighths is five divided by eight, which is nought point six two five.',
            do: [{clear: 'board', at: 0}, {math: '\\tfrac{5}{8} = 5 \\div 8 =0.625', id: 'a', at: 0}, {draw: {point: [6, 0], color: 'pink', label: '$5/8$', anchor: 'n'}, at: 0.35}]},
          {say: 'Two thirds is nought point six six six, going on for ever. Sixty five percent is nought point six five, and nought point six stays as it is.',
            do: [{clear: 'board', at: 0}, {math: '\\tfrac{2}{3} = 0.666\\ldots \\qquad 65\\%=0.65', id: 'b', at: 0},
              {draw: [{point: [9.333, 0], color: 'blue', label: '$2/3$', anchor: 'n'}, {point: [8, 0], color: 'green', label: '$65\\%$', anchor: 'n'}, {point: [4, 0], color: 'yellow', label: '$0.6$', anchor: 'n'}], at: 0.35}]},
          {say: 'Now read along the line: nought point six, then five eighths, then sixty five percent. The biggest is two thirds.',
            do: [{clear: 'board', at: 0}, {math: '0.6<\\tfrac{5}{8} < 65\\% < \\tfrac{2}{3}', id: 'ord', at: 0}]},
          {say: 'Notice that five eighths is less than two thirds. A bigger denominator does not make a bigger fraction, so never compare the tops or the bottoms alone. Change them to decimals.',
            do: [{clear: 'board', at: 0}, {text: 'Do not compare tops or bottoms alone: $\\frac{5}{8} = 0.625 < \\frac{2}{3} = 0.667$.', tone: 'accent', at: 0}]}
        ]
      },
      {
        chapter: 'Adding fractions',
        layout: 'split',
        figure: {view: [-0.3, 9.9, 0.3, 7.3], equal: true},
        beats: [
          {say: 'One half plus one third. The pieces are different sizes, so we cannot just count them.',
            do: [{title: 'Adding fractions'}, {math: '\\frac{1}{2} + \\frac{1}{3}', id: 'q'},
              {draw: [...bar(2, 5.6, [0]), {label: [8.3, 6.2], text: '$\\dfrac{1}{2}$', anchor: 'e'}, ...bar(3, 3.4, [0], {color: 'green'}), {label: [8.3, 4], text: '$\\dfrac{1}{3}$', anchor: 'e'}]}]},
          {say: 'Cut both bars into sixths, because two and three both divide into six. A half is three sixths, and a third is two sixths.',
            do: [{draw: [1, 2, 3, 4, 5].map(i => ({seg: [[i * 4 / 3, 3.2], [i * 4 / 3, 7]], color: 'muted', dashed: true}))},
              {math: '= \\frac{3}{6} + \\frac{2}{6}', id: 's', note: 'common denominator $6$'}]},
          {say: 'Now the pieces match, so add the numerators: three sixths plus two sixths is five sixths. The denominator stays six.',
            do: [{draw: [...bar(6, 1.2, first(3)).slice(0, 3), ...bar(6, 1.2, [3, 4], {color: 'green'}).slice(3), {label: [8.3, 1.8], text: '$\\dfrac{5}{6}$', anchor: 'e'}]},
              {math: '= \\frac{5}{6}', id: 'ans'}, {box: 'ans'}]},
          {say: 'Never add the denominators. Two fifths is less than one half, so it cannot be a half plus a bit more.',
            do: [{math: '\\frac{1}{2} + \\frac{1}{3} = \\frac{2}{5}', id: 'w', note: 'wrong: $\\frac{2}{5} < \\frac{1}{2}$'}, {strike: 'w'}]},
          {say: 'Your turn. Work out five sixths minus one quarter.',
            do: [{clear: 'all'}, {math: '\\frac{5}{6} - \\frac{1}{4}', id: 'tq'}, {try: 'Work out $\\frac{5}{6} - \\frac{1}{4}$.', seconds: 8},
              {at: 0, draw: [{poly: barPath(6, 5.6), open: true, color: 'white'}, {poly: barPath(4, 3.4), open: true, color: 'white'},
                {rect: [[0, 5.6], 8 * 5 / 6, 1.2], color: 'blue', fill: true}, {rect: [[0, 3.4], 2, 1.2], color: 'green', fill: true},
                {label: [8.3, 6.2], text: '$\\dfrac{5}{6}$', anchor: 'e'}, {label: [8.3, 4], text: '$\\dfrac{1}{4}$', anchor: 'e'}]}]},
          {say: 'Use twelfths. Five sixths is ten twelfths, and one quarter is three twelfths. Ten minus three gives seven twelfths.',
            do: [{answer: '$\\frac{10}{12} - \\frac{3}{12} = \\frac{7}{12}$'}]}
        ]
      },
      {
        chapter: 'Multiplying fractions',
        layout: 'split',
        figure: {view: [-1.2, 6.6, -0.5, 7.2], equal: true},
        beats: [
          {say: 'Two thirds times three quarters means two thirds of three quarters. Start with one whole square.',
            do: [{title: 'Multiplying fractions'}, {math: '\\frac{2}{3} \\times \\frac{3}{4}', id: 'q', note: '$\\frac{2}{3}$ **of** $\\frac{3}{4}$'},
              {draw: {rect: [[0, 0], 6, 6], color: 'white'}}]},
          {say: 'Cut it into four columns and shade three of them. That is three quarters.',
            do: [{draw: [{seg: [[1.5, 0], [1.5, 6]], color: 'muted', dashed: true}, {seg: [[3, 0], [3, 6]], color: 'muted', dashed: true}, {seg: [[4.5, 0], [4.5, 6]], color: 'muted', dashed: true},
              {rect: [[0, 0], 4.5, 6], color: 'blue', fill: true}, {label: [2.25, 6.15], text: '$\\dfrac{3}{4}$', anchor: 'n', color: 'blue'}]}]},
          {say: 'Now cut across into three rows, and keep two of them inside the shaded part: two thirds of three quarters.',
            do: [{draw: [{seg: [[0, 2], [6, 2]], color: 'muted', dashed: true}, {seg: [[0, 4], [6, 4]], color: 'muted', dashed: true},
              {rect: [[0, 2], 4.5, 4], id: 'both', color: 'pink', fill: true}, {label: [-0.15, 4], text: '$\\dfrac{2}{3}$', anchor: 'w', color: 'pink'}]}]},
          {say: 'The overlap is six of the twelve small pieces. Two times three over three times four is six twelfths, which is one half.',
            do: [{highlight: 'both'}, {math: '= \\frac{2 \\times 3}{3 \\times 4} = \\frac{6}{12}', id: 'm'}, {math: '= \\frac{1}{2}', id: 'ans'}, {box: 'ans'}]},
          {say: 'So, to multiply fractions, multiply the tops, multiply the bottoms, then simplify.',
            do: [{text: 'Multiply the tops, multiply the bottoms, then simplify.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Dividing fractions',
        layout: 'figure',
        figure: {view: [-0.8, 9.8, -1.3, 2.3], equal: true},
        beats: [
          {say: 'A bottle holds two and a quarter litres. How many glasses, each holding three eighths of a litre, can it fill?',
            do: [{title: 'Dividing fractions'}, {text: 'How many $\\frac{3}{8}$ litre glasses can a $2\\frac{1}{4}$ litre bottle fill?'},
              {draw: bottle()}]},
          {say: 'First make the mixed number improper. Two litres are eight quarters, and one more quarter makes nine quarters.',
            do: [{draw: [1, 2, 3, 4, 5, 6, 7, 8].map(x => ({seg: [[x, 0], [x, 1.4]], color: 'muted', dashed: true}))}, {math: '2\\tfrac{1}{4} = \\tfrac{9}{4}', id: 'imp'}]},
          {say: 'Each glass is three eighths of a litre. Line them up along the bottle: exactly six glasses fit.',
            do: [{clear: 'figure', at: 0}, {draw: bottle(), at: 0}, {draw: [0, 1, 2, 3, 4, 5].map(i => ({rect: [[1.5 * i, 0], 1.5, 1.4], color: i % 2 ? 'green' : 'orange', fill: true, label: '$\\dfrac{3}{8}$'}))},
              {text: 'Six glasses of $\\frac{3}{8}$ litre fit exactly.'}]},
          {say: 'To divide by a fraction, flip it and multiply. Nine quarters times eight thirds is seventy two twelfths, which is six.',
            do: [{math: '\\tfrac{9}{4} \\div \\tfrac{3}{8} = \\tfrac{9}{4} \\times \\tfrac{8}{3} = \\tfrac{72}{12} = 6', id: 'calc'}, {box: 'calc'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.4, 8.4, -0.4, 7.0], equal: true},
        beats: [
          {say: 'Exam style. Maya spends a quarter of her money on a book, then two fifths of the remainder on lunch. What fraction is left?',
            do: [{title: 'Exam-style'}, {text: 'Maya spends $\\frac{1}{4}$ of her money on a book, then $\\frac{2}{5}$ of the rest on lunch. What fraction is left?', id: 'task'},
              {draw: [{rect: [[0, 0], 8, 6], color: 'white'}, {label: [4, 6.15], text: 'all of her money', anchor: 'n', color: 'muted'}]}]},
          {say: 'The book is one quarter, so three quarters of her money is left.',
            do: [{draw: [{seg: [[2, 0], [2, 6]], color: 'muted', dashed: true}, {seg: [[4, 0], [4, 6]], color: 'muted', dashed: true}, {seg: [[6, 0], [6, 6]], color: 'muted', dashed: true},
              {rect: [[0, 0], 2, 6], color: 'pink', fill: true, label: 'book'}]}, {math: '\\text{rest} = 1 - \\frac{1}{4} = \\frac{3}{4}', id: 'r'}]},
          {say: 'Lunch is two fifths of the remainder, not of the whole. Two fifths of three quarters is six twentieths.',
            do: [{draw: [1.2, 2.4, 3.6, 4.8].map(y => ({seg: [[0, y], [8, y]], color: 'muted', dashed: true}))},
              {draw: [{rect: [[2, 3.6], 6, 2.4], color: 'orange', fill: true}, {label: [5, 5.4], text: 'lunch', color: 'orange'}]},{math: '\\text{lunch} = \\frac{2}{5} \\times \\frac{3}{4} = \\frac{6}{20}', id: 'l'}]},
          {say: 'That leaves fifteen twentieths minus six twentieths: nine twentieths of her money. Count them: nine of the twenty pieces.',
            do: [{draw: {rect: [[2, 0], 6, 3.6], id: 'left', color: 'green', fill: true, label: 'left'}}, {math: '\\text{left} = \\frac{15}{20} - \\frac{6}{20} = \\frac{9}{20}', id: 'ans'}, {box: 'ans'}, {fade: 'task', at: 0}]},
          {say: 'Watch out: taking two fifths of the whole instead of the rest would leave seven twentieths, which is wrong. Always ask: a fraction of what?',
            do: [{math: '1 - \\frac{1}{4} - \\frac{2}{5} = \\frac{7}{20}', id: 'w', note: 'wrong: $\\frac{2}{5}$ of the **rest**'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.5, 10.5, -0.5, 10.5], equal: true},
        beats: [
          {say: 'To recap. Equivalent fractions: do the same to the top and the bottom. Per cent means out of a hundred. To compare, change them all into decimals.',
            do: [{title: 'Recap'}, {list: ['$\\frac{3}{4} = \\frac{6}{8}$: same on top **and** bottom', 'Per cent means out of $100$: $\\frac{3}{4} = 75\\%$', 'To compare, change to decimals']},
              {at: 0.35, draw: [{poly: gridLines(10, 10, true), open: true, color: 'muted'}, {poly: gridLines(10, 10, false), open: true, color: 'muted'},
                {poly: [[5, 0], [5, 10], [5, 5], [0, 5], [10, 5]], open: true, color: 'white'}, {rect: [[0, 0], 10, 10], color: 'white'},
                {rect: [[0, 0], 10, 5], color: 'blue', fill: true}, {rect: [[0, 5], 5, 5], color: 'blue', fill: true}]}]},
          {say: 'Add and subtract with a common denominator. To multiply, multiply the tops and the bottoms. To divide, flip the second fraction and multiply.',
            do: [{list: ['Add or subtract: common denominator','Multiply: tops together, bottoms together', 'Divide: flip the second, then multiply']}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
