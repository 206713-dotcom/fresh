// Similarity & Pythagoras: Pythagorean triples and scaling, similar triangles (AA), the k, k², k³ rule, the altitude
// to the hypotenuse, the midpoint theorem, and ladder, shadow and crossed-pole problems.
import {tex, gcd, factors} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const r3 = x => Math.round(x * 1000) / 1000;
const pt = (name, p, anchor, color = 'white') => ({point: p, label: `$${name}$`, anchor, color});
const lerp = (P, Q, t) => [r3(P[0] + t * (Q[0] - P[0])), r3(P[1] + t * (Q[1] - P[1]))];
const mid = (P, Q) => lerp(P, Q, 0.5);
const fr = (p, q) => tex.frac(p, q);
const num = x => tex.num(Math.round(x * 1e6) / 1e6);

const PRIMS = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]];
const UNITS = ['cm', 'm', 'cm', 'mm'];
const NAMES = [['A', 'B', 'C'], ['P', 'Q', 'R'], ['X', 'Y', 'Z'], ['K', 'L', 'M']];
/** Ladder hypotenuses with two or more integer (foot, top) positions. */
const LADDERS = [[5, [3, 4]], [10, [6, 8]], [13, [5, 12]], [15, [9, 12]], [17, [8, 15]], [20, [12, 16]], [25, [7, 24], [15, 20]], [26, [10, 24]],
  [29, [20, 21]], [30, [18, 24]], [34, [16, 30]], [50, [14, 48], [30, 40]], [65, [16, 63], [25, 60], [33, 56], [39, 52]], [85, [13, 84], [36, 77], [40, 75], [51, 68]]];

/** Right triangle figure: right angle at the origin, legs w across and h up (to scale, at most 5 × 3.6). */
function rightTri({w, h, across = '', up = '', hyp = '', unknown = '', names = null}) {
  const k = Math.min(5 / w, 3.6 / h), W = Math.max(1.4, w * k), H = Math.max(1.4, h * k);
  const O = [0, 0], P = [r3(W), 0], Q = [0, r3(H)];
  const items = [{poly: [O, P, Q], color: 'blue', fill: true}, {angle: [P, O, Q], right: true, color: 'muted'}];
  const lab = (at, text, anchor) => text && items.push({label: at, text, anchor, color: text === unknown ? 'pink' : 'white'});
  lab([r3(W / 2), 0], across, 's'); lab([0, r3(H / 2)], up, 'w'); lab([r3(W / 2), r3(H / 2)], hyp, 'ne');
  if (names) items.push(pt(names[0], O, 'sw'), pt(names[1], P, 'se'), pt(names[2], Q, 'n'));
  return {view: [-1.6, r3(W + 1.4), -0.9, r3(H + 0.8)], equal: true, items};
}

/** Triangle ABC with a parallel DE at fraction t = AD/AB: [A, B, C, D, E]. */
function parallelTri(t, A = [1.4, 3.4], B = [0, 0], C = [5.2, 0]) {
  return [A, B, C, lerp(A, B, t), lerp(A, C, t)];
}

// Video coordinates
const SQ = {view: [-4, 4, -4, 4], equal: true};
// Pythagoras by rearrangement: a = 1.8, b = 2.4, s = a + b = 4.2, shifted by (-2.1, -2.1)
const PA = 1.8, PB = 2.4, PS = 4.2;
const sh = p => [r3(p[0] - 2.1), r3(p[1] - 2.1)];
const T1 = [[0, 0], [PB, 0], [0, PA]].map(sh), T1b = [[PA, 0], [PS, 0], [PA, PA]].map(sh);
const T2 = [[PS, 0], [PS, PB], [PB, 0]].map(sh), T2b = [[PA, PA], [PA, PS], [0, PA]].map(sh);
const T3 = [[PS, PS], [PA, PS], [PS, PB]].map(sh), T3b = [[PS, PA], [PA, PA], [PS, 0]].map(sh);
const T4 = [[0, PS], [0, PA], [PA, PS]].map(sh);
const CSQ = [[PB, 0], [PS, PB], [PA, PS], [0, PA]].map(sh);
// Similar triangles with a sliding parallel
const ST = {A: [-0.6, 3.2], B: [-3.4, -2.6], C: [3.4, -2.6]};
// Crossed poles: heights 2 and 4 (6 m and 12 m at 1 : 3), crossing at 4/3
const poles = d => ({a: [[-d / 2, -2.5], [-d / 2, -0.5]], b: [[d / 2, -2.5], [d / 2, 1.5]], w1: [[-d / 2, -0.5], [d / 2, -2.5]], w2: [[d / 2, 1.5], [-d / 2, -2.5]], X: [r3(-d / 6), r3(-2.5 + 4 / 3)]});
const PL1 = poles(3), PL2 = poles(6.4);
// Altitude to the hypotenuse: 15-20-25 at 0.24
const AL = {A: [-3, -1.8], B: [3, -1.8], C: [-0.84, 1.08], D: [-0.84, -1.8]};
// Varignon: a quadrilateral and its midpoint parallelogram, with C moving
const VQ1 = [[-3, -2], [2.6, -2.6], [3, 1.6], [-1.6, 2.6]], VQ2 = [[-3, -2], [2.6, -2.6], [1, 3.4], [-1.6, 2.6]];
const mids = Q => Q.map((p, i) => mid(p, Q[(i + 1) % 4]));

