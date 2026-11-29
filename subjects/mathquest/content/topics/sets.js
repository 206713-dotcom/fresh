// Sets and Venn diagrams (0580/0607 Core C1.2): listing sets and describing them by a rule ({x : …}, including
// inequalities), n(A), the universal set, A ∪ B, A ∩ B, A′ and combinations such as A ∩ B′ or (A ∪ B)′; two-set Venn
// diagrams filled with elements or with counts, including an unknown found from the total. The symbols ∈, ∉, ∅, ⊆ and
// ⊈ and three-set diagrams are Extended only (E1.2), so they are left to the `recurring` topic; probability from a
// Venn diagram is left to the probability topics (here a region is given as a fraction of the total instead).
import {tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** The universal set symbol, as Cambridge prints it. */
const E = '\\mathscr{E}';
/** A listed set as TeX: [1, 2, 3] → \{1, 2, 3\}. */
const set = xs => `\\{${xs.map(tex.num).join(', ')}\\}`;
/** Whole numbers a..b. */
const range = (a, b) => Array.from({length: b - a + 1}, (_, k) => a + k);
const isPrime = n => n > 1 && range(2, Math.floor(Math.sqrt(n))).every(d => n % d !== 0);
const isSquare = n => Number.isInteger(Math.sqrt(n));
/** A region expression in brackets when it has more than one term: 2x − 1 → (2x − 1). */
const br = e => (/[+-]/.test(e.slice(1)) ? `(${e})` : e);

// Venn diagram geometry (drawing units): the universal set is the rectangle (0, 0)–(10, 7.4); circle A has centre
// (3.8, 3.7), circle B centre (6.2, 3.7), both radius 2.5. The overlap runs from x = 3.7 to 6.3, middle x = 5.
// Regions are named a (A only), i (A ∩ B), b (B only) and o (outside both circles).
const V = {w: 10, h: 7.4, c1: 3.8, c2: 6.2, cy: 3.7, r: 2.5};
const VIEW = [-0.3, 10.3, -0.3, 7.7];
const r1 = x => Math.round(x * 100) / 100;

// A union of regions, written as bands of distance t from the centre line y = 3.7: at each x, circle A reaches
// t = a(x) and circle B t = b(x); m = min(a, b) is the overlap, M = max(a, b) the union, T the rectangle's edge.
// A only is m < t ≤ a (empty where a < b), B only m < t ≤ b, outside M < t ≤ T.
const BANDS = {
  a: [['m', 'a']], i: [['0', 'm']], b: [['m', 'b']], o: [['M', 'T']],
  ai: [['0', 'a']], ab: [['m', 'M']], ao: [['b', 'T']], ib: [['0', 'b']], io: [['0', 'm'], ['M', 'T']], bo: [['a', 'T']],
  aib: [['0', 'M']], aio: [['0', 'a'], ['M', 'T']], abo: [['m', 'T']], ibo: [['0', 'b'], ['M', 'T']], aibo: [['0', 'T']]
};

/** Shade items (no outline) covering the regions in `regions`, e.g. 'bo' = A′. Ids: id, id2, id3. */
function shadeItems(regions, {ox = 0, color = 'green', id = null} = {}) {
  const half = c => `sqrt(max(0,${V.r * V.r}-(x-${r1(ox + c)})^2))`;
  const a = half(V.c1), b = half(V.c2);
  const f = {a, b, m: `min(${a},${b})`, M: `max(${a},${b})`};
  const sup = {a: [V.c1 - V.r, V.c1 + V.r], b: [V.c2 - V.r, V.c2 + V.r], m: [V.c2 - V.r, V.c1 + V.r], M: [V.c1 - V.r, V.c2 + V.r], T: [0, V.w]};
  const up = t => (t === 'T' ? `${V.h}` : `${V.cy}+${f[t]}`), dn = t => (t === 'T' ? '0' : `${V.cy}-${f[t]}`);
  const key = ['a', 'i', 'b', 'o'].filter(k => regions.includes(k)).join('');
  const out = [];
  for (const [lo, hi] of BANDS[key] || []) {
    const [from, to] = sup[hi].map(x => r1(x + ox));
    if (lo === '0') out.push({shade: {fn: up(hi), to2: dn(hi), from, to}});
    else out.push({shade: {fn: up(hi), to2: up(lo), from, to}}, {shade: {fn: dn(lo), to2: dn(hi), from, to}});
  }
  return out.map((it, k) => ({...it, color, ...(id ? {id: k ? `${id}${k + 1}` : id} : {})}));
}

/** The rectangle, the two circles and their names. */
function vennFrame({ox = 0, names = ['A', 'B']} = {}) {
  return [
    {rect: [[ox, 0], V.w, V.h], color: 'white'},
    {circle: [[ox + V.c1, V.cy], V.r], color: 'blue'},
    {circle: [[ox + V.c2, V.cy], V.r], color: 'pink'},
    {label: [ox + 1.5, 6.15], text: `$${names[0]}$`, color: 'blue'},
    {label: [ox + 8.5, 6.15], text: `$${names[1]}$`, color: 'pink'},
    {label: [ox + 0.45, 6.95], text: `$${E}$`}
  ];
}

/** Video shading: the shade, then the two circle outlines again on top so they stay crisp. */
const shadeOver = (regions, opts) => [...shadeItems(regions, opts), ...vennFrame().slice(1, 3)];

// Where up to six labels sit in each region (row by row); B only mirrors A only.
const SLOTS_A = [
  [[2.5, 3.7]], [[2.5, 4.2], [2.5, 3.2]], [[2.5, 4.6], [2.5, 3.7], [2.5, 2.8]],
  [[2.1, 4.2], [2.95, 4.2], [2.1, 3.2], [2.95, 3.2]],
  [[2.95, 4.6], [2.1, 4.2], [2.95, 3.7], [2.1, 3.2], [2.95, 2.8]],
  [[2.1, 4.6], [2.95, 4.6], [2.1, 3.7], [2.95, 3.7], [2.1, 2.8], [2.95, 2.8]]
];
const SLOTS = {
  a: SLOTS_A,
  b: SLOTS_A.map(row => row.map(([x, y]) => [r1(V.w - x), y]).sort((p, q) => q[1] - p[1] || p[0] - q[0])),
  i: [[[5, 3.7]], [[5, 4.2], [5, 3.2]], [[5, 4.6], [5, 3.7], [5, 2.8]], [[4.6, 4.2], [5.4, 4.2], [4.6, 3.2], [5.4, 3.2]]],
  o: [[[9.2, 0.7]], [[0.75, 0.7], [9.25, 0.7]], [[0.75, 0.7], [5, 0.6], [9.25, 0.7]],
    [[0.75, 1.6], [9.25, 1.6], [0.75, 0.7], [9.25, 0.7]], [[0.75, 1.6], [9.25, 1.6], [0.75, 0.7], [5, 0.6], [9.25, 0.7]],
    [[9.25, 6.7], [0.75, 1.6], [9.25, 1.6], [0.75, 0.7], [5, 0.6], [9.25, 0.7]]]
};
/** Label items placing the elements (or counts) {a: [...], i: [...], b: [...], o: [...]} in their regions. */
function put(regions, {ox = 0, color = 'white', id = null} = {}) {
  const items = [];
  for (const k of ['a', 'i', 'b', 'o']) {
    const list = regions[k] || [];
    if (!list.length) continue;
    const slots = SLOTS[k][list.length - 1];
    list.forEach((v, j) => items.push({label: [r1(slots[j][0] + ox), slots[j][1]], text: typeof v === 'number' ? `$${tex.num(v)}$` : v, color,
      ...(id ? {id: `${id}-${k}${j}`} : {})}));
  }
  return items;
}
/** Practice-card Venn diagram: optional shading, then the frame, then the labels in the regions. */
const venn = ({names, shade = '', regions = {}} = {}) => ({view: VIEW, equal: true, items: [...(shade ? shadeItems(shade) : []), ...vennFrame({names}), ...put(regions)]});

// Notations for regions, with what they mean and the regions they cover.
const NOTATIONS = [
  {t: (A, B) => `${A} \\cap ${B}`, s: 'i', means: (A, B) => `in $${A}$ **and** in $${B}$`},
  {t: (A, B) => `${A} \\cup ${B}`, s: 'aib', means: (A, B) => `in $${A}$ **or** in $${B}$ (or both)`},
  {t: A => `${A}'`, s: 'bo', means: A => `**not** in $${A}$`},
  {t: (A, B) => `${B}'`, s: 'ao', means: (A, B) => `**not** in $${B}$`},
  {t: (A, B) => `${A} \\cap ${B}'`, s: 'a', means: (A, B) => `in $${A}$ **and not** in $${B}$`},
  {t: (A, B) => `${A}' \\cap ${B}`, s: 'b', means: (A, B) => `**not** in $${A}$ **and** in $${B}$`},
  {t: (A, B) => `(${A} \\cup ${B})'`, s: 'o', means: (A, B) => `not in $${A} \\cup ${B}$: in **neither** set`},
  {t: (A, B) => `(${A} \\cap ${B})'`, s: 'abo', means: (A, B) => `not in $${A} \\cap ${B}$: anything except the elements in **both** sets`},
  {t: (A, B) => `${A} \\cup ${B}'`, s: 'aio', means: (A, B) => `in $${A}$, **or** not in $${B}$`},
  {t: (A, B) => `${A}' \\cup ${B}`, s: 'ibo', means: (A, B) => `not in $${A}$, **or** in $${B}$`},
  {t: A => A, s: 'ai', means: A => `in $${A}$`},
  {t: (A, B) => B, s: 'ib', means: (A, B) => `in $${B}$`}
];
/** Where a union of regions is on the diagram, in words. */
const WHERE = {
  i: () => 'only the overlap', aib: () => 'both whole circles', bo: A => `everything outside circle $${A}$`,
  ao: (A, B) => `everything outside circle $${B}$`, a: (A, B) => `the part of circle $${A}$ outside circle $${B}$`,
  b: (A, B) => `the part of circle $${B}$ outside circle $${A}$`, o: () => 'only the region outside both circles',
  abo: () => 'every region except the overlap', aio: (A, B) => `every region except the part of $${B}$ outside $${A}$`,
  ibo: (A, B) => `every region except the part of $${A}$ outside $${B}$`, ai: A => `the whole of circle $${A}$`,
  ib: (A, B) => `the whole of circle $${B}$`
};
const LETTERS = [['A', 'B'], ['A', 'B'], ['P', 'Q'], ['X', 'Y'], ['C', 'D']];

// Rules for g-list: a property of whole numbers, in words for the {x : …} form. `min` = smallest ℰ it suits.
const PROPS = [
  {rule: 'x \\text{ is an even number}', t: x => x % 2 === 0, min: 1},
  {rule: 'x \\text{ is an odd number}', t: x => x % 2 === 1, min: 1},
  {rule: 'x \\text{ is a multiple of } 3', t: x => x % 3 === 0, min: 1},
  {rule: 'x \\text{ is a multiple of } 4', t: x => x % 4 === 0, min: 12},
  {rule: 'x \\text{ is a multiple of } 5', t: x => x % 5 === 0, min: 15},
  {rule: 'x \\text{ is a prime number}', t: isPrime, min: 1},
  {rule: 'x \\text{ is a square number}', t: isSquare, min: 10},
  {rule: 'x \\text{ is a factor of } 12', t: x => 12 % x === 0, min: 12},
  {rule: 'x \\text{ is a factor of } 18', t: x => 18 % x === 0, min: 18},
  {rule: 'x \\text{ is a factor of } 20', t: x => 20 % x === 0, min: 20},
  {rule: 'x \\text{ is less than } 6', t: x => x < 6, min: 10}
];

// Contexts for g-context. Each phrase reads correctly after a number ("$18$ study Art").
const GROUPS = [
  {intro: n => `There are $${n}$ students in a class.`, noun: 'students', a: 'study Art', b: 'study Music', none: 'study neither subject',
    both: 'study both subjects', aOnly: 'study Art but not Music', one: 'study exactly one of the two subjects'},
  {intro: n => `A café served $${n}$ customers.`, noun: 'customers', a: 'ordered tea', b: 'ordered cake', none: 'ordered neither',
    both: 'ordered both tea and cake', aOnly: 'ordered tea but no cake', one: 'ordered exactly one of tea and cake'},
  {intro: n => `A sports club has $${n}$ members.`, noun: 'members', a: 'play tennis', b: 'swim', none: 'do neither',
    both: 'play tennis and swim', aOnly: 'play tennis but do not swim', one: 'do exactly one of the two sports'},
  {intro: n => `In a survey, $${n}$ families were asked about their pets.`, noun: 'families', a: 'have a cat', b: 'have a dog',
    none: 'have neither', both: 'have both a cat and a dog', aOnly: 'have a cat but no dog', one: 'have exactly one of the two pets'},
  {intro: n => `There are $${n}$ students in a year group.`, noun: 'students', a: 'study French', b: 'study Spanish',
    none: 'study neither language', both: 'study both languages', aOnly: 'study French but not Spanish', one: 'study exactly one of the two languages'},
  {intro: n => `$${n}$ people were asked which drinks they like.`, noun: 'people', a: 'like coffee', b: 'like tea', none: 'like neither',
    both: 'like both', aOnly: 'like coffee but not tea', one: 'like exactly one of the two drinks'}
];

// The video's running diagram: ℰ = {1, …, 10}, A = even numbers, B = multiples of 3.
const RUN = {a: [2, 4, 8, 10], i: [6], b: [3, 9], o: [1, 5, 7]};
const CLASS = {a: ['$9$'], i: ['$5$'], b: ['$6$'], o: ['$10$']};

export default {
  id: 'sets',
  title: 'Sets and Venn diagrams',
  unit: 'number',
  tier: 'core',
  requires: ['number-types'],
  syllabus: {'0580': ['C1.2'], '0607': ['C1.2']},
  summary: 'Use set notation, unions, intersections and complements, and sort elements or counts into two-set Venn diagrams.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'You sort things into groups all the time: students who play a sport, numbers that are even, people who like tea. Sets give you a precise way to write those groups down, and a Venn diagram lets you count them without counting anyone twice.',
    sections: [
      {
        title: 'What a set is',
        body: [
          'A **set** is a collection of things, called its **elements**. List them inside curly brackets, separated by commas: $A = \\{2, 4, 6, 8\\}$. The order does not matter, and each element is listed only once.',
          'A set can also be described by a rule. $B = \\{x : x \\text{ is a factor of } 12\\}$ is read "the set of all $x$ such that $x$ is a factor of $12$", so $B = \\{1, 2, 3, 4, 6, 12\\}$. A rule can be an inequality: for integers, $\\{x : 3 \\le x < 7\\} = \\{3, 4, 5, 6\\}$. The $3$ is in, because $\\le$ includes it; the $7$ is not, because $<$ leaves it out.',
          '$n(A)$ means the **number of elements** in $A$, so $n(\\{2, 4, 6, 8\\}) = 4$. The **universal set**, $\\mathscr{E}$, contains everything being considered in the question. Every other set is made from its elements.'
        ],
        formula: 'A = \\{2, 4, 6, 8\\} \\qquad n(A) = 4',
        tip: 'Some papers write the universal set as $U$ instead of $\\mathscr{E}$. Both mean "everything in this question".'
      },
      {
        title: 'Intersection, union and complement',
        body: [
          'The **intersection** $A \\cap B$ is the set of elements in **both** $A$ and $B$. The **union** $A \\cup B$ is the set of elements in $A$ or $B$ or both: put the two lists together, writing any shared element only once.',
          'With $\\mathscr{E} = \\{1, 2, 3, \\ldots, 10\\}$, $A = \\{2, 4, 6, 8, 10\\}$ and $B = \\{3, 6, 9\\}$: $A \\cap B = \\{6\\}$ and $A \\cup B = \\{2, 3, 4, 6, 8, 9, 10\\}$.',
          "The **complement** $A'$ is everything in $\\mathscr{E}$ that is **not** in $A$. Here $A' = \\{1, 3, 5, 7, 9\\}$. Complements are always taken from the universal set, so $n(A') = n(\\mathscr{E}) - n(A)$.",
          "The symbols combine. $A \\cap B'$ means \"in $A$ and not in $B$\", which is $\\{2, 4, 8, 10\\}$. $(A \\cup B)'$ means \"not in the union\", so in neither set: $\\{1, 5, 7\\}$."
        ],
        tip: '$\\cup$ looks like a U, for **U**nion: everything from both sets. $\\cap$ is the other one: only the elements the two sets share.'
      },
      {
        title: 'Venn diagrams',
        body: [
          "A **Venn diagram** draws sets as pictures. The rectangle is the universal set and each set is a circle inside it. Where the circles overlap is $A \\cap B$; the space outside both circles is $(A \\cup B)'$.",
          'Two circles make **four regions**: $A$ only, both, $B$ only, and neither. Every element of $\\mathscr{E}$ goes in exactly one of them.',
          'To fill in a diagram, start with the overlap: the elements in both sets. Then put the rest of $A$ and the rest of $B$ in their own parts of the circles, and everything left over outside the circles.',
          "To shade a region such as $A \\cap B'$, go region by region and ask what the symbols ask. Is this region in $A$? Is it outside $B$? Shade it only if both answers are yes."
        ],
        tip: 'Check a finished diagram: every element of $\\mathscr{E}$ should appear exactly once, including the ones outside both circles.'
      },
      {
        title: 'Venn diagrams with numbers',
        body: [
          'Often a Venn diagram shows **how many** elements are in each region rather than the elements themselves. Start with the overlap again. If $14$ students play tennis and $5$ of them also swim, then $14 - 5 = 9$ play tennis **only**.',
          'Adding $n(A)$ and $n(B)$ counts the overlap twice, once in each circle. So to find the number in the union, take the overlap away once.',
          'The four regions add up to the total, $n(\\mathscr{E})$. That gives you an equation when a region is unknown: if a diagram shows $2x$, $x$, $9$ and $3$ and there are $30$ altogether, then $3x + 12 = 30$, so $x = 6$.'
        ],
        formula: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)',
        tip: 'A number given for a whole set includes the overlap. Before you write it in a circle, ask yourself: is this "$A$" or "$A$ only"?'
      }
    ],
    keyFacts: [
      {label: 'Intersection: the elements in both $A$ and $B$', tex: 'A \\cap B'},
      {label: 'Union: the elements in $A$ or $B$ or both', tex: 'A \\cup B'},
      {label: "Complement: the elements of $\\mathscr{E}$ not in $A$", tex: "n(A') = n(\\mathscr{E}) - n(A)"},
      {label: 'Number of elements in a union', tex: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)'},
      {label: 'A set described by a rule ($x$ an integer)', tex: '\\{x : 3 \\le x < 7\\} = \\{3, 4, 5, 6\\}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Listing an intersection, a union and a complement',
      level: 1,
      question: "$\\mathscr{E} = \\{x : x \\text{ is an integer}, 1 \\le x \\le 12\\}$, $A = \\{x : x \\text{ is a multiple of } 3\\}$ and $B = \\{x : x \\text{ is a factor of } 12\\}$. List the elements of (a) $A \\cap B$ (b) $A \\cup B$ (c) $A'$.",
      steps: [
        {text: 'Write each set out in full first. The universal set is the whole numbers from $1$ to $12$, so only those can be elements.', tex: 'A = \\{3, 6, 9, 12\\} \\qquad B = \\{1, 2, 3, 4, 6, 12\\}'},
        {text: '(a) The intersection is what the two lists have **in common**. Go through $A$ and keep each element that is also in $B$: $9$ is not a factor of $12$, so it drops out.', tex: 'A \\cap B = \\{3, 6, 12\\}'},
        {text: '(b) The union is everything from either list. Start with $B$, then add the elements of $A$ that are not there yet: only $9$. Shared elements are written once.', tex: 'A \\cup B = \\{1, 2, 3, 4, 6, 9, 12\\}'},
        {text: '(c) The complement is everything in $\\mathscr{E}$ that is not in $A$: cross the multiples of $3$ off the list from $1$ to $12$.', tex: "A' = \\{1, 2, 4, 5, 7, 8, 10, 11\\}"},
        {text: "Check the complement: $n(A) + n(A') = 4 + 8 = 12 = n(\\mathscr{E})$, as it should be."}
      ],
      answer: "$A \\cap B = \\{3, 6, 12\\}$, $A \\cup B = \\{1, 2, 3, 4, 6, 9, 12\\}$ and $A' = \\{1, 2, 4, 5, 7, 8, 10, 11\\}$."
    },
    {
      title: 'Counting with a Venn diagram',
      level: 2,
      question: 'In a class of $30$ students, $14$ play tennis, $11$ swim and $5$ do both. Draw a Venn diagram and find how many students do neither.',
      steps: [
        {text: 'Let $T$ be the set of students who play tennis and $S$ the set who swim. Start with the overlap, because it is the only number that is already one region on its own.', tex: 'n(T \\cap S) = 5'},
        {text: 'The $14$ tennis players include the $5$ who also swim. So the "tennis only" region holds $14 - 5$.', tex: '14 - 5 = 9'},
        {text: 'In the same way, the "swim only" region holds $11 - 5$.', tex: '11 - 5 = 6'},
        {text: 'So $9 + 5 + 6$ students are inside the circles. Everyone else in the class of $30$ does neither.', tex: 'n(T \\cup S) = 9 + 5 + 6 = 20 \\qquad 30 - 20 = 10'},
        {text: 'Check with the formula: $n(T \\cup S) = 14 + 11 - 5 = 20$ $\\checkmark$. The four regions $9$, $5$, $6$ and $10$ add up to $30$.'}
      ],
      answer: '$10$ students do neither.'
    },
    {
      title: 'Exam-style: an unknown overlap',
      level: 3,
      question: 'There are $40$ students in a year group. $25$ study French, $21$ study Spanish and $3$ study neither language. (a) Find the number of students who study both languages. (b) What fraction of the year group study French only? Give your answer in its simplest form.',
      steps: [
        {text: 'The overlap is unknown, so call it $x$ and put it where the circles cross. The $25$ French students include those $x$, so French only is $25 - x$. Likewise Spanish only is $21 - x$, and $3$ go outside.', tex: 'F \\text{ only} = 25 - x \\qquad S \\text{ only} = 21 - x'},
        {text: 'The four regions make up the whole year group, so they add up to $40$.', tex: '(25 - x) + x + (21 - x) + 3 = 40'},
        {text: 'Collect like terms: the numbers make $49$, and $-x + x - x = -x$.', tex: '49 - x = 40 \\quad\\Rightarrow\\quad x = 9'},
        {text: '(b) French only is $25 - 9 = 16$ students out of $40$. Divide the top and bottom by $8$ to simplify.', tex: '\\dfrac{16}{40} = \\dfrac{2}{5}'},
        {text: 'Check the regions: $16 + 9 + 12 + 3 = 40$ $\\checkmark$'}
      ],
      answer: '(a) $9$ students study both. (b) $\\frac{2}{5}$ of the year group study French only.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Adding the two set sizes to get the union: $n(A) = 17$, $n(B) = 12$ and $n(A \\cap B) = 4$, so $n(A \\cup B) = 17 + 12 = 29$.',
      right: 'Take the overlap away once: $n(A \\cup B) = 17 + 12 - 4 = 25$.',
      why: 'The $4$ elements in both sets are inside circle $A$ **and** inside circle $B$, so $17 + 12$ counts them twice. Check with the regions: $13 + 4 + 8 = 25$.'
    },
    {
      wrong: 'Writing a whole-set total in the "only" region: $16$ pupils play chess and $6$ of them also play badminton, so writing $16$ in the "chess only" part of the diagram.',
      right: 'Fill in the overlap first, then subtract: chess only $= 16 - 6 = 10$.',
      why: '"$16$ play chess" includes the $6$ who play both. The two regions of the chess circle together must make $16$: $10 + 6 = 16$.'
    },
    {
      wrong: "Forgetting the region outside the circles: with $\\mathscr{E} = \\{1, 2, \\ldots, 10\\}$, $A = \\{2, 4, 6, 8, 10\\}$ and $B = \\{3, 6, 9\\}$, writing $A' = \\{3, 9\\}$.",
      right: "$A'$ is everything in $\\mathscr{E}$ that is not in $A$, including the elements in neither circle: $A' = \\{1, 3, 5, 7, 9\\}$.",
      why: "The complement is taken from the universal set, not from the other circle. Check: $n(A) + n(A') = 5 + 5 = 10 = n(\\mathscr{E})$."
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: '$\\mathscr{E} = \\{1, 2, 3, \\ldots, 10\\}$, $A = \\{2, 4, 6, 8, 10\\}$ and $B = \\{1, 2, 3, 4, 5\\}$. List the elements of $A \\cap B$.',
      answer: {type: 'set', values: [2, 4], var: null},
      hint: 'Intersection means in **both** sets. Which numbers appear in both lists?',
      solution: ['$A \\cap B$ contains the elements that are in $A$ **and** in $B$.', 'Only $2$ and $4$ are in both lists, so $A \\cap B = \\{2, 4\\}$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: '$A = \\{1, 3, 5, 7, 9\\}$ and $B = \\{3, 6, 9, 12\\}$. List the elements of $A \\cup B$.',
      answer: {type: 'set', values: [1, 3, 5, 6, 7, 9, 12], var: null},
      hint: 'Union means in either set, or both. Put the two lists together and write each shared element only once.',
      solution: ['$A \\cup B$ contains everything in $A$ or $B$ or both.', '$3$ and $9$ are in both sets, but they are written once.', '$A \\cup B = \\{1, 3, 5, 6, 7, 9, 12\\}$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: "$\\mathscr{E} = \\{x : x \\text{ is an integer}, 1 \\le x \\le 10\\}$ and $P = \\{x : x \\text{ is a prime number}\\}$. List the elements of $P'$.",
      answer: {type: 'set', values: [1, 4, 6, 8, 9, 10], var: null},
      hint: "List $P$ first (a prime has exactly two factors, so $1$ is not prime). Then $P'$ is everything else in $\\mathscr{E}$.",
      solution: ['$\\mathscr{E} = \\{1, 2, 3, \\ldots, 10\\}$ and $P = \\{2, 3, 5, 7\\}$.', "$P'$ is everything in $\\mathscr{E}$ that is not prime: $P' = \\{1, 4, 6, 8, 9, 10\\}$.", "Check: $n(P) + n(P') = 4 + 6 = 10$ $\\checkmark$"]
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: "$n(\\mathscr{E}) = 24$ and $n(A) = 9$. Find $n(A')$.",
      answer: {type: 'number', value: 15},
      hint: "Every element of $\\mathscr{E}$ is either in $A$ or in $A'$, never both.",
      solution: ["$n(A') = n(\\mathscr{E}) - n(A)$", "$n(A') = 24 - 9 = 15$"]
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Which of these describes the shaded region of the Venn diagram?',
      figure: venn({shade: 'i'}),
      answer: {type: 'mcq', choices: ['$A \\cap B$', '$A \\cup B$', "$(A \\cap B)'$", '$B$'], correct: 0,
        why: {1: '$A \\cup B$ is both whole circles. Only the overlap is shaded: the part in **both** sets, which is the intersection.',
          2: "$(A \\cap B)'$ is everything **except** the overlap: the unshaded part.",
          3: 'The shaded part is inside $B$, but it is only part of $B$: it is inside $A$ as well.'}},
      hint: 'The shaded region is inside both circles. Which symbol means "in both"?',
      solution: ['The shaded region is the overlap of the two circles.', 'Elements there are in $A$ **and** in $B$, so it is $A \\cap B$.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'The Venn diagram shows the number of elements in each region: $7$ in $A$ only, $4$ in both $A$ and $B$, $9$ in $B$ only and $5$ in neither. Find $n(A)$.',
      figure: venn({regions: {a: [7], i: [4], b: [9], o: [5]}}),
      answer: {type: 'number', value: 11},
      hint: '$n(A)$ counts everything inside circle $A$, and that includes the overlap.',
      solution: ['Circle $A$ is made of two regions: $A$ only and the overlap.', '$n(A) = 7 + 4 = 11$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: '$n(A) = 17$, $n(B) = 12$ and $n(A \\cap B) = 4$. Find $n(A \\cup B)$.',
      answer: {type: 'number', value: 25},
      hint: 'Adding $n(A)$ and $n(B)$ counts the elements in both sets twice. Take them away once.',
      solution: ['$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$', '$= 17 + 12 - 4 = 25$', 'Check with the regions: $A$ only $= 13$, both $= 4$, $B$ only $= 8$, and $13 + 4 + 8 = 25$ $\\checkmark$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'There are $32$ pupils in a club. $16$ play chess, $13$ play badminton and $6$ play both. How many pupils play exactly one of these games?',
      answer: {type: 'number', value: 17},
      hint: '"Exactly one" means chess only or badminton only. Fill in the overlap first, then subtract it from each total.',
      solution: ['Chess only: $16 - 6 = 10$', 'Badminton only: $13 - 6 = 7$', 'Exactly one game: $10 + 7 = 17$ pupils.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Which of these describes the shaded region of the Venn diagram?',
      figure: venn({shade: 'a'}),
      answer: {type: 'mcq', choices: ["$A \\cap B'$", '$A$', "$B'$", "$A' \\cap B$"], correct: 0,
        why: {1: '$A$ is the whole circle, overlap included. Here the overlap is not shaded.',
          2: "$B'$ is everything outside circle $B$, which includes the region outside both circles as well.",
          3: "$A' \\cap B$ is the part of $B$ outside $A$: the crescent on the other side."}},
      hint: 'The shaded region is inside one circle and outside the other. Describe it with "and".',
      solution: ['The shaded region is inside $A$ but outside $B$.', "Outside $B$ is $B'$, so the region is in $A$ **and** in $B'$: $A \\cap B'$."]
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: "The Venn diagram shows the elements of $\\mathscr{E} = \\{1, 2, 3, \\ldots, 9\\}$ and of the sets $A$ and $B$. List the elements of $B'$.",
      figure: venn({regions: {a: [1, 3, 7], i: [5, 9], b: [2, 4], o: [6, 8]}}),
      answer: {type: 'set', values: [1, 3, 6, 7, 8], var: null},
      hint: "$B'$ is everything **not** in circle $B$. That includes the numbers outside both circles.",
      solution: ['$B = \\{2, 4, 5, 9\\}$: the numbers anywhere inside circle $B$.', "$B'$ is every other element of $\\mathscr{E}$: $B' = \\{1, 3, 6, 7, 8\\}$.", "Check: $n(B) + n(B') = 4 + 5 = 9$ $\\checkmark$"]
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: '$\\mathscr{E} = \\{x : x \\text{ is an integer}, 1 \\le x \\le 20\\}$, $A = \\{x : x \\text{ is a multiple of } 4\\}$ and $B = \\{x : x \\text{ is a factor of } 20\\}$. Find $n(A \\cup B)$.',
      answer: {type: 'number', value: 9},
      hint: 'List both sets in full, using only the numbers from $1$ to $20$. Then count the union, writing shared elements once.',
      solution: ['$A = \\{4, 8, 12, 16, 20\\}$ and $B = \\{1, 2, 4, 5, 10, 20\\}$.', '$4$ and $20$ are in both, so $A \\cup B = \\{1, 2, 4, 5, 8, 10, 12, 16, 20\\}$.', '$n(A \\cup B) = 9$. Check: $5 + 6 - 2 = 9$ $\\checkmark$']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: '$A = \\{x : x \\text{ is an integer}, -2 \\le x < 3\\}$ and $B = \\{x : x \\text{ is an integer}, 0 < x \\le 5\\}$. List the elements of $A \\cap B$.',
      answer: {type: 'set', values: [1, 2], var: null},
      hint: 'List each set first. Check the ends: $\\le$ includes the end number, but $<$ leaves it out.',
      solution: ['$A = \\{-2, -1, 0, 1, 2\\}$: $-2$ is included, $3$ is not.', '$B = \\{1, 2, 3, 4, 5\\}$: $0$ is not included, $5$ is.', '$A \\cap B = \\{1, 2\\}$']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'There are $30$ students in a class. $18$ study Art, $15$ study Music and $4$ study neither subject. Find the number of students who study both subjects.',
      answer: {type: 'number', value: 7},
      hint: 'First find how many students study at least one subject. Then compare that with $18 + 15$, which counts the overlap twice.',
      solution: ['At least one subject: $30 - 4 = 26$ students.', '$18 + 15 = 33$ counts the students who study both twice.', 'Both: $33 - 26 = 7$', 'Check the regions: $11 + 7 + 8 + 4 = 30$ $\\checkmark$']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'The Venn diagram shows the number of elements in each region: $2x$ in $A$ only, $x$ in $A \\cap B$, $9$ in $B$ only and $3$ outside both circles. $n(\\mathscr{E}) = 30$. Find $n(A)$.',
      figure: venn({regions: {a: ['$2x$'], i: ['$x$'], b: ['$9$'], o: ['$3$']}}),
      answer: {type: 'number', value: 18},
      hint: 'The four regions add up to $n(\\mathscr{E})$. Use that to find $x$ first.',
      solution: ['$2x + x + 9 + 3 = 30$', '$3x + 12 = 30$, so $3x = 18$ and $x = 6$.', '$n(A) = 2x + x = 3x = 18$']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: '$50$ people were asked which drinks they like. $28$ like tea, $30$ like coffee and $6$ like neither. What fraction of the people like tea but not coffee? Give your answer in its simplest form.',
      answer: {type: 'number', value: 0.28, exact: '7/25', form: 'fraction'},
      hint: 'Find the overlap first: how many like at least one drink, and how does that compare with $28 + 30$?',
      solution: ['At least one drink: $50 - 6 = 44$. Both: $28 + 30 - 44 = 14$.', 'Tea but not coffee: $28 - 14 = 14$ people.', 'Fraction: $\\dfrac{14}{50} = \\dfrac{7}{25}$']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Which of these describes the shaded region of the Venn diagram?',
      figure: venn({shade: 'ibo'}),
      answer: {type: 'mcq', choices: ["$A' \\cup B$", "$A' \\cap B$", "$(A \\cap B)'$", "$A \\cap B'$"], correct: 0,
        why: {1: "$A' \\cap B$ is only the part of $B$ outside $A$. The shading also covers the overlap and the outside region, so it is a union.",
          2: "$(A \\cap B)'$ is everything except the overlap. Here the overlap **is** shaded, and the left-hand crescent is not.",
          3: "$A \\cap B'$ is the unshaded part, not the shaded one."}},
      hint: 'Only one region is not shaded. Describe what **is** shaded: which set covers everything outside $A$, and what else is added?',
      solution: ["Everything is shaded except the part of $A$ outside $B$.", "Outside $A$ is $A'$. Adding the whole of circle $B$ fills in the overlap too.", "So the shaded region is $A' \\cup B$."]
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: "$\\mathscr{E} = \\{x : x \\text{ is an integer}, 1 \\le x \\le 20\\}$, $P = \\{x : x \\text{ is a prime number}\\}$ and $Q = \\{x : x \\text{ is an odd number}\\}$. Find $n((P \\cup Q)')$.",
      answer: {type: 'number', value: 9},
      hint: "$(P \\cup Q)'$ is the numbers that are neither prime nor odd. Which prime is not odd?",
      solution: ['$Q$ is the $10$ odd numbers. Every prime except $2$ is odd, so $P \\cup Q$ is the odd numbers and $2$: $11$ elements.',
        "$(P \\cup Q)'$ is the even numbers except $2$: $\\{4, 6, 8, 10, 12, 14, 16, 18, 20\\}$.", "$n((P \\cup Q)') = 20 - 11 = 9$"]
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // List A ∩ B, A ∪ B or a complement, with the sets listed or described by a rule
      id: 'g-list', level: 1,
      make(r) {
        const [A, B] = r.pick(LETTERS);
        let N = 10, p = PROPS[0], q = PROPS[2], SA = [], SB = [], ans = [], op = 'n';
        for (let k = 0; k < 60; k++) {
          N = r.pick([10, 12, 15, 20]);
          const ok = PROPS.filter(x => x.min <= N);
          [p, q] = r.pickN(ok, 2);
          SA = range(1, N).filter(p.t); SB = range(1, N).filter(q.t);
          op = r.pick(['n', 'u', 'cA', 'cB']);
          const both = SA.filter(x => SB.includes(x));
          ans = op === 'n' ? both : op === 'u' ? range(1, N).filter(x => SA.includes(x) || SB.includes(x))
            : range(1, N).filter(x => !(op === 'cA' ? SA : SB).includes(x));
          const sizesOk = SA.length >= 2 && SB.length >= 2 && SA.length <= 10 && SB.length <= 10 && both.length >= 1 && both.length < Math.min(SA.length, SB.length);
          if (sizesOk && ans.length >= 1 && ans.length <= 9) break;
          N = 10; p = PROPS[0]; q = PROPS[2]; SA = [2, 4, 6, 8, 10]; SB = [3, 6, 9]; op = 'n'; ans = [6];
        }
        const listed = r.chance(0.5);
        const L = op === 'cB' ? B : A;
        const qTex = op === 'n' ? `${A} \\cap ${B}` : op === 'u' ? `${A} \\cup ${B}` : `${L}'`;
        const univ = listed ? `${E} = \\{1, 2, 3, \\ldots, ${N}\\}` : `${E} = \\{x : x \\text{ is an integer}, 1 \\le x \\le ${N}\\}`;
        const sets = listed ? `$${A} = ${set(SA)}$ and $${B} = ${set(SB)}$` : `$${A} = \\{x : ${p.rule}\\}$ and $${B} = \\{x : ${q.rule}\\}$`;
        const hint = op === 'n' ? 'Intersection means in **both** sets. Go through one list and keep the elements that are also in the other.'
          : op === 'u' ? 'Union means in either set, or both. Put the two lists together and write each shared element only once.'
            : `The complement is everything in $${E}$ that is **not** in $${L}$. Go through $1$ to $${N}$ and leave out the elements of $${L}$.`;
        const last = op === 'n' ? `The elements in **both** lists: $${qTex} = ${set(ans)}$`
          : op === 'u' ? `Everything in either list, each written once: $${qTex} = ${set(ans)}$`
            : `Everything in $${E}$ that is not in $${L}$: $${qTex} = ${set(ans)}$`;
        return {
          level: 1, calc: false,
          prompt: `$${univ}$, ${sets}. List the elements of $${qTex}$.`,
          answer: {type: 'set', values: ans, var: null},
          hint: listed ? hint : `${hint} Start by listing each set, using only the numbers in $${E}$.`,
          solution: [
            ...(listed ? [] : [`$${A} = ${set(SA)}$ and $${B} = ${set(SB)}$`]),
            last,
            ...(op === 'cA' || op === 'cB' ? [`Check: $n(${L}) + n(${L}') = ${(op === 'cA' ? SA : SB).length} + ${ans.length} = ${N}$ $\\checkmark$`] : [])
          ]
        };
      }
    },
    {
      // Read n(A), n(B′), n(A ∪ B), n(ℰ)… from a Venn diagram of counts
      id: 'g-read-venn', level: 1,
      make(r) {
        const [A, B] = r.pick(LETTERS);
        const a = r.int(3, 15), i = r.int(1, 9), b = r.int(3, 15), o = r.int(1, 9);
        const ask = r.pick(['A', 'B', 'cA', 'cB', 'u', 'E']);
        const Q = {
          A: {t: `n(${A})`, v: a + i, w: [a, i], hint: `$n(${A})$ counts everything inside circle $${A}$, and that includes the overlap.`, why: `Circle $${A}$ is made of $${A}$ only and the overlap.`},
          B: {t: `n(${B})`, v: b + i, w: [i, b], hint: `$n(${B})$ counts everything inside circle $${B}$, and that includes the overlap.`, why: `Circle $${B}$ is made of the overlap and $${B}$ only.`},
          cA: {t: `n(${A}')`, v: b + o, w: [b, o], hint: `$${A}'$ is everything outside circle $${A}$, including the region outside both circles.`, why: `Outside circle $${A}$ are $${B}$ only and the region outside both circles.`},
          cB: {t: `n(${B}')`, v: a + o, w: [a, o], hint: `$${B}'$ is everything outside circle $${B}$, including the region outside both circles.`, why: `Outside circle $${B}$ are $${A}$ only and the region outside both circles.`},
          u: {t: `n(${A} \\cup ${B})`, v: a + i + b, w: [a, i, b], hint: 'The union is everything inside the circles. Count each region once.', why: 'The union is the three regions inside the circles.'},
          E: {t: `n(${E})`, v: a + i + b + o, w: [a, i, b, o], hint: 'The universal set is every region, including the one outside both circles.', why: 'The universal set is all four regions.'}
        }[ask];
        return {
          level: 1, calc: false,
          prompt: `The Venn diagram shows the number of elements in each region: $${a}$ in $${A}$ only, $${i}$ in both, $${b}$ in $${B}$ only and $${o}$ in neither. Find $${Q.t}$.`,
          figure: venn({names: [A, B], regions: {a: [a], i: [i], b: [b], o: [o]}}),
          answer: {type: 'number', value: Q.v},
          hint: Q.hint,
          solution: [Q.why, `$${Q.t} = ${Q.w.join(' + ')} = ${Q.v}$`]
        };
      }
    },
    {
      // List (or count) a combined region such as A ∩ B′ or (A ∪ B)′ from a diagram of elements
      id: 'g-venn-elements', level: 2,
      make(r) {
        const [A, B] = r.pick(LETTERS);
        const k = {a: r.int(2, 4), i: r.int(1, 3), b: r.int(2, 4), o: r.int(1, 3)};
        const N = k.a + k.i + k.b + k.o;
        const pool = r.shuffle(range(1, N));
        const reg = {};
        let at = 0;
        for (const key of ['a', 'i', 'b', 'o']) { reg[key] = pool.slice(at, at + k[key]).sort((x, y) => x - y); at += k[key]; }
        const choices = r.shuffle(NOTATIONS.slice(2, 10));
        const pick = choices.find(n => [...n.s].reduce((s, key) => s + k[key], 0) <= 8) || NOTATIONS[4];
        const ans = [...pick.s].flatMap(key => reg[key]).sort((x, y) => x - y);
        const qTex = pick.t(A, B);
        const count = r.chance(0.3);
        return {
          level: 2, calc: false,
          prompt: `The Venn diagram shows the elements of $${E} = \\{1, 2, 3, \\ldots, ${N}\\}$ and of the sets $${A}$ and $${B}$. ${count ? `Find $n(${qTex})$.` : `List the elements of $${qTex}$.`}`,
          figure: venn({names: [A, B], regions: reg}),
          answer: count ? {type: 'number', value: ans.length} : {type: 'set', values: ans, var: null},
          hint: `$${qTex}$ means ${pick.means(A, B)}. Go region by region and ask whether it fits.`,
          solution: [`$${qTex}$ means ${pick.means(A, B)}.`, `On the diagram that is ${WHERE[pick.s](A, B)}.`,
            count ? `Those regions hold $${set(ans)}$, so $n(${qTex}) = ${ans.length}$.` : `So $${qTex} = ${set(ans)}$.`]
        };
      }
    },
    {
      // Name a shaded region (choosing the notation is the skill)
      id: 'g-shade', level: 2,
      make(r) {
        const [A, B] = r.pick(LETTERS);
        const right = r.pick(NOTATIONS.slice(0, 10));
        const comp = s => ['a', 'i', 'b', 'o'].filter(k => !s.includes(k)).join('');
        // ∪ ↔ ∩ swaps, and the dash on the other letter
        const SWAP = {i: 'aib', aib: 'i', a: 'aio', aio: 'a', b: 'ibo', ibo: 'b', o: 'abo', abo: 'o', bo: 'ai', ao: 'ib'};
        const MOVE = {a: 'b', b: 'a', aio: 'ibo', ibo: 'aio', bo: 'ao', ao: 'bo', i: 'ib', aib: 'ai', o: 'bo', abo: 'ao'};
        const bySet = s => NOTATIONS.find(n => n.s === s);
        const picked = [right];
        for (const s of [SWAP[right.s], comp(right.s), MOVE[right.s], ...r.shuffle(NOTATIONS.map(n => n.s))]) {
          const n = bySet(s);
          if (n && !picked.includes(n) && picked.length < 4) picked.push(n);
        }
        const why = {};
        picked.slice(1).forEach((n, j) => {
          why[j + 1] = n.s === comp(right.s) ? `$${n.t(A, B)}$ is ${WHERE[n.s](A, B)}: that is the unshaded part, not the shaded one.`
            : `$${n.t(A, B)}$ is ${WHERE[n.s](A, B)}, but the shaded region is ${WHERE[right.s](A, B)}.`;
        });
        const ask = r.pick([`The Venn diagram shows the sets $${A}$ and $${B}$. Which of these describes the shaded region?`,
          `Which set is shaded in the Venn diagram of $${A}$ and $${B}$?`,
          `Choose the correct description of the shaded region, using the sets $${A}$ and $${B}$.`]);
        return {
          level: 2, calc: false,
          prompt: ask,
          figure: venn({names: [A, B], shade: right.s}),
          answer: {type: 'mcq', choices: picked.map(n => `$${n.t(A, B)}$`), correct: 0, why},
          hint: 'Go region by region: which of the four regions are shaded? Then test each option: which regions does it cover?',
          solution: [`The shaded region is ${WHERE[right.s](A, B)}.`, `Those are exactly the elements ${right.means(A, B)}, so it is $${right.t(A, B)}$.`]
        };
      }
    },
    {
      // n(A ∪ B) = n(A) + n(B) − n(A ∩ B), used forwards and backwards
      id: 'g-union-count', level: 2,
      make(r) {
        const [A, B] = r.pick(LETTERS);
        const i = r.int(2, 12), a = i + r.int(2, 15), b = i + r.int(2, 15), u = a + b - i, o = r.int(2, 10), T = u + o;
        const kind = r.pick(['union', 'union', 'inter', 'neither']);
        const nA = `n(${A})`, nB = `n(${B})`, nI = `n(${A} \\cap ${B})`, nU = `n(${A} \\cup ${B})`;
        if (kind === 'union') {
          return {
            level: 2, calc: false,
            prompt: `$${nA} = ${a}$, $${nB} = ${b}$ and $${nI} = ${i}$. Find $${nU}$.`,
            answer: {type: 'number', value: u},
            hint: `Adding $${nA}$ and $${nB}$ counts the elements in both sets twice. Take them away once.`,
            solution: [`$${nU} = ${nA} + ${nB} - ${nI}$`, `$= ${a} + ${b} - ${i} = ${u}$`,
              `Check with the regions: $${a - i} + ${i} + ${b - i} = ${u}$ $\\checkmark$`]
          };
        }
        if (kind === 'inter') {
          return {
            level: 2, calc: false,
            prompt: `$${nA} = ${a}$, $${nB} = ${b}$ and $${nU} = ${u}$. Find $${nI}$.`,
            answer: {type: 'number', value: i},
            hint: `$${nA} + ${nB}$ is more than $${nU}$, because it counts the elements in both sets twice. How many extra are there?`,
            solution: [`$${nA} + ${nB} = ${a} + ${b} = ${a + b}$ counts the overlap twice.`, `$${nI} = ${a + b} - ${u} = ${i}$`]
          };
        }
        return {
          level: 2, calc: false,
          prompt: `$n(${E}) = ${T}$, $${nA} = ${a}$, $${nB} = ${b}$ and $${nI} = ${i}$. Find $n((${A} \\cup ${B})')$.`,
          answer: {type: 'number', value: o},
          hint: `$(${A} \\cup ${B})'$ is everything outside both circles. Find $${nU}$ first, then subtract it from $n(${E})$.`,
          solution: [`$${nU} = ${a} + ${b} - ${i} = ${u}$`, `$n((${A} \\cup ${B})') = ${T} - ${u} = ${o}$`]
        };
      }
    },
    {
      // Two groups in context: find both, neither, exactly one, or a fraction of the total
      id: 'g-context', level: 3,
      make(r) {
        const c = r.pick(GROUPS);
        const i = r.int(2, 12), ao = r.int(3, 15), bo = r.int(3, 15), o = r.int(2, 9);
        const N = ao + i + bo + o, a = ao + i, b = bo + i;
        const kind = r.pick(['both', 'both', 'neither', 'one', 'frac']);
        const check = `Check the regions: $${ao} + ${i} + ${bo} + ${o} = ${N}$ $\\checkmark$`;
        if (kind === 'both' || kind === 'frac') {
          const frac = kind === 'frac';
          return {
            level: 3, calc: false,
            prompt: `${c.intro(N)} $${a}$ ${c.a}, $${b}$ ${c.b} and $${o}$ ${c.none}. ${frac ? `What fraction of the ${c.noun} ${c.aOnly}? Give your answer in its simplest form.` : `Find the number of ${c.noun} who ${c.both}.`}`,
            answer: frac ? {type: 'number', value: ao / N, exact: `${ao}/${N}`, form: 'fraction'} : {type: 'number', value: i},
            hint: `First find how many are in at least one of the two groups. Then compare that with $${a} + ${b}$, which counts the overlap twice.`,
            solution: [`At least one: $${N} - ${o} = ${N - o}$`, `Both: $${a} + ${b} - ${N - o} = ${i}$`,
              ...(frac ? [`Only the first: $${a} - ${i} = ${ao}$, so the fraction is $\\dfrac{${ao}}{${N}}${tex.frac(ao, N) === `\\frac{${ao}}{${N}}` ? '' : ` = ${tex.frac(ao, N).replace('\\frac', '\\dfrac')}`}$`] : [check])]
          };
        }
        if (kind === 'neither') {
          return {
            level: 3, calc: false,
            prompt: `${c.intro(N)} $${a}$ ${c.a}, $${b}$ ${c.b} and $${i}$ ${c.both}. Find the number of ${c.noun} who ${c.none}.`,
            answer: {type: 'number', value: o},
            hint: 'Find how many are in at least one group: add the two totals, then take the overlap away once. The rest are in neither.',
            solution: [`At least one: $${a} + ${b} - ${i} = ${N - o}$`, `Neither: $${N} - ${N - o} = ${o}$`, check]
          };
        }
        return {
          level: 3, calc: false,
          prompt: `${c.intro(N)} $${a}$ ${c.a}, $${b}$ ${c.b} and $${i}$ ${c.both}. How many ${c.noun} ${c.one}?`,
          answer: {type: 'number', value: ao + bo},
          hint: 'Exactly one means one group **only**. Fill in the overlap first, then subtract it from each total.',
          solution: [`Only the first: $${a} - ${i} = ${ao}$`, `Only the second: $${b} - ${i} = ${bo}$`, `Exactly one: $${ao} + ${bo} = ${ao + bo}$`]
        };
      }
    },
    {
      // Regions given in terms of x: the four regions add up to n(ℰ)
      id: 'g-algebra', level: 3,
      make(r) {
        const [A, B] = r.pick(LETTERS);
        const x = r.int(2, 9);
        const alpha = r.pick([[2, 1, 0, 0], [1, 1, 2, 0], [3, 1, 1, 0], [0, 1, 2, 1], [2, 1, 1, 0], [1, 0, 2, 1], [3, 1, 0, 1], [1, 1, 3, 0]]);
        const beta = alpha.map(k => (k === 0 ? r.int(2, 12) : r.chance(0.5) ? 0 : r.int(1 - k * x, 5)));
        const vals = alpha.map((k, j) => k * x + beta[j]);
        if (vals.some(v => v < 1)) beta.forEach((_, j) => { if (vals[j] < 1) { beta[j] = 0; vals[j] = alpha[j] * x; } });
        const exprs = alpha.map((k, j) => tex.poly([k, beta[j]]));
        const N = vals.reduce((s, v) => s + v, 0), SA = alpha.reduce((s, k) => s + k, 0), SB = beta.reduce((s, v) => s + v, 0);
        const askA = alpha[0] + alpha[1] > 0 && r.chance(0.45);
        const nA = vals[0] + vals[1];
        const total = tex.poly([SA, SB]);
        return {
          level: 3, calc: false,
          prompt: `The Venn diagram shows the number of elements in each region: $${exprs[0]}$ in $${A}$ only, $${exprs[1]}$ in $${A} \\cap ${B}$, $${exprs[2]}$ in $${B}$ only and $${exprs[3]}$ outside both circles. $n(${E}) = ${N}$. Find ${askA ? `$n(${A})$` : 'the value of $x$'}.`,
          figure: venn({names: [A, B], regions: {a: [`$${exprs[0]}$`], i: [`$${exprs[1]}$`], b: [`$${exprs[2]}$`], o: [`$${exprs[3]}$`]}}),
          answer: {type: 'number', value: askA ? nA : x},
          hint: `The four regions add up to $n(${E}) = ${N}$. Write that as an equation${askA ? ' and solve it for $x$ first' : ''}.`,
          solution: [`$${exprs.map(br).join(' + ')} = ${N}$`, `$${total} = ${N}$`,
            SB ? `$${SA === 1 ? '' : SA}x = ${N - SB}$, so $x = ${x}$` : `$x = ${N} \\div ${SA} = ${x}$`,
            ...(askA ? [`$n(${A}) = ${br(exprs[0])} + ${br(exprs[1])} = ${vals[0]} + ${vals[1]} = ${nA}$`] : [])]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colours: circle A blue, circle B pink, shaded regions green (in "Counting twice", A blue and B pink overlap).
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: VIEW, equal: true},
        beats: [
          {say: 'Thirty students. Fourteen play tennis, eleven swim, and five do both. How many do neither?',
            do: [{title: 'Sets and Venn diagrams'}, {text: '$30$ students: $14$ play tennis, $11$ swim, $5$ do both. How many do neither?'},
              {draw: vennFrame({names: ['T', 'S']})}]},
          {say: 'Quick guess: fourteen plus eleven is twenty five, so five do neither. Wrong! The five who do both were counted twice.',
            do: [{math: '30 - (14 + 11) = 5', id: 'g', note: 'the $5$ who do both are counted twice'}, {strike: 'g'}]},
          {say: 'A Venn diagram puts every student in exactly one region, so nobody is counted twice.',
            do: [{draw: put({a: ['?'], i: ['?'], b: ['?'], o: ['?']}, {color: 'yellow'})}, {text: 'Every student goes in **exactly one** region.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Set notation',
        layout: 'board',
        beats: [
          {say: 'A set is a collection of things, called its elements. We list them inside curly brackets.',
            do: [{title: 'Sets and notation'}, {math: 'A = \\{2, 4, 6, 8, 10\\}', id: 'A', note: 'the **elements** of $A$'}]},
          {say: 'Each element is listed once. n of A is the number of elements in A: here, five.',
            do: [{math: 'n(A) = 5', id: 'n', note: 'the **number** of elements'}]},
          {say: 'A rule works too: the set of x such that x is a factor of twelve. That is one, two, three, four, six and twelve.',
            do: [{math: 'B = \\{x : x \\text{ is a factor of } 12\\}', id: 'B'}, {math: 'B = \\{1, 2, 3, 4, 6, 12\\}', id: 'B2'}]},
          {say: 'For whole numbers, this rule includes three but not seven: three, four, five and six.',
            do: [{math: '\\{x : 3 \\le x < 7\\} = \\{3, 4, 5, 6\\}', id: 'ineq', note: '$\\le$ includes $3$; $<$ leaves out $7$'}]},
          {say: 'The universal set, a curly E, holds everything in the question. Here, the numbers one to ten.',
            do: [{math: '\\mathscr{E} = \\{1, 2, 3, \\ldots, 10\\}', id: 'E', note: 'the **universal set**'}, {box: 'E'}]}
        ]
      },
      {
        chapter: 'Venn diagrams',
        layout: 'split',
        figure: {view: VIEW, equal: true},
        beats: [
          {say: 'Let us draw a Venn diagram. A is the even numbers and B the multiples of three, up to ten.',
            do: [{title: 'Drawing a Venn diagram'}, {math: 'A = \\{2, 4, 6, 8, 10\\}', id: 'A'}, {math: 'B = \\{3, 6, 9\\}', id: 'B'}]},
          {say: 'The rectangle is the universal set, and each set is a circle inside it.',
            do: [{draw: vennFrame()}]},
          {say: 'Start with the overlap. Six is even and a multiple of three, so it goes where the circles cross.',
            do: [{draw: put({i: RUN.i}, {id: 'e'})}, {math: '6 \\text{ is in both}', id: 'six'}]},
          {say: 'The rest of A goes in the rest of circle A: two, four, eight and ten. The rest of B: three and nine.',
            do: [{draw: put({a: RUN.a})}, {draw: put({b: RUN.b})}]},
          {say: 'One, five and seven are in neither set. They go in the rectangle, outside both circles.',
            do: [{draw: put({o: RUN.o}, {id: 'out'})}]},
          {say: 'Every number appears exactly once. Two circles make four regions: A only, both, B only, and neither.',
            do: [{text: 'Each element of $\\mathscr{E}$ appears exactly once. $\\checkmark$', tone: 'good'},
              {text: 'Four regions: $A$ only, both, $B$ only, neither.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Union, intersection, complement',
        layout: 'split',
        figure: {view: VIEW, equal: true},
        beats: [
          {say: 'Same diagram. Now let us read the set symbols from it.',
            do: [{title: 'Reading the symbols'}, {draw: [...vennFrame(), ...put(RUN)]}]},
          {say: 'A intersection B means in both sets: the overlap. So A intersection B is just six.',
            do: [{draw: shadeOver('i', {id: 'si'})}, {math: 'A \\cap B = \\{6\\}', id: 'm1', note: 'in **both**'}]},
          {say: 'A union B means in A or B, or both: the two whole circles. Six is listed once, not twice.',
            do: [{fade: 'si'}, {draw: [...shadeItems('aib', {id: 'sv'}), ...shadeOver('aib', {id: 'su'})]}, {math: 'A \\cup B = \\{2, 3, 4, 6, 8, 9, 10\\}', id: 'm2', note: 'in $A$ **or** $B$'}]},
          {say: 'A dash, the complement of A, is everything not in A. That includes one, five and seven, outside both circles.',
            do: [{fade: 'su'}, {fade: 'sv'}, {draw: shadeOver('bo', {id: 'sc'})}, {math: "A' = \\{1, 3, 5, 7, 9\\}", id: 'm3', note: '**not** in $A$'}]},
          {say: 'Symbols combine. A intersection B dash means in A, and not in B: two, four, eight and ten.',
            do: [{fade: 'sc'}, {fade: 'sc2'}, {draw: shadeOver('a', {id: 'sa'})}, {math: "A \\cap B' = \\{2, 4, 8, 10\\}", id: 'm4'}]},
          {say: 'And the complement of A union B is everything outside both circles: one, five and seven.',
            do: [{fade: 'sa'}, {fade: 'sa2'}, {draw: shadeOver('o', {id: 'so'})}, {math: "(A \\cup B)' = \\{1, 5, 7\\}", id: 'm5'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: VIEW, equal: true},
        beats: [
          {say: 'Your turn, with the same diagram. List the elements of A dash intersection B.',
            do: [{title: 'Your turn'}, {draw: [...vennFrame(), ...put(RUN)]}, {math: "A' \\cap B", id: 'q1'}, {try: "List the elements of $A' \\cap B$.", seconds: 8}]},
          {say: 'Not in A, but in B: that is the rest of circle B. Three and nine.',
            do: [{answer: "$A' \\cap B = \\{3, 9\\}$"}, {draw: shadeOver('b', {id: 'sb'})}]},
          {say: 'One more. How many elements are in B dash?',
            do: [{fade: 'sb'}, {fade: 'sb2'}, {math: "n(B')", id: 'q2'}, {try: "Find $n(B')$.", seconds: 7}]},
          {say: 'Everything outside circle B. That is ten take away the three in B: seven.',
            do: [{answer: "$n(B') = 10 - 3 = 7$"}, {draw: shadeOver('ao', {id: 'sd'})}]}
        ]
      },
      {
        chapter: 'Counting with a Venn diagram',
        layout: 'split',
        figure: {view: VIEW, equal: true},
        beats: [
          {say: 'Back to the thirty students. Now each region shows how many students it holds.',
            do: [{title: 'Counting with a Venn diagram'}, {text: '$30$ students: $14$ tennis, $11$ swim, $5$ both.'}, {draw: vennFrame({names: ['T', 'S']})}]},
          {say: 'Always start with the overlap: five do both.',
            do: [{draw: put({i: CLASS.i})}, {math: 'n(T \\cap S) = 5', id: 'l1'}]},
          {say: 'Fourteen play tennis, but five of those are in the overlap. So tennis only is fourteen take away five: nine.',
            do: [{draw: put({a: CLASS.a})}, {math: '14 - 5 = 9', id: 'l2', note: 'tennis **only**'}]},
          {say: 'Swimming only is eleven take away five: six.',
            do: [{draw: put({b: CLASS.b})}, {math: '11 - 5 = 6', id: 'l3', note: 'swim **only**'}]},
          {say: 'That is twenty inside the circles, so the other ten do neither. Check: nine, five, six and ten make thirty.',
            do: [{draw: put({o: CLASS.o})}, {math: '30 - (9 + 5 + 6) = 10', id: 'ans', note: 'neither'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Common mistake',
        layout: 'split',
        figure: {view: VIEW, equal: true},
        beats: [
          {say: 'Why was the quick guess wrong? Fourteen is the whole tennis circle; eleven is the whole swimming circle.',
            do: [{title: 'Counting twice'}, {draw: [...vennFrame({names: ['T', 'S']}), ...put(CLASS)]}, {draw: shadeItems('ai', {color: 'blue', id: 'hT'}), at: 3}]},
          {say: 'Adding them counts the overlap twice, once in each circle. Look: it is shaded twice.',
            do: [{draw: shadeItems('ib', {color: 'pink', id: 'hS'})}, {math: '14 + 11 = 25', id: 'w', note: 'counts the $5$ twice'}]},
          {say: 'So take the overlap away once: twenty students do at least one sport.',
            do: [{math: 'n(T \\cup S) = 14 + 11 - 5 = 20', id: 'u'}, {box: 'u'}]},
          {say: 'For any two sets: n of A union B is n of A plus n of B, minus n of A intersection B.',
            do: [{math: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)', id: 'rule'}, {box: 'rule'}]},
          {say: 'The same slip on a diagram: writing fourteen in tennis only. But fourteen includes the overlap, so tennis only is nine.',
            do: [{draw: shadeItems('a', {color: 'yellow', id: 'hw'})}, {math: 'T \\text{ only} = 14', id: 'w2', note: 'wrong'}, {strike: 'w2'}, {math: 'T \\text{ only} = 14 - 5 = 9', id: 'r2'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: VIEW, equal: true},
        beats: [
          {say: 'Exam style. Forty students: twenty five study French, twenty one study Spanish, and three study neither. How many study both?',
            do: [{title: 'Exam-style'}, {text: '$40$ students: $25$ French, $21$ Spanish, $3$ neither. How many study both?'}, {draw: vennFrame({names: ['F', 'S']})}]},
          {say: 'We do not know the overlap, so call it x.',
            do: [{draw: put({i: ['$x$']}, {color: 'yellow'})}]},
          {say: 'So French only is twenty five minus x, Spanish only is twenty one minus x, and three go outside.',
            do: [{draw: put({a: ['$25 - x$'], b: ['$21 - x$'], o: ['$3$']})}]},
          {say: 'The four regions make all forty students.',
            do: [{math: '(25 - x) + x + (21 - x) + 3 = 40', id: 'e1'}]},
          {say: 'Collect like terms: forty nine minus x equals forty. So x is nine.',
            do: [{math: '49 - x = 40', id: 'e2'}, {math: 'x = 9', id: 'e3'}, {box: 'e3'}]},
          {say: 'Check: sixteen, nine, twelve and three make forty. Nine students study both.',
            do: [{math: '16 + 9 + 12 + 3 = 40 \\quad \\checkmark', id: 'chk'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: VIEW, equal: true},
        beats: [
          {say: 'To recap. Intersection: in both sets. Union: in either set, or both. Complement: not in the set.',
            do: [{title: 'Recap'}, {list: ['$A \\cap B$: in **both** sets', '$A \\cup B$: in $A$ or $B$ or both', "$A'$: in $\\mathscr{E}$ but **not** in $A$"]},
              {draw: [...vennFrame(), ...put({a: ['$A$ only'], i: ['both'], b: ['$B$ only']}, {color: 'yellow'}), {label: [5, 0.6], text: 'neither', color: 'yellow'}]}]},
          {say: 'With numbers, fill in the overlap first, then subtract it from each total. The four regions make the total.',
            do: [{math: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)', id: 'r'}, {box: 'r'}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
