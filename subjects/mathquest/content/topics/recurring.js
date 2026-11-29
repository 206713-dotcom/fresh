// Recurring decimals and three-set Venn diagrams (0580 Extended E1.4 and E1.2; 0607 E1.2): dot notation, why
// fractions recur, recurring decimal → fraction by "multiply and subtract" (pure repeats, repeats that start later,
// whole-number parts); the Extended set symbols ∈, ∉, ∅, ⊆, ⊈; and three-set Venn diagrams filled with elements or
// counts, from the centre outwards, including an unknown centre x. Two-set diagrams, ∪, ∩ and complements are in
// `sets`; terminating decimals and fraction arithmetic in `fractions`; probability from Venn diagrams is left to the
// probability topics. 0607 does not list recurring-decimal conversion, so only E1.2 is cited for it.
import {tex, simplify} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Recurring-decimal helpers. A decimal is w.pre(block): whole part w, digits pre that do not repeat, then the
// repeating block, e.g. 1.2(3) = 1.2333…, 0.(45) = 0.4545…
// ---------------------------------------------------------------------------------------------------
/** Dot notation as TeX: dot(0, '1', '23') → 0.1\dot{2}\dot{3}. */
const dot = (w, pre, b) => `${w}.${pre}${b.length === 1 ? `\\dot{${b}}` : `\\dot{${b[0]}}${b.slice(1, -1)}\\dot{${b[b.length - 1]}}`}`;
/** The decimal multiplied by 10^s, written out: rd(0, '', '45', 2) → 45.454545\ldots (tails stay block-aligned). */
function rd(w, pre, b, s = 0) {
  const L = b.length, T = L * Math.max(2, Math.ceil(6 / L));
  const D = pre + b.repeat(Math.ceil((s + T) / L) + 2);
  return `${w * 10 ** s + Number(D.slice(0, s) || 0)}.${s >= pre.length ? D.slice(s, s + T) : D.slice(0, pre.length + T)}\\ldots`;
}
/** Whole-number part of 10^s · x. */
const head = (w, pre, b, s) => w * 10 ** s + Number((pre + b.repeat(4)).slice(0, s) || 0);
/** Fraction and full working for w.pre(block). */
function convert(w, pre, b) {
  const m = pre.length, L = b.length, lo = 10 ** m, hi = 10 ** (m + L);
  const h1 = head(w, pre, b, m), h2 = head(w, pre, b, m + L), num = h2 - h1, den = hi - lo;
  const [p, q] = simplify(num, den), g = num / p;
  const lines = [`Let $x = ${rd(w, pre, b)}$.`];
  if (m === 0) lines.push(`The block has ${['one digit', 'two digits', 'three digits'][L - 1]}, so multiply by $${hi}$: $${hi}x = ${rd(w, pre, b, L)}$`);
  else lines.push(`$${lo}x = ${rd(w, pre, b, m)}$ and $${hi}x = ${rd(w, pre, b, m + L)}$ have the same tail.`);
  lines.push(`Subtract: $${hi}x - ${m ? `${lo}x` : 'x'} = ${h1 ? `${h2} - ${h1}` : h2}$, so $${den}x = ${num}$.`);
  const mixed = p > q ? ` $= ${Math.floor(p / q)}${tex.frac(p % q, q)}$` : '';
  lines.push(g > 1 ? `$x = ${tex.frac(num, den, true)} = ${tex.frac(p, q)}$ (divide top and bottom by $${g}$)${mixed}`
    : `$x = ${tex.frac(p, q)}$, already in its simplest form${mixed}`);
  return {p, q, lines, m, L, lo, hi};
}
const fracAnswer = (p, q) => ({type: 'number', value: p / q, exact: `${p}/${q}`, form: 'fraction'});
/** A repeating block of n digits that really has length n (not 33) and is not 0s or 9s. */
function pickBlock(r, n) {
  for (let t = 0; t < 60; t++) {
    const b = Array.from({length: n}, () => r.int(0, 9)).join('');
    const ok = n === 1 ? !/^[09]$/.test(b) : !/^(\d)\1*$/.test(b) && !/^[09]+$/.test(b);
    if (ok) return b;
  }
  return '27'.slice(0, n);
}
/** m non-repeating digits whose last digit differs from the block's last digit (else the repeat starts earlier). */
function pickPre(r, m, b) {
  let pre = '';
  for (let t = 0; t < 60 && m; t++) {
    pre = Array.from({length: m}, () => r.int(0, 9)).join('');
    if (pre[m - 1] !== b[b.length - 1] && pre[0] !== '9') break;   // no leading 9s: 0.99(5) sits awkwardly near 1
  }
  return pre;
}
const ASK_FRAC = [
  d => `Write $${d}$ as a fraction in its simplest form.`,
  d => `Convert the recurring decimal $${d}$ to a fraction in its lowest terms.`,
  d => `Express $${d}$ as a fraction. Give your answer in its simplest form.`,
  d => `$x = ${d}$. Find $x$ as a fraction in its simplest form.`
];

// ---------------------------------------------------------------------------------------------------
// Three-set Venn diagram geometry (drawing units). Rectangle (0.6, 0)–(9.4, 7.4); circles of radius 2.35:
// 0 = top left, 1 = top right, 2 = bottom. Regions are named by membership: a, b, c (one set only),
// ab, bc, ac (two sets only), abc (centre), o (outside).
// ---------------------------------------------------------------------------------------------------
const E = '\\mathscr{E}';
const VR = 2.35, VC = [[3.85, 4.6], [6.15, 4.6], [5, 2.6]], VIEW3 = [0.4, 9.6, -0.2, 7.6];
const KEYS = ['a', 'b', 'c', 'ab', 'bc', 'ac', 'abc', 'o'];
const MEM = {a: [1, 0, 0], b: [0, 1, 0], c: [0, 0, 1], ab: [1, 1, 0], bc: [0, 1, 1], ac: [1, 0, 1], abc: [1, 1, 1], o: [0, 0, 0]};
// Label spots: the point of each region farthest from its edges.
const SLOT = {abc: [5, 3.92], ab: [5, 5.7], ac: [3.48, 3.04], bc: [6.52, 3.04], a: [2.76, 5.22], b: [7.24, 5.22], c: [5, 1.34], o: [1.3, 0.85]};
const SPREAD = [[[0, 0]], [[-0.3, 0], [0.3, 0]], [[-0.34, 0.25], [0.34, 0.25], [0, -0.3]], [[-0.4, 0.27], [0.4, 0.27], [-0.4, -0.27], [0.4, -0.27]]];
const r2 = x => Math.round(x * 100) / 100;
const inC = (k, p) => Math.hypot(p[0] - VC[k][0], p[1] - VC[k][1]) < VR;
/** Crossing points of circles i and j: [inner (inside the third circle), outer]. */
function meet(i, j) {
  const [P, Q] = [VC[i], VC[j]], dx = Q[0] - P[0], dy = Q[1] - P[1], d = Math.hypot(dx, dy);
  const h = Math.sqrt(VR * VR - d * d / 4), mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2;
  const u = [mx - h * dy / d, my + h * dx / d], v = [mx + h * dy / d, my - h * dx / d];
  return inC(3 - i - j, u) ? [u, v] : [v, u];
}
const [I01, O01] = meet(0, 1), [I02, O02] = meet(0, 2), [I12, O12] = meet(1, 2);
/** Points along circle k from P towards Q, going the way whose middle has membership `want` for the other circles. */
function arc(k, P, Q, want) {
  const [cx, cy] = VC[k], a = Math.atan2(P[1] - cy, P[0] - cx);
  let d = Math.atan2(Q[1] - cy, Q[0] - cx) - a;
  while (d <= 0) d += 2 * Math.PI;
  const at = t => [cx + VR * Math.cos(t), cy + VR * Math.sin(t)];
  if (![0, 1, 2].every(o => o === k || inC(o, at(a + d / 2)) === !!want[o])) d -= 2 * Math.PI;
  const n = Math.ceil(Math.abs(d) / 0.1);
  return Array.from({length: n}, (_, s) => at(a + d * s / n).map(r2));
}
// Each region's boundary: vertex, circle to follow, vertex, circle, vertex, circle (back to the start).
const EDGES = {
  abc: [I01, 0, I02, 2, I12, 1], ab: [O01, 0, I02, 2, I12, 1], ac: [O02, 0, I01, 1, I12, 2], bc: [O12, 1, I01, 0, I02, 2],
  a: [O01, 0, O02, 2, I12, 1], b: [O01, 1, O12, 2, I02, 0], c: [O02, 2, O12, 1, I01, 0]
};
function regionPts(key) {
  const e = EDGES[key], out = [];
  for (let s = 0; s < 6; s += 2) out.push(...arc(e[s + 1], e[s], e[(s + 2) % 6], MEM[key]));
  return out;
}
/** A shaded region (video): its outline traces, then it fills. */
const region = (key, id, color = 'yellow') => ({poly: regionPts(key), fill: true, color, id});
/** Rectangle, three circles and their names. */
const frame3 = (N = ['A', 'B', 'C']) => [
  {rect: [[0.6, 0], 8.8, 7.4], color: 'white'},
  {circle: [VC[0], VR], color: 'blue', id: 'c0'}, {circle: [VC[1], VR], color: 'pink', id: 'c1'}, {circle: [VC[2], VR], color: 'green', id: 'c2'},
  {label: [1.75, 6.6], text: `$${N[0]}$`, color: 'blue'}, {label: [8.25, 6.6], text: `$${N[1]}$`, color: 'pink'},
  {label: [7.6, 0.9], text: `$${N[2]}$`, color: 'green'}, {label: [1.05, 7.0], text: `$${E}$`}
];
/** Labels in regions: {abc: 4, ab: [2, 10], …}; numbers become TeX, strings are used as given. */
function put(vals, extra = {}) {
  const items = [];
  for (const k of KEYS) {
    if (vals[k] === undefined) continue;
    const list = [].concat(vals[k]), sp = SPREAD[list.length - 1];
    list.forEach((v, j) => items.push({label: [r2(SLOT[k][0] + sp[j][0]), r2(SLOT[k][1] + sp[j][1])],
      text: typeof v === 'number' ? `$${tex.num(v)}$` : v, ...extra}));
  }
  return items;
}
const venn3 = (N, vals) => ({view: VIEW3, equal: true, items: [...frame3(N), ...put(vals)]});