export default {
  id: 'ge-similarity',
  title: 'Similarity & Pythagoras',
  unit: 'geometry',
  tier: 'foundation',
  requires: ['ge-angles'],
  contests: ['UKMT Junior', 'AMC 8', 'UKMT Intermediate', 'AMC 10'],
  summary: 'Use Pythagorean triples, similar triangles and the k, k², k³ rule to find lengths, areas and volumes without a calculator.',

  learn: {
    intro: 'Two ideas carry most of the length-chasing in contest geometry. Pythagoras turns a right angle into an equation, and similarity turns a pair of equal angles into a ratio. Spot the right triangle or the matching angles, and a figure full of unknowns usually collapses to one line of arithmetic.',
    sections: [
      {
        title: 'Pythagoras and Pythagorean triples',
        body: [
          'In a right-angled triangle with legs $a$, $b$ and hypotenuse $c$, $a^2 + b^2 = c^2$. The converse is just as useful: if the sides satisfy it, the angle opposite $c$ is a right angle.',
          'Whole-number solutions are **Pythagorean triples**. Learn the small primitive ones: $(3, 4, 5)$, $(5, 12, 13)$, $(8, 15, 17)$, $(7, 24, 25)$, $(20, 21, 29)$, $(9, 40, 41)$. Any multiple of a triple is a triple, so legs $15$ and $20$ give hypotenuse $5 \\times 5 = 25$ with no squaring at all.',
          'Every primitive triple comes from **Euclid\'s formula** $m^2 - n^2$, $2mn$, $m^2 + n^2$. To find a missing leg, factorise: $c^2 - a^2 = (c - a)(c + a)$, which is how you count all the triangles with a given leg.'
        ],
        formula: 'a^2 + b^2 = c^2',
        tip: 'Divide out a common factor before squaring: $(36, 48, ?)$ is $12 \\times (3, 4, 5)$, so the hypotenuse is $60$.'
      },
      {
        title: 'Similar triangles',
        body: [
          'Two triangles are **similar** if their angles match. Two pairs of equal angles is enough (AA), because the third pair then matches too. Similar triangles have all corresponding sides in the same ratio $k$.',
          'Two pictures come up again and again. A line **parallel to a side** cuts off a small triangle similar to the whole one (corresponding angles). Two lines crossing between **parallel segments** make an **hourglass**: the two triangles are similar, with the ratio of the parallel sides (alternate and vertically opposite angles).',
          'Write the vertices in matching order, such as $\\triangle ADE \\sim \\triangle ABC$, and read off the ratios: $\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{DE}{BC}$. Shadows cast at the same moment give similar triangles too, because the sun\'s rays are parallel.'
        ],
        formula: '\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{DE}{BC}',
        tip: 'With $D$ on $AB$ and $AD : DB = 2 : 3$, the similarity ratio is $AD : AB = 2 : 5$, not $2 : 3$. Always compare with the whole side.'
      },
      {
        title: 'Lengths, areas and volumes',
        body: [
          'If lengths scale by $k$, areas scale by $k^2$ and volumes by $k^3$. A map at scale $1 : 1000$ shrinks areas by $1\\,000\\,000$; a model car at half size holds one eighth as much paint inside.',
          'This works for any similar shapes, not just triangles. It also runs backwards: if two similar triangles have areas $18$ and $50$, the area ratio $9 : 25$ means the length ratio is $3 : 5$.'
        ],
        formula: '\\text{length} \\times k, \\quad \\text{area} \\times k^2, \\quad \\text{volume} \\times k^3'
      },
      {
        title: 'The altitude to the hypotenuse',
        body: [
          'Drop the altitude $CD$ from the right angle $C$ to the hypotenuse $AB$. It splits the triangle into two smaller triangles, and all three are similar (each shares an angle with the big one and has a right angle).',
          'Writing $AD = p$, $DB = q$ and $CD = h$, the similar triangles give $h^2 = pq$, $AC^2 = p \\cdot AB$ and $BC^2 = q \\cdot AB$. Comparing two ways of finding the area gives $h = \\frac{ab}{c}$.',
          'Example: legs $15$ and $20$, hypotenuse $25$. Then $h = \\frac{15 \\times 20}{25} = 12$, $p = \\frac{15^2}{25} = 9$ and $q = 16$; check $12^2 = 9 \\times 16$.'
        ],
        formula: 'h^2 = pq, \\quad h = \\frac{ab}{c}'
      },
      {
        title: 'The midpoint theorem',
        body: [
          'The segment joining the midpoints of two sides of a triangle is **parallel to the third side and half as long**. It is the case $k = \\frac{1}{2}$ of the parallel-line picture.',
          'Join the midpoints of the sides of any quadrilateral and you always get a parallelogram (**Varignon\'s theorem**): each side is parallel to a diagonal and half its length, so its perimeter is the sum of the diagonals.'
        ],
        tip: 'Two poles of heights $a$ and $b$, with wires from each top to the other foot, cross at height $\\frac{ab}{a + b}$, however far apart the poles are. Two hourglasses prove it.'
      }
    ],
    keyFacts: [
      {label: 'Pythagoras', tex: 'a^2 + b^2 = c^2'},
      {label: 'Small triples', tex: '(3,4,5),\\ (5,12,13),\\ (8,15,17),\\ (7,24,25)'},
      {label: 'Similar triangles (AA)', tex: '\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{DE}{BC} = k'},
      {label: 'Scale factors', tex: 'k, \\quad k^2, \\quad k^3'},
      {label: 'Altitude to the hypotenuse', tex: 'h^2 = pq, \\quad h = \\tfrac{ab}{c}'},
      {label: 'Midpoint theorem', tex: 'MN \\parallel BC, \\quad MN = \\tfrac{1}{2} BC'}
    ]
  },

  examples: [
    {
      title: 'A shadow at noon',
      level: 1,
      question: 'A girl $1.5$ m tall casts a shadow $2$ m long. At the same moment a tree casts a shadow $16$ m long. How tall is the tree?',
      steps: [
        {text: 'The sun\'s rays are parallel and both the girl and the tree are vertical, so the two triangles (height, shadow, ray) have equal angles: they are similar.'},
        {text: 'The tree\'s shadow is $16 \\div 2 = 8$ times as long, so every length in its triangle is $8$ times as long.', tex: 'k = \\frac{16}{2} = 8'},
        {text: 'Scale the girl\'s height by the same factor.', tex: '1.5 \\times 8 = 12 \\text{ m}'}
      ],
      answer: 'The tree is $12$ m tall.'
    },
    {
      title: 'The altitude to the hypotenuse',
      level: 2,
      question: 'A right-angled triangle has legs $15$ and $20$. Find the length of the altitude from the right angle to the hypotenuse, and the two parts into which it divides the hypotenuse.',
      steps: [
        {text: '$15 : 20 = 3 : 4$, so this is the $(3, 4, 5)$ triple scaled by $5$: the hypotenuse is $25$.'},
        {text: 'Work out the area two ways: half the product of the legs, or half the hypotenuse times the altitude. They must agree.', tex: '\\tfrac{1}{2} \\times 15 \\times 20 = \\tfrac{1}{2} \\times 25 \\times h \\;\\Rightarrow\\; h = 12'},
        {text: 'The altitude makes a smaller right triangle with hypotenuse $15$ and leg $12$, the $(9, 12, 15)$ triple, so one part of the hypotenuse is $9$.', tex: 'p = 9, \\quad q = 25 - 9 = 16'},
        {text: 'Check with the similar triangles: $h^2 = pq$ says $144 = 9 \\times 16$. It does.'}
      ],
      answer: 'The altitude is $12$; it splits the hypotenuse into $9$ and $16$.'
    },
    {
      title: 'Areas from a parallel line',
      level: 2,
      question: 'In triangle $ABC$, $D$ is on $AB$ and $E$ is on $AC$ with $DE \\parallel BC$ and $AD : DB = 2 : 3$. The area of triangle $ADE$ is $8$. Find the area of the trapezium $DBCE$.',
      steps: [
        {text: '$DE \\parallel BC$, so the corresponding angles match and triangle $ADE$ is similar to triangle $ABC$.'},
        {text: 'Compare with the whole side: $AD : AB = 2 : 5$, so lengths scale by $k = \\frac{5}{2}$ from the small triangle to the big one.'},
        {text: 'Areas scale by $k^2 = \\frac{25}{4}$.', tex: '[ABC] = 8 \\times \\tfrac{25}{4} = 50'},
        {text: 'The trapezium is what is left of the big triangle.', tex: '[DBCE] = 50 - 8 = 42'}
      ],
      answer: '$42$'
    },
    {
      title: 'A slipping ladder',
      level: 2,
      question: 'A ladder $17$ m long leans against a vertical wall with its foot $8$ m from the wall. The top slips $7$ m down the wall. How far does the foot slide out?',
      steps: [
        {text: 'The ladder, the wall and the ground make a right triangle with hypotenuse $17$. With foot $8$, the top is at height $15$: the $(8, 15, 17)$ triple.'},
        {text: 'After slipping, the top is at $15 - 7 = 8$ m. The hypotenuse is still $17$, so the foot is at $15$ m: the same triple turned round.', tex: '\\sqrt{17^2 - 8^2} = 15'},
        {text: 'The foot moved from $8$ m to $15$ m from the wall.', tex: '15 - 8 = 7 \\text{ m}'}
      ],
      answer: 'The foot slides $7$ m.'
    }
  ],

  mistakes: [
    {
      wrong: 'A photo is enlarged so that its sides are $3$ times as long, so its area is $3$ times as big.',
      right: 'Areas scale by $k^2$: the enlarged photo has $9$ times the area.',
      why: 'Area is length times length, and both lengths have been multiplied by $3$. Volumes would scale by $3^3 = 27$.'
    },
    {
      wrong: '$DE \\parallel BC$ and $AD : DB = 2 : 3$, so $DE : BC = 2 : 3$.',
      right: 'The similar triangles are $ADE$ and $ABC$, so $DE : BC = AD : AB = 2 : 5$.',
      why: '$DB$ is not a side of either similar triangle. Compare a side of the small triangle with the matching side of the whole triangle.'
    },
    {
      wrong: 'Triangles $PQR$ and $XYZ$ are similar, so $\\frac{PQ}{XZ} = \\frac{QR}{XY}$.',
      right: 'Match the vertices in order: $\\frac{PQ}{XY} = \\frac{QR}{YZ} = \\frac{PR}{XZ}$, with equal angles at $P$ and $X$, $Q$ and $Y$, $R$ and $Z$.',
      why: 'The sides that correspond are opposite equal angles. If the triangles are turned or flipped in the figure, mark the equal angles first.'
    },
    {
      wrong: 'A right triangle has hypotenuse $13$ and one leg $5$, so the other leg is $\\sqrt{13^2 + 5^2} = \\sqrt{194}$.',
      right: 'The hypotenuse is the longest side: $b = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$.',
      why: 'Add squares only to find the hypotenuse; subtract to find a leg. A leg longer than the hypotenuse is a sure sign of the slip.'
    }
  ],

  questions: [
    {
      id: 'q-hyp', level: 1, calc: false,
      prompt: 'A right-angled triangle has legs of length $20$ and $21$. Find the length of its hypotenuse.',
      figure: rightTri({w: 21, h: 20, across: '$21$', up: '$20$', hyp: '$c$', unknown: '$c$'}),
      answer: {type: 'number', value: 29},
      hint: '$20^2 + 21^2$ is a perfect square.',
      solution: ['$c^2 = 20^2 + 21^2 = 400 + 441 = 841$.', '$841 = 29^2$, so $c = 29$: the $(20, 21, 29)$ triple.']
    },
    {
      id: 'q-leg', level: 1, calc: false,
      prompt: 'The hypotenuse of a right-angled triangle is $26$ and one leg is $10$. Find the other leg.',
      answer: {type: 'number', value: 24},
      hint: 'Take out the common factor $2$ first.',
      solution: ['$(10, ?, 26) = 2 \\times (5, ?, 13)$, and the $(5, 12, 13)$ triple fills the gap.', 'So the other leg is $2 \\times 12 = 24$. Check: $26^2 - 10^2 = 676 - 100 = 576 = 24^2$.']
    },
    {
      id: 'q-shadow', level: 1, calc: false,
      prompt: 'A post $2$ m tall casts a shadow $3$ m long. At the same moment a tower casts a shadow $45$ m long. How tall is the tower, in metres?',
      answer: {type: 'number', value: 30, unit: 'm'},
      hint: 'The two triangles are similar. How many times longer is the tower\'s shadow?',
      solution: ['The sun\'s rays are parallel, so the triangles are similar with scale factor $\\frac{45}{3} = 15$.', 'The tower is $2 \\times 15 = 30$ m tall.']
    },
    {
      id: 'q-parallel', level: 1, calc: false,
      prompt: 'In triangle $ABC$, $DE$ is parallel to $BC$, with $AD = 4$, $DB = 6$ and $DE = 6$. Find $BC$.',
      figure: (() => {
        const [A, B, C, D, E] = parallelTri(0.4);
        return {view: [-1, 6.2, -0.8, 4.1], equal: true, items: [
          {poly: [A, B, C], color: 'blue', fill: true}, {seg: [D, E], color: 'orange'},
          {label: mid(A, D), text: '$4$', anchor: 'w'}, {label: mid(D, B), text: '$6$', anchor: 'w'}, {label: mid(D, E), text: '$6$', anchor: 's'},
          {label: mid(B, C), text: '$x$', anchor: 's', color: 'pink'},
          pt('A', A, 'n'), pt('B', B, 'sw'), pt('C', C, 'se'), pt('D', D, 'w'), pt('E', E, 'e')]};
      })(),
      answer: {type: 'number', value: 15},
      hint: 'Triangle $ADE$ is similar to triangle $ABC$. What is $AD : AB$?',
      solution: ['$DE \\parallel BC$, so triangle $ADE$ is similar to triangle $ABC$ (corresponding angles).', '$AB = 4 + 6 = 10$, so the scale factor from $ADE$ to $ABC$ is $\\frac{10}{4} = \\frac{5}{2}$.',
        '$BC = 6 \\times \\frac{5}{2} = 15$.']
    },
    {
      id: 'q-area-ratio', level: 1, calc: false,
      prompt: 'Two similar triangles have corresponding sides in the ratio $2 : 5$. The smaller triangle has area $12$. What is the area of the larger one?',
      answer: {type: 'number', value: 75},
      hint: 'If lengths scale by $k$, areas scale by $k^2$.',
      solution: ['Lengths scale by $k = \\frac{5}{2}$, so areas scale by $k^2 = \\frac{25}{4}$.', 'The larger area is $12 \\times \\frac{25}{4} = 75$.']
    },
    {
      id: 'q-triple', level: 1, calc: false,
      prompt: 'A rectangle measures $36$ by $48$. How long is its diagonal?',
      answer: {type: 'number', value: 60},
      hint: '$36$ and $48$ have a common factor of $12$.',
      solution: ['The diagonal is the hypotenuse of a right triangle with legs $36 = 12 \\times 3$ and $48 = 12 \\times 4$.', 'This is the $(3, 4, 5)$ triple scaled by $12$, so the diagonal is $12 \\times 5 = 60$.']
    },
    {
      id: 'q-altitude', level: 2, calc: false,
      prompt: 'A right-angled triangle has legs $6$ and $8$. Find the length of the altitude from the right angle to the hypotenuse. Give your answer as a fraction.',
      answer: {type: 'number', value: 4.8, exact: '24/5'},
      hint: 'Write the area of the triangle in two ways.',
      solution: ['The hypotenuse is $10$ (the $(3, 4, 5)$ triple doubled).', 'Area $= \\frac{1}{2} \\times 6 \\times 8 = 24$, and also area $= \\frac{1}{2} \\times 10 \\times h$.', 'So $5h = 24$ and $h = \\frac{24}{5}$.']
    },
    {
      id: 'q-hourglass', level: 2, calc: false,
      prompt: '$AB$ is parallel to $CD$. The lines $AD$ and $BC$ cross at $X$. $AB = 6$, $CD = 10$ and $AD = 16$. Find $AX$.',
      figure: (() => {
        const A = [-2.4, 2], B = [0.6, 2], D = [3.4, -2], C = [-1.6, -2];
        const X = lerp(A, D, 6 / 16);
        return {view: [-3.2, 4.2, -2.7, 2.7], equal: true, items: [
          {seg: [A, B], color: 'orange', label: '$6$', anchor: 'n'}, {seg: [C, D], color: 'orange', label: '$10$', anchor: 's'},
          {seg: [A, D], color: 'blue'}, {seg: [B, C], color: 'blue'},
          pt('A', A, 'nw'), pt('B', B, 'ne'), pt('C', C, 'sw'), pt('D', D, 'se'), pt('X', X, 'e')]};
      })(),
      answer: {type: 'number', value: 6},
      hint: 'Triangles $XAB$ and $XDC$ are similar. What is the ratio $AX : XD$?',
      solution: ['$AB \\parallel CD$ gives equal alternate angles, and the angles at $X$ are vertically opposite, so triangles $XAB$ and $XDC$ are similar.',
        'The ratio is $AB : DC = 6 : 10 = 3 : 5$, so $AX : XD = 3 : 5$.', '$AD = 16$ splits as $6 + 10$, so $AX = 6$.']
    },
    {
      id: 'q-varignon', level: 2, calc: false,
      prompt: 'A quadrilateral has diagonals of length $10$ and $14$. The midpoints of its four sides are joined in order to make a new quadrilateral. What is the perimeter of the new quadrilateral?',
      answer: {type: 'number', value: 24},
      hint: 'Use the midpoint theorem in the triangles cut off by each diagonal.',
      solution: ['Each diagonal cuts the quadrilateral into two triangles. By the midpoint theorem, the two sides of the new quadrilateral in those triangles are each half that diagonal.',
        'So two sides are $\\frac{10}{2} = 5$ and two are $\\frac{14}{2} = 7$ (it is a parallelogram).', 'The perimeter is $5 + 7 + 5 + 7 = 24$, the sum of the diagonals.']
    },
    {
      id: 'q-volume', level: 2, calc: false,
      prompt: 'Two bottles are mathematically similar. The smaller is $10$ cm tall and holds $400$ ml. The larger is $15$ cm tall. How much does the larger bottle hold, in ml?',
      answer: {type: 'number', value: 1350, unit: 'ml'},
      hint: 'Capacity is a volume, so it scales by the cube of the length ratio.',
      solution: ['The length scale factor is $\\frac{15}{10} = \\frac{3}{2}$.', 'Volumes scale by $\\left(\\frac{3}{2}\\right)^3 = \\frac{27}{8}$.', 'The larger bottle holds $400 \\times \\frac{27}{8} = 1350$ ml.']
    },
    {
      id: 'q-ladder', level: 2, calc: false,
      prompt: 'A $25$ m ladder leans against a vertical wall with its foot $15$ m from the wall. The foot slides out until it is $24$ m from the wall. How far down the wall does the top of the ladder slide?',
      answer: {type: 'number', value: 13, unit: 'm'},
      hint: 'Find the height of the top before and after. Both are legs of a triangle with hypotenuse $25$.',
      solution: ['Before: $(15, ?, 25) = 5 \\times (3, ?, 5)$, so the top is $5 \\times 4 = 20$ m up.', 'After: $(24, ?, 25)$ is the $(7, 24, 25)$ triple, so the top is $7$ m up.', 'The top slides down $20 - 7 = 13$ m.']
    },
    {
      id: 'q-segments', level: 2, calc: false,
      prompt: 'In a right-angled triangle, the altitude from the right angle divides the hypotenuse into parts of length $4$ and $9$. Find the area of the triangle.',
      answer: {type: 'number', value: 39},
      hint: 'The altitude $h$ satisfies $h^2 = pq$.',
      solution: ['The two small triangles are similar, so $\\frac{h}{4} = \\frac{9}{h}$ and $h^2 = 36$, giving $h = 6$.', 'The hypotenuse is $4 + 9 = 13$, so the area is $\\frac{1}{2} \\times 13 \\times 6 = 39$.']
    },
    {
      id: 'q-corner-square', level: 2, calc: false,
      prompt: 'A right-angled triangle has legs $10$ and $15$. A square sits in the right-angled corner, with two sides along the legs and its fourth corner on the hypotenuse. Find the side of the square.',
      figure: (() => {
        const k = 0.3, A = [0, 10 * k], B = [15 * k, 0], s = 6 * k;
        return {view: [-1.2, 5.4, -0.9, 3.8], equal: true, items: [
          {poly: [[0, 0], B, A], color: 'blue', fill: true}, {poly: [[0, 0], [s, 0], [s, s], [0, s]], color: 'green', fill: true},
          {label: [0, 1.5], text: '$10$', anchor: 'w'}, {label: [2.25, 0], text: '$15$', anchor: 's'}, {label: [s / 2, s / 2], text: '$s$', color: 'pink'}]};
      })(),
      answer: {type: 'number', value: 6},
      hint: 'The small triangle above the square is similar to the whole triangle.',
      solution: ['Above the square is a small right triangle with legs $10 - s$ (up) and $s$ (across), similar to the whole triangle with legs $10$ and $15$.',
        'So $\\frac{10 - s}{s} = \\frac{10}{15}$, which gives $30 - 3s = 2s$.', 'Hence $s = 6$.']
    },
    {
      id: 'q-poles', level: 2, calc: false,
      prompt: 'Two vertical poles, $6$ m and $12$ m tall, stand $20$ m apart on level ground. A wire runs from the top of each pole to the foot of the other. How high above the ground do the wires cross, in metres?',
      answer: {type: 'number', value: 4, unit: 'm'},
      hint: 'Let the crossing point be at height $h$, splitting the gap into $x$ and $20 - x$. Use two pairs of similar triangles.',
      solution: ['Using the wire from the top of the $12$ m pole: $\\frac{h}{12} = \\frac{x}{20}$, where $x$ is the distance from the foot of the $6$ m pole. Using the other wire: $\\frac{h}{6} = \\frac{20 - x}{20}$.',
        'Adding: $\\frac{h}{12} + \\frac{h}{6} = 1$, so $\\frac{h}{4} = 1$.', 'So $h = 4$ m, whatever the distance between the poles.']
    },
    {
      id: 'q-leg12', level: 3, calc: false,
      prompt: 'How many right-angled triangles with whole-number side lengths have a leg of length $12$?',
      answer: {type: 'number', value: 4},
      hint: 'If the other sides are $b$ and $c$, then $(c - b)(c + b) = 144$. Which factor pairs work?',
      solution: ['$c^2 - b^2 = 144$, so $(c - b)(c + b) = 144$ with $c - b < c + b$ and both factors of the same parity (their sum $2c$ is even).',
        'Both factors must be even: $2 \\times 72$, $4 \\times 36$, $6 \\times 24$, $8 \\times 18$ ($12 \\times 12$ would give $b = 0$).',
        'These give $(b, c) = (35, 37), (16, 20), (9, 15), (5, 13)$: $4$ triangles.']
    },
    {
      id: 'q-crease', level: 3, calc: false,
      prompt: 'A rectangular sheet of paper measures $8$ by $6$. It is folded so that two opposite corners meet. How long is the crease?',
      figure: {view: [-0.8, 8.8, -0.8, 6.8], equal: true, items: [
        {poly: [[0, 0], [8, 0], [8, 6], [0, 6]], color: 'blue', fill: true}, {seg: [[0, 0], [8, 6]], color: 'muted', dashed: true},
        {seg: [[6.25, 0], [1.75, 6]], color: 'orange'}, {label: [4, 0], text: '$8$', anchor: 's'}, {label: [8, 3], text: '$6$', anchor: 'e'},
        pt('A', [0, 0], 'sw'), pt('C', [8, 6], 'ne')]},
      answer: {type: 'number', value: 7.5, exact: '15/2'},
      hint: 'The crease is the perpendicular bisector of the diagonal $AC$. Find a pair of similar right triangles.',
      solution: ['When $A$ folds onto $C$, every point of the crease is equally far from $A$ and $C$, so the crease is the perpendicular bisector of the diagonal $AC = 10$.',
        'Half the crease, half the diagonal ($5$) and the centre form a right triangle similar to the triangle with legs $8$ and $6$ (they share the angle between the diagonal and the long side).',
        'So half the crease is $5 \\times \\frac{6}{8} = \\frac{15}{4}$, and the crease is $\\frac{15}{2}$.']
    },
    {
      id: 'q-frustum', level: 3, calc: false,
      prompt: 'A solid cone is cut by a plane parallel to its base, one third of the way from the apex to the base. The small cone cut off has volume $5$. What is the volume of the remaining piece?',
      answer: {type: 'number', value: 130},
      hint: 'The small cone is similar to the whole cone with scale factor $3$.',
      solution: ['The cut is parallel to the base, so the small cone is similar to the whole cone, with lengths in the ratio $1 : 3$.', 'Volumes scale by $3^3 = 27$, so the whole cone has volume $5 \\times 27 = 135$.',
        'The remaining piece has volume $135 - 5 = 130$.']
    }
  ],

  generators: [
    {
      // Pythagoras with a scaled triple: hypotenuse or leg
      id: 'g-pyth', level: 1,
      make(r) {
        const [a, b, c] = r.pick(PRIMS.filter(t => t[2] <= 41));
        const k = r.int(1, Math.max(1, Math.floor(100 / c)));
        const [A, B, C] = [a * k, b * k, c * k];
        const u = r.pick(UNITS);
        const askHyp = r.chance(0.5), [p, q] = r.shuffle([A, B]);
        if (askHyp) return {
          calc: false,
          prompt: `A right-angled triangle has legs of length $${p}$ ${u} and $${q}$ ${u}. Find the length of the hypotenuse.`,
          figure: rightTri({w: q, h: p, across: `$${q}$`, up: `$${p}$`, hyp: '$x$', unknown: '$x$'}),
          answer: {type: 'number', value: C, unit: u},
          hint: k > 1 ? `Both legs are multiples of $${k}$.` : 'Look for a Pythagorean triple.',
          solution: [k > 1 ? `$(${p}, ${q}) = ${k} \\times (${p / k}, ${q / k})$, part of the $(${a}, ${b}, ${c})$ triple.` : `$${p}^2 + ${q}^2 = ${p * p + q * q}$.`,
            k > 1 ? `So the hypotenuse is $${k} \\times ${c} = ${C}$ ${u}.` : `$${p * p + q * q} = ${C}^2$, so the hypotenuse is $${C}$ ${u}.`]
        };
        return {
          calc: false,
          prompt: `A right-angled triangle has hypotenuse $${C}$ ${u} and one leg $${p}$ ${u}. Find the other leg.`,
          figure: rightTri({w: q, h: p, up: `$${p}$`, across: '$x$', hyp: `$${C}$`, unknown: '$x$'}),
          answer: {type: 'number', value: q, unit: u},
          hint: 'Subtract squares to find a leg, and look for a common factor first.',
          solution: [k > 1 ? `$(${p}, ?, ${C}) = ${k} \\times (${p / k}, ?, ${c})$, and the $(${a}, ${b}, ${c})$ triple fills the gap.` : `$${C}^2 - ${p}^2 = ${C * C - p * p} = ${q}^2$.`,
            `The other leg is $${q}$ ${u}.`]
        };
      }
    },
    {
      // Shadows at the same moment: similar triangles
      id: 'g-shadow', level: 1,
      make(r) {
        const [p, q] = r.pick([[2, 3], [3, 4], [4, 5], [3, 5], [5, 6], [2, 5], [4, 3], [5, 4], [3, 2], [6, 5]]);
        const c = r.pick([0.3, 0.4, 0.5, 0.6]), m = r.int(3, 15);
        const who = r.pick([['A boy', 'flagpole'], ['A girl', 'tree'], ['An upright stick', 'church spire'], ['A post', 'lighthouse'], ['A walking stick', 'clock tower']]);
        const h1 = p * c, s1 = q * c, H = p * m, S = q * m;
        const askH = r.chance(0.6);
        return {
          calc: false,
          prompt: askH ? `${who[0]} of height $${num(h1)}$ m casts a shadow $${num(s1)}$ m long. At the same moment a ${who[1]} casts a shadow $${S}$ m long. How tall is the ${who[1]}?`
            : `${who[0]} of height $${num(h1)}$ m casts a shadow $${num(s1)}$ m long. At the same moment a ${who[1]} of height $${H}$ m casts a shadow. How long is that shadow?`,
          answer: {type: 'number', value: askH ? H : S, unit: 'm'},
          hint: 'The sun\'s rays are parallel, so height and shadow are in the same ratio for both objects.',
          solution: [`Height : shadow $= ${num(h1)} : ${num(s1)} = ${p} : ${q}$ for both objects (similar triangles).`,
            askH ? `So the height is $${S} \\times \\frac{${p}}{${q}} = ${H}$ m.` : `So the shadow is $${H} \\times \\frac{${q}}{${p}} = ${S}$ m.`]
        };
      }
    },
    {
      // A line parallel to a side of a triangle
      id: 'g-parallel', level: 2,
      make(r) {
        const a = r.int(2, 9), b = r.int(2, 9), m = r.int(2, 6);
        const de = a * m, bc = (a + b) * m;
        const [A, B, C] = r.pick(NAMES), [D, E] = r.pick([['D', 'E'], ['M', 'N'], ['S', 'T'], ['U', 'V']].filter(p => !p.includes(C)));
        const kind = r.pick(['BC', 'DE', 'DB']);
        const [pA, pB, pC, pD, pE] = parallelTri(a / (a + b));
        const lab = {AD: `$${a}$`, DB: kind === 'DB' ? '$x$' : `$${b}$`, DE: kind === 'DE' ? '$x$' : `$${de}$`, BC: kind === 'BC' ? '$x$' : `$${bc}$`};
        const given = kind === 'BC' ? `$${A}${D} = ${a}$, $${D}${B} = ${b}$ and $${D}${E} = ${de}$. Find $${B}${C}$.`
          : kind === 'DE' ? `$${A}${D} = ${a}$, $${D}${B} = ${b}$ and $${B}${C} = ${bc}$. Find $${D}${E}$.` : `$${A}${D} = ${a}$, $${D}${E} = ${de}$ and $${B}${C} = ${bc}$. Find $${D}${B}$.`;
        const ans = {BC: bc, DE: de, DB: b}[kind];
        return {
          calc: false,
          prompt: `In triangle $${A}${B}${C}$, $${D}$ lies on $${A}${B}$ and $${E}$ on $${A}${C}$, with $${D}${E} \\parallel ${B}${C}$. ${given}`,
          figure: {view: [-1, 6.2, -0.8, 4.1], equal: true, items: [
            {poly: [pA, pB, pC], color: 'blue', fill: true}, {seg: [pD, pE], color: 'orange'},
            {label: mid(pA, pD), text: lab.AD, anchor: 'w'}, {label: mid(pD, pB), text: lab.DB, anchor: 'w', color: kind === 'DB' ? 'pink' : 'white'},
            {label: mid(pD, pE), text: lab.DE, anchor: 's', color: kind === 'DE' ? 'pink' : 'white'}, {label: mid(pB, pC), text: lab.BC, anchor: 's', color: kind === 'BC' ? 'pink' : 'white'},
            pt(A, pA, 'n'), pt(B, pB, 'sw'), pt(C, pC, 'se'), pt(D, pD, 'w'), pt(E, pE, 'e')]},
          answer: {type: 'number', value: ans},
          hint: `Triangle $${A}${D}${E}$ is similar to triangle $${A}${B}${C}$. Compare with the whole side $${A}${B}$, not $${D}${B}$.`,
          solution: [`$${D}${E} \\parallel ${B}${C}$, so triangles $${A}${D}${E}$ and $${A}${B}${C}$ are similar (corresponding angles).`,
            kind === 'DB' ? `The ratio $${D}${E} : ${B}${C} = ${de} : ${bc} = ${a} : ${a + b}$, so $${A}${B} = ${a + b}$.` : `$${A}${D} : ${A}${B} = ${a} : ${a + b}$.`,
            kind === 'BC' ? `$${B}${C} = ${de} \\times \\frac{${a + b}}{${a}} = ${bc}$` : kind === 'DE' ? `$${D}${E} = ${bc} \\times \\frac{${a}}{${a + b}} = ${de}$` : `$${D}${B} = ${a + b} - ${a} = ${b}$`]
        };
      }
    },
    {
      // Scale factors for lengths, areas and volumes
      id: 'g-scale', level: 2,
      make(r) {
        let p = r.int(1, 5), q = r.int(2, 7);
        if (p === q) q++;
        const g = gcd(p, q); p /= g; q /= g;
        if (p > q) [p, q] = [q, p];                     // p : q is smaller : larger
        const m = r.int(1, 6);
        const kind = r.pick(['area', 'volume', 'back']);
        if (kind === 'area') {
          const story = r.pick([['photo', 'its area is', 'cm²'], ['triangle', 'its area is', 'cm²'], ['flag design', 'it uses', 'cm² of cloth']]);
          return {calc: false,
            prompt: `Two similar ${story[0]}s have corresponding lengths in the ratio $${p} : ${q}$. The smaller has area $${p * p * m}$ cm². Find the area of the larger.`,
            answer: {type: 'number', value: q * q * m, unit: 'cm²'},
            hint: 'Areas scale by the square of the length ratio.',
            solution: [`Areas are in the ratio $${p}^2 : ${q}^2 = ${p * p} : ${q * q}$.`, `The larger area is $${p * p * m} \\times \\frac{${q * q}}{${p * p}} = ${q * q * m}$ cm².`]};
        }
        if (kind === 'volume') {
          const story = r.pick(['jugs', 'tins', 'statues', 'model boats']);
          return {calc: false,
            prompt: `Two similar ${story} have heights in the ratio $${p} : ${q}$. The smaller has volume $${p ** 3 * m}$ cm³. Find the volume of the larger.`,
            answer: {type: 'number', value: q ** 3 * m, unit: 'cm³'},
            hint: 'Volumes scale by the cube of the length ratio.',
            solution: [`Volumes are in the ratio $${p}^3 : ${q}^3 = ${p ** 3} : ${q ** 3}$.`, `The larger volume is $${p ** 3 * m} \\times \\frac{${q ** 3}}{${p ** 3}} = ${q ** 3 * m}$ cm³.`]};
        }
        const s = r.int(2, 5);
        return {calc: false,
          prompt: `Two similar triangles have areas $${p * p * m}$ and $${q * q * m}$. The shortest side of the smaller triangle is $${p * s}$. Find the shortest side of the larger triangle.`,
          answer: {type: 'number', value: q * s},
          hint: 'Find the area ratio, then take square roots to get the length ratio.',
          solution: [`The area ratio is $${p * p * m} : ${q * q * m} = ${p * p} : ${q * q}$, so the length ratio is $${p} : ${q}$.`, `The side is $${p * s} \\times \\frac{${q}}{${p}} = ${q * s}$.`]};
      }
    },
    {
      // The altitude to the hypotenuse: h = ab/c, h² = pq
      id: 'g-altitude', level: 2,
      make(r) {
        const kind = r.pick(['h', 'pq', 'seg', 'area']);
        if (kind === 'pq' || kind === 'area') {
          const k = r.int(1, 4), [m, n] = r.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [1, 5], [3, 5]]);
          const p = k * m * m, q = k * n * n, h = k * m * n;
          return {calc: false,
            prompt: kind === 'pq' ? `In a right-angled triangle, the altitude from the right angle divides the hypotenuse into parts of length $${p}$ and $${q}$. Find the length of the altitude.`
              : `The altitude from the right angle of a right-angled triangle cuts the hypotenuse into pieces of length $${p}$ and $${q}$. Find the area of the triangle.`,
            answer: {type: 'number', value: kind === 'pq' ? h : h * (p + q) / 2, exact: kind === 'area'},
            hint: 'The two small triangles are similar, which gives $h^2 = pq$.',
            solution: [`The small triangles are similar, so $\\frac{h}{${p}} = \\frac{${q}}{h}$ and $h^2 = ${p} \\times ${q} = ${p * q}$, so $h = ${h}$.`,
              ...(kind === 'area' ? [`Area $= \\frac{1}{2} \\times (${p} + ${q}) \\times ${h} = ${fr(h * (p + q), 2)}$.`] : [])]};
        }
        const [a, b, c] = r.pick(PRIMS.slice(0, 5)), k = r.int(1, 3);
        const [A, B, C] = [a * k, b * k, c * k];
        if (kind === 'h') return {calc: false,
          prompt: `A right-angled triangle has legs $${A}$ and $${B}$. Find the length of the altitude from the right angle to the hypotenuse.`,
          answer: {type: 'number', value: A * B / C, exact: true},
          hint: 'Find the hypotenuse, then write the area in two ways.',
          solution: [`The hypotenuse is $${C}$.`, `Area $= \\frac{1}{2} \\times ${A} \\times ${B} = \\frac{1}{2} \\times ${C} \\times h$, so $h = \\frac{${A} \\times ${B}}{${C}} = ${fr(A * B, C)}$.`]};
        const [L, Lname] = r.chance(0.5) ? [A, 'shorter'] : [B, 'longer'];
        return {calc: false,
          prompt: `A right-angled triangle has legs $${A}$ and $${B}$. The altitude from the right angle meets the hypotenuse at $D$. How far is $D$ from the end of the hypotenuse that lies on the ${Lname} leg?`,
          answer: {type: 'number', value: L * L / C, exact: true},
          hint: 'The small triangle on that leg is similar to the whole triangle, so $\\text{leg}^2 = \\text{piece} \\times \\text{hypotenuse}$.',
          solution: [`The hypotenuse is $${C}$.`, `The small triangle on the ${Lname} leg is similar to the whole one, so $\\frac{\\text{piece}}{${L}} = \\frac{${L}}{${C}}$.`,
            `The piece is $\\frac{${L}^2}{${C}} = ${fr(L * L, C)}$.`]};
      }
    },
    {
      // A slipping ladder: two integer positions on the same hypotenuse
      id: 'g-ladder', level: 2,
      make(r) {
        const pick = r.pick(LADDERS);
        const L = pick[0];
        const pos = [];
        for (const [x, y] of pick.slice(1)) pos.push([x, y], [y, x]);
        const [P1, P2] = r.pickN(pos, 2).sort((u, v) => u[0] - v[0]);   // foot moves out, top comes down
        const askTop = r.chance(0.5);
        return {calc: false,
          prompt: askTop ? `A ladder $${L}$ m long leans against a vertical wall with its foot $${P1[0]}$ m from the wall. The foot slides out until it is $${P2[0]}$ m from the wall. How far down the wall does the top slide?`
            : `A ladder $${L}$ m long leans against a vertical wall, reaching $${P1[1]}$ m up it. The top slips down $${P1[1] - P2[1]}$ m. How far does the foot of the ladder slide out?`,
          answer: {type: 'number', value: askTop ? P1[1] - P2[1] : P2[0] - P1[0], unit: 'm'},
          hint: `Find both positions of the ladder: each is a right triangle with hypotenuse $${L}$.`,
          solution: [askTop ? `Before: $\\sqrt{${L}^2 - ${P1[0]}^2} = ${P1[1]}$ m up. After: $\\sqrt{${L}^2 - ${P2[0]}^2} = ${P2[1]}$ m up.` : `Before: the foot is $\\sqrt{${L}^2 - ${P1[1]}^2} = ${P1[0]}$ m out. After, the top is at $${P2[1]}$ m, so the foot is $\\sqrt{${L}^2 - ${P2[1]}^2} = ${P2[0]}$ m out.`,
            askTop ? `The top slides $${P1[1]} - ${P2[1]} = ${P1[1] - P2[1]}$ m.` : `The foot slides $${P2[0]} - ${P1[0]} = ${P2[0] - P1[0]}$ m.`]};
      }
    },
    {
      // Crossed wires between two poles: h = ab / (a + b)
      id: 'g-poles', level: 2,
      make(r) {
        let a = r.int(2, 15), b = r.int(2, 20);
        if (a === b) b++;
        const d = r.int(5, 40);
        const h = a * b / (a + b);
        const story = r.pick([['vertical poles', 'wire'], ['flagpoles', 'rope'], ['upright posts', 'string'], ['towers', 'cable']]);
        return {calc: false,
          prompt: `Two ${story[0]}, $${a}$ m and $${b}$ m tall, stand $${d}$ m apart on level ground. A ${story[1]} runs from the top of each to the foot of the other. How high above the ground do they cross?`,
          answer: {type: 'number', value: h, exact: true, unit: 'm'},
          hint: 'Use two pairs of similar triangles and add the equations. The distance between them may not matter.',
          solution: [`Let the crossing be at height $h$, a fraction $t$ of the way across from the $${a}$ m one. Similar triangles give $\\frac{h}{${b}} = t$ and $\\frac{h}{${a}} = 1 - t$.`,
            `Adding: $h\\left(\\frac{1}{${a}} + \\frac{1}{${b}}\\right) = 1$, so $h = \\frac{${a} \\times ${b}}{${a} + ${b}} = ${fr(a * b, a + b)}$ m.`,
            `The distance $${d}$ m never enters: the answer is the same for any distance.`]};
      }
    },
    {
      // Counting right triangles with a given leg: (c - b)(c + b) = n²
      id: 'g-count-leg', level: 3,
      make(r) {
        const n = r.pick([8, 9, 10, 12, 15, 16, 18, 20, 21, 24, 28, 30, 36, 40, 7, 11, 13, 14]);
        const N = n * n, pairs = [];
        for (const d of factors(N)) { const e = N / d; if (d < e && (d + e) % 2 === 0) pairs.push([d, e, (e - d) / 2, (e + d) / 2]); }
        return {calc: false,
          prompt: `How many right-angled triangles with whole-number side lengths have a leg of length $${n}$?`,
          answer: {type: 'number', value: pairs.length},
          hint: `With other sides $b$ and $c$: $(c - b)(c + b) = ${N}$. The two factors have the same parity.`,
          solution: [`$c^2 - b^2 = ${N}$, so $(c - b)(c + b) = ${N}$ with $c - b < c + b$ and both factors odd or both even (their sum is $2c$).`,
            `The factor pairs that work are ${pairs.map(([d, e]) => `$${d} \\times ${e}$`).join(', ')}.`,
            `They give $(b, c) = ${pairs.map(p => `(${p[2]}, ${p[3]})`).join(', ')}$: $${pairs.length}$ triangle${pairs.length === 1 ? '' : 's'}.`]};
      }
    },
    {
      // Folding a rectangle so that opposite corners meet
      id: 'g-crease', level: 3,
      make(r) {
        const [p, q, c] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]);
        const k = r.int(1, 3), a = q * k, b = p * k, d = c * k;      // a = long side, b = short side
        const ask = r.pick(['crease', 'where']);
        return {calc: false,
          prompt: ask === 'crease' ? `A rectangle of paper measures $${a}$ by $${b}$. It is folded so that two opposite corners meet. Find the length of the crease.`
            : `A rectangle $ABCD$ has $AB = ${a}$ and $BC = ${b}$. It is folded so that $A$ lands on $C$. The crease meets $AB$ at $P$. Find $AP$.`,
          answer: {type: 'number', value: ask === 'crease' ? b * d / a : d * d / (2 * a), exact: true},
          hint: ask === 'crease' ? 'The crease is the perpendicular bisector of the diagonal.' : 'After folding, $PA = PC$. Call it $x$ and use Pythagoras in triangle $PBC$.',
          solution: ask === 'crease' ? [`The diagonal is $${d}$ (a scaled $(${p}, ${q}, ${c})$ triple). The crease is its perpendicular bisector.`,
            `Half the crease and half the diagonal form a right triangle similar to the one with legs $${a}$ and $${b}$, so half the crease is $\\frac{${d}}{2} \\times \\frac{${b}}{${a}} = ${fr(b * d, 2 * a)}$.`,
            `The crease is $${fr(b * d, a)}$.`]
            : [`$P$ is on the crease, so $PA = PC = x$ and $PB = ${a} - x$.`, `Pythagoras in triangle $PBC$: $x^2 = (${a} - x)^2 + ${b}^2$, so $${2 * a}x = ${a * a + b * b}$.`,
              `$x = ${fr(a * a + b * b, 2 * a)}$`]};
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'Pythagoras by rearrangement',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'Here is a big square, with side a plus b. Inside it sit four copies of a right triangle with legs a and b and hypotenuse c.',
            do: [{title: 'Similarity & Pythagoras'},
              {draw: [{poly: [[-2.1, -2.1], [2.1, -2.1], [2.1, 2.1], [-2.1, 2.1]], color: 'white'},
                {poly: T1, id: 't1', color: 'blue', fill: true}, {poly: T2, id: 't2', color: 'blue', fill: true}, {poly: T3, id: 't3', color: 'blue', fill: true}, {poly: T4, id: 't4', color: 'blue', fill: true}]},
              {draw: [{label: [-0.9, -2.1], text: '$b$', anchor: 's'}, {label: [-2.1, -1.2], text: '$a$', anchor: 'w'}]}]},
          {say: 'The space left over in the middle is a tilted square on the hypotenuse. Its area is c squared.',
            do: [{draw: {poly: CSQ, id: 'csq', color: 'yellow', fill: true, label: '$c^2$'}}, {math: '\\text{gap} = \\cyellow{c^2}', id: 'p1'}]},
          {say: 'Now slide three of the triangles to new places. They still fill the same big square.',
            do: [{fade: 'csq'}, {animate: {id: 't1', to: {poly: T1b}, dur: 1.4}, at: 0.4}, {animate: {id: 't2', to: {poly: T2b}, dur: 1.4}, at: 0.9}, {animate: {id: 't3', to: {poly: T3b}, dur: 1.4}, at: 1.4}]},
          {say: 'This time the gap is two squares, a squared and b squared. Same big square, same four triangles, so the gaps are equal.',
            do: [{draw: [{poly: [[-2.1, -2.1], [-0.3, -2.1], [-0.3, -0.3], [-2.1, -0.3]], color: 'green', fill: true, label: '$a^2$'},
              {poly: [[-0.3, -0.3], [2.1, -0.3], [2.1, 2.1], [-0.3, 2.1]], color: 'pink', fill: true, label: '$b^2$'}]},
              {math: '\\cgreen{a^2} + \\cpink{b^2} = \\cyellow{c^2}', id: 'p2'}, {box: 'p2'}]}
        ]
      },
      {
        chapter: 'Triples',
        layout: 'board',
        beats: [
          {say: 'Contest problems love whole number answers, so learn the small Pythagorean triples by heart.',
            do: [{title: 'Pythagorean triples'},
              {table: [['$a$', '$3$', '$5$', '$8$', '$7$', '$20$'], ['$b$', '$4$', '$12$', '$15$', '$24$', '$21$'], ['$c$', '$5$', '$13$', '$17$', '$25$', '$29$']], id: 'tr'}]},
          {say: 'Any multiple of a triple is a triple. Legs thirty six and forty eight are twelve times three and four, so the hypotenuse is twelve times five, sixty.',
            do: [{math: '(36, 48, ?) = 12 \\times (3, 4, 5) \\;\\Rightarrow\\; 60', id: 'm1'}]},
          {say: 'To find a leg, use a difference of two squares. With hypotenuse c and leg twelve, c minus b times c plus b is one hundred and forty four.',
            do: [{math: 'c^2 - b^2 = (c - b)(c + b) = 144', id: 'm2'}]},
          {say: 'Both factors must be even. Two times seventy two, four times thirty six, six times twenty four and eight times eighteen give four triangles.',
            do: [{math: '(5, 12, 13),\\ (9, 12, 15),\\ (12, 16, 20),\\ (12, 35, 37)', id: 'm3'}, {box: 'm3'}]}
        ]
      },
      {
        chapter: 'Similar triangles',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'Two triangles are similar when their angles match. Two pairs of equal angles is enough, because the third pair then matches too.',
            do: [{title: 'Similar triangles'},
              {draw: [{poly: [ST.A, ST.B, ST.C], color: 'blue', fill: true}, pt('A', ST.A, 'n'), pt('B', ST.B, 'sw'), pt('C', ST.C, 'se')]},
              {math: '\\text{AA: two equal angles} \\Rightarrow \\text{similar}', id: 's1'}]},
          {say: 'Draw a line D E parallel to B C. Corresponding angles are equal, so the small triangle A D E has the same shape as A B C.',
            do: [{draw: [{seg: [lerp(ST.A, ST.B, 0.4), lerp(ST.A, ST.C, 0.4)], id: 'de', color: 'orange'},
              {angle: [ST.C, ST.B, ST.A], color: 'yellow'}, {angle: [lerp(ST.A, ST.C, 0.4), lerp(ST.A, ST.B, 0.4), ST.A], id: 'ad', color: 'yellow'}]},
              {math: '\\triangle ADE \\sim \\triangle ABC', id: 's2'}]},
          {say: 'Slide the line up and down. The small triangle shrinks and grows, but its shape never changes.',
            do: [{animate: {id: 'de', to: {seg: [lerp(ST.A, ST.B, 0.75), lerp(ST.A, ST.C, 0.75)]}, dur: 1.5}, at: 0},
              {animate: {id: 'ad', to: {angle: [lerp(ST.A, ST.C, 0.75), lerp(ST.A, ST.B, 0.75), ST.A]}, dur: 1.5}, at: 0}]},
          {say: 'So all three sides scale by the same factor k. Always compare with the whole side A B, never with the piece D B.',
            do: [{math: '\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{DE}{BC} = k', id: 's3'}, {box: 's3'}]}
        ]
      },
      {
        chapter: 'Crossed poles',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'Two poles, six metres and twelve metres tall. A wire runs from the top of each pole to the foot of the other. How high do the wires cross?',
            do: [{title: 'An hourglass puzzle'},
              {draw: [{seg: [[-3.6, -2.5], [3.6, -2.5]], color: 'white'}, {seg: PL1.a, id: 'pa', color: 'orange'}, {seg: PL1.b, id: 'pb', color: 'orange'},
                {seg: PL1.w1, id: 'w1', color: 'blue'}, {seg: PL1.w2, id: 'w2', color: 'blue'}, {point: PL1.X, id: 'X', color: 'pink'}]}]},
          {say: 'Each wire makes an hourglass with the poles, and each hourglass is a pair of similar triangles. Writing h for the height, we get two equations.',
            do: [{math: '\\frac{h}{12} = t, \\qquad \\frac{h}{6} = 1 - t', id: 'h1'}]},
          {say: 'Add them and t disappears. One twelfth plus one sixth is one quarter, so h is four metres.',
            do: [{math: '\\frac{h}{12} + \\frac{h}{6} = 1 \\;\\Rightarrow\\; h = 4', id: 'h2'}, {box: 'h2'}]},
          {say: 'The distance between the poles never appeared. Move them apart, and the crossing stays at four metres.',
            do: [{draw: {seg: [[-3.6, r3(-2.5 + 4 / 3)], [3.6, r3(-2.5 + 4 / 3)]], color: 'muted', dashed: true}},
              ...['a', 'b', 'w1', 'w2'].map(k => ({animate: {id: k.length === 1 ? `p${k}` : k, to: {seg: PL2[k]}, dur: 2}, at: 0.6})),
              {animate: {id: 'X', to: {point: PL2.X}, dur: 2}, at: 0.6},
              {math: 'h = \\frac{ab}{a + b}', id: 'h3'}]}
        ]
      },
      {
        chapter: 'Areas and volumes',
        layout: 'split',
        figure: {view: [-0.6, 6.6, -0.6, 6.6], equal: true, grid: true, ticks: 1},
        beats: [
          {say: 'Scale a shape by a factor k and every length is multiplied by k. What happens to the area?',
            do: [{title: 'Lengths, areas, volumes'},
              {draw: {poly: [[0, 0], [2, 0], [0, 2]], color: 'blue', fill: true, id: 'small'}}, {math: '\\text{lengths} \\times k', id: 'v1'}]},
          {say: 'Double the triangle. It now holds four copies of the original, not two. Areas scale by k squared.',
            do: [{draw: [{poly: [[0, 0], [4, 0], [0, 4]], color: 'yellow'}, {seg: [[2, 0], [2, 2]], color: 'muted', dashed: true}, {seg: [[0, 2], [2, 2]], color: 'muted', dashed: true}, {seg: [[2, 0], [0, 2]], color: 'muted', dashed: true}]},
              {math: '\\text{areas} \\times k^2', id: 'v2'}]},
          {say: 'Volumes have three lengths multiplied together, so they scale by k cubed. A bottle one and a half times as tall holds twenty seven eighths as much.',
            do: [{math: '\\text{volumes} \\times k^3, \\quad \\left(\\tfrac{3}{2}\\right)^3 = \\tfrac{27}{8}', id: 'v3'}, {box: 'v3'}]},
          {say: 'Your turn. A line parallel to the base cuts a triangle with A D to D B equal to two to three. The small triangle has area eight. Find the area of the trapezium.',
            do: [{try: '$AD : DB = 2 : 3$, $[ADE] = 8$. Find $[DBCE]$.', seconds: 9}]},
          {say: 'The ratio to the whole side is two to five, so areas scale by twenty five quarters. The whole triangle is fifty, and the trapezium is forty two.',
            do: [{answer: '$8 \\times \\tfrac{25}{4} = 50$, so $[DBCE] = 50 - 8 = 42$'}]}
        ]
      },
      {
        chapter: 'The altitude to the hypotenuse',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'Take the right triangle with legs fifteen and twenty and hypotenuse twenty five. Drop the altitude from the right angle.',
            do: [{title: 'Altitude to the hypotenuse'},
              {draw: [{poly: [AL.A, AL.B, AL.C], color: 'blue', fill: true}, {angle: [AL.A, AL.C, AL.B], right: true, color: 'muted'},
                pt('A', AL.A, 'sw'), pt('B', AL.B, 'se'), pt('C', AL.C, 'n'), {label: lerp(AL.A, AL.C, 0.5), text: '$15$', anchor: 'nw'}, {label: lerp(AL.B, AL.C, 0.5), text: '$20$', anchor: 'ne'}]},
              {draw: [{seg: [AL.C, AL.D], color: 'orange'}, {angle: [AL.A, AL.D, AL.C], right: true, color: 'muted'}, pt('D', AL.D, 's')]}]},
          {say: 'Now there are three right triangles, and they all share angles with each other. All three are similar.',
            do: [{draw: [{poly: [AL.A, AL.D, AL.C], color: 'green', fill: true}, {poly: [AL.D, AL.B, AL.C], color: 'pink', fill: true}]},
              {math: '\\triangle ACD \\sim \\triangle CBD \\sim \\triangle ABC', id: 'a1'}]},
          {say: 'Area two ways: half of fifteen times twenty, or half of twenty five times h. So the altitude is twelve.',
            do: [{math: 'h = \\frac{ab}{c} = \\frac{15 \\times 20}{25} = 12', id: 'a2'}]},
          {say: 'The pieces of the hypotenuse are nine and sixteen, and the similar triangles say h squared equals nine times sixteen.',
            do: [{draw: [{label: lerp(AL.A, AL.D, 0.5), text: '$9$', anchor: 's'}, {label: lerp(AL.D, AL.B, 0.5), text: '$16$', anchor: 's'}, {label: lerp(AL.D, AL.C, 0.5), text: '$12$', anchor: 'e'}]},
              {math: 'h^2 = pq: \\quad 144 = 9 \\times 16', id: 'a3'}, {box: 'a3'}]}
        ]
      },
      {
        chapter: 'Midpoints',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'Join the midpoints of two sides of a triangle. The segment is parallel to the third side and exactly half as long.',
            do: [{title: 'The midpoint theorem'}, {math: 'MN \\parallel BC, \\quad MN = \\tfrac{1}{2}BC', id: 'n1'}]},
          {say: 'Now any quadrilateral. Join the midpoints of its four sides in order.',
            do: [{draw: [{poly: VQ1, id: 'q', color: 'blue'}, {poly: mids(VQ1), id: 'mq', color: 'yellow', fill: true}]}]},
          {say: 'Each side of the new shape is half a diagonal and parallel to it, so it is always a parallelogram. Drag a corner and watch.',
            do: [{draw: [{seg: [VQ1[0], VQ1[2]], id: 'd1', color: 'muted', dashed: true}, {seg: [VQ1[1], VQ1[3]], id: 'd2', color: 'muted', dashed: true}]},
              {animate: {id: 'q', to: {poly: VQ2}, dur: 2}, at: 1}, {animate: {id: 'mq', to: {poly: mids(VQ2)}, dur: 2}, at: 1},
              {animate: {id: 'd1', to: {seg: [VQ2[0], VQ2[2]]}, dur: 2}, at: 1}]},
          {say: 'So its perimeter is the sum of the two diagonals. With diagonals ten and fourteen, the perimeter is twenty four.',
            do: [{math: '\\text{perimeter} = d_1 + d_2 = 10 + 14 = 24', id: 'n2'}, {box: 'n2'}]}
        ]
      },
      {
        chapter: 'Traps and recap',
        layout: 'board',
        beats: [
          {say: 'Two traps. Double the lengths and the area is four times as big, not twice. And with A D to D B two to three, the scale factor is two to five.',
            do: [{title: 'Traps and recap'}, {list: ['Areas scale by $k^2$, volumes by $k^3$', '$AD : DB = 2 : 3$ means $k = \\frac{2}{5}$']}]},
          {say: 'To recap. Pythagoras and the small triples find lengths. Equal angles give similar triangles, and similar triangles give equal ratios.',
            do: [{list: ['$a^2 + b^2 = c^2$; scale the triples', 'AA similarity: $\\frac{AD}{AB} = \\frac{DE}{BC}$']}]},
          {say: 'The altitude to the hypotenuse gives h squared equals p q, and midpoints give half the third side. Now try the practice questions.',
            do: [{list: ['$h^2 = pq$, $h = \\frac{ab}{c}$', 'Midpoint segment $= \\frac{1}{2}$ third side']}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
