// Direct and inverse proportion (0580 E2.8, 0607 E2.8): writing "y is (inversely) proportional to …" as an
// equation with a constant k, for x, x², x³, √x and ∛x and their inverses; finding k from one pair of values and
// using the formula both ways; scale-factor and percentage effects; choosing the model that fits a table of values
// (0607 E2.8.2). Ratio and unitary-method problems without algebra are left to the `ratio` topic.
import {tex, roundTo, lcm, factors} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/**
 * What a quantity can be proportional to. pw: TeX of the power of v; sub: TeX with a number put in for v;
 * pl: the same in parser syntax (answer values); f: its value; undo: TeX that recovers v from a value s of pw(v);
 * words: ways to say it in a prompt.
 */
const MODELS = {
  x: {pw: v => v, sub: a => tex.num(a), pl: v => v, f: a => a, undo: null, words: v => [`$${v}$`]},
  x2: {pw: v => `${v}^2`, sub: a => `${tex.num(a)}^2`, pl: v => `${v}^2`, f: a => a * a,
    undo: s => `\\sqrt{${tex.num(s)}}`, words: v => [`$${v}^2$`, `the square of $${v}$`]},
  x3: {pw: v => `${v}^3`, sub: a => `${tex.num(a)}^3`, pl: v => `${v}^3`, f: a => a * a * a,
    undo: s => `\\sqrt[3]{${tex.num(s)}}`, words: v => [`$${v}^3$`, `the cube of $${v}$`]},
  sqrt: {pw: v => `\\sqrt{${v}}`, sub: a => `\\sqrt{${tex.num(a)}}`, pl: v => `sqrt(${v})`, f: a => roundTo(Math.sqrt(a), 9),
    undo: s => `${tex.num(s)}^2`, words: v => [`$\\sqrt{${v}}$`, `the square root of $${v}$`]},
  cbrt: {pw: v => `\\sqrt[3]{${v}}`, sub: a => `\\sqrt[3]{${tex.num(a)}}`, pl: v => `cbrt(${v})`, f: a => roundTo(Math.cbrt(a), 9),
    undo: s => `${tex.num(s)}^3`, words: v => [`$\\sqrt[3]{${v}}$`, `the cube root of $${v}$`]}
};

/** Letter pairs [dependent, independent]; y and x most often. */
const LETTERS = [['y', 'x'], ['y', 'x'], ['y', 'x'], ['p', 'q'], ['s', 't'], ['m', 'n'], ['v', 'w']];

/** "y = kx^2" or "y = \dfrac{k}{x^2}"; pass a number for k to write the formula. */
const eqTex = (m, inv, Y, X, k = 'k') => {
  const kk = typeof k === 'number' ? tex.num(k) : k;
  return inv ? `${Y} = \\dfrac{${kk}}{${MODELS[m].pw(X)}}` : `${Y} = ${kk}${MODELS[m].pw(X)}`;
};

/** "$y$ is inversely proportional to the square of $x$" (wording picked with r). */
const relWords = (r, m, inv, Y, X) => `$${Y}$ is ${inv ? 'inversely' : 'directly'} proportional to ${r.pick(MODELS[m].words(X))}`;

/** "$y \propto \dfrac{1}{x^2}$". */
const relSym = (m, inv, Y, X) => `$${Y} \\propto ${inv ? `\\dfrac{1}{${MODELS[m].pw(X)}}` : MODELS[m].pw(X)}$`;

/** Solution line: write the equation and find k from the pair (x1, y1). */
function kLine(m, inv, Y, X, x1, y1, k) {
  const M = MODELS[m], fx = M.f(x1);
  if (inv) {
    const mid = m === 'x' ? '' : ` = ${tex.num(y1)} \\times ${tex.num(fx)}`;
    return `$${eqTex(m, true, Y, X)}$, so $k = ${tex.num(y1)} \\times ${M.sub(x1)}${mid} = ${tex.num(k)}$.`;
  }
  const sub = m === 'x' ? `${tex.num(x1)}k` : `k \\times ${M.sub(x1)} = ${tex.num(fx)}k`;
  return `$${eqTex(m, false, Y, X)}$, so $${tex.num(y1)} = ${sub}$ and $k = ${tex.num(y1)} \\div ${tex.num(fx)} = ${tex.num(k)}$.`;
}

/** Solution line: use the formula to find Y at X = x2. */
function useLine(m, inv, Y, X, k, x2, y2) {
  const M = MODELS[m], fx = M.f(x2);
  if (inv) {
    const mid = m === 'x' ? '' : ` = \\dfrac{${tex.num(k)}}{${tex.num(fx)}}`;
    return `When $${X} = ${tex.num(x2)}$: $${Y} = \\dfrac{${tex.num(k)}}{${M.sub(x2)}}${mid} = ${tex.num(y2)}$.`;
  }
  const mid = m === 'x' ? '' : ` = ${tex.num(k)} \\times ${tex.num(fx)}`;
  return `When $${X} = ${tex.num(x2)}$: $${Y} = ${tex.num(k)} \\times ${M.sub(x2)}${mid} = ${tex.num(y2)}$.`;
}

/** Solution line: use the formula backwards to find X when Y = y2. */
function backLine(m, inv, Y, X, k, x2, y2) {
  const M = MODELS[m], s = M.f(x2);
  const first = inv
    ? `$${tex.num(y2)} = \\dfrac{${tex.num(k)}}{${M.pw(X)}}$, so $${M.pw(X)} = \\dfrac{${tex.num(k)}}{${tex.num(y2)}} = ${tex.num(s)}$`
    : `$${tex.num(y2)} = ${tex.num(k)}${M.pw(X)}$, so $${M.pw(X)} = ${tex.num(y2)} \\div ${tex.num(k)} = ${tex.num(s)}$`;
  if (m === 'x') return `${first}.`;
  return `${first}, and $${X} = ${M.undo(s)} = ${tex.num(x2)}$${m === 'x2' ? ' (the positive root)' : ''}.`;
}

/** Model key like 'i2' → [model, inverse?]. */
const KIND = {x: ['x', false], x2: ['x2', false], x3: ['x3', false], sqrt: ['sqrt', false], cbrt: ['cbrt', false],
  ix: ['x', true], i2: ['x2', true], i3: ['x3', true], isqrt: ['sqrt', true]};

/** Two different values from a list. */
const two = (r, list) => r.pickN(list, 2);

/** A table of values as display TeX. */
const tableTex = (X, Y, xs, ys) => `\\begin{array}{c|${'c'.repeat(xs.length)}} ${X} & ${xs.map(tex.num).join(' & ')} \\\\ \\hline ${Y} & ${ys.map(tex.num).join(' & ')} \\end{array}`;

/** Capitalise a phrase unless it starts with maths. */
const cap = s => (s[0] === '$' ? s : s[0].toUpperCase() + s.slice(1));

// Percentage changes that give exact answers: [model, inverse, changes in %].
const PCT = [
  {m: 'x2', inv: false, ch: [10, 20, 30, 50, -10, -20, -50]},
  {m: 'x3', inv: false, ch: [10, 20, 50, -10, -20, -50]},
  {m: 'sqrt', inv: false, ch: [21, 44, 69, -19, -36, -51]},
  {m: 'x', inv: true, ch: [25, 100, -20, -50]},
  {m: 'x2', inv: true, ch: [25, 100, -20, -50]}
];
// Optional real-world wording for some of them.
const PCT_CTX = {
  'x2-false': {s: 'The area of a circle is directly proportional to the square of its radius.', x: 'the radius', y: 'the area'},
  'x3-false': {s: 'The volume of a sphere is directly proportional to the cube of its radius.', x: 'the radius', y: 'the volume'},
  'x2-true': {s: 'The brightness of a lamp is inversely proportional to the square of your distance from it.', x: 'your distance', y: 'the brightness'}
};

/**
 * Contexts for g-context. Each returns the numbers of one problem: model, letters, the given pair (x1, y1), the
 * constant k, the other pair (x2, y2), the opening sentences, both questions, the units and a closing sentence.
 */
