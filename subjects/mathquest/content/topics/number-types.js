// Types of number (0580/0607 C1.1): natural numbers, integers, primes, squares, cubes (0607: triangle numbers),
// factors, multiples, rational/irrational, reciprocals, numbers in words; prime products, HCF, LCM. Powers and
// roots are left to `powers` (C1.3), set notation to `sets` (C1.2); recurring decimals → fractions is Extended.
import {tex, plain, gcd, lcm, primeFactors, factors} from '../../js/gen.js';

// --- Number helpers ---
const isPrime = n => n > 1 && primeFactors(n).length === 1;
const isSquare = n => Number.isInteger(Math.sqrt(n));
const cubeRoot = n => Math.round(Math.cbrt(n));
const isCube = n => cubeRoot(n) ** 3 === n;
/** Prime powers [[p, k], …]: 360 → [[2, 3], [3, 2], [5, 1]]. */
function powers(n) {
  const out = [];
  for (const p of primeFactors(n)) {
    const last = out[out.length - 1];
    if (last && last[0] === p) last[1]++;
    else out.push([p, 1]);
  }
  return out;
}
const pp = (p, k) => (k > 1 ? `${p}^{${k}}` : `${p}`);
// 360 in TeX: pf → 2^{3} × 3^{2} × 5, pfLong → 2 × 2 × 2 × 3 × 3 × 5, pfValues → 8 × 9 × 5 (a check line).
const pf = n => powers(n).map(([p, k]) => pp(p, k)).join(' \\times ');
const pfLong = n => primeFactors(n).join(' \\times ');
const pfValues = n => powers(n).map(([p, k]) => p ** k).join(' \\times ');
const expOf = (n, p) => primeFactors(n).filter(q => q === p).length;
/** Shared primes at their lower powers (HCF) or all primes at their higher powers (LCM), in TeX. */
function combine(a, b, high) {
  const ps = [...new Set([...primeFactors(a), ...primeFactors(b)])].sort((x, y) => x - y);
  return ps.map(p => [p, high ? Math.max(expOf(a, p), expOf(b, p)) : Math.min(expOf(a, p), expOf(b, p))])
    .filter(([, k]) => k > 0).map(([p, k]) => pp(p, k)).join(' \\times ');
}
/** "x = y" only when the two sides differ: 2^{2} \times 3 = 12, but just 6 for a single prime. */
const eqVal = (texStr, v) => (texStr === String(v) ? `${v}` : `${texStr} = ${tex.num(v)}`);
const perms = a => (a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])));

/** Text answer for a prime product: index form or every prime written out, any order and times sign, "n =" optional. */
function primeAnswer(n) {
  const groups = powers(n);
  const accept = new Set([groups.map(([p, k]) => (k > 1 ? `${p}^${k}` : `${p}`)).join(' x ')]);
  for (const order of perms(groups)) {
    for (const sep of ['x', '×', '*', '·', '.']) {
      const index = order.map(([p, k]) => (k > 1 ? `${p}^${k}` : `${p}`)).join(sep);
      const long = order.flatMap(([p, k]) => Array(k).fill(p)).join(sep);
      for (const s of [index, long]) { accept.add(s); accept.add(`${n}=${s}`); }
    }
  }
  return {type: 'text', accept: [...accept]};
}

// Numbers in words, British style: "ten thousand and seven".
const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
  'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const under100 = n => (n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? `-${ONES[n % 10]}` : ''));
const under1000 = n => [Math.floor(n / 100) ? `${ONES[Math.floor(n / 100)]} hundred` : '', n % 100 ? under100(n % 100) : '']
  .filter(Boolean).join(' and ');
const GROUPS = [[1e9, 'billion'], [1e6, 'million'], [1e3, 'thousand'], [1, '']];
/** The parts of n by place-value group: [{k, size, words}] for each non-zero group. */
const wordParts = n => GROUPS.map(([g, name]) => ({k: Math.floor(n / g) % 1000, size: g, name}))
  .filter(p => p.k).map(p => ({...p, words: p.name ? `${under1000(p.k)} ${p.name}` : under1000(p.k)}));
function inWords(n) {
  const parts = wordParts(n);
  return parts.map((p, i) => (i === 0 ? '' : p.size === 1 && p.k < 100 ? ' and ' : ', ') + p.words).join('');
}

// --- Figure helpers (video and practice cards) ---
const r2 = x => Math.round(x * 100) / 100;
/** A rows × cols block of dots, top-left dot at (x, y), spacing s. */
function dots(x, y, rows, cols, color, s = 0.6) {
  const out = [];
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) out.push({point: [r2(x + j * s), r2(y - i * s)], color});
  return out;
}
// Factor-tree pieces: a number, a ring round a prime, a branch trimmed clear of the numbers.
const num = (v, at, color = 'white') => ({label: at, text: `$${v}$`, color});
const ring = at => ({circle: [at, 0.36], color: 'yellow'});
function twig(a, b, gap = 0.4) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  return {seg: [[r2(a[0] + ux * gap), r2(a[1] + uy * gap)], [r2(b[0] - ux * gap), r2(b[1] - uy * gap)]], color: 'muted'};
}
/** Split the node at `at` into [v1 at p1] and [v2 at p2]; `rings` also rings the children that are prime. */
const branch = (at, [v1, p1], [v2, p2], rings = false) => [twig(at, p1), twig(at, p2), num(v1, p1), num(v2, p2),
  ...(rings ? [[v1, p1], [v2, p2]].filter(([v]) => isPrime(v)).map(([, p]) => ring(p)) : [])];

// Venn diagram: circles of radius 2.2, centres 2.2 apart.
const VA = [2.9, 3.4], VB = [5.1, 3.4], VR = 2.2;
const vennCircles = (a, b) => [{circle: [VA, VR], color: 'blue', fill: true}, {circle: [VB, VR], color: 'green', fill: true},
  {label: [0.85, 5.75], text: a, color: 'blue'}, {label: [7.15, 5.75], text: b, color: 'green'}];
/** Primes in one column (x = 1.75 left only, 4 shared, 6.25 right only). */
const vennColumn = (list, x, color = 'white') => list.map((p, i) => ({label: [x, r2(VA[1] + ((list.length - 1) / 2 - i) * 0.95)], text: `$${p}$`, color}));
/** The overlap of the two circles as a polygon. */
function lens(n = 10) {
  const h = Math.sqrt(VR * VR - ((VB[0] - VA[0]) / 2) ** 2), t = Math.atan2(h, (VB[0] - VA[0]) / 2), pts = [];
  for (let i = 0; i <= n; i++) { const a = -t + (2 * t * i) / n; pts.push([r2(VA[0] + VR * Math.cos(a)), r2(VA[1] + VR * Math.sin(a))]); }
  for (let i = 1; i < n; i++) { const a = Math.PI - t + (2 * t * i) / n; pts.push([r2(VB[0] + VR * Math.cos(a)), r2(VB[1] + VR * Math.sin(a))]); }
  return pts;
}
const vennFigure = (a, b, left, both, right) => ({view: [0.2, 7.8, 0.8, 6.3], equal: true, items: [
  ...vennCircles(a, b), ...vennColumn(left, 1.75), ...vennColumn(both, 4), ...vennColumn(right, 6.25)]});

// --- Contexts for g-context ---
const LCM_CONTEXTS = [
  {unit: 's', range: [6, 40], text: (a, b) => `A red light flashes every $${a}$ seconds and a green light every $${b}$ seconds. They have just flashed together. After how many seconds will they next flash together?`,
    end: L => `They next flash together after $${L}$ seconds.`},
  {unit: 'min', range: [8, 45], text: (a, b) => `Bus A leaves a station every $${a}$ minutes and bus B leaves every $${b}$ minutes. Both buses leave at 07:00. How many minutes after 07:00 do they next leave at the same time?`,
    end: L => `They next leave together $${L}$ minutes after 07:00.`},
  {unit: 's', range: [30, 90], text: (a, b) => `Ana and Ben start together from the start line of a track. Ana runs a lap every $${a}$ seconds and Ben every $${b}$ seconds. After how many seconds are they next at the start line together?`,
    end: L => `They are next at the start line together after $${L}$ seconds.`},
  {unit: '', range: [4, 30], text: (a, b) => `Cups are sold in packs of $${a}$ and plates are sold in packs of $${b}$. Mia wants to buy exactly the same number of cups as plates. What is the smallest number of cups she can buy?`,
    end: (L, a, b) => `She buys $${L}$ cups ($${L / a}$ packs) and $${L}$ plates ($${L / b}$ packs).`}
];
const HCF_CONTEXTS = [
  {unit: 'cm', ask: 'length', text: (a, b) => `Two ribbons are $${a}$ cm and $${b}$ cm long. Both are cut into equal pieces, with nothing left over. Find the greatest possible length of each piece.`,
    end: h => `Each piece is $${h}$ cm long.`},
  {unit: 'cm', ask: 'length', text: (a, b) => `A rectangular floor measures $${a}$ cm by $${b}$ cm. It is covered exactly with identical square tiles, and no tile is cut. Find the side length of the largest tile that can be used.`,
    end: h => `The largest tile is $${h}$ cm by $${h}$ cm.`},
  {unit: '', ask: 'length', text: (a, b) => `Mr Tan has $${a}$ pencils and $${b}$ rubbers. He puts them all into identical packs, so every pack has the same number of pencils and the same number of rubbers, with none left over. What is the largest number of packs he can make?`,
    end: (h, a, b) => `He can make $${h}$ packs, each with $${a / h}$ pencils and $${b / h}$ rubbers.`},
  {unit: '', ask: 'count', text: (a, b) => `Two pieces of rope are $${a}$ m and $${b}$ m long. Both are cut into shorter pieces, all the same length, with nothing left over. The pieces are as long as possible. How many pieces are there altogether?`,
    end: (h, a, b) => `Each piece is $${h}$ m long: $${a} \\div ${h} = ${a / h}$ and $${b} \\div ${h} = ${b / h}$, so there are $${a / h + b / h}$ pieces altogether.`}
];