// Three-set word problems. Region counts → the totals a question gives.
const totals = R => ({n: [R.a + R.ab + R.ac + R.abc, R.b + R.ab + R.bc + R.abc, R.c + R.ac + R.bc + R.abc],
  nab: R.ab + R.abc, nbc: R.bc + R.abc, nac: R.ac + R.abc, all: KEYS.reduce((s, k) => s + R[k], 0)});
const GROUPS = [
  {who: 'students', N: ['F', 'G', 'S'], does: 'study French, German and Spanish'},
  {who: 'people', N: ['C', 'D', 'R'], does: 'own a cat, a dog and a rabbit'},
  {who: 'club members', N: ['S', 'R', 'C'], does: 'swim, run and cycle'},
  {who: 'customers', N: ['T', 'C', 'J'], does: 'bought tea, coffee and juice'},
  {who: 'students', N: ['M', 'P', 'C'], does: 'take maths, physics and chemistry'}
];
function pickRegions(r) {
  return {abc: r.int(2, 6), ab: r.int(1, 7), bc: r.int(1, 7), ac: r.int(1, 7), a: r.int(2, 11), b: r.int(2, 11), c: r.int(2, 11), o: r.int(1, 9)};
}
const intro3 = (g, T) => `In a group of $${T}$ ${g.who}, $${g.N[0]}$, $${g.N[1]}$ and $${g.N[2]}$ are the sets of ${g.who} who ${g.does}.`;
const pairFacts = (N, t, and = ',') => `$n(${N[0]} \\cap ${N[1]}) = ${t.nab}$, $n(${N[1]} \\cap ${N[2]}) = ${t.nbc}$${and} $n(${N[0]} \\cap ${N[2]}) = ${t.nac}$`;
const setFacts = (N, t) => `$n(${N[0]}) = ${t.n[0]}$, $n(${N[1]}) = ${t.n[1]}$, $n(${N[2]}) = ${t.n[2]}$`;
/** "c + x" with the sign handled: 3 + x, x, x − 2. */
const px = c => (c > 0 ? `${c} + x` : c === 0 ? 'x' : `x - ${-c}`);

// Video pictures -------------------------------------------------------------------------------------
// Remainder wheel for 1 ÷ 7: remainders (yellow) round a hexagon, the digit each step writes (blue) inside.
const WH = [[0, 2.1], [1.82, 1.05], [1.82, -1.05], [0, -2.1], [-1.82, -1.05], [-1.82, 1.05]];
const REM = [1, 3, 2, 6, 4, 5], DIG = [1, 4, 2, 8, 5, 7], RA = ['n', 'ne', 'se', 's', 'sw', 'nw'];
const node = k => ({point: WH[k], color: 'yellow', label: `$${REM[k]}$`, anchor: RA[k]});
function step(k) {
  const P = WH[k], Q = WH[(k + 1) % 6], f = t => [r2(P[0] + (Q[0] - P[0]) * t), r2(P[1] + (Q[1] - P[1]) * t)];
  const m = f(0.5).map(v => r2(v * 0.7));
  return [{vector: [f(0.14), f(0.86)], color: 'blue'}, {label: m, text: `$${DIG[k]}$`, color: 'blue'}];
}
const DIV7 = [[10, 1, 3], [30, 4, 2], [20, 2, 6], [60, 8, 4], [40, 5, 5], [50, 7, 1]];
const longDiv = n => `\\begin{array}{r|cccccc} \\text{divide by } 7 & ${DIV7.map((c, i) => (i < n ? c[0] : '\\phantom{00}')).join(' & ')} \\\\ \\text{digit} & ${DIV7.map((c, i) => (i < n ? `\\cblue{${c[1]}}` : '\\phantom{0}')).join(' & ')} \\\\ \\text{remainder} & ${DIV7.map((c, i) => (i < n ? `\\cyellow{${c[2]}}` : '\\phantom{0}')).join(' & ')} \\end{array}`;
// Lined-up decimals: in every row the "=" ends at x = −0.26 and the decimal point sits at x = 0.4 (whole part
// right-aligned to it, tail left-aligned). 0.1 is the label gap at this scale, so the two halves meet exactly.
const big = t => `$\\LARGE ${t}$`;
const row = (y, lhs, int, dec) => [{label: [-0.16, y], text: big(`${lhs} =`), anchor: 'w'}, {label: [0.5, y], text: big(int), anchor: 'w'},
  ...(dec ? [{label: [0.3, y], text: big(`.${dec}\\ldots`), anchor: 'e'}] : [])];
/** A band behind the six tail digits of the row at height y. */
const band = (y, color) => ({rect: [[0.52, y - 0.33], 1.7, 0.66], color, fill: true});
const subLine = [{label: [-2.55, 2.4], text: big('-')}, {seg: [[-2.85, 1.75], [3, 1.75]], color: 'white'}];
// Subset picture: A inside B inside the universal set.
const SUBSET = [
  {rect: [[0.6, 0], 8.8, 7.4], color: 'white'}, {circle: [[5.2, 3.7], 3], color: 'pink', id: 'sB'}, {circle: [[4.3, 3.9], 1.55], color: 'blue', id: 'sA'},
  {label: [3.1, 5.5], text: '$A$', color: 'blue'}, {label: [8, 6.1], text: '$B$', color: 'pink'}, {label: [1.05, 7], text: `$${E}$`},
  {label: [3.85, 4.25], text: '$\\Large 2$'}, {label: [4.75, 3.5], text: '$\\Large 4$'}, {label: [6.95, 3.4], text: '$\\Large 6$', id: 'e6'},
  {label: [1.4, 0.9], text: '$\\Large 8$'}, {label: [8.6, 0.9], text: '$\\Large 10$'}
];