const unit = (v, w) => (v === 1 ? w : w + 's');
const CONTEXTS = [
  // Pumps filling a pool: t ∝ 1/n
  r => {
    const k = r.pick([24, 36, 48, 60, 72]);
    const [n1, n2] = two(r, factors(k).filter(d => d >= 2 && d <= 12));
    const place = r.pick(['swimming pool', 'water tank', 'fish pond']);
    return {m: 'x', inv: true, Y: 't', X: 'n', x1: n1, y1: k / n1, k, x2: n2, y2: k / n2, calc: false,
      text: `The time, $t$ hours, taken to fill a ${place} is inversely proportional to the number of pumps, $n$, that are used. With $${n1}$ pumps it takes $${k / n1}$ hours.`,
      askY: `Find the time it takes with $${n2}$ pumps.`, unitY: 'hours', endY: `It takes $${k / n2}$ hours.`,
      askX: `How many pumps are needed to fill it in $${k / n2}$ hours?`, unitX: undefined, endX: `$${n2}$ pumps are needed.`};
  },
  // A journey: t ∝ 1/v
  r => {
    const k = r.pick([120, 180, 240, 360]);
    const speeds = [30, 40, 45, 48, 60, 72, 80, 90, 120].filter(v => Number.isInteger(k / v * 4) && k / v >= 1);
    const [v1, v2] = two(r, speeds);
    const t1 = k / v1, t2 = k / v2;
    return {m: 'x', inv: true, Y: 't', X: 'v', x1: v1, y1: t1, k, x2: v2, y2: t2, calc: false,
      text: `The time, $t$ hours, for a journey is inversely proportional to the average speed, $v$ km/h. At an average speed of $${v1}$ km/h the journey takes $${tex.num(t1)}$ ${unit(t1, 'hour')}.`,
      askY: `Find the time the journey takes at an average speed of $${v2}$ km/h.`, unitY: unit(t2, 'hour'), endY: `The journey takes $${tex.num(t2)}$ ${unit(t2, 'hour')}.`,
      askX: `Find the average speed needed to make the journey in $${tex.num(t2)}$ ${unit(t2, 'hour')}.`, unitX: 'km/h', endX: `The average speed is $${v2}$ km/h.`};
  },
  // A falling stone: d ∝ t²
  r => {
    const k = r.pick([5, 4.9]);
    const t1 = r.int(2, 4);
    let t2 = r.int(1, 8);
    if (t2 === t1) t2 = t1 + r.int(2, 4);
    const d1 = roundTo(k * t1 * t1, 6), d2 = roundTo(k * t2 * t2, 6);
    return {m: 'x2', inv: false, Y: 'd', X: 't', x1: t1, y1: d1, k, x2: t2, y2: d2, calc: k === 4.9,
      text: `The distance, $d$ metres, that a stone falls from rest is directly proportional to the square of the time, $t$ seconds, since it was dropped. In the first $${t1}$ seconds it falls $${tex.num(d1)}$ m.`,
      askY: `Find the distance it falls in the first $${t2}$ ${unit(t2, 'second')}.`, unitY: 'm', endY: `It falls $${tex.num(d2)}$ m.`,
      askX: `Find the time it takes to fall $${tex.num(d2)}$ m.`, unitX: 's', endX: `It takes $${t2}$ ${unit(t2, 'second')}.`};
  },
  // A pendulum: T ∝ √L
  r => {
    const k = 0.2;
    const L1 = r.pick([16, 25, 36, 49, 64, 81, 100]);
    let L2 = r.pick([16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225]);
    if (L2 === L1) L2 = 144;
    const T1 = roundTo(k * Math.sqrt(L1), 6), T2 = roundTo(k * Math.sqrt(L2), 6);
    return {m: 'sqrt', inv: false, Y: 'T', X: 'L', x1: L1, y1: T1, k, x2: L2, y2: T2, calc: false,
      text: `The time, $T$ seconds, for one swing of a pendulum is directly proportional to the square root of its length, $L$ cm. A pendulum of length $${L1}$ cm takes $${tex.num(T1)}$ ${unit(T1, 'second')} for one swing.`,
      askY: `Find the time for one swing of a pendulum of length $${L2}$ cm.`, unitY: 's', endY: `One swing takes $${tex.num(T2)}$ ${unit(T2, 'second')}.`,
      askX: `Find the length of a pendulum that takes $${tex.num(T2)}$ ${unit(T2, 'second')} for one swing.`, unitX: 'cm', endX: `The pendulum is $${L2}$ cm long.`};
  },
  // A metal ball: m ∝ r³
  r => {
    const k = r.pick([3, 4, 5]);
    const r1 = r.int(2, 3);
    let r2 = r.int(1, 6);
    if (r2 === r1) r2 = 5;
    const m1 = k * r1 ** 3, m2 = k * r2 ** 3;
    return {m: 'x3', inv: false, Y: 'm', X: 'r', x1: r1, y1: m1, k, x2: r2, y2: m2, calc: false,
      text: `The mass, $m$ grams, of a metal ball is directly proportional to the cube of its radius, $r$ cm. A ball of radius $${r1}$ cm has a mass of $${m1}$ g.`,
      askY: `Find the mass of a ball of radius $${r2}$ cm.`, unitY: 'g', endY: `The mass is $${m2}$ g.`,
      askX: `Find the radius of a ball with a mass of $${m2}$ g.`, unitX: 'cm', endX: `The radius is $${r2}$ cm.`};
  },
  // Brightness of a light: B ∝ 1/d²
  r => {
    const [d1, d2] = two(r, [1, 2, 3, 4, 5, 6]);
    const L = lcm(d1 * d1, d2 * d2), k = L * (L <= 100 ? r.pick([1, 2, 4]) : 1);
    const B1 = k / (d1 * d1), B2 = k / (d2 * d2);
    return {m: 'x2', inv: true, Y: 'B', X: 'd', x1: d1, y1: B1, k, x2: d2, y2: B2, calc: k > 200,
      text: `The brightness, $B$, of a light is inversely proportional to the square of the distance, $d$ metres, from the light. At a distance of $${d1}$ m the brightness is $${B1}$.`,
      askY: `Find the brightness at a distance of $${d2}$ m.`, unitY: undefined, endY: `The brightness is $${B2}$.`,
      askX: `Find the distance at which the brightness is $${B2}$.`, unitX: 'm', endX: `The distance is $${d2}$ m.`};
  }
];

/** Axes figure for a practice card. */
const axesFig = (view, ticks, items) => ({view, axes: true, grid: true, ticks, axisLabels: ['x', 'y'], items});