/** a < b in [lo, hi] sharing a factor ≥ minG, neither dividing the other, LCM ≤ maxL. */
function pairWithCommonFactor(r, lo, hi, minG, maxL) {
  for (let t = 0; t < 400; t++) {
    const g = r.int(minG, Math.max(minG, Math.floor(hi / 3)));
    const p = r.int(1, Math.floor(hi / g)), q = r.int(1, Math.floor(hi / g));
    if (p === q || p === 1 || q === 1 || gcd(p, q) !== 1) continue;
    const a = g * Math.min(p, q), b = g * Math.max(p, q);
    if (a < lo || b > hi || lcm(a, b) > maxL) continue;
    return [a, b];
  }
  return [lo % 2 ? lo + 1 : lo, (lo % 2 ? lo + 1 : lo) * 3 / 2];
}

export default {
  id: 'number-types',
  title: 'Types of number and prime factors',
  unit: 'number',
  tier: 'core',
  requires: [],
  syllabus: {'0580': ['C1.1', 'E1.1'], '0607': ['C1.1', 'E1.1']},
  summary: 'Classify numbers, write a number as a product of its prime factors, and use the primes to find the HCF and LCM.',

  learn: {
    intro: 'Prime numbers are the building blocks of every whole number. Once you can break a number into its primes, questions like "when will two buses next leave together?" or "what is the biggest tile that fits exactly?" take just a few lines.',
    sections: [
      {
        title: 'Families of numbers',
        body: [
          '**Natural numbers** are the counting numbers $1, 2, 3, \\ldots$ (the International syllabus includes $0$ too). **Integers** are the whole numbers: positive, zero and negative, $\\ldots, -2, -1, 0, 1, 2, \\ldots$',
          'A **rational** number can be written as a fraction $\\frac{a}{b}$ of two integers (with $b \\neq 0$). Every integer is rational, because $-6 = \\frac{-6}{1}$; so is every decimal that ends, like $0.375 = \\frac{3}{8}$, or repeats, like $0.333\\ldots = \\frac{1}{3}$.',
          'An **irrational** number cannot be written as a fraction: its decimal goes on for ever without repeating. $\\pi = 3.14159\\ldots$ and $\\sqrt{2} = 1.41421\\ldots$ are irrational. The square root of a whole number is irrational unless the number is a square: $\\sqrt{7}$ is irrational, but $\\sqrt{49} = 7$ is rational.',
          'The **reciprocal** of a number is $1$ divided by it, so a number times its reciprocal is always $1$. The reciprocal of $5$ is $\\frac{1}{5}$, and the reciprocal of $\\frac{2}{3}$ is $\\frac{3}{2}$: turn the fraction upside down and keep its sign. $0$ has no reciprocal.'
        ],
        formula: 'x \\times \\frac{1}{x} = 1',
        tip: 'Read big numbers in groups of three digits from the right: $6\\,000\\,000\\,000$ is six billion, $3\\,040\\,500$ is three million, forty thousand, five hundred, and $10\\,007$ is ten thousand and seven. An empty place needs a zero.'
      },
      {
        title: 'Factors, multiples, primes, squares and cubes',
        body: [
          'A **factor** of a number divides into it exactly; a **multiple** is in its times table. The factors of $12$ are $1, 2, 3, 4, 6, 12$, and the multiples of $12$ are $12, 24, 36, \\ldots$ Find factors in pairs: $1 \\times 12$, $2 \\times 6$, $3 \\times 4$. Each way of arranging $12$ dots in a rectangle is a factor pair.',
          'A **prime number** has exactly two factors: $1$ and itself. The primes start $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, \\ldots$ Seven dots only make one rectangle, a single row, so $7$ is prime. $1$ is **not** prime, because it has only one factor, and $2$ is the only even prime.',
          '**Square numbers** come from multiplying a whole number by itself: $1, 4, 9, 16, 25, \\ldots$ (nine dots make a $3$ by $3$ square). **Cube numbers** multiply it three times: $1, 8, 27, 64, 125, \\ldots$ ($2 \\times 2 \\times 2 = 8$). **Triangle numbers** (International syllabus), $1, 3, 6, 10, 15, \\ldots$, add one more each time: $1$, $1 + 2$, $1 + 2 + 3$, …'
        ],
        tip: 'To test whether a number is prime, try dividing it by the primes $2, 3, 5, 7, \\ldots$ until the prime squared is bigger than the number. $91$ looks prime, but $91 = 7 \\times 13$.'
      },
      {
        title: 'Writing a number as a product of primes',
        body: [
          'Every whole number bigger than $1$ is prime or a product of primes in exactly one way (apart from the order): its **prime factorisation**.',
          'A **factor tree** finds it. Split the number into any two factors, then keep splitting until every branch ends in a prime, and ring the primes. For $72$: $72 = 8 \\times 9$, then $8 = 2 \\times 4 = 2 \\times 2 \\times 2$ and $9 = 3 \\times 3$. Starting with $2 \\times 36$ gives the same primes.',
          'Or divide again and again by the smallest prime that goes in: $72 \\div 2 = 36$, $36 \\div 2 = 18$, $18 \\div 2 = 9$, $9 \\div 3 = 3$, $3 \\div 3 = 1$. Either way, collect the primes in order and use indices for repeats: $72 = 2 \\times 2 \\times 2 \\times 3 \\times 3 = 2^3 \\times 3^2$.'
        ],
        formula: '72 = 2^3 \\times 3^2',
        tip: 'Check by multiplying back ($2^3 \\times 3^2 = 8 \\times 9 = 72$), and check that every number in your answer is prime: $2^2 \\times 21$ is not finished, because $21 = 3 \\times 7$.'
      },
      {
        title: 'Highest common factor and lowest common multiple',
        body: [
          'The **highest common factor** (HCF) of two numbers is the biggest number that divides into both. The **lowest common multiple** (LCM) is the smallest number that both divide into. For $12$ and $18$, the HCF is $6$ and the LCM is $36$.',
          'For bigger numbers, use the primes. $18 = 2 \\times 3 \\times 3$ and $24 = 2 \\times 2 \\times 2 \\times 3$. In a Venn diagram, the shared primes (a $2$ and a $3$) go in the overlap and the rest outside it. The HCF is the product of the overlap, $2 \\times 3 = 6$; the LCM is the product of every prime in the diagram, $3 \\times 2 \\times 3 \\times 2 \\times 2 = 72$.',
          'With indices, $18 = 2 \\times 3^2$ and $24 = 2^3 \\times 3$. The HCF takes each shared prime to its **lowest** power: $2 \\times 3 = 6$. The LCM takes every prime to its **highest** power: $2^3 \\times 3^2 = 72$. A useful check: $\\text{HCF} \\times \\text{LCM} = 6 \\times 72 = 432 = 18 \\times 24$.'
        ],
        formula: '\\text{HCF} \\times \\text{LCM} = a \\times b',
        tip: 'Sense check: the HCF is never bigger than the smaller number, and the LCM is never smaller than the larger one. In a word problem, "together again" or "the same number of each" means LCM; "the largest equal pieces or groups" means HCF.'
      }
    ],
    keyFacts: [
      {label: 'Prime number', tex: '\\text{exactly two factors: } 1 \\text{ and itself}'},
      {label: 'Rational number', tex: '\\dfrac{a}{b}, \\text{ where } a \\text{ and } b \\text{ are integers and } b \\neq 0'},
      {label: 'Reciprocal', tex: '\\text{reciprocal of } x = \\dfrac{1}{x}, \\qquad x \\times \\dfrac{1}{x} = 1'},
      {label: 'HCF from prime factors', tex: '\\text{shared primes, each to its lowest power}'},
      {label: 'LCM from prime factors', tex: '\\text{every prime, each to its highest power}'},
      {label: 'HCF and LCM of two numbers', tex: '\\text{HCF} \\times \\text{LCM} = a \\times b'}
    ]
  },

  examples: [
    {
      title: 'Sorting numbers into types',
      level: 1,
      question: 'Here is a list of numbers. $$-3, \\quad 0.6, \\quad \\sqrt{16}, \\quad \\sqrt{20}, \\quad \\tfrac{2}{7}, \\quad \\pi, \\quad 17$$ From the list, write down (a) the integers, (b) the irrational numbers, (c) the prime number.',
      steps: [
        {text: 'Simplify anything you can first. $16$ is a square number, so its square root is a whole number.', tex: '\\sqrt{16} = 4'},
        {text: '(a) Integers are whole numbers, and negative whole numbers count.', tex: '\\text{integers: } -3, \\quad \\sqrt{16}, \\quad 17'},
        {text: '(b) $20$ is not a square number, so $\\sqrt{20} = 4.472\\ldots$ never ends or repeats, and $\\pi$ is irrational too. $0.6 = \\frac{3}{5}$ and $\\frac{2}{7}$ are fractions, so they are rational.', tex: '\\text{irrational: } \\sqrt{20}, \\quad \\pi'},
        {text: '(c) $17$ has exactly two factors, $1$ and $17$. $\\sqrt{16} = 4 = 2 \\times 2$ is not prime, and primes are never negative.', tex: '\\text{prime: } 17'}
      ],
      answer: '(a) $-3$, $\\sqrt{16}$ and $17$ (b) $\\sqrt{20}$ and $\\pi$ (c) $17$'
    },
    {
      title: 'HCF and LCM from prime factors',
      level: 2,
      question: 'Find (a) the highest common factor and (b) the lowest common multiple of $60$ and $72$.',
      steps: [
        {text: 'Write each number as a product of primes, by a factor tree or by dividing by $2$, $3$, $5$, … in turn.', tex: '60 = 2^2 \\times 3 \\times 5, \\qquad 72 = 2^3 \\times 3^2'},
        {text: '(a) The HCF must divide both, so it can only use primes they **share**, and only as many as each has: $2^2$ (not $2^3$, since $60$ has only two $2$s) and $3$. The $5$ is not shared.', tex: '\\text{HCF} = 2^2 \\times 3 = 12'},
        {text: '(b) The LCM must contain all of $60$ and all of $72$, so it takes **every** prime at its highest power: $2^3$, $3^2$ and $5$.', tex: '\\text{LCM} = 2^3 \\times 3^2 \\times 5 = 8 \\times 9 \\times 5 = 360'},
        {text: 'Check: the HCF times the LCM should equal the two numbers multiplied together.', tex: '12 \\times 360 = 4320 = 60 \\times 72 \\quad \\checkmark'}
      ],
      answer: '(a) $12$ (b) $360$'
    },
    {
      title: 'Exam-style: buses leaving together',
      level: 3,
      question: 'Buses to the airport leave a bus station every $40$ minutes. Buses to the city centre leave every $18$ minutes. One bus of each kind leaves at 06:00. At what time do two buses next leave together?',
      steps: [
        {text: 'The airport buses leave at multiples of $40$ minutes after 06:00, and the city buses at multiples of $18$. Leaving together means a common multiple; the **next** time is the lowest one.', tex: '\\text{we need the LCM of } 40 \\text{ and } 18'},
        {text: 'Write both numbers as products of primes.', tex: '40 = 2^3 \\times 5, \\qquad 18 = 2 \\times 3^2'},
        {text: 'For the LCM, take every prime at its highest power: $2^3$, $3^2$ and $5$.', tex: '\\text{LCM} = 2^3 \\times 3^2 \\times 5 = 8 \\times 9 \\times 5 = 360'},
        {text: 'The answer is a time, so change $360$ minutes into hours.', tex: '360 \\div 60 = 6 \\text{ hours}'},
        {text: 'Six hours after 06:00 is 12:00. Check: $360 \\div 40 = 9$ and $360 \\div 18 = 20$ are whole numbers, so both kinds of bus really do leave then.', tex: '06{:}00 + 6\\text{ h} = 12{:}00'}
      ],
      answer: 'Two buses next leave together at 12:00 (midday), $360$ minutes later.'
    }
  ],

  mistakes: [
    {
      wrong: 'Calling $1$ a prime number, or thinking every odd number is prime ($9$, $27$, $51$).',
      right: 'A prime has exactly two factors. $1$ has only one, and $51 = 3 \\times 17$ has four. The first primes are $2, 3, 5, 7, 11$.',
      why: 'Test the definition, do not go by looks: if $1$ were prime, $6 = 2 \\times 3 = 1 \\times 2 \\times 3$ would have two different prime factorisations. And an odd number can still have odd factors, as $9 = 3 \\times 3$ does.'
    },
    {
      wrong: 'Mixing up HCF and LCM, or always multiplying: "the HCF of $12$ and $18$ is $36$" or "the LCM is $12 \\times 18 = 216$".',
      right: 'For $12$ and $18$: HCF $= 6$ (the biggest number that divides both) and LCM $= 36$ (the smallest number both divide into).',
      why: 'A factor divides into the number, so the HCF can never be bigger than the smaller number. Multiplying the numbers always gives a common multiple, but it is only the lowest one when they share no prime factors.'
    },
    {
      wrong: 'Stopping a factor tree too early: $84 = 2 \\times 42$ or $84 = 2^2 \\times 21$.',
      right: 'Keep splitting until every branch is prime: $21 = 3 \\times 7$, so $84 = 2^2 \\times 3 \\times 7$.',
      why: '$42$ and $21$ are not prime, so the answer is not yet a product of **prime** factors. Check each number in your answer: does it have exactly two factors?'
    }
  ],

  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Write down all the factors of $28$.',
      answer: {type: 'set', values: [1, 2, 4, 7, 14, 28], var: null},
      hint: 'Find them in pairs that multiply to $28$, starting with $1 \\times 28$.',
      solution: ['Factor pairs: $1 \\times 28$, $2 \\times 14$, $4 \\times 7$. ($3$, $5$ and $6$ do not divide $28$ exactly.)', 'The factors of $28$ are $1, 2, 4, 7, 14, 28$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Which of these numbers is irrational?',
      answer: {type: 'mcq', choices: ['$\\sqrt{7}$', '$\\sqrt{49}$', '$-6$', '$0.375$'], correct: 0,
        why: {1: '$\\sqrt{49} = 7$, a whole number, so it is rational. A square root is only irrational when the number is not a square.',
          2: 'Negative integers are rational: $-6 = \\frac{-6}{1}$.',
          3: 'A decimal that ends is rational: $0.375 = \\frac{375}{1000} = \\frac{3}{8}$.'}},
      hint: 'A rational number can be written as a fraction of two integers. Which one can never be?',
      solution: ['$\\sqrt{49} = 7 = \\frac{7}{1}$, $\\; -6 = \\frac{-6}{1}$ and $0.375 = \\frac{3}{8}$ are all rational.', '$7$ is not a square number, so $\\sqrt{7} = 2.6457\\ldots$ never ends or repeats: it is irrational.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Between $100$ and $130$ there is one square number and one cube number. Write down both of them.',
      answer: {type: 'set', values: [121, 125], var: null},
      hint: 'Work out $10^2, 11^2, 12^2$ and $4^3, 5^3, 6^3$.',
      solution: ['Squares: $10^2 = 100$ (not between), $11^2 = 121$, $12^2 = 144$ (too big).', 'Cubes: $4^3 = 64$, $5^3 = 5 \\times 5 \\times 5 = 125$, $6^3 = 216$.', 'The square number is $121$ and the cube number is $125$.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'Write the number ten thousand and seven in figures.',
      answer: {type: 'number', value: 10007, exact: true},
      hint: 'Ten thousand has four zeros. The seven goes in the ones place, so the places in between are zeros.',
      solution: ['Ten thousand $= 10\\,000$, and seven $= 7$.', '$10\\,000 + 7 = 10\\,007$']
    },
    {
      id: 'q8', level: 1, calc: false,
      prompt: 'Which of these is a prime number?',
      answer: {type: 'mcq', choices: ['$31$', '$1$', '$51$', '$91$'], correct: 0,
        why: {1: '$1$ has only one factor. A prime needs exactly two: $1$ and itself.',
          2: '$51 = 3 \\times 17$. Its digits add up to $6$, which is a sign that $3$ divides it.',
          3: '$91 = 7 \\times 13$. Odd numbers are not automatically prime.'}},
      hint: 'A prime has exactly two factors. Try dividing each number by $2$, $3$, $5$ and $7$.',
      solution: ['$1$ has one factor, $51 = 3 \\times 17$ and $91 = 7 \\times 13$.', '$31$ is not divisible by $2$, $3$ or $5$ (and $6^2 = 36 > 31$, so there is nothing else to try): $31$ is prime.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Write $180$ as a product of its prime factors.',
      answer: primeAnswer(180),
      hint: 'Start a factor tree with any pair, such as $10 \\times 18$, and keep splitting until every branch is prime. Use indices for repeated primes.',
      solution: ['$180 = 10 \\times 18$, with $10 = 2 \\times 5$ and $18 = 2 \\times 3 \\times 3$.', 'So $180 = 2 \\times 2 \\times 3 \\times 3 \\times 5 = 2^2 \\times 3^2 \\times 5$.', 'Check: $4 \\times 9 \\times 5 = 180$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Which of these is $84$ written as a product of its prime factors?',
      answer: {type: 'mcq', choices: ['$2^2 \\times 3 \\times 7$', '$2 \\times 3^2 \\times 7$', '$2^2 \\times 21$', '$4 \\times 3 \\times 7$'], correct: 0,
        why: {1: '$2 \\times 3^2 \\times 7 = 126$, not $84$. Multiply back to check.',
          2: 'This does equal $84$, but $21 = 3 \\times 7$ is not prime, so the tree is not finished.',
          3: 'This equals $84$, but $4$ is not prime: write it as $2^2$.'}},
      hint: 'Every number in the answer must be prime, and the product must still be $84$.',
      solution: ['$84 = 2 \\times 42 = 2 \\times 2 \\times 21 = 2 \\times 2 \\times 3 \\times 7$', 'So $84 = 2^2 \\times 3 \\times 7$. Check: $4 \\times 3 \\times 7 = 84$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Find the highest common factor (HCF) of $36$ and $54$.',
      answer: {type: 'number', value: 18},
      hint: 'Write each number as a product of primes, then multiply the primes they share.',
      solution: ['$36 = 2^2 \\times 3^2$ and $54 = 2 \\times 3^3$', 'Shared primes at their lowest powers: $2$ and $3^2$.', 'HCF $= 2 \\times 3^2 = 18$']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Find the lowest common multiple (LCM) of $15$ and $18$.',
      answer: {type: 'number', value: 90},
      hint: 'Write each number as a product of primes. The LCM must contain all the primes of both numbers.',
      solution: ['$15 = 3 \\times 5$ and $18 = 2 \\times 3^2$', 'Every prime at its highest power: $2$, $3^2$ and $5$.', 'LCM $= 2 \\times 3^2 \\times 5 = 90$']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: '$600 = 2^3 \\times 3 \\times 5^n$. Find the value of $n$.',
      answer: {type: 'number', value: 2},
      hint: 'Divide $600$ by $2^3 \\times 3$. What power of $5$ is left?',
      solution: ['$2^3 \\times 3 = 24$', '$600 \\div 24 = 25 = 5^2$', 'So $n = 2$.']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: 'Write down the reciprocal of $-1\\frac{3}{4}$. Give your answer as a fraction.',
      answer: {type: 'number', value: -4 / 7, exact: '-4/7'},
      hint: 'Write the mixed number as an improper fraction first. A reciprocal keeps the sign.',
      solution: ['$-1\\frac{3}{4} = -\\frac{7}{4}$', 'Turn it upside down and keep the sign: the reciprocal is $-\\frac{4}{7}$.', 'Check: $-\\frac{7}{4} \\times \\left(-\\frac{4}{7}\\right) = 1$']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'A red light flashes every $18$ seconds and a blue light flashes every $28$ seconds. They flash together at 9 pm. After how many seconds will they next flash together?',
      answer: {type: 'number', value: 252, unit: 's'},
      hint: 'They flash together at times that are multiples of both $18$ and $28$. Which multiple comes first?',
      solution: ['We need the lowest common multiple of $18$ and $28$.', '$18 = 2 \\times 3^2$ and $28 = 2^2 \\times 7$', 'LCM $= 2^2 \\times 3^2 \\times 7 = 4 \\times 9 \\times 7 = 252$', 'They next flash together after $252$ seconds (4 minutes 12 seconds).']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Two pieces of rope are $60$ m and $84$ m long. Both are cut into shorter pieces, all the same length, with nothing left over. The pieces are as long as possible. How many pieces are there altogether?',
      answer: {type: 'number', value: 12},
      hint: 'The length of a piece must divide both $60$ and $84$ exactly, and it must be as big as possible. Find that length first.',
      solution: ['$60 = 2^2 \\times 3 \\times 5$ and $84 = 2^2 \\times 3 \\times 7$', 'HCF $= 2^2 \\times 3 = 12$, so each piece is $12$ m long.', '$60 \\div 12 = 5$ pieces and $84 \\div 12 = 7$ pieces.', '$5 + 7 = 12$ pieces altogether.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: '$180 = 2^2 \\times 3^2 \\times 5$. Find the smallest positive integer $k$ such that $180k$ is a square number.',
      answer: {type: 'number', value: 5},
      hint: 'In a square number, every prime appears to an even power. Which power here is odd?',
      solution: ['The powers of $2$ and $3$ are already even, but $5$ has power $1$, which is odd.', 'Multiplying by $5$ makes it $5^2$, so $k = 5$.', 'Check: $180 \\times 5 = 900 = 30^2$ $\\checkmark$']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'The highest common factor of two numbers is $6$ and their lowest common multiple is $72$. One of the numbers is $18$. Find the other number.',
      answer: {type: 'number', value: 24},
      hint: 'For any two numbers, the HCF times the LCM equals the two numbers multiplied together.',
      solution: ['$\\text{HCF} \\times \\text{LCM} = 6 \\times 72 = 432$', 'So $18 \\times (\\text{other number}) = 432$, and the other number is $432 \\div 18 = 24$.', 'Check: $18 = 2 \\times 3^2$ and $24 = 2^3 \\times 3$, so the HCF is $2 \\times 3 = 6$ and the LCM is $2^3 \\times 3^2 = 72$ $\\checkmark$']
    },
    {
      id: 'q19', level: 3, calc: false,
      prompt: 'The Venn diagram shows the prime factors of two numbers, $P$ and $Q$: $2$ and $5$ are in $P$ only, $2$ and $3$ are in both, and $3$ and $7$ are in $Q$ only. Find the lowest common multiple of $P$ and $Q$.',
      figure: vennFigure('$P$', '$Q$', [2, 5], [2, 3], [3, 7]),
      answer: {type: 'number', value: 1260},
      hint: 'The LCM must contain all of $P$ and all of $Q$. Which primes in the diagram does that use?',
      solution: ['The LCM multiplies every prime in the diagram, each used once.','$2 \\times 5 \\times 2 \\times 3 \\times 3 \\times 7 = 1260$', 'Check: $P = 2 \\times 5 \\times 2 \\times 3 = 60$ and $Q = 2 \\times 3 \\times 3 \\times 7 = 126$; $1260 = 60 \\times 21 = 126 \\times 10$ $\\checkmark$']
    }
  ],

  generators: [
    {
      // Pick the primes, squares, cubes, factors of N or multiples of k out of a list
      id: 'g-classify', level: 1,
      make(r) {
        const kind = r.pick(['prime', 'prime', 'square', 'cube', 'factor', 'multiple']);
        let c;   // good(list) explains the answers, bad(n) one non-answer
        if (kind === 'prime') {
          const no = r.pickN([9, 15, 21, 25, 27, 33, 35, 39, 45, 49, 51, 57], r.int(2, 3));
          c = {yes: r.pickN([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59], r.int(2, 3)), no: r.chance(0.5) ? [...no, 1] : no,
            test: isPrime, what: 'the prime numbers',
            hint: 'A prime has exactly two factors. Look for a small factor such as $2$, $3$, $5$ or $7$.',
            good: g => `Prime (only $1$ and ${g.length === 1 ? 'itself' : 'themselves'} as factors): ${g.map(n => `$${n}$`).join(', ')}.`,
            bad: n => (n === 1 ? '$1$ has only one factor' : `$${n} = ${primeFactors(n)[0]} \\times ${n / primeFactors(n)[0]}$`)};
        } else if (kind === 'square') {
          c = {yes: r.pickN([4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144], r.int(2, 3)), no: r.pickN([8, 12, 18, 20, 24, 27, 32, 40, 50, 60, 72, 90], r.int(3, 4)),
            test: isSquare, what: 'the square numbers',
            hint: 'Square numbers are $1 \\times 1$, $2 \\times 2$, $3 \\times 3$, … Is each number one of these?',
            good: g => `Square: ${g.map(n => `$${n} = ${Math.sqrt(n)}^2$`).join(', ')}.`,
            bad: n => { const s = Math.floor(Math.sqrt(n)); return `$${n}$ is between $${s}^2 = ${s * s}$ and $${s + 1}^2 = ${(s + 1) ** 2}$`; }};
        } else if (kind === 'cube') {
          c = {yes: r.pickN([8, 27, 64, 125, 216, 1000], r.int(1, 2)), no: r.pickN([4, 6, 9, 12, 16, 24, 36, 81, 100], r.int(3, 4)),
            test: isCube, what: 'the cube numbers',
            hint: 'Cube numbers are $1^3 = 1$, $2^3 = 8$, $3^3 = 27$, … Is each number one of these?',
            good: g => `Cube: ${g.map(n => `$${n} = ${cubeRoot(n)}^3$`).join(', ')}.`,
            bad: n => { const k = Math.floor(Math.cbrt(n + 0.5)); return `$${n}$ is between $${k}^3 = ${k ** 3}$ and $${k + 1}^3 = ${(k + 1) ** 3}$`; }};
        } else if (kind === 'factor') {
          const N = r.pick([24, 30, 36, 40, 42, 48, 56, 60, 72, 84, 90, 96]);
          const yes = r.pickN(factors(N).filter(f => f > 1 && f < N), r.int(2, 3)), non = [];
          for (let x = 4; x < N; x++) if (N % x) non.push(x);
          c = {yes, no: [...r.pickN(non, 2), 2 * N], test: n => N % n === 0, what: `the factors of $${N}$`,
            hint: `A factor of $${N}$ divides into $${N}$ exactly, so it can be no bigger than $${N}$ itself.`,
            good: g => `Factors of $${N}$: ${g.map(n => `$${N} \\div ${n} = ${N / n}$`).join(', ')}.`,
            bad: n => (n > N ? `$${n}$ is a multiple of $${N}$, not a factor` : `$${N} \\div ${n}$ is not a whole number`)};
        } else {
          const k = r.pick([3, 4, 6, 7, 8, 9, 12]), non = [];
          for (let x = k + 1; x < 10 * k; x++) if (x % k) non.push(x);
          c = {yes: r.pickN([2, 3, 4, 5, 6, 7, 8, 9, 11].map(m => m * k), r.int(2, 3)), no: [...r.pickN(non, 2), r.pick(factors(k).filter(f => f < k))],
            test: n => n % k === 0, what: `the multiples of $${k}$`,
            hint: `A multiple of $${k}$ is in the $${k}$ times table: $${k} \\times 1$, $${k} \\times 2$, $${k} \\times 3$, …`,
            good: g => `Multiples of $${k}$: ${g.map(n => `$${n} = ${k} \\times ${n / k}$`).join(', ')}.`,
            bad: n => (k % n === 0 ? `$${n}$ is a factor of $${k}$, not a multiple` : `$${n} \\div ${k}$ is not a whole number`)};
        }
        const list = [...new Set([...c.yes, ...c.no])].sort((a, b) => a - b);
        const good = list.filter(c.test), bad = list.filter(n => !c.test(n));
        return {
          level: 1, calc: false,
          prompt: r.pick([`From the list below, write down ${c.what}. $$${list.join(', \\quad ')}$$`,
            `Here is a list of numbers. $$${list.join(', \\quad ')}$$ Write down ${c.what} in the list.`]),
          answer: {type: 'set', values: good, var: null},
          hint: c.hint,
          solution: [c.good(good), `The others: ${bad.map(c.bad).join('; ')}.`,
            good.length === 1 ? `So the only one in the list is $${good[0]}$.` : `So ${c.what} in the list are $${good.join(', ')}$.`]
        };
      }
    },
    {
      // List all the factors of n, in pairs
      id: 'g-factors', level: 1,
      make(r) {
        const n = r.pick([18, 20, 24, 28, 30, 32, 36, 40, 42, 44, 45, 48, 50, 52, 54, 56, 60, 63, 64, 66, 70, 72, 75, 80, 81, 84, 90, 96, 98, 100]);
        const fs = factors(n), pairs = fs.filter(f => f * f <= n);
        const s = Math.sqrt(n);
        return {
          level: 1, calc: false,
          prompt: r.pick([`Write down all the factors of $${n}$.`, `List all the factors of $${n}$.`, `Find every factor of $${n}$.`]),
          answer: {type: 'set', values: fs, var: null},
          hint: `Work in pairs that multiply to $${n}$: start with $1 \\times ${n}$, then try $2$, $3$, $4$, … until the pairs meet in the middle.`,
          solution: [`Factor pairs: ${pairs.map(f => `$${f} \\times ${n / f}$`).join(', ')}.`,
            ...(Number.isInteger(s) ? [`$${s} \\times ${s}$ gives only one factor, $${s}$, because ${n} is a square number.`] : []),
            `The factors of $${n}$ are $${fs.join(', ')}$.`]
        };
      }
    },
    {
      // Reciprocal of an integer, a fraction, a mixed number or a decimal
      id: 'g-reciprocal', level: 1,
      make(r) {
        const kind = r.pick(['int', 'frac', 'frac', 'mixed', 'dec']);
        const neg = r.chance(0.25);
        const sg = neg ? '-' : '', s = neg ? -1 : 1;
        let shown, p, q, lines;   // the number is p/q (q > 0); the reciprocal is q/p
        if (kind === 'int') {
          p = s * r.int(2, 12); q = 1;
          shown = tex.num(p);
          lines = [`The reciprocal of $${shown}$ is $1 \\div ${neg ? `(${shown})` : shown} = ${tex.frac(1, p)}$.`];
        } else if (kind === 'frac') {
          q = r.int(3, 9);
          let a = r.int(2, q - 1);
          while (gcd(a, q) !== 1) a--;
          p = s * a;
          shown = tex.frac(p, q);
          lines = [`Turn the fraction upside down${neg ? ' and keep the minus sign' : ''}: the reciprocal of $${shown}$ is $${tex.frac(q, p)}$.`];
        } else if (kind === 'mixed') {
          const w = r.int(1, 3), b = r.int(2, 7);
          let a = r.int(1, b - 1);
          while (gcd(a, b) !== 1) a--;
          q = b; p = s * (w * b + a);
          shown = `${sg}${w}\\frac{${a}}{${b}}`;
          lines = [`First write it as an improper fraction: $${shown} = ${tex.frac(p, q)}$.`,
            `Turn it upside down${neg ? ' and keep the minus sign' : ''}: the reciprocal is $${tex.frac(q, p)}$.`];
        } else {
          [p, q] = r.pick([[1, 2], [1, 4], [1, 5], [2, 5], [1, 8], [4, 5], [5, 4], [5, 2], [3, 4], [3, 2]]);
          p *= s;
          shown = tex.num(p / q);
          const ends = [2, 4, 5, 8].includes(Math.abs(p));   // q/p is then a terminating decimal (and not whole)
          lines = [`Write the decimal as a fraction: $${shown} = ${tex.frac(p, q)}$.`,
            `Turn it upside down${neg ? ' and keep the minus sign' : ''}: the reciprocal is $${tex.frac(q, p)}${ends ? ` = ${tex.num(q / p)}` : ''}$.`];
        }
        const rec = tex.frac(q, p);
        return {
          level: 1, calc: false,
          prompt: r.pick([`Write down the reciprocal of $${shown}$.`, `Find the reciprocal of $${shown}$.`, `What is the reciprocal of $${shown}$?`]),
          answer: {type: 'number', value: q / p, exact: plain.frac(q, p)},
          hint: kind === 'mixed' ? 'Change the mixed number into an improper fraction first. A reciprocal keeps the sign.'
            : kind === 'dec' ? 'Write the decimal as a fraction first, then find what it multiplies by to make $1$.'
              : 'The reciprocal of a number is $1$ divided by it: the two multiply to give $1$.',
          solution: [...lines, `Check: $${kind === 'dec' ? tex.frac(p, q) : shown} \\times ${rec.startsWith('-') ? `\\left(${rec}\\right)` : rec} = 1$ $\\checkmark$`]
        };
      }
    },
    {
      // Numbers in words → figures (millions, billions, and zeros in the middle)
      id: 'g-words', level: 1,
      make(r) {
        const kind = r.pick(['bn', 'mn', 'mn', 'th', 'th']);
        let n;
        if (kind === 'bn') n = r.int(2, 9) * 1e9 + r.pick([0, r.int(1, 9) * 1e8, r.int(1, 99) * 1e6, r.int(1, 9) * 1e5]);
        else if (kind === 'mn') n = r.int(1, 60) * 1e6 + r.pick([0, r.int(1, 9) * 1e4, r.int(1, 99) * 1e3, r.int(101, 999) * 1e3]) + r.pick([0, r.int(1, 9), r.int(1, 9) * 100, r.int(11, 99)]);
        else n = r.pick([r.int(10, 99), r.int(100, 999)]) * 1e3 + r.pick([r.int(1, 9), r.int(1, 9) * 10, r.int(1, 9) * 100 + r.int(1, 9)]);
        if (n % 1e6 === 0 && kind === 'mn') n += r.int(1, 9) * 1e3;
        const parts = wordParts(n);
        return {
          level: 1, calc: false,
          prompt: r.pick([`Write the number “${inWords(n)}” in figures.`, `Write “${inWords(n)}” as a number, using figures.`]),
          answer: {type: 'number', value: n, exact: true},
          hint: 'Write each group of three digits in turn. Any empty place is a zero.',
          solution: [`${parts.map(p => `${p.words} $= ${tex.num(p.k * p.size)}$`).join(', ')}`,
            `Add the parts: $${tex.num(n)}$`]
        };
      }
    },
    {
      // Write n as a product of its prime factors (index form)
      id: 'g-prime-product', level: 2,
      make(r) {
        let n = 0;
        for (let t = 0; t < 200; t++) {
          const e = [r.int(0, 4), r.int(0, 3), r.int(0, 2), r.int(0, 1), r.chance(0.2) ? 1 : 0];
          const m = [2, 3, 5, 7, 11].reduce((acc, p, i) => acc * p ** e[i], 1);
          if (m >= 40 && m <= 1200 && e.filter(Boolean).length >= 2 && e.some(k => k >= 2)) { n = m; break; }
        }
        if (!n) n = 360;
        let m = n;
        const steps = primeFactors(n).map(p => { const s = `$${m} \\div ${p} = ${m / p}$`; m /= p; return s; });
        return {
          level: 2, calc: false,
          prompt: r.pick([`Write $${n}$ as a product of its prime factors.`, `Express $${n}$ as a product of prime factors.`, `Find the prime factorisation of $${n}$.`]),
          answer: primeAnswer(n),
          hint: 'Divide by $2$ as many times as you can, then by $3$, then $5$, and so on (or use a factor tree). Write repeated primes with indices.',
          solution: [`Divide by the smallest prime that goes in, again and again: ${steps.join(', ')}.`,
            `So $${n} = ${pfLong(n)}$`, `In index form, $${n} = ${pf(n)}$`, `Check: $${pfValues(n)} = ${n}$ $\\checkmark$`]
        };
      }
    },
    {
      // HCF or LCM of two numbers through their prime factors
      id: 'g-hcf-lcm', level: 2,
      make(r) {
        let a = 0, b = 0;
        for (let t = 0; t < 400 && !a; t++) {
          const e1 = [r.int(0, 4), r.int(0, 3), r.int(0, 2), r.int(0, 1)], e2 = [r.int(0, 4), r.int(0, 3), r.int(0, 2), r.int(0, 1)];
          const x = [2, 3, 5, 7].reduce((acc, p, i) => acc * p ** e1[i], 1), y = [2, 3, 5, 7].reduce((acc, p, i) => acc * p ** e2[i], 1);
          if (x < 12 || y < 12 || x > 250 || y > 250 || x === y || x % y === 0 || y % x === 0 || gcd(x, y) < 4 || lcm(x, y) > 3000) continue;
          [a, b] = x < y ? [x, y] : [y, x];
        }
        if (!a) [a, b] = [60, 72];
        const findHcf = r.chance(0.5), given = r.chance(0.35);
        const name = findHcf ? 'highest common factor (HCF)' : 'lowest common multiple (LCM)';
        const v = findHcf ? gcd(a, b) : lcm(a, b), work = combine(a, b, !findHcf);
        return {
          level: 2, calc: false,
          prompt: given ? `$${a} = ${pf(a)}$ and $${b} = ${pf(b)}$. Find the ${name} of $${a}$ and $${b}$. Give your answer as an ordinary number.`
            : `Find the ${name} of $${a}$ and $${b}$.`,
          answer: {type: 'number', value: v},
          hint: `${given ? 'Use' : `Write $${a}$ and $${b}$ as products of primes, then use`} ${findHcf ? 'the primes they share, each to its lower power' : 'every prime that appears, each to its higher power'}.`,
          solution: [`$${a} = ${pf(a)}$ and $${b} = ${pf(b)}$`,
            findHcf ? `HCF: the shared primes, each to its lower power: $${eqVal(work, v)}$` : `LCM: every prime, each to its higher power: $${eqVal(work, v)}$`,
            findHcf ? `Check: $${a} \\div ${v} = ${a / v}$ and $${b} \\div ${v} = ${b / v}$ share no factor except $1$.` : `Check: $${v} \\div ${a} = ${v / a}$ and $${v} \\div ${b} = ${v / b}$ are both whole numbers.`]
        };
      }
    },
    {
      // Word problems: "together again" (LCM) or "largest equal pieces / groups" (HCF)
      id: 'g-context', level: 3,
      make(r) {
        if (r.chance(0.5)) {
          const ctx = r.pick(LCM_CONTEXTS);
          const [lo, hi] = ctx.range;
          const [a, b] = pairWithCommonFactor(r, lo, hi, 2, 400);
          const L = lcm(a, b);
          return {
            level: 3, calc: false,
            prompt: ctx.text(a, b),
            answer: ctx.unit ? {type: 'number', value: L, unit: ctx.unit} : {type: 'number', value: L},
            hint: `Both things happen together at the common multiples of $${a}$ and $${b}$. You want the first one.`,
            solution: ['Together again means a common multiple; the next time is the lowest common multiple.',
              `$${a} = ${pf(a)}$ and $${b} = ${pf(b)}$`, `LCM $= ${eqVal(combine(a, b, true), L)}$`, ctx.end(L, a, b)]
          };
        }
        const ctx = r.pick(HCF_CONTEXTS);
        const [a, b] = pairWithCommonFactor(r, 24, 180, 4, 1e9);
        const h = gcd(a, b), count = a / h + b / h;
        return {
          level: 3, calc: false,
          prompt: ctx.text(a, b),
          answer: ctx.ask === 'count' ? {type: 'number', value: count} : ctx.unit ? {type: 'number', value: h, unit: ctx.unit} : {type: 'number', value: h},
          hint: `The answer must divide both $${a}$ and $${b}$ exactly, and be as big as possible.${ctx.ask === 'count' ? ' Find the length of a piece first.' : ''}`,
          solution: ['Equal sizes with nothing left over means a common factor; as big as possible means the highest common factor.',
            `$${a} = ${pf(a)}$ and $${b} = ${pf(b)}$`, `HCF $= ${eqVal(combine(a, b, false), h)}$`, ctx.end(h, a, b)]
        };
      }
    },
    {
      // Smallest k that makes nk a square (or a cube) number
      id: 'g-square-k', level: 3,
      make(r) {
        const cube = r.chance(0.3), m = cube ? 3 : 2;
        let n = 0, k = 1;
        for (let t = 0; t < 300 && !n; t++) {
          const e = cube ? [r.int(1, 4), r.int(0, 3), r.int(0, 1), 0] : [r.int(0, 4), r.int(0, 3), r.int(0, 2), r.int(0, 1)];
          const x = [2, 3, 5, 7].reduce((acc, p, i) => acc * p ** e[i], 1);
          const kk = [2, 3, 5, 7].reduce((acc, p, i) => acc * p ** ((m - (e[i] % m)) % m), 1);
          if (x >= 40 && x <= 2500 && kk >= 2 && kk <= 70 && e.filter(Boolean).length >= 2 && kk !== x) { n = x; k = kk; }
        }
        if (!n) { n = 180; k = 5; }
        const word = cube ? 'cube' : 'square', root = Math.round((n * k) ** (1 / m));
        const odd = powers(n).filter(([, e]) => e % m).map(([p, e]) => pp(p, e));
        const show = r.chance(0.6);
        return {
          level: 3, calc: false,
          prompt: `${show ? `$${n} = ${pf(n)}$. ` : ''}${r.pick([`Find the smallest positive integer $k$ such that $${n}k$ is a ${word} number.`,
            `Find the smallest whole number that $${n}$ must be multiplied by to give a ${word} number.`])}`,
          answer: {type: 'number', value: k},
          hint: cube ? 'In a cube number, every prime appears to a power that is a multiple of $3$.' : 'In a square number, every prime appears to an even power.',
          solution: [`$${n} = ${pf(n)}$`,
            `For a ${word} number, every power must be ${cube ? 'a multiple of $3$' : 'even'}. The powers that are not: $${odd.join(', ')}$.`,
            `Multiply by just enough to fix them: $k = ${k}$.`,
            `Check: $${n} \\times ${k} = ${tex.num(n * k)} = ${root}^${m}$ $\\checkmark$`]
        };
      }
    }
  ],

  // Colours: red light, irrationals, 7 pink; green light, rationals, squares green; primes ringed yellow.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'figure',
        figure: {view: [-3, 96, -1.4, 3.4], axes: 'x', ticks: 6},
        beats: [
          {say: 'A red light flashes every eighteen seconds, a green light every twenty four. They flash together now. When will they next flash together?',
            do: [{title: 'When do they flash together?'},
              {draw: [{label: [77, 2.2], text: 'red: every $18$ s', anchor: 'e', color: 'pink'}, {label: [77, 1], text: 'green: every $24$ s', anchor: 'e', color: 'green'},
                {point: [0, 2.2], color: 'pink'}, {point: [0, 1], color: 'green'}]}]},
          {say: 'Red flashes at the multiples of eighteen: eighteen, thirty six, fifty four, seventy two.',
            do: [{draw: [18, 36, 54, 72].map(t => ({point: [t, 2.2], color: 'pink', label: `$${t}$`, anchor: 'n'}))}, {math: '18, \\ 36, \\ 54, \\ 72, \\ \\ldots', id: 'm18'}]},
          {say: 'Green flashes at the multiples of twenty four: twenty four, forty eight, seventy two.',
            do: [{draw: [24, 48, 72].map(t => ({point: [t, 1], color: 'green', label: `$${t}$`, anchor: 's'}))}, {math: '24, \\ 48, \\ 72, \\ \\ldots', id: 'm24'}]},
          {say: 'Seventy two is the first number in both lists: the lowest common multiple. Prime numbers find it without listing.',
            do: [{draw: {seg: [[72, 0], [72, 3]], id: 'meet', color: 'yellow', dashed: true, label: '$72$ s', labelAt: 1, anchor: 'n'}},
              {math: '\\text{lowest common multiple of } 18 \\text{ and } 24 = 72', id: 'lcm'}]}
        ]
      },
      {
        chapter: 'Types of number',
        layout: 'figure',
        figure: {view: [-3.6, 4.6, -1.1, 1.7], axes: 'x', ticks: 1, equal: true},
        beats: [
          {say: 'Integers are whole numbers: positive, negative or zero. The counting numbers, one, two, three, are the natural numbers.',
            do: [{title: 'Types of number'},
              {draw: [-3, -2, -1, 0, 1, 2, 3, 4].map(n => ({point: [n, 0], color: 'blue', ...(n === 3 ? {id: 'i3'} : {})}))},
              {math: '\\text{integers: } \\ldots, -2, -1, 0, 1, 2, \\ldots \\qquad \\text{natural numbers: } 1, 2, 3, \\ldots', id: 'ints'}]},
          {say: 'Rational numbers are fractions of two integers, like minus two point five, a third or nine quarters. Integers are rational too.',
            do: [{draw: [{point: [-2.5, 0], color: 'green', label: '$-2.5$', anchor: 'n'}, {point: [0.333, 0], color: 'green', label: '$\\dfrac{1}{3}$', anchor: 'n'},
              {point: [2.25, 0], color: 'green', label: '$\\dfrac{9}{4}$', anchor: 'n'}]},
              {math: '\\text{rational: } \\tfrac{a}{b} \\qquad -2.5 = -\\tfrac{5}{2}, \\quad 0.333\\ldots = \\tfrac{1}{3}, \\quad 3 = \\tfrac{3}{1}', id: 'rat'}]},
          {say: 'Root two and pi cannot be written as fractions. Their decimals never end and never repeat, so they are irrational.',
            do: [{draw: [{point: [1.414, 0], color: 'pink', label: '$\\sqrt{2}$', anchor: 'n'}, {point: [3.1416, 0], color: 'pink', label: '$\\pi$', anchor: 'n'}]},
              {math: '\\text{irrational: } \\sqrt{2} = 1.414213\\ldots, \\quad \\pi = 3.141592\\ldots', id: 'irr'}]},
          {say: 'But root nine is exactly three: rational. A square root is irrational only when the number is not a square.',
            do: [{highlight: 'i3'}, {math: '\\sqrt{9} = 3 \\text{ is rational} \\qquad \\sqrt{2}, \\ \\sqrt{7}, \\ \\sqrt{20} \\text{ are irrational}', id: 'root'}]},
          {say: 'A reciprocal is one divided by the number. The reciprocal of two thirds is three halves: they multiply to one.',
            do: [{clear: 'figure'}, {draw: [{point: [0.667, 0], color: 'yellow', label: '$\\dfrac{2}{3}$', anchor: 'n'}, {point: [1.5, 0], color: 'yellow', label: '$\\dfrac{3}{2}$', anchor: 'n'}]},
              {math: '\\text{reciprocal of } \\tfrac{2}{3} = \\tfrac{3}{2} \\qquad \\tfrac{2}{3} \\times \\tfrac{3}{2} = 1', id: 'rec'}]}
        ]
      },
      {
        chapter: 'Factors and primes',
        layout: 'split',
        figure: {view: [-0.5, 7.3, 1.2, 7.3], equal: true},
        beats: [
          {say: 'A factor divides a number exactly. Twelve dots make three rows of four, so three and four are factors of twelve.',
            do: [{title: 'Factors and primes'}, {draw: [...dots(0, 6.8, 3, 4, 'blue'), {label: [2.3, 6.2], text: '$3 \\times 4$', anchor: 'e'}]},
              {math: '12 = 3 \\times 4', id: 'f1'}]},
          {say: 'They also make two rows of six, and one row of twelve. So the factors of twelve are one, two, three, four, six and twelve.',
            do: [{draw: [...dots(0, 4.8, 2, 6, 'blue'), {label: [3.5, 4.5], text: '$2 \\times 6$', anchor: 'e'},
              ...dots(0, 2.8, 1, 12, 'blue'), {label: [3.3, 2.8], text: '$1 \\times 12$', anchor: 's'}]},
              {math: '12 = 2 \\times 6 = 1 \\times 12', id: 'f2'}, {math: '\\text{factors of } 12\\text{: } 1, 2, 3, 4, 6, 12', id: 'f3'}, {box: 'f3'}]},
          {say: 'Seven dots will not make two equal rows. Only one row works, so seven has exactly two factors, one and itself: it is prime.',
            do: [{clear: 'all'},
              {draw: [...dots(0, 6.8, 1, 4, 'pink'), ...dots(0, 6.2, 1, 3, 'pink'), {circle: [[1.8, 6.2], 0.16], color: 'muted', dashed: true},
                {label: [2.4, 6.5], text: 'one short', anchor: 'e', color: 'muted'}]},
              {draw: [...dots(0, 4.6, 1, 7, 'pink'), {label: [4.1, 4.6], text: '$1 \\times 7$', anchor: 'e'}]},
              {text: 'A **prime** has exactly two factors: $1$ and itself.', id: 'pdef'}]},
          {say: 'The primes start two, three, five, seven, eleven, thirteen. One is not prime: it has only one factor.',
            do: [{math: '\\text{primes: } 2, 3, 5, 7, 11, 13, 17, \\ldots', id: 'plist', note: '$1$ is **not** prime'}]},
          {say: 'Nine dots make a square: nine is a square number. Eight is a cube number: two times two times two.',
            do: [{draw: [...dots(0, 3, 3, 3, 'green'), {label: [1.7, 2.4], text: '$3 \\times 3 = 3^2$', anchor: 'e'}, {label: [1.7, 1.7], text: '$2 \\times 2 \\times 2 = 8$', anchor: 'e', color: 'yellow'}]},
              {math: '\\text{squares: } 1, 4, 9, 16, 25, \\ldots', id: 'sq'}, {math: '\\text{cubes: } 1, 8, 27, 64, 125, \\ldots', id: 'cu'}]}
        ]
      },
      {
        chapter: 'Factor trees',
        layout: 'figure',
        figure: {view: [-0.6, 16.6, -0.1, 5.4], equal: true},
        beats: [
          {say: 'To write seventy two as a product of primes, grow a factor tree. Start with any pair: eight times nine.',
            do: [{title: 'Factor trees'}, {draw: [num(72, [3, 4.8]), ...branch([3, 4.8], [8, [1.5, 3.4]], [9, [4.5, 3.4]])]},
              {math: '72 = 8 \\times 9', id: 't1'}]},
          {say: 'Eight is not prime, so split it: two times four. Then four is two times two.',
            do: [{draw: [...branch([1.5, 3.4], [2, [0.7, 2]], [4, [2.3, 2]]), ...branch([2.3, 2], [2, [1.6, 0.6]], [2, [3, 0.6]])]}]},
          {say: 'Nine is three times three. Every branch now ends in a prime, so ring them.',
            do: [{draw: branch([4.5, 3.4], [3, [3.9, 2]], [3, [5.1, 2]])},
              {draw: [[0.7, 2], [1.6, 0.6], [3, 0.6], [3.9, 2], [5.1, 2]].map(ring)}]},
          {say: 'Collect the ringed primes: three twos and two threes. So seventy two is two cubed times three squared.',
            do: [{math: '72 = 2 \\times 2 \\times 2 \\times 3 \\times 3 = 2^3 \\times 3^2', id: 't2'}]},
          {say: 'Start with two times thirty six instead: the same primes. Every number has just one prime factorisation.',
            do: [{draw: [num(72, [12, 4.8]), ...branch([12, 4.8], [2, [10.2, 3.4]], [36, [13.8, 3.4]], true),
              ...branch([13.8, 3.4], [6, [12.4, 2]], [6, [15.2, 2]]), ...branch([12.4, 2], [2, [11.8, 0.6]], [3, [13, 0.6]], true),
              ...branch([15.2, 2], [2, [14.6, 0.6]], [3, [15.8, 0.6]], true)]},
              {math: '72 = 2 \\times 36 = 2 \\times 2 \\times 3 \\times 2 \\times 3 = 2^3 \\times 3^2', id: 't3'}]},
          {say: 'Your turn. Write eighty four as a product of its prime factors.',
            do: [{clear: 'all'}, {draw: num(84, [6, 4.8])}, {math: '84 = \\ ?', id: 'q84'}, {try: 'Write $84$ as a product of its prime factors.', seconds: 8}]},
          {say: 'Eighty four is four times twenty one. That is two times two, times three times seven: two squared times three times seven.',
            do: [{draw: [...branch([6, 4.8], [4, [4.4, 3.4]], [21, [7.6, 3.4]]), ...branch([4.4, 3.4], [2, [3.6, 2]], [2, [5.2, 2]], true),
              ...branch([7.6, 3.4], [3, [6.8, 2]], [7, [8.4, 2]], true)]},
              {answer: '$84 = 2^2 \\times 3 \\times 7$'}]}
        ]
      },
      {
        chapter: 'HCF and LCM',
        layout: 'split',
        figure: {view: [0.2, 7.8, 0.8, 6.3], equal: true},
        beats: [
          {say: 'Back to the lights. Eighteen is two times three times three; twenty four is two times two times two times three.',
            do: [{title: 'HCF and LCM'}, {math: '\\cblue{18} = 2 \\times 3 \\times 3', id: 'p18'}, {math: '\\cgreen{24} = 2 \\times 2 \\times 2 \\times 3', id: 'p24'}]},
          {say: 'Give each number a circle. They share a two and a three, so those go in the overlap.',
            do: [{draw: vennCircles('$18$', '$24$')}, {draw: vennColumn([2, 3], 4, 'yellow')}]},
          {say: 'The rest go outside: a three for eighteen, and two twos for twenty four.',
            do: [{draw: [...vennColumn([3], 1.75), ...vennColumn([2, 2], 6.25)]}]},
          {say: 'The highest common factor is the product of the overlap: two times three, which is six.',
            do: [{draw: {poly: lens(), id: 'lens', color: 'yellow', fill: true}}, {math: '\\text{HCF} = 2 \\times 3 = 6', id: 'hcf', note: 'the overlap'}, {box: 'hcf'}]},
          {say: 'The lowest common multiple multiplies every prime in the diagram: seventy two. The lights meet after seventy two seconds.',
            do: [{math: '\\text{LCM} = 3 \\times 2 \\times 3 \\times 2 \\times 2 = 72', id: 'lcm', note: 'every prime'}, {box: 'lcm'}]},
          {say: 'With indices, the H C F takes the lowest power of each shared prime; the L C M, the highest power of every prime.',
            do: [{replace: 'p18', math: '\\cblue{18} = 2 \\times 3^2'}, {replace: 'p24', math: '\\cgreen{24} = 2^3 \\times 3'},
              {math: '\\text{HCF} = 2 \\times 3, \\quad \\text{LCM} = 2^3 \\times 3^2', id: 'idx', note: 'lowest · highest'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.6, 7, 0.8, 5.2], equal: true},
        beats: [
          {say: 'Exam style. Ribbons of eighty four and one hundred and twenty six centimetres are cut into equal pieces, as long as possible. How many pieces?',
            do: [{title: 'Exam-style'}, {text: 'Ribbons of $84$ cm and $126$ cm are cut into equal pieces, as long as possible. How many pieces?', id: 'task'},
              {draw: [{rect: [[0, 3.5], 4.2, 0.6], id: 'ra', color: 'blue', fill: true}, {label: [2.1, 4.1], text: '$84$ cm', anchor: 'n'},
                {rect: [[0, 1.6], 6.3, 0.6], id: 'rb', color: 'green', fill: true}, {label: [3.15, 2.2], text: '$126$ cm', anchor: 'n'}]}]},
          {say: 'Each piece must divide both lengths exactly. As long as possible means the highest common factor.',
            do: [{text: 'Divides both exactly, as big as possible: the **HCF**.', tone: 'accent', id: 'why'}]},
          {say: 'Eighty four is two squared times three times seven. One hundred and twenty six is two times three squared times seven.',
            do: [{math: '84 = 2^2 \\times 3 \\times 7', id: 'e1'}, {math: '126 = 2 \\times 3^2 \\times 7', id: 'e2'}]},
          {say: 'Shared primes, lowest powers: two times three times seven is forty two. Each piece is forty two centimetres.',
            do: [{math: '\\text{HCF} = 2 \\times 3 \\times 7 = 42', id: 'h'}, {box: 'h'},
              {draw: [...[[2.1, 3.4], [2.1, 1.5], [4.2, 1.5]].map(([x, y]) => ({seg: [[x, y], [x, r2(y + 0.8)]], color: 'white', dashed: true})),
                ...[[1.05, 3.8], [3.15, 3.8], [1.05, 1.9], [3.15, 1.9], [5.25, 1.9]].map(p => ({label: p, text: '$42$', color: 'yellow'}))]}]},
          {say: 'That gives two pieces from the short ribbon and three from the long one: five pieces altogether.',
            do: [{math: '84 \\div 42 = 2, \\quad 126 \\div 42 = 3', id: 'c'}, {math: '2 + 3 = 5 \\text{ pieces}', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'board',
        beats: [
          {say: 'Three common slips. First, one is not prime: it has only one factor.',
            do: [{title: 'Common mistakes'}, {math: '1 \\text{ is prime}', id: 'w1', note: 'no: $1$ has only one factor'}, {strike: 'w1'},
              {math: '\\text{primes: } 2, 3, 5, 7, 11, \\ldots', id: 'r1'}]},
          {say: 'Second, the H C F is never bigger than the smaller number, and the L C M is never smaller than the larger.',
            do: [{math: '\\text{HCF of } 12 \\text{ and } 18 = 36', id: 'w2', note: 'no: $36$ does not divide $12$'}, {strike: 'w2'},
              {math: '\\text{HCF} = 6 \\le 12, \\qquad \\text{LCM} = 36 \\ge 18', id: 'r2'}]},
          {say: 'Third, finish the tree. Twenty one is not prime, so two squared times twenty one is not finished.',
            do: [{math: '84 = 2^2 \\times 21', id: 'w3', note: 'no: $21 = 3 \\times 7$'}, {strike: 'w3'}, {math: '84 = 2^2 \\times 3 \\times 7', id: 'r3'}, {box: 'r3'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [0.2, 7.8, 0.8, 6.3], equal: true},
        beats: [
          {say: 'To recap. Rationals are fractions of integers; root two and pi are irrational. A reciprocal is one over the number.',
            do: [{title: 'Recap'}, {list: ['Rational: $\\frac{a}{b}$. Irrational: $\\sqrt{2}$, $\\pi$', 'Reciprocal of $x$ is $\\frac{1}{x}$', 'Prime: exactly two factors']}]},
          {say: 'Break numbers into primes with a factor tree. The H C F multiplies the overlap; the L C M multiplies everything.',
            do: [{draw: [...vennCircles('$18$', '$24$'), {poly: lens(), color: 'yellow', fill: true}, ...vennColumn([3], 1.75), ...vennColumn([2, 3], 4, 'yellow'), ...vennColumn([2, 2], 6.25)]},
              {math: '\\text{HCF} = 6 \\qquad \\text{LCM} = 72', id: 'hl', note: 'overlap · everything'}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