export default {
  id: 'recurring',
  title: 'Recurring decimals and three-set Venn diagrams',
  unit: 'number',
  tier: 'extended',
  requires: ['fractions', 'sets'],
  syllabus: {'0580': ['E1.2', 'E1.4'], '0607': ['E1.2']},
  summary: 'Turn recurring decimals into exact fractions, use the symbols ∈, ⊆ and ∅, and fill three-set Venn diagrams from the centre outwards.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'A calculator shows $\\frac{1}{3}$ as $0.333333333$, but the threes never stop: recurring decimal notation writes numbers like this exactly, and a neat subtraction turns them back into fractions. Three-set Venn diagrams do the same careful bookkeeping for surveys where people belong to three overlapping groups.',
    sections: [
      {
        title: 'Recurring decimals and dot notation',
        body: [
          'Each step of a division leaves a remainder. Dividing by $7$, the only possible remainders are $1$ to $6$, so within six steps a remainder comes back, and from then on the same digits come back too: $\\frac{1}{7} = 0.142857\\,142857\\ldots$ If a remainder is ever $0$, the decimal stops instead: it **terminates**.',
          'A **recurring decimal** is written with dots. One repeating digit gets one dot: $0.\\dot{3} = 0.333\\ldots$ A repeating block gets a dot over its **first and last** digits only: $0.\\dot{4}\\dot{5} = 0.4545\\ldots$ and $0.\\dot{1}2\\dot{3} = 0.123123\\ldots$',
          'Digits before the repeat get no dot: $0.1\\dot{6} = 0.1666\\ldots$ and $0.1\\dot{2}\\dot{3} = 0.12323\\ldots$',
          'A fraction in its simplest form terminates when its denominator has no prime factors except $2$ and $5$, as in $\\frac{3}{8} = 0.375$. Any other prime factor makes it recur: $\\frac{5}{12} = 0.41\\dot{6}$.'
        ],
        tip: 'To write a fraction as a recurring decimal, divide until a remainder repeats, then dot the first and last digits of the block that repeats.'
      },
      {
        title: 'Recurring decimal to fraction',
        body: [
          'Call the decimal $x$. Multiply by $10$, $100$ or $1000$ (one zero for each digit in the repeating block), so that the digits after the point line up with those of $x$. For $x = 0.\\dot{4}\\dot{5}$, $100x = 45.4545\\ldots$ and $x = 0.4545\\ldots$ have identical tails.',
          'Subtract, and the never-ending tails cancel exactly: $100x - x = 99x = 45$, so $x = \\frac{45}{99} = \\frac{5}{11}$. The tails must match digit for digit: $10x = 4.5454\\ldots$ has a different tail, and $10x - x = 4.0909\\ldots$ is no help.',
          'When the repeat starts later, first move the point to just before the repeat, then one block further. For $x = 0.1\\dot{7}$: $10x = 1.777\\ldots$ and $100x = 17.777\\ldots$, so $90x = 17 - 1 = 16$ and $x = \\frac{16}{90} = \\frac{8}{45}$.'
        ],
        formula: '100x - x = 45.\\dot{4}\\dot{5} - 0.\\dot{4}\\dot{5} = 45',
        tip: 'Check by dividing: $8 \\div 45 = 0.17777\\ldots$ on a calculator. Every recurring decimal becomes a fraction this way, which is why recurring decimals are rational.'
      },
      {
        title: 'More set notation',
        body: [
          '$\\in$ means "is an element of" and $\\notin$ means "is not an element of". If $A = \\{2, 4\\}$, then $2 \\in A$ and $6 \\notin A$.',
          '$A \\subseteq B$ means $A$ is a **subset** of $B$: every element of $A$ is also in $B$. With $B = \\{2, 4, 6\\}$, $A \\subseteq B$ but $B \\nsubseteq A$, because $6$ is in $B$ and not in $A$. On a Venn diagram, a subset is a circle drawn inside the other.',
          'The **empty set** $\\varnothing = \\{\\,\\}$ has no elements, and it is a subset of every set. Elements and subsets are different things: $2 \\in A$ and $\\{2\\} \\subseteq A$ are both true, but "$2 \\subseteq A$" is wrong.'
        ],
        tip: 'Every set is a subset of itself: $B \\subseteq B$, because every element of $B$ is in $B$.'
      },
      {
        title: 'Three-set Venn diagrams',
        body: [
          'Three overlapping circles inside the universal set make **eight** regions: the centre, three regions in exactly two sets, three in exactly one set, and the outside.',
          "Fill the diagram from the **centre outwards**. A count such as $n(A \\cap B)$ includes the centre, so the region in $A$ and $B$ only, $A \\cap B \\cap C'$, gets $n(A \\cap B) - n(A \\cap B \\cap C)$. Next, each one-set region is the set's total minus the three numbers already in that circle. Last, the outside is the total minus everything inside the circles.",
          'If the centre is unknown, call it $x$, write every region in terms of $x$, and make an equation from the total.'
        ],
        formula: "n(A \\cap B \\cap C') = n(A \\cap B) - n(A \\cap B \\cap C)",
        tip: 'Finish by adding all eight regions: they must make the total.'
      }
    ],
    keyFacts: [
      {label: 'Dot notation', tex: '0.\\dot{1}2\\dot{3} = 0.123123\\ldots, \\quad 0.1\\dot{6} = 0.1666\\ldots'},
      {label: 'Recurring decimal to fraction', tex: 'x = 0.\\dot{4}\\dot{5}: \\ 100x - x = 45, \\ x = \\tfrac{45}{99} = \\tfrac{5}{11}'},
      {label: 'A repeat that starts later', tex: 'x = 0.1\\dot{7}: \\ 100x - 10x = 17 - 1, \\ x = \\tfrac{16}{90} = \\tfrac{8}{45}'},
      {label: 'Elements, subsets, the empty set', tex: '2 \\in \\{2, 4\\}, \\quad \\{2, 4\\} \\subseteq \\{2, 4, 6\\}, \\quad \\varnothing \\subseteq A'},
      {label: 'Three sets: two sets only', tex: "n(A \\cap B \\cap C') = n(A \\cap B) - n(A \\cap B \\cap C)"}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A pure repeat',
      level: 1,
      question: 'Write $0.\\dot{3}\\dot{6}$ as a fraction in its simplest form.',
      steps: [
        {text: 'Call the decimal $x$ and write out a few repeats so you can see the pattern.', tex: 'x = 0.363636\\ldots'},
        {text: 'The repeating block, $36$, has two digits, so multiply by $100$. Every digit moves two places left, and the digits after the point still read $3636\\ldots$', tex: '100x = 36.363636\\ldots'},
        {text: 'Both numbers have exactly the same tail, so subtracting makes the tail vanish.', tex: '100x - x = 36 \\quad\\Rightarrow\\quad 99x = 36'},
        {text: 'Divide by $99$, then simplify: $36$ and $99$ share a factor of $9$.', tex: 'x = \\frac{36}{99} = \\frac{4}{11}'},
        {text: 'Check: $4 \\div 11 = 0.3636\\ldots$ on a calculator. $\\checkmark$'}
      ],
      answer: '$\\frac{4}{11}$'
    },
    {
      title: 'Show that: a repeat that starts later',
      level: 2,
      question: 'Show that $0.2\\dot{7} = \\frac{5}{18}$.',
      steps: [
        {text: 'Only the $7$ repeats; the $2$ does not. Call the decimal $x$.', tex: 'x = 0.2777\\ldots'},
        {text: 'Multiply by $10$ so the repeat starts straight after the point.', tex: '10x = 2.777\\ldots'},
        {text: 'The block is one digit long, so multiply by $10$ once more. This number has the same tail as $10x$.', tex: '100x = 27.777\\ldots'},
        {text: 'Subtract the two numbers whose tails match, and the tails cancel.', tex: '100x - 10x = 27 - 2 \\quad\\Rightarrow\\quad 90x = 25'},
        {text: 'Divide by $90$ and simplify by $5$. In a "show that" question, every step must be written down.', tex: 'x = \\frac{25}{90} = \\frac{5}{18}'}
      ],
      answer: '$0.2\\dot{7} = \\frac{25}{90} = \\frac{5}{18}$, as required.'
    },
    {
      title: 'Exam-style: an unknown centre',
      level: 3,
      question: 'There are $40$ students in a sports club. Each student plays at least one of tennis ($T$), badminton ($B$) and squash ($S$). $n(T) = 22$, $n(B) = 18$, $n(S) = 15$, $n(T \\cap B) = 7$, $n(B \\cap S) = 6$ and $n(T \\cap S) = 5$. Find the number of students who play all three sports.',
      steps: [
        {text: 'The centre is unknown, so call it $x$. Fill the diagram from the centre outwards.', tex: 'n(T \\cap B \\cap S) = x'},
        {text: 'Each two-set count includes the centre, so the "two sports only" regions are those counts minus $x$.', tex: '7 - x, \\quad 6 - x, \\quad 5 - x'},
        {text: 'Tennis only is $n(T)$ minus the three regions already inside the $T$ circle.', tex: 'T\\text{ only} = 22 - (7 - x) - (5 - x) - x = 10 + x'},
        {text: 'Badminton only and squash only work the same way.', tex: 'B\\text{ only} = 18 - (7 - x) - (6 - x) - x = 5 + x, \\quad S\\text{ only} = 4 + x'},
        {text: 'Everyone plays at least one sport, so the seven regions inside the circles add up to $40$. The $x$ terms leave a single $+x$.', tex: 'x + (7 - x) + (6 - x) + (5 - x) + (10 + x) + (5 + x) + (4 + x) = 37 + x'},
        {text: 'Solve, then check by adding the regions: $3 + 4 + 3 + 2 + 13 + 8 + 7 = 40$ $\\checkmark$', tex: '37 + x = 40 \\quad\\Rightarrow\\quad x = 3'}
      ],
      answer: '$3$ students play all three sports.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Treating a late repeat like a pure one: $0.1\\dot{7} = \\frac{17}{99}$.',
      right: 'Only the $7$ repeats. $100x - 10x = 17.\\dot{7} - 1.\\dot{7} = 16$, so $0.1\\dot{7} = \\frac{16}{90} = \\frac{8}{45}$.',
      why: '$\\frac{17}{99} = 0.171717\\ldots$, which repeats the block $17$. The digit before the repeat must be moved past the point first. Check by dividing: $8 \\div 45 = 0.1777\\ldots$'
    },
    {
      wrong: 'Multiplying by $10$ for a two-digit block: for $x = 0.\\dot{4}\\dot{5}$, $10x - x = 9x = 4.0909\\ldots$',
      right: 'Two repeating digits need $\\times 100$: $100x - x = 99x = 45$, so $x = \\frac{5}{11}$.',
      why: '$10x = 4.5454\\ldots$ has a tail starting $54\\ldots$, while $x$ has $45\\ldots$, so the tails do not cancel. Multiply by $10$ once for each digit in the repeating block.'
    },
    {
      wrong: 'Writing a two-set count straight into the "two sets only" region: $n(A \\cap B) = 10$ and $n(A \\cap B \\cap C) = 4$, so $10$ goes between $A$ and $B$.',
      right: 'The $10$ includes the $4$ in the centre, so $A$ and $B$ only is $10 - 4 = 6$.',
      why: 'Writing $10$ counts the centre twice, so the regions add up to more than the total. Fill the centre first, then subtract it from every two-set count.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Which of these is $0.1232323\\ldots$ written in dot notation?',
      answer: {type: 'mcq', choices: ['$0.1\\dot{2}\\dot{3}$', '$0.\\dot{1}2\\dot{3}$', '$0.12\\dot{3}$', '$0.\\dot{1}\\dot{2}$'], correct: 0,
        why: {1: '$0.\\dot{1}2\\dot{3}$ means $0.123123\\ldots$, so the $1$ would repeat too. Here the $1$ appears only once.',
          2: '$0.12\\dot{3}$ means $0.12333\\ldots$, with only the $3$ repeating. Here the block $23$ repeats.',
          3: '$0.\\dot{1}\\dot{2}$ means $0.121212\\ldots$ Look for the block that keeps coming back: it is $23$.'}},
      hint: 'Which digits keep coming back? Dots go over the first and last digits of that block only.',
      solution: ['The $1$ appears once; then the block $23$ repeats for ever.', 'So the dots go over the $2$ and the $3$: $0.1\\dot{2}\\dot{3}$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Write $0.\\dot{7}$ as a fraction.',
      answer: fracAnswer(7, 9),
      hint: 'Let $x = 0.777\\ldots$ One digit repeats, so work out $10x - x$.',
      solution: ['Let $x = 0.777\\ldots$, so $10x = 7.777\\ldots$', '$10x - x = 9x = 7$', '$x = \\frac{7}{9}$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Write $0.\\dot{1}\\dot{8}$ as a fraction in its simplest form.',
      answer: fracAnswer(2, 11),
      hint: 'The repeating block has two digits, so compare $100x$ with $x$.',
      solution: ['Let $x = 0.181818\\ldots$, so $100x = 18.181818\\ldots$', '$100x - x = 99x = 18$', '$x = \\frac{18}{99} = \\frac{2}{11}$ (divide top and bottom by $9$)']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: "The Venn diagram shows $\\mathscr{E} = \\{1, 2, 3, \\ldots, 12\\}$ and the sets $A = \\{2, 3, 6, 9, 10\\}$, $B = \\{2, 4, 6, 8, 10\\}$ and $C = \\{1, 4, 6, 7, 9\\}$. List the elements of $A \\cap B \\cap C'$.",
      figure: venn3(['A', 'B', 'C'], {abc: 6, ab: [2, 10], ac: 9, bc: 4, a: 3, b: 8, c: [1, 7], o: [5, 11, 12]}),
      answer: {type: 'set', values: [2, 10], var: null},
      hint: "$A \\cap B \\cap C'$ means in $A$ **and** in $B$ but **not** in $C$: the overlap of $A$ and $B$, outside circle $C$.",
      solution: ['$A \\cap B = \\{2, 6, 10\\}$', '$6$ is also in $C$, so it is left out.', "$A \\cap B \\cap C' = \\{2, 10\\}$"]
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: '$A = \\{2, 4\\}$ and $B = \\{2, 4, 6\\}$. Which statement is true?',
      answer: {type: 'mcq', choices: ['$A \\subseteq B$', '$B \\subseteq A$', '$6 \\in A$', '$A \\cap B = \\varnothing$'], correct: 0,
        why: {1: '$6$ is in $B$ but not in $A$, so $B$ is not a subset of $A$: $B \\nsubseteq A$.',
          2: '$6$ is not listed in $A$, so $6 \\notin A$.',
          3: '$A$ and $B$ share $2$ and $4$, so $A \\cap B = \\{2, 4\\}$, not the empty set.'}},
      hint: 'Check each element of $A$: is it also in $B$?',
      solution: ['$2$ and $4$, the only elements of $A$, are both in $B$.', 'So every element of $A$ is in $B$: $A \\subseteq B$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Write $0.8\\dot{3}$ as a fraction in its simplest form.',
      answer: fracAnswer(5, 6),
      hint: 'Only the $3$ repeats. Find $10x$ and $100x$: they have the same tail.',
      solution: ['Let $x = 0.8333\\ldots$', '$10x = 8.333\\ldots$ and $100x = 83.333\\ldots$', '$100x - 10x = 83 - 8$, so $90x = 75$', '$x = \\frac{75}{90} = \\frac{5}{6}$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Which fraction is equal to $0.4\\dot{5}$?',
      answer: {type: 'mcq', choices: ['$\\frac{41}{90}$', '$\\frac{45}{99}$', '$\\frac{45}{90}$', '$\\frac{9}{20}$'], correct: 0,
        why: {1: '$\\frac{45}{99} = 0.\\dot{4}\\dot{5} = 0.4545\\ldots$, where both digits repeat. In $0.4\\dot{5}$ only the $5$ repeats.',
          2: '$\\frac{45}{90} = 0.5$. You need $100x - 10x = 45.\\dot{5} - 4.\\dot{5} = 41$, not $45$.',
          3: '$\\frac{9}{20} = 0.45$ exactly, which stops. $0.4\\dot{5} = 0.4555\\ldots$ goes on for ever.'}},
      hint: 'Write out $x = 0.4555\\ldots$, then find two multiples of $x$ with the same tail.',
      solution: ['$10x = 4.555\\ldots$ and $100x = 45.555\\ldots$', '$100x - 10x = 45 - 4$, so $90x = 41$', '$x = \\frac{41}{90}$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Write $0.\\dot{1}0\\dot{8}$ as a fraction in its simplest form.',
      answer: fracAnswer(4, 37),
      hint: 'The dots show a three-digit repeating block, so multiply by $1000$.',
      solution: ['Let $x = 0.108108\\ldots$, so $1000x = 108.108108\\ldots$', '$1000x - x = 999x = 108$', '$x = \\frac{108}{999} = \\frac{4}{37}$ (divide top and bottom by $27$)']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The Venn diagram shows the number of elements in each region. Find $n(A \\cap B)$.',
      figure: venn3(['A', 'B', 'C'], {abc: 3, ab: 5, ac: 2, bc: 4, a: 8, b: 6, c: 7, o: 9}),
      answer: {type: 'number', value: 8},
      hint: 'Which regions are inside **both** circle $A$ and circle $B$? There are two of them.',
      solution: ['$A \\cap B$ is the whole overlap of circles $A$ and $B$, including the centre.', '$n(A \\cap B) = 5 + 3 = 8$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: '$\\mathscr{E} = \\{1, 2, 3, \\ldots, 20\\}$, $A = \\{x : x \\text{ is even}\\}$, $B = \\{x : x \\text{ is a multiple of } 3\\}$ and $C = \\{x : x \\text{ is a factor of } 24\\}$. List the elements of $A \\cap B \\cap C$.',
      answer: {type: 'set', values: [6, 12], var: null},
      hint: 'Find the numbers in both $A$ and $B$ first, then keep only those that also divide $24$.',
      solution: ['$A \\cap B$ is the even multiples of $3$: $\\{6, 12, 18\\}$.', '$C = \\{1, 2, 3, 4, 6, 8, 12\\}$ (the factors of $24$ up to $20$).', '$18$ is not a factor of $24$, so $A \\cap B \\cap C = \\{6, 12\\}$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: '$P = \\{3, 5, 7, 9\\}$. Which statement is true?',
      answer: {type: 'mcq', choices: ['$\\{3, 5\\} \\subseteq P$', '$5 \\subseteq P$', '$\\{3, 5\\} \\in P$', '$\\{3, 4\\} \\subseteq P$'], correct: 0,
        why: {1: '$5$ is an element, not a set. Write $5 \\in P$, or $\\{5\\} \\subseteq P$.',
          2: 'The elements of $P$ are single numbers, and $\\{3, 5\\}$ is a set, not one of them. It is a subset: $\\{3, 5\\} \\subseteq P$.',
          3: '$4 \\notin P$, so $\\{3, 4\\} \\nsubseteq P$.'}},
      hint: 'Use $\\in$ between an element and a set, and $\\subseteq$ between two sets.',
      solution: ['$3$ and $5$ are both elements of $P$.', 'So the set $\\{3, 5\\}$ is a subset of $P$: $\\{3, 5\\} \\subseteq P$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: "$n(A \\cap B) = 11$ and $n(A \\cap B \\cap C) = 4$. Find $n(A \\cap B \\cap C')$.",
      answer: {type: 'number', value: 7},
      hint: 'The elements in $A \\cap B$ include the ones that are in $C$ as well.',
      solution: ["$A \\cap B \\cap C'$ is the part of $A \\cap B$ outside circle $C$.", "$n(A \\cap B \\cap C') = 11 - 4 = 7$"]
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'Write $1.2\\dot{3}$ as a fraction in its simplest form.',
      answer: fracAnswer(37, 30),
      hint: 'Only the $3$ repeats. Compare $10x$ and $100x$, and keep the whole-number part.',
      solution: ['Let $x = 1.2333\\ldots$', '$10x = 12.333\\ldots$ and $100x = 123.333\\ldots$', '$100x - 10x = 123 - 12$, so $90x = 111$', '$x = \\frac{111}{90} = \\frac{37}{30} = 1\\frac{7}{30}$']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Write $0.3\\dot{1}\\dot{8}$ as a fraction in its simplest form.',
      answer: fracAnswer(7, 22),
      hint: 'The $3$ does not repeat, but the block $18$ does. Find $10x$ and $1000x$.',
      solution: ['Let $x = 0.31818\\ldots$', '$10x = 3.1818\\ldots$ and $1000x = 318.1818\\ldots$', '$1000x - 10x = 318 - 3$, so $990x = 315$', '$x = \\frac{315}{990} = \\frac{7}{22}$ (divide top and bottom by $45$)']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'In a group of $40$ people, $C$, $D$ and $F$ are the sets of people who own a cat, a dog and a fish. $n(C) = 18$, $n(D) = 16$, $n(F) = 14$, $n(C \\cap D) = 8$, $n(D \\cap F) = 7$, $n(C \\cap F) = 6$ and $n(C \\cap D \\cap F) = 3$. How many people own none of these pets?',
      answer: {type: 'number', value: 10},
      hint: 'Draw a three-set Venn diagram and fill it from the centre outwards. Each two-set count includes the centre.',
      solution: ['Centre: $3$. Two sets only: $8 - 3 = 5$, $7 - 3 = 4$, $6 - 3 = 3$.', 'One set only: $C$: $18 - 5 - 3 - 3 = 7$, $D$: $16 - 5 - 4 - 3 = 4$, $F$: $14 - 3 - 4 - 3 = 4$.', 'Inside the circles: $3 + 5 + 4 + 3 + 7 + 4 + 4 = 30$', 'None of the pets: $40 - 30 = 10$']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'In a survey of $50$ people, $T$, $R$ and $I$ are the sets of people who get news from television, radio and the internet. $n(T) = 24$, $n(R) = 17$, $n(I) = 30$, $n(T \\cap R) = 9$, $n(R \\cap I) = 8$, $n(T \\cap I) = 12$, and $4$ people use none of the three. By writing $x$ for $n(T \\cap R \\cap I)$, form an equation and find $x$.',
      answer: {type: 'number', value: 4},
      hint: 'Write each region in terms of $x$, starting from the centre. The seven regions inside the circles add up to the number who use at least one.',
      solution: ['Two sets only: $9 - x$, $8 - x$, $12 - x$.', '$T$ only $= 24 - (9 - x) - (12 - x) - x = 3 + x$, $R$ only $= 17 - (9 - x) - (8 - x) - x = x$, $I$ only $= 30 - (12 - x) - (8 - x) - x = 10 + x$.', 'Inside the circles: $x + (9 - x) + (8 - x) + (12 - x) + (3 + x) + x + (10 + x) = 42 + x$', '$42 + x = 50 - 4 = 46$, so $x = 4$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Pure repeats with a one- or two-digit block: 0.(7), 0.(45), 0.(07)
      id: 'g-pure', level: 1,
      make(r) {
        const b = pickBlock(r, r.pick([1, 2, 2, 2]));   // two-digit blocks have a far wider pool, so repeats are rarer
        const c = convert(0, '', b);
        return {
          level: 1, calc: false,
          prompt: r.pick(ASK_FRAC)(dot(0, '', b)),
          answer: fracAnswer(c.p, c.q),
          hint: `The repeating block has ${b.length === 1 ? 'one digit' : 'two digits'}, so compare $${c.hi}x$ with $x$: their digits after the point are the same.`,
          solution: c.lines
        };
      }
    },
    {
      // Reading dot notation, both ways round; each wrong choice is a misreading of the dots
      id: 'g-notation', level: 1,
      make(r) {
        const L = r.pick([2, 3]), m = r.pick([0, 1, 1]);
        let b = pickBlock(r, L);
        // the last two digits differ (so "only the last digit repeats" is a different number) and the last is not 0
        while (b[L - 1] === b[L - 2] || b[L - 1] === '0') b = b.slice(0, -1) + ((Number(b[L - 1]) + 1) % 10);
        const pre = pickPre(r, m, b), last = b[L - 1];
        const decs = [rd(0, pre, b), ...(m ? [`0.${(pre + b).repeat(2)}\\ldots`] : []), `0.${pre}${b}${last.repeat(3)}\\ldots`, `0.${pre}${b}`];
        const toDot = r.chance(0.5);
        const choices = toDot
          ? [dot(0, pre, b), ...(m ? [dot(0, '', pre + b)] : []), dot(0, pre + b.slice(0, -1), last), L === 3 ? `0.${pre}\\dot{${b[0]}}\\dot{${b[1]}}\\dot{${b[2]}}` : `0.${pre}${b}`]
          : decs;
        const why = {};
        let i = 1;
        if (m) why[i++] = `The $${pre}$ has no dot over it, so it is not part of the repeating block: only $${b}$ repeats.`;
        why[i++] = `The dots mark the first and last digits of the block, so the whole of $${b}$ repeats, not just the $${last}$.`;
        why[i] = toDot && L === 3 ? 'Only the first and last digits of a repeating block get a dot.' : `$0.${pre}${b}$ stops. A recurring decimal goes on for ever, and the dots show which digits repeat.`;
        return {
          level: 1, calc: false,
          prompt: toDot ? `Which of these is $${decs[0]}$ written in dot notation?` : `Which of these is equal to $${dot(0, pre, b)}$?`,
          answer: {type: 'mcq', choices: choices.map(t => `$${t}$`), correct: 0, why},
          hint: 'A dot over one digit means that digit repeats. Dots over two digits mean the whole block from the first dot to the second repeats.',
          solution: [m ? `The $${pre}$ appears once; then the block $${b}$ repeats for ever.` : `The block $${b}$ repeats for ever.`,
            `So $${dot(0, pre, b)} = ${decs[0]}$`]
        };
      }
    },
    {
      // Reading a three-set Venn diagram of counts: n(A ∩ B), n(A ∪ B), n(C'), n(A ∩ B ∩ C') …
      id: 'g-venn-read', level: 1,
      make(r) {
        const N = r.pick([['A', 'B', 'C'], ['P', 'Q', 'R'], ['X', 'Y', 'Z'], ['F', 'G', 'H']]);
        const R = {abc: r.int(1, 6), ab: r.int(1, 8), bc: r.int(1, 8), ac: r.int(1, 8), a: r.int(2, 12), b: r.int(2, 12), c: r.int(2, 12), o: r.int(1, 10)};
        const [i, j] = r.shuffle([0, 1, 2]).slice(0, 2), k = 3 - i - j, [X, Y, Z] = [N[i], N[j], N[k]];
        const ASKS = [
          {t: `${X} \\cap ${Y}`, f: s => s[i] && s[j], d: `inside both $${X}$ and $${Y}$`},
          {t: `${N[0]} \\cap ${N[1]} \\cap ${N[2]}`, f: s => s[0] && s[1] && s[2], d: 'inside all three circles'},
          {t: `${X} \\cap ${Y} \\cap ${Z}'`, f: s => s[i] && s[j] && !s[k], d: `inside $${X}$ and $${Y}$ but outside $${Z}$`},
          {t: `${X}'`, f: s => !s[i], d: `outside circle $${X}$`},
          {t: `${X} \\cup ${Y}`, f: s => s[i] || s[j], d: `inside $${X}$ or $${Y}$ (or both)`},
          {t: `(${N[0]} \\cup ${N[1]} \\cup ${N[2]})'`, f: s => !s[0] && !s[1] && !s[2], d: 'outside all three circles'},
          {t: `${X} \\cap ${Y}'`, f: s => s[i] && !s[j], d: `inside $${X}$ but outside $${Y}$`},
          {t: `${X}' \\cap ${Y}' \\cap ${Z}`, f: s => !s[i] && !s[j] && s[k], d: `inside $${Z}$ only`}
        ];
        const ask = r.pick(ASKS);
        const keys = KEYS.filter(key => ask.f(MEM[key]));
        const total = keys.reduce((s, key) => s + R[key], 0);
        return {
          level: 1, calc: false,
          prompt: `The Venn diagram shows the number of elements in each region. Find $n(${ask.t})$.`,
          figure: venn3(N, R),
          answer: {type: 'number', value: total},
          hint: `Shade the region ${ask.d} first, then add every number inside it.`,
          solution: [`$${ask.t}$ is everything ${ask.d}.`,
            keys.length > 1 ? `$n(${ask.t}) = ${keys.map(key => R[key]).join(' + ')} = ${total}$` : `$n(${ask.t}) = ${total}$`]
        };
      }
    },
    {
      // Repeats that start later, 0.1(6), 0.05(3)
      id: 'g-delayed', level: 2,
      make(r) {
        const kind = r.pick(['late', 'late', 'late2']);
        const b = pickBlock(r, 1);
        const pre = pickPre(r, kind === 'late2' ? 2 : 1, b);
        const c = convert(0, pre, b);
        return {
          level: 2, calc: false,
          prompt: r.pick(ASK_FRAC)(dot(0, pre, b)),
          answer: fracAnswer(c.p, c.q),
          hint: `Multiply by $${c.lo}$ so the repeat starts straight after the point, and by $${c.hi}$ to move one whole block further. Those two have the same tail.`,
          solution: c.lines
        };
      }
    },
    {
      // Fill a three-set diagram from the centre outwards, then answer: none, exactly one, exactly two, X only
      id: 'g-three-fill', level: 2,
      make(r) {
        const g = r.pick(GROUPS), N = g.N, R = pickRegions(r), t = totals(R);
        const ask = r.pick(['none', 'none', 'one', 'two', 'only']), w = r.int(0, 2);
        const only = [R.a, R.b, R.c];
        const q = {
          none: [`How many of the ${g.who} are in none of the three sets?`, R.o, `None: $${t.all} - ${t.all - R.o} = ${R.o}$`],
          one: [`How many of the ${g.who} are in exactly one of the three sets?`, R.a + R.b + R.c, `Exactly one set: $${R.a} + ${R.b} + ${R.c} = ${R.a + R.b + R.c}$`],
          two: [`How many of the ${g.who} are in exactly two of the three sets?`, R.ab + R.bc + R.ac, `Exactly two sets: $${R.ab} + ${R.bc} + ${R.ac} = ${R.ab + R.bc + R.ac}$`],
          only: [`Find $n(${N.map((L, s) => (s === w ? L : `${L}'`)).join(' \\cap ')})$, the number in $${N[w]}$ only.`, only[w], `So $${N[w]}$ only $= ${only[w]}$.`]
        }[ask];
        const one = (s, p1, p2) => `$${N[s]}$: $${t.n[s]} - ${p1} - ${p2} - ${R.abc} = ${only[s]}$`;
        return {
          level: 2, calc: false,
          prompt: `${intro3(g, t.all)} ${setFacts(N, t)}, ${pairFacts(N, t)} and $n(${N.join(' \\cap ')}) = ${R.abc}$. ${q[0]}`,
          answer: {type: 'number', value: q[1]},
          hint: 'Fill a three-set Venn diagram from the centre outwards. Every two-set count includes the centre, so subtract it first.',
          solution: [`Centre: $${R.abc}$. Two sets only: $${t.nab} - ${R.abc} = ${R.ab}$, $${t.nbc} - ${R.abc} = ${R.bc}$, $${t.nac} - ${R.abc} = ${R.ac}$.`,
            `One set only: ${one(0, R.ab, R.ac)}, ${one(1, R.ab, R.bc)}, ${one(2, R.ac, R.bc)}.`,
            ...(ask === 'none' ? [`Inside the circles: $${[R.abc, R.ab, R.bc, R.ac, R.a, R.b, R.c].join(' + ')} = ${t.all - R.o}$`] : []),
            q[2]]
        };
      }
    },
    {
      // Harder conversions: a whole-number part, 2.1(6), a late two-digit block, 0.3(18), or a pure three-digit block, 0.(108)
      id: 'g-delayed-hard', level: 3,
      make(r) {
        const three = r.chance(0.25), whole = !three && r.chance(0.5);
        const b = pickBlock(r, three ? 3 : whole ? r.pick([1, 2]) : 2);
        let pre = three ? '' : pickPre(r, 1, b);
        if (pre === '0') pre = b[b.length - 1] === '1' ? '2' : '1';   // 0.0(32) reads awkwardly; keep a non-zero digit
        const w = whole ? r.int(1, 4) : 0;
        const c = convert(w, pre, b);
        return {
          level: 3, calc: false,
          prompt: r.pick(ASK_FRAC)(dot(w, pre, b)),
          answer: fracAnswer(c.p, c.q),
          hint: three ? `The repeating block has three digits, so compare $${c.hi}x$ with $x$.`
            : `The $${pre}$ does not repeat. Multiply by $${c.lo}$ to put the point just before the repeat, and by $${c.hi}$ to move one whole block further${w ? '; the whole-number part comes along too' : ''}.`,
          solution: c.lines
        };
      }
    },
    {
      // Unknown centre: write the regions in terms of x and form an equation from the total
      id: 'g-three-x', level: 3,
      make(r) {
        const g = r.pick(GROUPS), N = g.N, R = pickRegions(r), t = totals(R);
        if (r.chance(0.4)) R.o = 0;
        t.all = KEYS.reduce((s, k) => s + R[k], 0);
        const cs = [t.n[0] - t.nab - t.nac, t.n[1] - t.nab - t.nbc, t.n[2] - t.nac - t.nbc];
        const K = t.n[0] + t.n[1] + t.n[2] - t.nab - t.nbc - t.nac, inside = t.all - R.o;
        const reg = (s, p1, p2) => `$${N[s]}$ only $= ${t.n[s]} - (${p1} - x) - (${p2} - x) - x = ${px(cs[s])}$`;
        return {
          level: 3, calc: false,
          prompt: `${intro3(g, t.all)} ${setFacts(N, t)}, ${pairFacts(N, t, ' and')}. ${R.o ? `There are $${R.o}$ ${g.who} in none of the sets.` : `Each of the ${g.who} is in at least one of the sets.`} By writing $x$ for $n(${N.join(' \\cap ')})$, form an equation and find $x$.`,
          answer: {type: 'number', value: R.abc},
          hint: 'Start from the centre: each two-set region is its count minus $x$. Then write each one-set region in terms of $x$ and add up all seven regions.',
          solution: [`Two sets only: $${t.nab} - x$, $${t.nbc} - x$, $${t.nac} - x$.`,
            `${reg(0, t.nab, t.nac)}, ${reg(1, t.nab, t.nbc)}, ${reg(2, t.nac, t.nbc)}.`,
            `Adding all seven regions, the $x$ terms leave a single $x$: the total is $${K} + x$.`,
            `${R.o ? `Inside the circles there are $${t.all} - ${R.o} = ${inside}$` : `Nobody is outside the circles, so the total is $${inside}$`}: $${K} + x = ${inside}$, so $x = ${R.abc}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colours: digits blue and remainders yellow in the long division; circles A/B/C blue/pink/green; the region
  // being filled is shaded yellow. Matching tails get blue bands; tails that do not match get pink ones.
  video: {
    scenes: [
      {
        chapter: 'Why decimals recur',
        layout: 'split',
        figure: {view: [-3, 3, -2.9, 2.9], equal: true},
        beats: [
          {say: 'Why do some decimals never stop? Work out one divided by seven: seven into ten goes once, remainder three.',
            do: [{title: 'Why decimals recur'}, {math: longDiv(1), id: 'tab'}, {draw: [node(0), ...step(0), node(1)]}]},
          {say: 'Thirty gives four, remainder two. Then come two, eight, five and seven, until the remainder is one again.',
            do: [{replace: 'tab', math: longDiv(6)}, {draw: [...step(1), node(2), ...step(2), node(3)]}, {draw: [...step(3), node(4), ...step(4), node(5)], at: 2.6}, {draw: step(5), at: 4.8}]},
          {say: 'So the same six digits repeat for ever. With only six possible remainders, a repeat must come.',
            do: [{math: '\\frac{1}{7} = 0.\\cblue{142857}\\,\\cblue{142857}\\ldots', id: 'dec'}, {box: 'dec'}, {text: 'Only remainders $1$ to $6$ are possible, so the digits must repeat.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Dot notation',
        layout: 'board',
        beats: [
          {say: 'We show a repeat with dots. One third is zero point three recurring.',
            do: [{title: 'Dot notation'}, {math: '\\frac{1}{3} = 0.333\\ldots = 0.\\dot{3}', id: 'd1'}]},
          {say: 'For a block, dot its first and last digits. Five elevenths is zero point four five recurring. One seventh gets dots on the one and the seven.',
            do: [{math: '\\frac{5}{11} = 0.454545\\ldots = 0.\\dot{4}\\dot{5}', id: 'd2'}, {math: '\\frac{1}{7} = 0.142857\\,142857\\ldots = 0.\\dot{1}4285\\dot{7}', id: 'd3', note: 'dots on the first and last digits only'}]},
          {say: 'If the repeat starts later, only the repeating digits get dots. One sixth is zero point one, six recurring.',
            do: [{math: '\\frac{1}{6} = 0.1666\\ldots = 0.1\\dot{6}', id: 'd4', note: 'the $1$ does not repeat'}]}
        ]
      },
      {
        chapter: 'Decimal to fraction',
        layout: 'figure',
        figure: {view: [-4, 5.4, -0.1, 4.5], equal: true},
        beats: [
          {say: 'Now the other way: turn zero point four five recurring into a fraction. Call it x.',
            do: [{title: 'Recurring decimal to fraction'}, {draw: row(2.4, 'x', '0', '454545')}, {math: 'x = 0.\\dot{4}\\dot{5}', id: 's0'}]},
          {say: 'Two digits repeat, so multiply by one hundred. Every digit moves two places left.',
            do: [{draw: row(3.6, '100x', '45', '454545')}, {fade: 's0'}, {text: 'Two repeating digits, so multiply by $100$.', id: 's1'}]},
          {say: 'Look after the point: the two tails are identical, for ever.',
            do: [{draw: [band(3.6, 'blue'), band(2.4, 'blue'), {label: [3, 3], text: 'same tail', color: 'blue', anchor: 'e'}]}]},
          {say: 'So subtract. The tails cancel, leaving ninety nine x equals forty five.',
            do: [{draw: subLine}, {draw: row(1, '99x', '45')}]},
          {say: 'Divide by ninety nine and simplify: x is five elevenths.',
            do: [{fade: 's1'}, {math: 'x = \\frac{45}{99} = \\frac{5}{11}', id: 's2'}, {box: 's2'}]},
          {say: 'Why not ten x? Its tail starts with five, not four, so nothing cancels. Use one zero for each repeating digit.',
            do: [{clear: 'all'}, {draw: [...row(3.6, '10x', '4', '545454'), ...row(2.4, 'x', '0', '454545')]},
              {draw: [band(3.6, 'pink'), band(2.4, 'pink'), {label: [3, 3], text: 'different tails', color: 'pink', anchor: 'e'}], at: 1.6},
              {text: 'Multiply by $10$ for each digit in the repeating block.', tone: 'accent'}]},
          {say: 'Your turn. Write zero point two seven recurring as a fraction.',
            do: [{clear: 'all'}, {draw: row(2.4, 'x', '0', '272727')}, {try: 'Write $0.\\dot{2}\\dot{7}$ as a fraction in its simplest form.', seconds: 8}]},
          {say: 'One hundred x minus x is ninety nine x, which is twenty seven. So x is twenty seven over ninety nine: three elevenths.',
            do: [{answer: '$x = \\frac{27}{99} = \\frac{3}{11}$'}, {draw: [...row(3.6, '100x', '27', '272727'), ...subLine, ...row(1, '99x', '27')]}]}
        ]
      },
      {
        chapter: 'When the repeat starts later',
        layout: 'board',
        beats: [
          {say: "Zero point one six recurring is trickier: the one doesn't repeat. Call it x.",
            do: [{title: 'When the repeat starts later'}, {math: 'x = 0.1\\dot{6} = 0.1666\\ldots', id: 'x'}]},
          {say: 'Times ten puts the repeat straight after the point. Times one hundred moves one more digit.',
            do: [{math: '10x = 1.666\\ldots', id: 'a'}, {math: '100x = 16.666\\ldots', id: 'b'}]},
          {say: 'Same tails, so subtract: ninety x equals sixteen minus one, which is fifteen.',
            do: [{math: '100x - 10x = 90x = 16 - 1 = 15', id: 'c', note: 'the tails cancel'}]},
          {say: 'So x is fifteen over ninety: one sixth. One divided by six checks it.',
            do: [{math: 'x = \\frac{15}{90} = \\frac{1}{6}', id: 'ans', note: '$1 \\div 6 = 0.1666\\ldots$ $\\checkmark$'}, {box: 'ans'}]},
          {say: "Don't write sixteen over ninety nine: that's zero point one six one six, the wrong repeat.",
            do: [{clear: 'board'}, {math: '\\tfrac{16}{99} = 0.161616\\ldots', id: 'w', note: 'wrong: not $0.1666\\ldots$'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Set symbols',
        layout: 'split',
        figure: {view: VIEW3, equal: true},
        beats: [
          {say: 'Now some new set symbols. A is two and four; B is two, four and six.',
            do: [{title: 'More set symbols'}, {math: 'A = \\{2, 4\\} \\qquad B = \\{2, 4, 6\\}', id: 'sets'}, {draw: SUBSET}]},
          {say: 'Two is an element of A, with this curly symbol. Six is not an element of A.',
            do: [{math: '2 \\in A \\qquad 6 \\notin A', id: 'el'}]},
          {say: 'Every element of A is in B, so A is a subset of B: circle A sits inside circle B.',
            do: [{math: 'A \\subseteq B', id: 'sub', note: 'every element of $A$ is in $B$'}, {highlight: 'sA'}]},
          {say: 'B is not a subset of A, because six is in B but not in A.',
            do: [{math: 'B \\nsubseteq A', id: 'nsub', note: '$6 \\in B$, $6 \\notin A$'}, {highlight: 'e6'}]},
          {say: 'The empty set has no elements, and is a subset of every set. But two is an element: never write two is a subset of A.',
            do: [{math: '\\varnothing = \\{\\,\\}', id: 'emp', note: 'a subset of every set'}, {math: '2 \\subseteq A', id: 'w', note: 'write $2 \\in A$'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Three sets',
        layout: 'split',
        figure: {view: VIEW3, equal: true},
        beats: [
          {say: 'Three circles make eight regions. Forty students chose from French, German and Spanish.',
            do: [{title: 'Three-set Venn diagrams'}, {draw: frame3(['F', 'G', 'S'])}, {text: 'French $F$, German $G$, Spanish $S$'}, {math: 'n(\\mathscr{E}) = 40', id: 'm0'}]},
          {say: 'Always start in the middle: four study all three, so four goes in the centre.',
            do: [{math: 'n(F \\cap G \\cap S) = 4', id: 'm1'}, {draw: [region('abc', 'h1'), ...put({abc: 4})]}]},
          {say: 'Ten study French and German, but that includes the middle four. So French and German only is six.',
            do: [{fade: 'h1'}, {math: 'n(F \\cap G) = 10\\text{:}\\quad 10 - 4 = 6', id: 'm2'}, {draw: [region('ab', 'h2'), ...put({ab: 6})]}]},
          {say: 'Likewise, German and Spanish only is seven minus four, three, and French and Spanish only is six minus four, two.',
            do: [{fade: 'h2'}, {math: 'n(G \\cap S) = 7\\text{:}\\quad 7 - 4 = 3', id: 'm3'}, {math: 'n(F \\cap S) = 6\\text{:}\\quad 6 - 4 = 2', id: 'm4'},
              {draw: [region('bc', 'h3'), region('ac', 'h4'), ...put({bc: 3, ac: 2})]}]},
          {say: 'Nineteen study French. Take away the six, two and four already in that circle: seven study French only.',
            do: [{fade: 'h3'}, {fade: 'h4'}, {math: 'n(F) = 19\\text{:}\\quad 19 - 6 - 2 - 4 = 7', id: 'm5'}, {draw: [region('a', 'h5'), ...put({a: 7})]}]},
          {say: 'Your turn. Eighteen study German, seventeen Spanish. Find German only, Spanish only, and how many study none.',
            do: [{fade: 'h5'}, {clear: 'board'}, {math: 'n(G) = 18, \\quad n(S) = 17, \\quad n(\\mathscr{E}) = 40', id: 'tq'},
              {try: 'Find the numbers in $G$ only, in $S$ only, and outside all three circles.', seconds: 10}]},
          {say: 'German only is eighteen minus thirteen, five. Spanish only is seventeen minus nine, eight. Thirty five are inside, so five study none.',
            do: [{answer: '$G$ only $5$, $S$ only $8$, none $40 - 35 = 5$'}, {draw: put({b: 5, c: 8, o: 5})}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: VIEW3, equal: true},
        beats: [
          {say: 'Exam style. Forty students each play at least one of tennis, badminton and squash. How many play all three?',
            do: [{title: 'Exam-style'}, {draw: frame3(['T', 'B', 'S'])}, {text: 'Each of $40$ students plays at least one sport.'}, {math: 'n(T) = 22, \\quad n(B) = 18, \\quad n(S) = 15', id: 'e1'}]},
          {say: 'Call the middle x. Tennis and badminton only is then seven minus x; the others are six minus x and five minus x.',
            do: [{math: 'n(T \\cap B) = 7, \\quad n(B \\cap S) = 6, \\quad n(T \\cap S) = 5', id: 'e2'},
              {draw: put({abc: '$x$'}, {color: 'yellow'})}, {draw: put({ab: '$7 - x$', bc: '$6 - x$', ac: '$5 - x$'}), at: 2.4}]},
          {say: 'Tennis only is twenty two minus the three regions already in its circle: ten plus x.',
            do: [{math: '22 - (7 - x) - (5 - x) - x = 10 + x', id: 'e3'}, {draw: put({a: '$10 + x$'})}]},
          {say: 'Likewise, badminton only is five plus x, and squash only is four plus x.',
            do: [{math: 'B\\text{ only} = 5 + x, \\quad S\\text{ only} = 4 + x', id: 'e4'}, {draw: put({b: '$5 + x$', c: '$4 + x$'})}]},
          {say: 'Nobody is outside, so the seven regions make forty: thirty seven plus x equals forty.',
            do: [{draw: put({o: 0})}, {math: '37 + x = 40', id: 'e5', note: 'all seven regions'}]},
          {say: 'So x is three. Check: three, four, three, two, thirteen, eight and seven make forty.',
            do: [{math: 'x = 3', id: 'e6', note: '$3 + 4 + 3 + 2 + 13 + 8 + 7 = 40$'}, {box: 'e6'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: VIEW3, equal: true},
        beats: [
          {say: 'To recap: multiply so the repeating tails line up, subtract, then simplify.',
            do: [{title: 'Recap'}, {list: ['Line up the tails: $100x - x = 99x$', 'Late repeat: subtract $10x$ from $100x$', 'Simplify, then check by dividing']}]},
          {say: 'For three sets, fill the centre first, then the pairs, then single sets, and the outside last.',
            do: [{draw: [...frame3(), ...put({abc: '$1$', ab: '$2$', bc: '$2$', ac: '$2$', a: '$3$', b: '$3$', c: '$3$', o: '$4$'}, {color: 'yellow'})]},
              {list: ['Three sets: centre, pairs, singles, outside']}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