export default {
  id: 'vary',
  title: 'Direct and inverse proportion',
  unit: 'algebra',
  tier: 'extended',
  requires: ['ratio', 'linear-equations'],
  syllabus: {'0580': ['E2.8'], '0607': ['E2.8']},
  summary: 'Write direct and inverse proportion as equations with a constant $k$, including squares, cubes and roots, and use them to find missing values.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Double the petrol and you pay double; double the pumps and the pool fills in half the time. Writing links like these as an equation with a constant $k$ lets you predict any missing value, and it is how scientists state laws such as "brightness falls with the square of the distance".',
    sections: [
      {
        title: 'Direct proportion',
        body: [
          '$y$ is **directly proportional** to $x$ when $y$ is always the same multiple of $x$. If $x$ is doubled, $y$ doubles; if $x$ is divided by $3$, so is $y$. We write $y \\propto x$ and read it as "$y$ is proportional to $x$".',
          'The fixed multiple is the **constant of proportion**, $k$, so $y \\propto x$ means $y = kx$. Every pair of values gives the same ratio $\\frac{y}{x} = k$, which is how you find $k$ from one pair you know.',
          'The graph of $y = kx$ is a straight line through the origin with gradient $k$. A line that misses the origin, like $y = 2x + 3$, is **not** direct proportion: doubling $x$ there does not double $y$.'
        ],
        formula: 'y \\propto x \\iff y = kx',
        tip: 'Sense check: in direct proportion both quantities rise together, and $x = 0$ goes with $y = 0$.'
      },
      {
        title: 'Inverse proportion',
        body: [
          '$y$ is **inversely proportional** to $x$ when multiplying $x$ by a number divides $y$ by the same number. Twice as many pumps fill a pool in half the time; three times as many take a third of the time.',
          'Here the **product** stays the same: $xy = k$, so $y = \\dfrac{k}{x}$. We write $y \\propto \\dfrac{1}{x}$. To find $k$, multiply a pair of values you know.',
          'For $x > 0$ the graph of $y = \\dfrac{k}{x}$ is a curve that falls steeply and then levels off. It gets closer and closer to both axes but never touches them, because $xy$ is never $0$.'
        ],
        formula: 'y \\propto \\frac{1}{x} \\iff y = \\frac{k}{x}',
        tip: 'Inverse proportion is not "one goes up by $3$, the other goes down by $3$". It is about multiplying and dividing, never adding and subtracting.'
      },
      {
        title: 'Powers and roots: four steps',
        body: [
          'A quantity can be proportional to a power or a root. The area of a circle is proportional to the square of its radius; the time for a pendulum to swing is proportional to the square root of its length.',
          'The method never changes. **1** Write the equation with $k$, putting the power exactly where the words say: "$y$ is inversely proportional to the square of $x$" means $y = \\dfrac{k}{x^2}$. **2** Substitute the pair of values you know. **3** Solve for $k$ and write the formula with that number. **4** Use the formula to find the missing value.',
          'Working backwards, from $y$ to $x$, ends by undoing the power: if $x^2 = 25$ then $x = 5$ (or $-5$ if $x$ can be negative), and if $\\sqrt{x} = 12$ then $x = 12^2 = 144$.'
        ],
        formula: 'y = kx^n \\qquad y = \\frac{k}{x^n}',
        tip: 'The power belongs to $x$, so it goes in when you find $k$: for $y = kx^2$ with $y = 45$ when $x = 3$, write $45 = 9k$, not $45 = 3k$.'
      },
      {
        title: 'Scale factors and choosing a model',
        body: [
          'Powers change what a scale factor does. If $y \\propto x^2$ and $x$ is multiplied by $3$, then $y$ is multiplied by $3^2 = 9$. If $y \\propto \\dfrac{1}{x^2}$ and $x$ is doubled, then $y$ is **divided** by $2^2 = 4$.',
          'Percentage changes work through multipliers. If $y \\propto x^3$ and $x$ increases by $10\\%$, then $x$ is multiplied by $1.1$, so $y$ is multiplied by $1.1^3 = 1.331$: an increase of $33.1\\%$.',
          'To decide which model fits a table of values, test what stays constant. If $\\frac{y}{x}$ is constant then $y \\propto x$; if $\\frac{y}{x^2}$ is constant then $y \\propto x^2$; if $xy$ is constant then $y \\propto \\frac{1}{x}$; if $x^2y$ is constant then $y \\propto \\frac{1}{x^2}$.'
        ],
        formula: 'x \\times s \\;\\Rightarrow\\; y \\times s^n \\text{ (direct)} \\quad\\text{or}\\quad y \\div s^n \\text{ (inverse)}',
        tip: 'Check the direction: in direct proportion both change the same way; in inverse proportion one goes up while the other goes down.'
      }
    ],
    keyFacts: [
      {label: 'Direct proportion', tex: 'y \\propto x \\iff y = kx'},
      {label: 'Inverse proportion', tex: 'y \\propto \\frac{1}{x} \\iff y = \\frac{k}{x}'},
      {label: 'Proportional to a power', tex: 'y \\propto x^n \\iff y = kx^n'},
      {label: 'Inversely proportional to a power', tex: 'y \\propto \\frac{1}{x^n} \\iff y = \\frac{k}{x^n}'},
      {label: 'Finding k from one pair', tex: 'k = \\frac{y}{x^n} \\text{ (direct)} \\qquad k = x^n y \\text{ (inverse)}'},
      {label: 'Multiplying x by s', tex: 'y \\propto x^n\\text{: } y \\times s^n \\qquad y \\propto \\frac{1}{x^n}\\text{: } y \\div s^n'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Direct proportion',
      level: 1,
      question: '$y$ is directly proportional to $x$. When $x = 5$, $y = 35$. (a) Find a formula for $y$ in terms of $x$. (b) Find $y$ when $x = 8$.',
      steps: [
        {text: '"Directly proportional" means $y$ is always the same multiple of $x$, so write an equation with a constant $k$.', tex: 'y = kx'},
        {text: 'Substitute the pair you know, $x = 5$ and $y = 35$, and solve for $k$.', tex: '35 = 5k \\quad\\Rightarrow\\quad k = 7'},
        {text: 'Put the value of $k$ back into the equation. This is the formula for part (a).', tex: 'y = 7x'},
        {text: 'For part (b), substitute $x = 8$ into the formula.', tex: 'y = 7 \\times 8 = 56'},
        {text: 'Sense check: $x$ went up from $5$ to $8$ and $y$ went up too, from $35$ to $56$, as direct proportion requires.'}
      ],
      answer: '(a) $y = 7x$ (b) $y = 56$'
    },
    {
      title: 'Inversely proportional to a square',
      level: 2,
      question: '$y$ is inversely proportional to the square of $x$. When $x = 3$, $y = 8$. (a) Find $y$ when $x = 6$. (b) Find the positive value of $x$ when $y = 18$.',
      steps: [
        {text: '"Inversely proportional to the square of $x$" puts $x^2$ on the bottom of a fraction.', tex: 'y = \\frac{k}{x^2}'},
        {text: 'Substitute $x = 3$ and $y = 8$. Multiply both sides by $3^2 = 9$ to find $k$.', tex: '8 = \\frac{k}{9} \\quad\\Rightarrow\\quad k = 72'},
        {text: 'Write the formula, then substitute $x = 6$ for part (a).', tex: 'y = \\frac{72}{x^2} = \\frac{72}{6^2} = \\frac{72}{36} = 2'},
        {text: 'Sense check: $x$ doubled, so $y$ should be divided by $2^2 = 4$, and $8 \\div 4 = 2$ $\\checkmark$'},
        {text: 'For part (b), put $y = 18$ into the formula and rearrange to get $x^2$ on its own.', tex: '18 = \\frac{72}{x^2} \\quad\\Rightarrow\\quad x^2 = \\frac{72}{18} = 4'},
        {text: 'Undo the square. The question asks for the positive value.', tex: 'x = \\sqrt{4} = 2'}
      ],
      answer: '(a) $y = 2$ (b) $x = 2$'
    },
    {
      title: 'Exam-style: a pendulum',
      level: 3,
      question: 'The time, $t$ seconds, for one swing of a pendulum is proportional to the square root of its length, $L$ cm. A pendulum of length $64$ cm takes $1.6$ seconds for one swing. (a) Find a formula for $t$ in terms of $L$. (b) Find the time for one swing of a pendulum of length $100$ cm. (c) Find the length of a pendulum that takes $2.4$ seconds for one swing.',
      steps: [
        {text: 'Turn the words into an equation: "proportional to the square root of $L$".', tex: 't = k\\sqrt{L}'},
        {text: 'Substitute $L = 64$ and $t = 1.6$. The square root of $64$ is $8$, so divide $1.6$ by $8$.', tex: '1.6 = k\\sqrt{64} = 8k \\quad\\Rightarrow\\quad k = 0.2'},
        {text: 'That gives the formula for part (a).', tex: 't = 0.2\\sqrt{L}'},
        {text: 'Part (b): substitute $L = 100$.', tex: 't = 0.2 \\times \\sqrt{100} = 0.2 \\times 10 = 2 \\text{ seconds}'},
        {text: 'Part (c): now $t$ is known. Divide by $0.2$ to get $\\sqrt{L}$ on its own, then square to undo the root.', tex: '\\sqrt{L} = \\frac{2.4}{0.2} = 12 \\quad\\Rightarrow\\quad L = 12^2 = 144 \\text{ cm}'},
        {text: 'Sense check: a longer pendulum swings more slowly, and $144$ cm is longer than $64$ cm $\\checkmark$'}
      ],
      answer: '(a) $t = 0.2\\sqrt{L}$ (b) $2$ seconds (c) $144$ cm'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Leaving out the power when finding $k$: $y \\propto x^2$ and $y = 45$ when $x = 3$, so $k = \\frac{45}{3} = 15$.',
      right: 'Substitute into $y = kx^2$: $45 = k \\times 3^2 = 9k$, so $k = 5$.',
      why: 'The constant multiplies $x^2$, not $x$. Check: with $k = 15$, the formula $y = 15x^2$ gives $y = 135$ when $x = 3$, not $45$.'
    },
    {
      wrong: 'Treating inverse proportion as direct: $y \\propto \\frac{1}{x}$ and $y = 6$ when $x = 4$, so when $x = 8$, $y = 12$.',
      right: '$k = xy = 4 \\times 6 = 24$, so when $x = 8$, $y = \\frac{24}{8} = 3$.',
      why: 'In inverse proportion a bigger $x$ gives a smaller $y$. Doubling $x$ halves $y$; it does not double it.'
    },
    {
      wrong: 'Ignoring the power with a scale factor: $y \\propto x^2$, so when $x$ is doubled, $y$ is doubled.',
      right: '$y = k(2x)^2 = 4kx^2$, so $y$ is multiplied by $2^2 = 4$.',
      why: 'The scale factor goes through the power too. Test it with $y = x^2$: $x = 3$ gives $9$, and $x = 6$ gives $36$, four times as much.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: '$y$ is directly proportional to $x$. When $x = 6$, $y = 18$. Find $y$ when $x = 10$.',
      answer: {type: 'number', value: 30},
      hint: 'Write $y = kx$ and use the pair you know to find $k$ first.',
      solution: ['$y = kx$, so $18 = 6k$ and $k = 3$.', 'The formula is $y = 3x$.', 'When $x = 10$: $y = 3 \\times 10 = 30$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: '$y$ is directly proportional to $x$, and $y = 12$ when $x = 3$. Find a formula for $y$ in terms of $x$.',
      answer: {type: 'expr', value: '4x', vars: ['x']},
      hint: 'Direct proportion means $y = kx$. Substitute the pair of values to find the number $k$.',
      solution: ['$y = kx$, so $12 = 3k$.', '$k = 12 \\div 3 = 4$, so $y = 4x$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: '$y$ is inversely proportional to $x$. When $x = 4$, $y = 6$. Find $y$ when $x = 8$.',
      answer: {type: 'mcq', choices: ['$3$', '$12$', '$2$', '$48$'], correct: 0,
        why: {1: 'That treats it as direct proportion: you doubled $y$ because $x$ doubled. In inverse proportion, doubling $x$ **halves** $y$.',
          2: '$x$ went up by $4$ and you took $4$ off $y$. Proportion is about multiplying and dividing, not adding and subtracting.',
          3: '$6 \\times 8 = 48$. The constant is $k = xy = 4 \\times 6 = 24$, and then you divide: $y = \\frac{24}{8}$.'}},
      hint: 'In inverse proportion the product $xy$ is the same for every pair.',
      solution: ['$y = \\frac{k}{x}$, so $k = xy = 4 \\times 6 = 24$.', 'When $x = 8$: $y = \\frac{24}{8} = 3$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: '$y$ is inversely proportional to $x$. When $x = 2$, $y = 15$. Find $x$ when $y = 5$.',
      answer: {type: 'number', value: 6},
      hint: 'Find $k = xy$ from the pair you know, then solve $\\frac{k}{x} = 5$.',
      solution: ['$y = \\frac{k}{x}$, so $k = 2 \\times 15 = 30$.', '$5 = \\frac{30}{x}$, so $x = \\frac{30}{5} = 6$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: '$y$ is directly proportional to the cube of $x$. Which equation shows this?',
      answer: {type: 'mcq', choices: ['$y = kx^3$', '$y = \\dfrac{k}{x^3}$', '$y = 3kx$', '$y = x^3 + k$'], correct: 0,
        why: {1: 'That is **inversely** proportional to the cube: $y$ would get smaller as $x$ gets bigger.',
          2: 'The cube of $x$ is $x^3 = x \\times x \\times x$, not $3x$.',
          3: 'Proportional means **multiplied** by a constant, not added to one. With $y = x^3 + k$, doubling $x$ would not multiply $y$ by a fixed number.'}},
      hint: '"Directly proportional to" means a constant **times** that quantity.',
      solution: ['The cube of $x$ is $x^3$.', '"Directly proportional" means $y$ is a constant times $x^3$: $y = kx^3$.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'The mass of a piece of wire is directly proportional to its length. A $4$ m piece has a mass of $300$ g. Find the mass of a $7$ m piece of the same wire.',
      answer: {type: 'number', value: 525, unit: 'g'},
      hint: 'Write $M = kL$ and find $k$, the mass of one metre.',
      solution: ['$M = kL$, so $300 = 4k$ and $k = 75$: each metre has a mass of $75$ g.', 'When $L = 7$: $M = 75 \\times 7 = 525$ g.']
    },
    {
      id: 'q7', level: 1, calc: false,
      prompt: 'The graph shows that $y$ is directly proportional to $x$. The line passes through the origin and the point $(4, 10)$. Find $y$ when $x = 6$.',
      figure: axesFig([-0.7, 7.6, -1.5, 19], [1, 2], [
        {fn: '2.5x', domain: [0, 7.2], color: 'blue'},
        {point: [4, 10], label: '$(4, 10)$', anchor: 'nw', color: 'orange'}
      ]),
      answer: {type: 'number', value: 15},
      hint: 'Use the point on the line to find $k$ in $y = kx$.',
      solution: ['$y = kx$ and the line passes through $(4, 10)$, so $10 = 4k$ and $k = 2.5$.', 'When $x = 6$: $y = 2.5 \\times 6 = 15$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: '$y$ is directly proportional to $x^2$. When $x = 3$, $y = 45$. Find $y$ when $x = 4$.',
      answer: {type: 'number', value: 80},
      hint: 'Write $y = kx^2$. When you substitute $x = 3$, remember to square it.',
      solution: ['$y = kx^2$, so $45 = k \\times 3^2 = 9k$ and $k = 5$.', 'When $x = 4$: $y = 5 \\times 4^2 = 5 \\times 16 = 80$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: '$p$ is directly proportional to the square of $q$, and $p = 12$ when $q = 2$. Find the positive value of $q$ when $p = 75$.',
      answer: {type: 'number', value: 5},
      hint: 'Find $k$ in $p = kq^2$ first. Working backwards, the last step undoes the square.',
      solution: ['$p = kq^2$, so $12 = k \\times 2^2 = 4k$ and $k = 3$.', '$75 = 3q^2$, so $q^2 = 25$.', '$q = \\sqrt{25} = 5$ (the positive root).']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: '$y$ is directly proportional to $\\sqrt{x}$. When $x = 9$, $y = 12$. Find $y$ when $x = 25$.',
      answer: {type: 'mcq', choices: ['$20$', '$33\\frac{1}{3}$', '$7.2$', '$28$'], correct: 0,
        why: {1: 'You found $k = \\frac{12}{9}$, leaving out the square root. Use $k = \\frac{12}{\\sqrt{9}} = \\frac{12}{3} = 4$.',
          2: '$7.2 = \\frac{36}{5}$ comes from $y = \\frac{k}{\\sqrt{x}}$, which is inverse proportion. Here $y$ grows as $x$ grows.',
          3: '$x$ went up by $16$ and you added $16$ to $y$. Proportion multiplies; it does not add.'}},
      hint: 'Write $y = k\\sqrt{x}$. What is $\\sqrt{9}$?',
      solution: ['$y = k\\sqrt{x}$, so $12 = k\\sqrt{9} = 3k$ and $k = 4$.', 'When $x = 25$: $y = 4\\sqrt{25} = 4 \\times 5 = 20$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: '$y$ is inversely proportional to $x^2$. When $x = 2$, $y = 20$. Find a formula for $y$ in terms of $x$.',
      answer: {type: 'expr', value: '80/x^2', vars: ['x']},
      hint: 'Inversely proportional to $x^2$ means $y = \\dfrac{k}{x^2}$. Multiply to find $k$.',
      solution: ['$y = \\dfrac{k}{x^2}$, so $20 = \\dfrac{k}{2^2} = \\dfrac{k}{4}$.', '$k = 20 \\times 4 = 80$, so $y = \\dfrac{80}{x^2}$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: '$y$ is inversely proportional to the square of $x$. When $x = 4$, $y = 3$. Find $y$ when $x = 2$.',
      answer: {type: 'number', value: 12},
      hint: 'Write $y = \\dfrac{k}{x^2}$ and find $k = x^2y$ from the pair you know.',
      solution: ['$y = \\dfrac{k}{x^2}$, so $k = 3 \\times 4^2 = 48$.', 'When $x = 2$: $y = \\dfrac{48}{2^2} = \\dfrac{48}{4} = 12$.', 'Check: $x$ was halved, so $y$ is multiplied by $2^2 = 4$: $3 \\times 4 = 12$ $\\checkmark$']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: '$y$ is directly proportional to $x^3$. What happens to $y$ when $x$ is doubled?',
      answer: {type: 'mcq', choices: ['$y$ is multiplied by $8$', '$y$ is multiplied by $2$', '$y$ is multiplied by $6$', '$y$ is divided by $8$'], correct: 0,
        why: {1: 'That would be true if $y \\propto x$. Here $y = kx^3$, so the factor $2$ is cubed: $k(2x)^3 = 8kx^3$.',
          2: '$2^3$ means $2 \\times 2 \\times 2 = 8$, not $2 \\times 3$.',
          3: 'Dividing happens in **inverse** proportion. Here $y$ grows when $x$ grows.'}},
      hint: 'Replace $x$ by $2x$ in $y = kx^3$.',
      solution: ['$y = kx^3$. Replacing $x$ by $2x$ gives $k(2x)^3 = 8kx^3$.', 'So $y$ is multiplied by $2^3 = 8$.']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: '$y$ is inversely proportional to the square of $x$. When $x$ is halved, $y$ is multiplied by a number. Find this number.',
      answer: {type: 'number', value: 4},
      hint: '$x^2$ is on the bottom of the fraction. What happens to $x^2$ when $x$ is halved?',
      solution: ['$y = \\dfrac{k}{x^2}$. When $x$ is halved, $x^2$ is divided by $2^2 = 4$.', 'Dividing the bottom of a fraction by $4$ multiplies the fraction by $4$, so $y$ is multiplied by $4$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The time, $t$ hours, taken to fill a swimming pool is inversely proportional to the number of pumps, $n$, that are used. With $3$ pumps the pool fills in $16$ hours. How many pumps are needed to fill the pool in $6$ hours?',
      answer: {type: 'number', value: 8},
      hint: 'Write $t = \\dfrac{k}{n}$ and use the $3$ pumps and $16$ hours to find $k$.',
      solution: ['$t = \\dfrac{k}{n}$, so $k = 3 \\times 16 = 48$.', '$6 = \\dfrac{48}{n}$, so $n = \\dfrac{48}{6} = 8$ pumps.', 'Sense check: less time needs more pumps $\\checkmark$']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The distance, $d$ metres, that a stone falls from rest is directly proportional to the square of the time, $t$ seconds, since it was dropped. The stone falls $20$ m in the first $2$ seconds. Find the time it takes to fall $125$ m.',
      answer: {type: 'number', value: 5, unit: 's'},
      hint: 'Write $d = kt^2$ and find $k$. Then solve for $t^2$, and undo the square.',
      solution: ['$d = kt^2$, so $20 = k \\times 2^2 = 4k$ and $k = 5$.', '$125 = 5t^2$, so $t^2 = 25$.', '$t = \\sqrt{25} = 5$ seconds.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: '$y$ is directly proportional to $(x + 1)^2$. When $x = 2$, $y = 18$. Find $y$ when $x = 4$.',
      answer: {type: 'number', value: 50},
      hint: 'Write $y = k(x + 1)^2$. Work out the bracket first, then square it.',
      solution: ['$y = k(x + 1)^2$, so $18 = k(2 + 1)^2 = 9k$ and $k = 2$.', 'When $x = 4$: $y = 2(4 + 1)^2 = 2 \\times 25 = 50$.']
    },
    {
      id: 'q18', level: 3, calc: true,
      prompt: '$y$ is directly proportional to $x^3$. $x$ is increased by $10\\%$. Find the percentage increase in $y$.',
      answer: {type: 'number', value: 33.1, unit: '%'},
      hint: 'An increase of $10\\%$ multiplies $x$ by $1.1$. What does that do to $x^3$?',
      solution: ['Increasing $x$ by $10\\%$ multiplies it by $1.1$.', '$y \\propto x^3$, so $y$ is multiplied by $1.1^3 = 1.331$.', 'A multiplier of $1.331$ is an increase of $33.1\\%$.']
    },
    {
      id: 'q19', level: 3, calc: false,
      prompt: 'The table shows some values of $x$ and $y$. $$\\begin{array}{c|cccc} x & 2 & 4 & 5 & 10 \\\\ \\hline y & 50 & 12.5 & 8 & 2 \\end{array}$$ Which statement is true?',
      answer: {type: 'mcq', choices: ['$y \\propto \\dfrac{1}{x^2}$', '$y \\propto \\dfrac{1}{x}$', '$y \\propto x^2$', '$y \\propto \\dfrac{1}{x^3}$'], correct: 0,
        why: {1: 'Test it: $xy$ would be constant, but $2 \\times 50 = 100$ and $4 \\times 12.5 = 50$.',
          2: '$y$ gets smaller as $x$ gets bigger, so this cannot be direct proportion.',
          3: 'Test it: $x^3y$ would be constant, but $2^3 \\times 50 = 400$ and $4^3 \\times 12.5 = 800$.'}},
      hint: '$y$ falls as $x$ rises, so test $xy$, $x^2y$ and $x^3y$. Which one stays the same?',
      solution: ['$xy$: $2 \\times 50 = 100$, $4 \\times 12.5 = 50$, so not constant.', '$x^2y$: $4 \\times 50 = 16 \\times 12.5 = 25 \\times 8 = 100 \\times 2 = 200$, constant.', 'So $y = \\dfrac{200}{x^2}$, and $y \\propto \\dfrac{1}{x^2}$.']
    },
    {
      id: 'q20', level: 3, calc: false,
      prompt: '$y$ is inversely proportional to the square root of $x$. When $x = 16$, $y = 5$. Find $x$ when $y = 2$.',
      answer: {type: 'number', value: 100},
      hint: 'Write $y = \\dfrac{k}{\\sqrt{x}}$ and find $k$. Then solve for $\\sqrt{x}$ and undo the root by squaring.',
      solution: ['$y = \\dfrac{k}{\\sqrt{x}}$, so $k = 5 \\times \\sqrt{16} = 5 \\times 4 = 20$.', '$2 = \\dfrac{20}{\\sqrt{x}}$, so $\\sqrt{x} = \\dfrac{20}{2} = 10$.', '$x = 10^2 = 100$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // y = kx: find k from one pair, then y from x or x from y
      id: 'g-direct', level: 1,
      make(r) {
        const [Y, X] = r.pick(LETTERS);
        const k = r.pick([2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 0.5, 1.5, 2.5]);
        const x1 = r.int(2, 9);
        let x2 = r.int(2, 15);
        if (x2 === x1) x2 = x1 + r.int(1, 6);
        const y1 = roundTo(k * x1, 6), y2 = roundTo(k * x2, 6);
        const findX = r.chance(0.4);
        const intro = r.pick([
          `$${Y}$ is directly proportional to $${X}$. When $${X} = ${x1}$, $${Y} = ${tex.num(y1)}$.`,
          `$${Y} \\propto ${X}$, and $${Y} = ${tex.num(y1)}$ when $${X} = ${x1}$.`,
          `$${Y}$ is proportional to $${X}$, and $${Y} = ${tex.num(y1)}$ when $${X} = ${x1}$.`
        ]);
        return {
          level: 1, calc: false,
          prompt: `${intro} ${findX ? `Find $${X}$ when $${Y} = ${tex.num(y2)}$.` : `Find $${Y}$ when $${X} = ${x2}$.`}`,
          answer: {type: 'number', value: findX ? x2 : y2},
          hint: findX ? `Find $k$ from the pair you know, then put the new value of $${Y}$ into $${Y} = k${X}$ and solve.`
            : `Write $${Y} = k${X}$ and use the pair you know to find $k$ first.`,
          solution: [kLine('x', false, Y, X, x1, y1, k), `The formula is $${eqTex('x', false, Y, X, k)}$.`,
            findX ? backLine('x', false, Y, X, k, x2, y2) : useLine('x', false, Y, X, k, x2, y2)]
        };
      }
    },
    {
      // y = k/x: k is the product of a pair; then y from x or x from y
      id: 'g-inverse', level: 1,
      make(r) {
        const [Y, X] = r.pick(LETTERS);
        const k = r.pick([12, 18, 20, 24, 30, 36, 40, 48, 60, 72]);
        const [x1, x2] = two(r, factors(k).filter(d => d >= 2 && d <= k / 2));
        const y1 = k / x1, y2 = k / x2;
        const findX = r.chance(0.4);
        const intro = r.pick([
          `$${Y}$ is inversely proportional to $${X}$. When $${X} = ${x1}$, $${Y} = ${y1}$.`,
          `$${Y} \\propto \\dfrac{1}{${X}}$, and $${Y} = ${y1}$ when $${X} = ${x1}$.`,
          `$${Y}$ is inversely proportional to $${X}$, and $${Y} = ${y1}$ when $${X} = ${x1}$.`
        ]);
        return {
          level: 1, calc: false,
          prompt: `${intro} ${findX ? `Find $${X}$ when $${Y} = ${y2}$.` : `Find $${Y}$ when $${X} = ${x2}$.`}`,
          answer: {type: 'number', value: findX ? x2 : y2},
          hint: `In inverse proportion $${X} \\times ${Y}$ is the same for every pair, and that product is $k$.`,
          solution: [kLine('x', true, Y, X, x1, y1, k), `The formula is $${eqTex('x', true, Y, X, k)}$.`,
            findX ? backLine('x', true, Y, X, k, x2, y2) : useLine('x', true, Y, X, k, x2, y2)]
        };
      }
    },
    {
      // Powers and roots, direct or inverse: find k, then y from x (or x from y)
      id: 'g-power', level: 2,
      make(r) {
        const [Y, X] = r.pick(LETTERS);
        const inv = r.chance(0.4);
        const m = inv ? r.pick(['x2', 'x2', 'sqrt', 'x3']) : r.pick(['x2', 'x2', 'x3', 'sqrt', 'sqrt', 'cbrt']);
        const M = MODELS[m];
        const dom = inv ? {x2: [2, 3, 4, 5, 6, 10], x3: [2, 3, 4, 6], sqrt: [4, 9, 16, 25, 36, 100]}[m]
          : {x2: [2, 3, 4, 5, 6, 7, 8, 9, 10], x3: [2, 3, 4, 5], sqrt: [4, 9, 16, 25, 36, 49, 64, 81, 100, 144], cbrt: [8, 27, 64, 125, 1000]}[m];
        const [x1, x2] = two(r, dom);
        let k;
        if (inv) {
          const L = lcm(M.f(x1), M.f(x2));
          k = L * (L > 300 ? 1 : r.pick([1, 2, 3, 5]));
        } else k = r.int(2, 9);
        const y1 = inv ? k / M.f(x1) : k * M.f(x1), y2 = inv ? k / M.f(x2) : k * M.f(x2);
        const findX = r.chance(0.35);
        const intro = r.chance(0.3) ? `${relSym(m, inv, Y, X)}, and $${Y} = ${tex.num(y1)}$ when $${X} = ${x1}$.`
          : `${relWords(r, m, inv, Y, X)}. When $${X} = ${x1}$, $${Y} = ${tex.num(y1)}$.`;
        const ask = findX ? `Find ${m === 'x2' ? `the positive value of $${X}$` : `$${X}$`} when $${Y} = ${tex.num(y2)}$.` : `Find $${Y}$ when $${X} = ${x2}$.`;
        return {
          level: 2, calc: k > 200,
          prompt: `${intro} ${ask}`,
          answer: {type: 'number', value: findX ? x2 : y2},
          hint: `Write $${eqTex(m, inv, Y, X)}$ and substitute the pair you know to find $k$.${findX ? ' Working backwards, undo the power or root last.' : ''}`,
          solution: [kLine(m, inv, Y, X, x1, y1, k), `The formula is $${eqTex(m, inv, Y, X, k)}$.`,
            findX ? backLine(m, inv, Y, X, k, x2, y2) : useLine(m, inv, Y, X, k, x2, y2)]
        };
      }
    },
    {
      // Write the formula from one pair of values (direct or inverse, powers and roots)
      id: 'g-formula', level: 2,
      make(r) {
        const [Y, X] = r.pick(LETTERS);
        const [m, inv] = KIND[r.pick(['x', 'x2', 'x2', 'x3', 'sqrt', 'ix', 'i2', 'i2', 'isqrt'])];
        const M = MODELS[m];
        const x1 = r.pick({x: [2, 3, 4, 5, 6, 7, 8, 9], x2: [2, 3, 4, 5, 6], x3: [2, 3, 4], sqrt: [4, 9, 16, 25, 36, 49, 64, 81, 100]}[m]);
        let k, y1;
        if (inv) {
          y1 = r.int(2, 12);
          k = y1 * M.f(x1);
        } else {
          k = r.int(2, 12);
          y1 = k * M.f(x1);
        }
        const intro = r.chance(0.3) ? `${relSym(m, inv, Y, X)}, and $${Y} = ${tex.num(y1)}$ when $${X} = ${x1}$.`
          : `${relWords(r, m, inv, Y, X)}. When $${X} = ${x1}$, $${Y} = ${tex.num(y1)}$.`;
        return {
          level: 2, calc: false,
          prompt: `${intro} ${r.pick([`Find a formula for $${Y}$ in terms of $${X}$.`, `Express $${Y}$ in terms of $${X}$.`])}`,
          answer: {type: 'expr', value: inv ? `${k}/(${M.pl(X)})` : `${k}*${M.pl(X)}`, vars: [X]},
          hint: 'Write the relationship as an equation with a constant $k$, then substitute the pair of values to find $k$.',
          solution: [kLine(m, inv, Y, X, x1, y1, k), `So $${eqTex(m, inv, Y, X, k)}$.`]
        };
      }
    },
    {
      // What a scale factor on x does to y: the factor goes through the power
      id: 'g-scale', level: 2,
      make(r) {
        const [Y, X] = r.pick(LETTERS);
        const [m, inv] = KIND[r.pick(['x2', 'x2', 'x3', 'sqrt', 'cbrt', 'ix', 'i2', 'i2', 'i3', 'isqrt'])];
        const M = MODELS[m];
        const s = r.pick({x: [2, 3, 4, 5, 10], x2: [2, 3, 4, 5, 10], x3: [2, 3, 4, 10], sqrt: [4, 9, 16, 25, 100], cbrt: [8, 27, 64, 1000]}[m]);
        const shrink = r.chance(0.35);
        const F = M.f(s);
        const mult = inv === shrink;   // y is multiplied (rather than divided) by F
        const verb = shrink ? (s === 2 ? 'halved' : `divided by $${s}$`) : (s === 2 ? 'doubled' : s === 3 ? 'trebled' : `multiplied by $${s}$`);
        const how = mult ? 'multiplied' : 'divided';
        const xHow = shrink ? 'divided' : 'multiplied';
        return {
          level: 2, calc: false,
          prompt: r.chance(0.5) ? `${relWords(r, m, inv, Y, X)}. When $${X}$ is ${verb}, $${Y}$ is ${how} by a number. Find this number.`
            : `${relWords(r, m, inv, Y, X)}. What number is $${Y}$ ${how} by when $${X}$ is ${verb}?`,
          answer: {type: 'number', value: F},
          hint: `The scale factor on $${X}$ goes through the same power or root that $${X}$ has in the equation.`,
          solution: [
            `$${eqTex(m, inv, Y, X)}$.`,
            m === 'x' ? `$${X}$ is ${xHow} by $${s}$.` : `$${X}$ is ${xHow} by $${s}$, so $${M.pw(X)}$ is ${xHow} by $${M.sub(s)} = ${tex.num(F)}$.`,
            inv ? `$${M.pw(X)}$ is on the bottom of the fraction, so $${Y}$ is ${how} by $${tex.num(F)}$.` : `So $${Y}$ is ${how} by $${tex.num(F)}$ too.`
          ]
        };
      }
    },
    {
      // Percentage change in x → percentage change in y, through a multiplier and the power
      id: 'g-percent', level: 3,
      make(r) {
        const [Y, X] = r.pick(LETTERS);
        const c = r.pick(PCT), p = r.pick(c.ch), M = MODELS[c.m];
        const mx = roundTo(1 + p / 100, 6);
        const fm = roundTo(M.f(mx), 9);
        const F = roundTo(c.inv ? 1 / fm : fm, 9);
        const pct = roundTo(Math.abs(F - 1) * 100, 6);
        const up = F > 1;
        const ctx = r.chance(0.4) ? PCT_CTX[`${c.m}-${c.inv}`] : null;
        const xw = ctx ? ctx.x : `$${X}$`, yw = ctx ? ctx.y : `$${Y}$`;
        const change = `${p > 0 ? 'increased' : 'decreased'} by $${Math.abs(p)}\\%$`;
        const opener = ctx ? ctx.s : `${relWords(r, c.m, c.inv, Y, X)}.`;
        const powOf = c.inv ? `\\dfrac{1}{${M.sub(mx)}}` : M.sub(mx);
        return {
          level: 3, calc: true,
          prompt: `${opener} ${cap(xw)} is ${change}. Find the percentage ${up ? 'increase' : 'decrease'} in ${yw}.`,
          answer: {type: 'number', value: pct, unit: '%'},
          hint: 'Write the percentage change as a multiplier, then put that multiplier through the same power (or root) as in the relationship.',
          solution: [
            `${cap(xw)} is ${change}, so it is multiplied by $${tex.num(mx)}$.`,
            `${cap(yw)} is multiplied by $${powOf} = ${tex.num(F)}$.`,
            `A multiplier of $${tex.num(F)}$ is ${up ? 'an increase' : 'a decrease'} of $${tex.num(pct)}\\%$.`
          ]
        };
      }
    },
    {
      // Exam-style contexts: pumps, journeys, falling stones, pendulums, metal balls, lights
      id: 'g-context', level: 3,
      make(r) {
        const c = r.pick(CONTEXTS)(r);
        const findX = r.chance(0.45);
        return {
          level: 3, calc: c.calc,
          prompt: `${c.text} ${findX ? c.askX : c.askY}`,
          answer: {type: 'number', value: findX ? c.x2 : c.y2, ...((findX ? c.unitX : c.unitY) ? {unit: findX ? c.unitX : c.unitY} : {})},
          hint: `Write the relationship as an equation in $${c.Y}$, $${c.X}$ and $k$. Use the values you are given to find $k$, then use the formula.`,
          solution: [kLine(c.m, c.inv, c.Y, c.X, c.x1, c.y1, c.k), `The formula is $${eqTex(c.m, c.inv, c.Y, c.X, c.k)}$.`,
            findX ? backLine(c.m, c.inv, c.Y, c.X, c.k, c.x2, c.y2) : useLine(c.m, c.inv, c.Y, c.X, c.k, c.x2, c.y2),
            findX ? c.endX : c.endY]
        };
      }
    },
    {
      // Choose the model that fits a table (y ∝ x, x², x³, 1/x or 1/x²) and write its formula
      id: 'g-model', level: 3,
      make(r) {
        const [Y, X] = r.pick(LETTERS);
        const kind = r.pick(['x2', 'x2', 'x3', 'ix', 'ix', 'i2', 'i2', 'x']);
        let k, pool;
        if (kind === 'x') { k = r.pick([1.5, 2.5, 3, 4, 6]); pool = [1, 2, 3, 4, 5, 6, 8]; }
        else if (kind === 'x2') { k = r.int(2, 5); pool = [1, 2, 3, 4, 5, 6]; }
        else if (kind === 'x3') { k = r.int(2, 3); pool = [1, 2, 3, 4, 5]; }
        else if (kind === 'ix') { k = r.pick([12, 24, 36, 48, 60]); pool = factors(k).filter(d => d <= 12); }
        else { k = r.pick([36, 100, 144, 400]); pool = factors(k).filter(d => k % (d * d) === 0); }
        const xs = r.pickN(pool, 4).sort((a, b) => a - b);
        const [m, inv] = KIND[kind];
        const f = MODELS[m].f;
        const ys = xs.map(a => roundTo(inv ? k / f(a) : k * f(a), 6));
        const pairs = xs.map((a, i) => [a, ys[i]]);
        const [[a0, b0], [a1, b1]] = pairs;
        const fr = (num, den) => `\\dfrac{${tex.num(num)}}{${den}}`;
        let sol;
        if (kind === 'x') {
          sol = [`$\\dfrac{${Y}}{${X}}$ is the same for every pair: $${pairs.map(([a, b]) => fr(b, a)).join(' = ')} = ${tex.num(k)}$.`];
        } else if (kind === 'x2') {
          sol = [`$\\dfrac{${Y}}{${X}}$ is not constant: $${fr(b0, a0)} = ${tex.num(b0 / a0)}$ but $${fr(b1, a1)} = ${tex.num(b1 / a1)}$.`,
            `$\\dfrac{${Y}}{${X}^2}$ is constant: $${pairs.map(([a, b]) => fr(b, `${a}^2`)).join(' = ')} = ${k}$.`];
        } else if (kind === 'x3') {
          sol = [`Neither $\\dfrac{${Y}}{${X}}$ nor $\\dfrac{${Y}}{${X}^2}$ is constant: for example $${fr(b0, `${a0}^2`)} = ${tex.num(b0 / (a0 * a0))}$ but $${fr(b1, `${a1}^2`)} = ${tex.num(b1 / (a1 * a1))}$.`,
            `$\\dfrac{${Y}}{${X}^3}$ is constant: $${pairs.map(([a, b]) => fr(b, `${a}^3`)).join(' = ')} = ${k}$.`];
        } else if (kind === 'ix') {
          sol = [`$${Y}$ falls as $${X}$ rises, so test $${X}${Y}$: $${pairs.map(([a, b]) => `${a} \\times ${tex.num(b)}`).join(' = ')} = ${k}$.`];
        } else {
          sol = [`$${Y}$ falls as $${X}$ rises. $${X}${Y}$ is not constant: $${a0} \\times ${tex.num(b0)} = ${tex.num(a0 * b0)}$ but $${a1} \\times ${tex.num(b1)} = ${tex.num(a1 * b1)}$.`,
            `$${X}^2${Y}$ is constant: $${pairs.map(([a, b]) => `${a}^2 \\times ${tex.num(b)}`).join(' = ')} = ${k}$.`];
        }
        return {
          level: 3, calc: false,
          prompt: `The table shows some values of $${X}$ and $${Y}$. $$${tableTex(X, Y, xs, ys)}$$ $${Y}$ is proportional to one of $${X}$, $${X}^2$, $${X}^3$, $\\dfrac{1}{${X}}$ or $\\dfrac{1}{${X}^2}$. Find a formula for $${Y}$ in terms of $${X}$.`,
          answer: {type: 'expr', value: inv ? `${k}/(${MODELS[m].pl(X)})` : `${k}*${MODELS[m].pl(X)}`, vars: [X]},
          hint: `For each pair work out $\\dfrac{${Y}}{${X}}$, $\\dfrac{${Y}}{${X}^2}$, $${X}${Y}$ or $${X}^2${Y}$. The one that stays the same tells you the model, and its value is $k$.`,
          solution: [...sol, `So $${eqTex(m, inv, Y, X, k)}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colour code: direct proportion blue, inverse proportion orange, known points yellow, rectangles of
  // area k green/blue. Square-area pictures in scene 5 use one small square (1 unit = 1.4 drawing units).
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'board',
        beats: [
          {say: 'Buy twice as much petrol and you pay twice as much. Both are multiplied by the same number: that is direct proportion.',
            do: [{title: 'Direct and inverse proportion'}, {text: 'Twice the petrol $\\Rightarrow$ twice the cost', id: 'd1'},
              {text: '**Direct** proportion: both are multiplied by the same number', tone: 'accent', id: 'd2'}]},
          {say: 'Use twice as many pumps and a pool fills in half the time. One is multiplied, the other divided: that is inverse proportion.',
            do: [{text: 'Twice the pumps $\\Rightarrow$ half the time', id: 'i1'},
              {text: '**Inverse** proportion: one is multiplied, the other divided', tone: 'accent', id: 'i2'}]},
          {say: 'Each becomes an equation with a constant, k. Find k, and you can work out any missing value.',
            do: [{math: 'y = kx \\qquad\\qquad y = \\frac{k}{x}', id: 'eqs', note: '$k$ is a constant'}]}
        ]
      },
      {
        chapter: 'Direct proportion',
        layout: 'split',
        figure: {view: [-0.7, 5.4, -1.3, 14.3], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Here y is directly proportional to x. When x is one, two, three and four, y is three, six, nine and twelve.',
            do: [{title: 'Direct proportion'},
              {math: '\\begin{array}{c|cccc} x & 1 & 2 & 3 & 4 \\\\ \\hline y & 3 & 6 & 9 & 12 \\end{array}', id: 'tab'},
              {draw: [{point: [1, 3], id: 'p1', color: 'yellow'}, {point: [2, 6], id: 'p2', color: 'yellow'},
                {point: [3, 9], id: 'p3', color: 'yellow'}, {point: [4, 12], id: 'p4', color: 'yellow'}]}]},
          {say: 'Plotted, they lie on a straight line through the origin: the graph of every direct proportion.',
            do: [{draw: {fn: '3x', domain: [0, 4.6], id: 'L', color: 'blue'}}]},
          {say: 'Divide each y by its x and you always get three. This fixed number is the constant of proportion, k.',
            do: [{math: '\\frac{3}{1} = \\frac{6}{2} = \\frac{9}{3} = \\frac{12}{4} = 3', id: 'ratio', note: '$\\frac{y}{x} = k$'}]},
          {say: 'So y equals three x. In general, y is proportional to x means y equals k x.',
            do: [{math: 'y = 3x', id: 'eq'}, {draw: {label: [3.5, 12.6], text: '$y = 3x$', anchor: 'w', color: 'blue'}},
              {math: 'y \\propto x \\iff y = kx', id: 'def'}, {box: 'def'}]},
          {say: 'Double x and y doubles too: two gives six, and four gives twelve.',
            do: [{draw: [{seg: [[2, 0], [2, 6]], color: 'green', dashed: true}, {seg: [[0, 6], [2, 6]], color: 'green', dashed: true},
              {seg: [[4, 0], [4, 12]], color: 'green', dashed: true}, {seg: [[0, 12], [4, 12]], color: 'green', dashed: true}]},
              {text: '$x \\times 2 \\quad\\Rightarrow\\quad y \\times 2$', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Inverse proportion',
        layout: 'split',
        figure: {view: [-0.8, 7.5, -1.3, 13.6], axes: true, grid: true, ticks: [1, 2], axisLabels: ['n', 't']},
        beats: [
          {say: 'Now the pool. One pump takes twelve hours, two take six, three take four, four take three, and six take two.',
            do: [{title: 'Inverse proportion'},
              {math: '\\begin{array}{c|ccccc} n & 1 & 2 & 3 & 4 & 6 \\\\ \\hline t & 12 & 6 & 4 & 3 & 2 \\end{array}', id: 'tab', note: '$n$ pumps, $t$ hours'},
              {draw: [{point: [1, 12], color: 'yellow'}, {point: [2, 6], color: 'yellow'}, {point: [3, 4], color: 'yellow'},
                {point: [4, 3], color: 'yellow'}, {point: [6, 2], color: 'yellow'}]}]},
          {say: 'This time the points make a curve. As n grows, t shrinks, but it never reaches zero.',
            do: [{draw: {fn: '12/x', domain: [0.9, 7.3], id: 'C', color: 'orange'}}]},
          {say: 'Here is the key. Two pumps for six hours makes a rectangle with area two times six: twelve.',
            do: [{draw: {rect: [[0, 0], 2, 6], id: 'r1', color: 'green', fill: true, label: '$12$'}}, {math: '2 \\times 6 = 12', id: 'prod'}]},
          {say: 'Four pumps for three hours: area twelve again. Six times two is twelve too. The product never changes.',
            do: [{fade: 'r1'}, {draw: {rect: [[0, 0], 4, 3], id: 'r2', color: 'blue', fill: true, label: '$12$'}},
              {replace: 'prod', math: '2 \\times 6 = 4 \\times 3 = 6 \\times 2 = 12'}]},
          {say: 'So t equals twelve over n. In general, y equals k over x, where k is x times y.',
            do: [{fade: 'r2'}, {draw: {label: [4.5, 3.5], text: '$t = \\dfrac{12}{n}$', anchor: 'ne', color: 'orange'}},
              {math: 'y \\propto \\frac{1}{x} \\iff y = \\frac{k}{x}', id: 'def', note: '$k = xy$'}, {box: 'def'}]}
        ]
      },
      {
        chapter: 'Four steps',
        layout: 'board',
        beats: [
          {say: 'Powers work the same way. y is proportional to x squared, and y is forty five when x is three. Find y when x is four.',
            do: [{title: 'Four steps'}, {text: '$y \\propto x^2$, and $y = 45$ when $x = 3$. Find $y$ when $x = 4$.', id: 'q'}]},
          {say: 'Step one: write an equation with k. The power goes on x, exactly as the words say.',
            do: [{math: 'y = kx^2', id: 's1', note: '1. equation with $k$'}]},
          {say: 'Step two: substitute the pair you know. Forty five equals k times nine, so k is five.',
            do: [{math: '45 = k \\times 3^2 = 9k \\quad\\Rightarrow\\quad k = 5', id: 's2', note: '2. substitute'}]},
          {say: 'Step three: the formula. y equals five x squared.',
            do: [{math: 'y = 5x^2', id: 's3', note: '3. the formula'}, {box: 's3'}]},
          {say: 'Step four: use it. Five times four squared is five times sixteen: eighty.',
            do: [{math: 'y = 5 \\times 4^2 = 80', id: 's4', note: '4. use it'}, {box: 's4'}]},
          {say: 'It works backwards too. If y is one hundred and twenty five, x squared is twenty five, so x is five.',
            do: [{math: '125 = 5x^2 \\quad\\Rightarrow\\quad x^2 = 25 \\quad\\Rightarrow\\quad x = 5', id: 'back', note: 'undo the square last'}]},
          {say: 'Your turn. y is inversely proportional to x squared, and y is eight when x is three. Find y when x is six.',
            do: [{clear: 'board'}, {text: '$y \\propto \\dfrac{1}{x^2}$, and $y = 8$ when $x = 3$.', id: 'tq'},
              {try: 'Find $y$ when $x = 6$.', seconds: 8}]},
          {say: 'k is eight times nine, seventy two. Then seventy two over six squared is seventy two over thirty six: two.',
            do: [{answer: '$y = \\dfrac{k}{x^2}$, $k = 8 \\times 9 = 72$, $y = \\dfrac{72}{36} = 2$'}]}
        ]
      },
      {
        chapter: 'Scale factors',
        layout: 'figure',
        figure: {view: [-0.7, 11.5, -1.1, 4.9], equal: true},
        beats: [
          {say: 'Why do powers matter? The area of a square is proportional to its side squared. Start with a side of one.',
            do: [{title: 'Powers change the scale factor'},
              {draw: [{rect: [[0, 0], 1.4, 1.4], color: 'blue', fill: true}, {label: [0.7, 0], text: '$1$', anchor: 's'}]}]},
          {say: 'Double the side. Four small squares fit inside, so the area is multiplied by four, not two.',
            do: [{draw: [{rect: [[2.6, 0], 2.8, 2.8], color: 'blue', fill: true}, {seg: [[4, 0], [4, 2.8]], color: 'white', dashed: true},
              {seg: [[2.6, 1.4], [5.4, 1.4]], color: 'white', dashed: true}, {label: [4, 0], text: '$2$', anchor: 's'}]},
              {math: '\\text{side} \\times 2 \\quad\\Rightarrow\\quad \\text{area} \\times 2^2 = 4', id: 'm'}]},
          {say: 'Treble the side, and nine fit: three squared.',
            do: [{draw: [{rect: [[6.6, 0], 4.2, 4.2], color: 'blue', fill: true},
              {seg: [[8, 0], [8, 4.2]], color: 'white', dashed: true}, {seg: [[9.4, 0], [9.4, 4.2]], color: 'white', dashed: true},
              {seg: [[6.6, 1.4], [10.8, 1.4]], color: 'white', dashed: true}, {seg: [[6.6, 2.8], [10.8, 2.8]], color: 'white', dashed: true},
              {label: [8.7, 0], text: '$3$', anchor: 's'}]},
              {replace: 'm', math: '\\text{side} \\times 3 \\quad\\Rightarrow\\quad \\text{area} \\times 3^2 = 9'}]},
          {say: 'The rule: if y is proportional to x to a power, multiplying x by s multiplies y by s to that power.',
            do: [{replace: 'm', math: 'y \\propto x^n\\text{:} \\quad x \\times s \\quad\\Rightarrow\\quad y \\times s^n'}]},
          {say: 'So for x cubed, doubling x multiplies y by eight. For an inverse square, doubling x divides y by four.',
            do: [{replace: 'm', math: 'y \\propto x^3\\text{: } y \\times 2^3 = 8 \\qquad\\quad y \\propto \\frac{1}{x^2}\\text{: } y \\div 2^2 = 4'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-14, 168, -0.35, 3.15], axes: true, grid: true, ticks: [20, 0.5], axisLabels: ['L', 't']},
        beats: [
          {say: 'Exam style. The time, t seconds, for a pendulum\'s swing is proportional to the square root of its length, L centimetres.',
            do: [{title: 'Exam-style'}, {text: '$t$ seconds, $L$ cm: $\\; t \\propto \\sqrt{L}$', id: 'q1'}]},
          {say: 'A sixty four centimetre pendulum takes one point six seconds. Find the time when the length is one hundred.',
            do: [{text: '$t = 1.6$ when $L = 64$. Find $t$ when $L = 100$.', id: 'q2'},
              {draw: {point: [64, 1.6], id: 'P', color: 'yellow', label: '$(64, 1.6)$', anchor: 'nw'}}]},
          {say: 't equals k root L. Root sixty four is eight, so eight k is one point six, and k is nought point two.',
            do: [{math: 't = k\\sqrt{L}', id: 's1'}, {math: '1.6 = k\\sqrt{64} = 8k \\quad\\Rightarrow\\quad k = 0.2', id: 's2'}]},
          {say: 'The formula is t equals nought point two root L: this curve, through our point.',
            do: [{math: 't = 0.2\\sqrt{L}', id: 'f'}, {box: 'f'}, {draw: {fn: '0.2sqrt(x)', domain: [0, 160], id: 'C', color: 'blue'}}]},
          {say: 'When L is one hundred, root L is ten, so t is two seconds.',
            do: [{fade: 's1'}, {math: 't = 0.2 \\times \\sqrt{100} = 2', id: 'a', note: 'seconds'},
              {draw: {point: [100, 2], color: 'green', label: '$(100, 2)$', anchor: 'nw'}}]},
          {say: 'Backwards: what length takes two point four seconds? Root L is two point four over nought point two, which is twelve, so L is one hundred and forty four.',
            do: [{math: '\\sqrt{L} = \\frac{2.4}{0.2} = 12 \\quad\\Rightarrow\\quad L = 144', id: 'b', note: 'cm'},
              {draw: {point: [144, 2.4], color: 'pink', label: '$(144, 2.4)$', anchor: 'nw'}}, {box: 'b'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'board',
        beats: [
          {say: 'A classic mistake. y is proportional to x squared, and y is forty five when x is three. Dividing forty five by three is wrong.',
            do: [{title: 'Common mistakes'}, {text: '$y \\propto x^2$, and $y = 45$ when $x = 3$.'},
              {math: 'k = \\frac{45}{3} = 15', id: 'w1', note: 'wrong: the square is missing'}]},
          {say: 'k multiplies x squared, so divide by three squared, which is nine. k is five.',
            do: [{strike: 'w1'}, {text: '$\\phantom{x}$'}, {math: 'k = \\frac{45}{3^2} = \\frac{45}{9} = 5', id: 'r1'}, {box: 'r1'}]},
          {say: 'Another. y is inversely proportional to x, and y is six when x is four. When x is eight, is y twelve?',
            do: [{clear: 'board'}, {text: '$y \\propto \\dfrac{1}{x}$, and $y = 6$ when $x = 4$.'},
              {math: 'x = 8 \\quad\\Rightarrow\\quad y = 12 \\quad ?', id: 'w2', note: 'wrong: treated as direct'}]},
          {say: 'No: x went up, so y must go down. k is four times six, twenty four, and twenty four over eight is three.',
            do: [{strike: 'w2'}, {text: '$\\phantom{x}$'}, {math: 'k = 4 \\times 6 = 24, \\quad y = \\frac{24}{8} = 3', id: 'r2'}, {box: 'r2'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.6, 6.6, -0.6, 6.6], axes: true, axisLabels: ['x', 'y'], ticks: 1},
        beats: [
          {say: 'To recap. Direct: y equals k x, a line through the origin. Inverse: y equals k over x, a curve that never meets the axes.',
            do: [{title: 'Recap'},
              {draw: [{fn: '1.2x', domain: [0, 5.2], color: 'blue', label: '$y = kx$'}, {fn: '4/x', domain: [0.65, 6.3], color: 'orange', label: '$y = \\frac{k}{x}$'}]},
              {list: ['Direct: $y = kx$, a line through $O$', 'Inverse: $y = \\dfrac{k}{x}$, so $xy = k$']}]},
          {say: 'Write the equation with k, substitute a known pair to find k, then use the formula. A scale factor on x goes through the power.',
            do: [{list: ['Write $y = kx^n$ or $y = \\dfrac{k}{x^n}$', 'Substitute a known pair to find $k$', 'Use the formula, then sense check', '$x \\times s$ gives $y \\times s^n$ or $y \\div s^n$']}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
