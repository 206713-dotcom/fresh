// Reflections, rotations & shortest paths: reflection and rotation rules on a grid, rotating about any point,
// translations, composing transformations (two mirrors make a translation or a rotation), the reflection trick for
// shortest paths and billiards, symmetry, and rotating part of a figure to find an angle.
import {lcm} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const r3 = x => Math.round(x * 1000) / 1000;
const P2 = p => `(${p[0]}, ${p[1]})`;
const grid = (view, items = []) => ({view, axes: true, grid: true, ticks: 1, equal: true, items});
const dot = (p, label, anchor, color = 'yellow') => ({point: p, label, anchor, color});
const pt = (name, p, anchor, color = 'white') => ({point: p, label: `$${name}$`, anchor, color});
const lbl = (p, text, anchor, color = 'white') => ({label: p, text, anchor, color});
const mid = (A, B) => [r3((A[0] + B[0]) / 2), r3((A[1] + B[1]) / 2)];
/** Rotate p about c by deg degrees anticlockwise. */
const rot = (p, c, deg) => {
  const t = (deg * Math.PI) / 180, x = p[0] - c[0], y = p[1] - c[1];
  return [r3(c[0] + x * Math.cos(t) - y * Math.sin(t)), r3(c[1] + x * Math.sin(t) + y * Math.cos(t))];
};
const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5], [12, 5, 13], [8, 15, 17], [15, 8, 17], [9, 12, 15], [12, 9, 15], [12, 16, 20], [16, 12, 20], [7, 24, 25], [24, 7, 25]];

/** Mirror lines: name (TeX), the map, and a short reason. */
const MIRRORS = {
  xaxis: ['the $x$-axis', p => [p[0], -p[1]], 'Reflection in the $x$-axis keeps $x$ and changes the sign of $y$.'],
  yaxis: ['the $y$-axis', p => [-p[0], p[1]], 'Reflection in the $y$-axis keeps $y$ and changes the sign of $x$.'],
  yx: ['the line $y = x$', p => [p[1], p[0]], 'Reflection in $y = x$ swaps the coordinates.'],
  ynx: ['the line $y = -x$', p => [-p[1], -p[0]], 'Reflection in $y = -x$ swaps the coordinates and changes both signs.']
};
/** Rotations about the origin. */
const TURNS = {
  acw: ['$90^\\circ$ anticlockwise', p => [-p[1], p[0]], 'A quarter turn anticlockwise sends $(x, y)$ to $(-y, x)$.'],
  cw: ['$90^\\circ$ clockwise', p => [p[1], -p[0]], 'A quarter turn clockwise sends $(x, y)$ to $(y, -x)$.'],
  half: ['$180^\\circ$', p => [-p[0], -p[1]], 'A half turn sends $(x, y)$ to $(-x, -y)$.']
};
const neg0 = p => p.map(v => (v === 0 ? 0 : v));

/** Path of a ball sent at 45° from the corner (0, 0) of an m × n table, until it reaches a corner. */
function billiard(m, n) {
  const pts = [[0, 0]];
  let x = 0, y = 0, dx = 1, dy = 1, bounces = 0;
  for (let s = 0; s < 400; s++) {
    const t = Math.min(dx > 0 ? m - x : x, dy > 0 ? n - y : y);
    x += dx * t; y += dy * t;
    pts.push([x, y]);
    const cx = x === 0 || x === m, cy = y === 0 || y === n;
    if (cx && cy) break;
    bounces++;
    if (cx) dx = -dx;
    if (cy) dy = -dy;
  }
  return {pts, bounces, end: [x, y]};
}
/** √n simplified: {tex, plain}. */
function root(n) {
  let k = 1, m = n;
  for (let d = 2; d * d <= m; d++) while (m % (d * d) === 0) { m /= d * d; k *= d; }
  return m === 1 ? {tex: `${k}`, plain: `${k}`} : {tex: `${k === 1 ? '' : k}\\sqrt{${m}}`, plain: `${k === 1 ? '' : k}sqrt(${m})`};
}

// Figures for questions
const SYM_SHADED = [[0, 0], [1, 0], [2, 1], [1, 2]];
const SYM_FIG = {view: [-0.4, 4.4, -0.4, 4.4], equal: true, items: [
  ...[0, 1, 2, 3].flatMap(i => [0, 1, 2, 3].map(j => ({rect: [[i, j], 1, 1], color: SYM_SHADED.some(([a, b]) => a === i && b === j) ? 'blue' : 'muted',
    fill: SYM_SHADED.some(([a, b]) => a === i && b === j)})))]};
const BIL = billiard(10, 6);
const BIL_FIG = {view: [-0.8, 10.8, -0.9, 6.9], equal: true, items: [
  {poly: [[0, 0], [10, 0], [10, 6], [0, 6]], color: 'green'}, {seg: BIL.pts.slice(0, 3), color: 'pink', arrow: true},
  lbl([5, 0], '$10$', 's'), lbl([0, 3], '$6$', 'w')]};
// equilateral triangle with PA = 3, PB = 4, PC = 5 (scaled by 0.7 for drawing)
const EQ = {A: [2.368, 4.102], B: [0, 0], C: [4.737, 0], P: [1.903, 2.054]};
EQ.Q = rot(EQ.P, EQ.B, 60);
const EQ_FIG = {view: [-0.8, 5.6, -0.9, 4.9], equal: true, items: [
  {poly: [EQ.A, EQ.B, EQ.C], color: 'white'}, {seg: [EQ.P, EQ.A], color: 'blue'}, {seg: [EQ.P, EQ.B], color: 'blue'}, {seg: [EQ.P, EQ.C], color: 'blue'},
  pt('A', EQ.A, 'n'), pt('B', EQ.B, 'sw'), pt('C', EQ.C, 'se'), pt('P', EQ.P, 'e', 'yellow'),
  lbl(mid(EQ.P, EQ.A), '$3$', 'e'), lbl(mid(EQ.P, EQ.B), '$4$', 'nw'), lbl(mid(EQ.P, EQ.C), '$5$', 'ne')]};
const SQ = {A: [0, 0], B: [4, 0], C: [4, 4], D: [0, 4]};
const OCT = (() => {
  const s = 2, a = Math.SQRT2;
  const sq2 = [[a, 0], [0, a], [-a, 0], [0, -a]];
  return {view: [-1.8, 1.8, -1.8, 1.8], equal: true, items: [
    {poly: [[-1, -1], [1, -1], [1, 1], [-1, 1]], color: 'blue'}, {poly: sq2.map(p => p.map(r3)), color: 'green'},
    {poly: [[1, r3(a - 1)], [r3(a - 1), 1], [r3(1 - a), 1], [-1, r3(a - 1)], [-1, r3(1 - a)], [r3(1 - a), -1], [r3(a - 1), -1], [1, r3(1 - a)]], color: 'pink', fill: true},
    lbl([0, -1], `$${s}$`, 's')]};
})();

// Video coordinates
const TRI = [[1, 1], [4, 1], [1, 3]];
const RIVER = {A: [0, 3], B: [8, 3], P0: [2, 0], P1: [4, 0], B2: [8, -3]};
const BT = billiard(6, 4);

export default {
  id: 'ge-transform',
  title: 'Reflections, rotations & shortest paths',
  unit: 'geometry',
  tier: 'contest',
  requires: ['ge-coordinates'],
  contests: ['AMC 10', 'AMC 12', 'UKMT Senior', 'UKMT Intermediate'],
  summary: 'Use reflections, rotations and translations: coordinate rules, turning about any point, combining moves, shortest paths and billiards by reflection, and rotating to find angles.',

  learn: {
    intro: 'Reflections, rotations and translations are **isometries**: they move a figure without changing any length, angle or area. That makes them a contest weapon. Reflect a point and a broken path becomes a straight line; rotate a triangle and three awkward lengths become a familiar right triangle; unfold a billiard table and a bouncing ball travels in a straight line.',
    sections: [
      {
        title: 'Reflections on a grid',
        body: [
          'Reflection in the $x$-axis sends $(x, y)$ to $(x, -y)$; in the $y$-axis to $(-x, y)$. Reflection in $y = x$ **swaps** the coordinates, $(x, y) \\to (y, x)$, and reflection in $y = -x$ swaps them and changes both signs, $(x, y) \\to (-y, -x)$.',
          'For a vertical mirror $x = k$, the point moves to the same distance on the other side: $x \\to 2k - x$. Likewise $y = k$ sends $y \\to 2k - y$. For the line $y = x + c$, slide everything down by $c$, swap, then slide back: $(x, y) \\to (y - c, x + c)$.',
          'The mirror is the **perpendicular bisector** of a point and its image. So every point on the mirror is the same distance from $P$ as from its image $P\'$, which is the key to shortest paths.'
        ],
        formula: '(x, y) \\xrightarrow{y = x} (y, x), \\qquad (x, y) \\xrightarrow{y = -x} (-y, -x)'
      },
      {
        title: 'Rotations and translations',
        body: [
          'About the origin: a quarter turn anticlockwise sends $(x, y)$ to $(-y, x)$; a quarter turn clockwise sends it to $(y, -x)$; a half turn sends it to $(-x, -y)$. Check with $(1, 0)$: anticlockwise it should go to $(0, 1)$.',
          'To rotate about a centre $C = (a, b)$, work relative to $C$: subtract $C$, rotate about the origin, add $C$ back. A half turn about $C$ sends $P$ to $2C - P$, so $C$ is the midpoint of $P$ and its image.',
          'A translation by the vector $(p, q)$ adds $p$ to every $x$ and $q$ to every $y$. If it sends $A$ to $A\'$, it sends every point by the same vector $A\' - A$.'
        ],
        formula: '(x, y) \\xrightarrow{90^\\circ \\circlearrowleft} (-y, x), \\qquad (x, y) \\xrightarrow{180^\\circ} (-x, -y)',
        tip: 'The centre of a rotation that sends $A \\to A\'$ and $B \\to B\'$ lies on the perpendicular bisectors of $AA\'$ and $BB\'$.'
      },
      {
        title: 'Composing transformations',
        body: [
          'Do one move, then another. **Two reflections in parallel mirrors** a distance $d$ apart make a translation by $2d$, at right angles to the mirrors. **Two reflections in mirrors that cross** at angle $\\theta$ make a rotation about the crossing point by $2\\theta$.',
          'Order matters: reflecting in the $x$-axis then in $y = x$ sends $(x, y) \\to (x, -y) \\to (-y, x)$, a quarter turn anticlockwise; doing them the other way round gives a quarter turn clockwise.',
          'Repeating a move: a half turn done twice is the identity; a quarter turn done four times is the identity. Use this to find the $2025$th image quickly.'
        ],
        formula: '\\text{parallel mirrors} \\to \\text{translation by } 2d, \\quad \\text{crossing at } \\theta \\to \\text{rotation by } 2\\theta'
      },
      {
        title: 'Shortest paths and billiards',
        body: [
          '**The reflection trick.** To walk from $A$ to a river (a line) and then to $B$, with $A$ and $B$ on the same side, reflect $B$ in the river to $B\'$. For any point $P$ on the river, $PB = PB\'$, so $AP + PB = AP + PB\' \\ge AB\'$, with equality when $P$ is on the straight line $AB\'$. This is also the law of reflection for light: angle in equals angle out.',
          'With two lines to visit, reflect twice: for a path $A \\to$ wall $1 \\to$ wall $2 \\to B$, reflect $A$ in wall $1$ and $B$ in wall $2$ and join the images.',
          '**Billiards.** Instead of bouncing the ball, reflect the table. A ball sent at $45^\\circ$ from a corner of an $m \\times n$ table travels in a straight line through a grid of reflected tables and first reaches a corner at $(L, L)$, where $L = \\text{lcm}(m, n)$. It crosses $\\frac{L}{m} - 1$ vertical and $\\frac{L}{n} - 1$ horizontal lines, so it bounces $\\frac{L}{m} + \\frac{L}{n} - 2$ times.'
        ],
        formula: 'AP + PB = AP + PB\' \\ge AB\''
      },
      {
        title: 'Rotating to find angles; symmetry',
        body: [
          'Three lengths from an inside point $P$ to the corners of an equilateral triangle look hopeless, until you rotate. With $PA = 3$, $PB = 4$, $PC = 5$, rotate triangle $BPC$ by $60^\\circ$ about $B$ so that $C$ lands on $A$ and $P$ lands on $P\'$. Then $BPP\'$ is equilateral, so $PP\' = 4$, and $AP\' = PC = 5$. Triangle $APP\'$ has sides $3, 4, 5$, so it has a right angle at $P$, and $\\angle APB = 90^\\circ + 60^\\circ = 150^\\circ$.',
          'In a square, rotate by $90^\\circ$ instead: the triangle $BPP\'$ is then a right isosceles triangle with $45^\\circ$ angles.',
          '**Symmetry.** A figure has rotational symmetry of order $4$ about a centre when a quarter turn leaves it unchanged. Points then come in **orbits** of four (or one, at the centre), and a shaded grid is symmetric exactly when each orbit is entirely shaded or entirely blank.'
        ],
        formula: 'PA = 3,\\; PB = 4,\\; PC = 5 \\;\\Rightarrow\\; \\angle APB = 150^\\circ'
      }
    ],
    keyFacts: [
      {label: 'Reflect in y = x and y = −x', tex: '(x, y) \\to (y, x), \\quad (x, y) \\to (-y, -x)'},
      {label: 'Reflect in x = k', tex: '(x, y) \\to (2k - x, y)'},
      {label: 'Quarter turns about O', tex: '\\circlearrowleft: (-y, x), \\quad \\circlearrowright: (y, -x)'},
      {label: 'Half turn about C', tex: 'P \\to 2C - P'},
      {label: 'Two mirrors', tex: '\\parallel: \\text{translate } 2d, \\quad \\text{at } \\theta: \\text{rotate } 2\\theta'},
      {label: 'Shortest path via a line', tex: 'AP + PB \\ge AB\''},
      {label: 'Billiards at 45°', tex: '\\text{bounces} = \\tfrac{L}{m} + \\tfrac{L}{n} - 2, \\; L = \\text{lcm}(m, n)'}
    ]
  },

  examples: [
    {
      title: 'Rotating about a point',
      level: 1,
      question: 'The point $P(5, 4)$ is rotated $90^\\circ$ anticlockwise about $C(2, 1)$. Find its image.',
      steps: [
        {text: 'The quarter-turn rule only works about the origin, so first describe $P$ relative to $C$ by subtracting.', tex: 'P - C = (3, 3)'},
        {text: 'Now rotate that vector a quarter turn anticlockwise, using $(x, y) \\to (-y, x)$.', tex: '(3, 3) \\to (-3, 3)'},
        {text: 'Add $C$ back to return to the original coordinates.', tex: '(-3, 3) + (2, 1) = (-1, 4)'},
        {text: 'Check: $CP$ and $CP\'$ both have length $\\sqrt{18}$, and the gradients $1$ and $-1$ multiply to $-1$, so they are perpendicular.'}
      ],
      answer: '$(-1, 4)$'
    },
    {
      title: 'Two mirrors make a translation',
      level: 2,
      question: 'A point is reflected in the line $x = 1$ and then in the line $x = 4$. Show that the result is always a translation, and find the image of $(-3, 2)$ after this pair of reflections is done $10$ times.',
      steps: [
        {text: 'Reflection in $x = k$ sends $x$ to $2k - x$ and leaves $y$ alone. Apply the two reflections one after the other.', tex: 'x \\to 2 - x \\to 8 - (2 - x) = x + 6'},
        {text: 'So the pair is a translation by $6$ to the right, twice the distance $3$ between the mirrors, whatever the starting point.'},
        {text: 'Ten pairs make a translation by $60$.', tex: '(-3, 2) \\to (57, 2)'}
      ],
      answer: '$(57, 2)$'
    },
    {
      title: 'The river problem',
      level: 2,
      question: 'A horse at $A(2, 5)$ must walk to the river along the $x$-axis to drink and then go to its stable at $B(10, 1)$. How long is the shortest such walk?',
      steps: [
        {text: 'Reflect $B$ in the river. For every point $P$ on the river, $PB = PB\'$, because the river is the perpendicular bisector of $BB\'$.', tex: 'B\' = (10, -1)'},
        {text: 'So every walk $A \\to P \\to B$ has the same length as $A \\to P \\to B\'$, and that broken line is shortest when it is straight.', tex: 'AP + PB = AP + PB\' \\ge AB\''},
        {text: 'Measure $AB\'$: across $8$ and down $6$.', tex: 'AB\' = \\sqrt{8^2 + 6^2} = 10'}
      ],
      answer: '$10$'
    },
    {
      title: 'Unfolding a billiard table',
      level: 3,
      question: 'A ball is hit from the corner $(0, 0)$ of a $6 \\times 4$ table at $45^\\circ$ to the sides. How many times does it bounce before it reaches a corner, and which corner is it?',
      steps: [
        {text: 'Instead of bouncing the ball, reflect the table each time. The ball then travels along the straight line $y = x$ through a grid of $6 \\times 4$ tables.'},
        {text: 'It reaches a corner when both coordinates are multiples of the sides at once: first at $(12, 12)$, since $\\text{lcm}(6, 4) = 12$.'},
        {text: 'On the way it crosses the vertical line $x = 6$ once and the horizontal lines $y = 4$ and $y = 8$, and each crossing is one bounce.', tex: '\\tfrac{12}{6} + \\tfrac{12}{4} - 2 = 3'},
        {text: 'Fold back: $12 = 2 \\times 6$ is an even number of widths, so it ends on the left side; $12 = 3 \\times 4$ is an odd number of heights, so it ends at the top. The corner is $(0, 4)$.'}
      ],
      answer: '$3$ bounces, ending at $(0, 4)$'
    },
    {
      title: 'The 3, 4, 5 point',
      level: 3,
      question: '$P$ is a point inside an equilateral triangle $ABC$ with $PA = 3$, $PB = 4$ and $PC = 5$. Find $\\angle APB$.',
      steps: [
        {text: 'The three lengths are scattered. Rotate triangle $BPC$ through $60^\\circ$ about $B$ so that $C$ lands on $A$ (possible because $BC = BA$ and $\\angle CBA = 60^\\circ$). Let $P$ land on $P\'$.'},
        {text: 'Rotation keeps lengths, so $BP\' = BP = 4$ and $AP\' = CP = 5$. Also $\\angle PBP\' = 60^\\circ$, so triangle $PBP\'$ is isosceles with a $60^\\circ$ angle: it is equilateral.', tex: 'PP\' = 4, \\quad \\angle BPP\' = 60^\\circ'},
        {text: 'Triangle $APP\'$ has sides $3$, $4$, $5$. By the converse of Pythagoras it has a right angle at $P$.', tex: '3^2 + 4^2 = 5^2 \\;\\Rightarrow\\; \\angle APP\' = 90^\\circ'},
        {text: 'Add the two angles at $P$.', tex: '\\angle APB = 90^\\circ + 60^\\circ = 150^\\circ'}
      ],
      answer: '$150^\\circ$'
    }
  ],

  mistakes: [
    {
      wrong: 'A quarter turn anticlockwise about the origin sends $(x, y)$ to $(y, -x)$, so $(4, 1) \\to (1, -4)$.',
      right: 'Anticlockwise is $(x, y) \\to (-y, x)$, so $(4, 1) \\to (-1, 4)$. The rule $(y, -x)$ is clockwise.',
      why: 'Test the rule on $(1, 0)$: an anticlockwise quarter turn must send it up to $(0, 1)$.'
    },
    {
      wrong: 'Reflecting $(3, -7)$ in the line $y = -x$ gives $(-7, 3)$, by swapping the coordinates.',
      right: 'Reflection in $y = -x$ swaps and changes both signs: $(3, -7) \\to (7, -3)$.',
      why: 'Only reflection in $y = x$ is a plain swap. Check with a point on the mirror: $(1, -1)$ must stay where it is.'
    },
    {
      wrong: 'Rotating $(6, 1)$ by $180^\\circ$ about $(2, 3)$ gives $(-6, -1)$.',
      right: 'About $C$, a half turn sends $P$ to $2C - P = (4 - 6, 6 - 1) = (-2, 5)$.',
      why: 'The rule $(x, y) \\to (-x, -y)$ is only for the origin. Work relative to the centre, or use that the centre is the midpoint of $P$ and its image.'
    },
    {
      wrong: 'The shortest path from $A$ to the river and on to $B$ is the straight line $AB$, which touches the river at the nearest point.',
      right: 'When $A$ and $B$ are on the same side, reflect $B$ in the river and draw the straight line $AB\'$; it meets the river at the best point $P$.',
      why: 'The straight line $AB$ does not reach the river at all. Reflecting is what turns the broken path into a straight one.'
    },
    {
      wrong: 'Reflecting in the $x$-axis and then in $y = x$ is the same as reflecting in $y = x$ and then in the $x$-axis.',
      right: 'The first order gives $(x, y) \\to (-y, x)$, a quarter turn anticlockwise; the second gives $(x, y) \\to (y, -x)$, a quarter turn clockwise.',
      why: 'Transformations do not usually commute. Apply them one at a time, in the order given.'
    }
  ],

  questions: [
    {
      id: 'q-refl', level: 1, calc: false,
      prompt: 'The point $P(3, -7)$ is reflected in the line $y = -x$. Find the coordinates of its image.',
      figure: grid([-8.5, 8.5, -8.5, 8.5], [{line: [[0, 0], [1, -1]], color: 'muted', label: '$y = -x$', labelAt: 0.25}, dot([3, -7], '$P$', 'e')]),
      answer: {type: 'point', value: [7, -3]},
      hint: 'Reflection in $y = -x$ swaps the coordinates and changes both signs.',
      solution: ['$(x, y) \\to (-y, -x)$ for reflection in $y = -x$.', '$(3, -7) \\to (7, -3)$. Check: the midpoint $(5, -5)$ lies on $y = -x$.']
    },
    {
      id: 'q-rot90', level: 1, calc: false,
      prompt: 'The point $(4, 1)$ is rotated $90^\\circ$ anticlockwise about the origin. Find its image.',
      answer: {type: 'point', value: [-1, 4]},
      hint: 'An anticlockwise quarter turn sends $(1, 0)$ to $(0, 1)$ and $(0, 1)$ to $(-1, 0)$.',
      solution: ['A quarter turn anticlockwise sends $(x, y)$ to $(-y, x)$.', '$(4, 1) \\to (-1, 4)$.']
    },
    {
      id: 'q-rot180', level: 1, calc: false,
      prompt: 'The point $(6, 1)$ is rotated through $180^\\circ$ about the point $(2, 3)$. Find its image.',
      answer: {type: 'point', value: [-2, 5]},
      hint: 'The centre of a half turn is the midpoint of a point and its image.',
      solution: ['If the image is $Q$, then $(2, 3)$ is the midpoint of $(6, 1)$ and $Q$, so $Q = 2(2, 3) - (6, 1)$.', '$Q = (4 - 6, 6 - 1) = (-2, 5)$.']
    },
    {
      id: 'q-translate', level: 1, calc: false,
      prompt: 'A translation sends the point $(1, 2)$ to $(4, -1)$. Where does it send the point $(-2, 5)$?',
      answer: {type: 'point', value: [1, 2]},
      hint: 'Find the translation vector from the first pair.',
      solution: ['The vector is $(4 - 1, -1 - 2) = (3, -3)$.', 'So $(-2, 5) \\to (-2 + 3, 5 - 3) = (1, 2)$.']
    },
    {
      id: 'q-sym-grid', level: 1, calc: false,
      prompt: 'Four squares of a $4 \\times 4$ grid are shaded, as shown. What is the smallest number of extra squares that must be shaded so that the pattern has rotational symmetry of order $4$ about the centre of the grid?',
      figure: SYM_FIG,
      answer: {type: 'number', value: 8},
      hint: 'A quarter turn moves each square round a cycle of four. Each cycle must be all shaded or all blank.',
      solution: ['Under quarter turns about the centre, the $16$ squares fall into $4$ cycles of $4$: the corners, the four middle squares, and two cycles of edge squares.',
        'The shaded corner needs the other $3$ corners. The shaded bottom-edge square needs the $3$ other squares in its cycle. The two shaded middle squares need the other $2$ middle squares.',
        'In total $3 + 3 + 2 = 8$ more squares.']
    },
    {
      id: 'q-river', level: 2, calc: false,
      prompt: 'A walker at $A(0, 4)$ must touch the $x$-axis and then walk to $B(12, 5)$. What is the length of the shortest possible route?',
      figure: grid([-1.5, 13.5, -6.5, 6.5], [dot([0, 4], '$A$', 'w'), dot([12, 5], '$B$', 'e')]),
      answer: {type: 'number', value: 15},
      hint: 'Reflect $B$ in the $x$-axis.',
      solution: ['Reflect $B$ to $B\'(12, -5)$. For any point $P$ on the axis, $PB = PB\'$.', 'So the route has length $AP + PB\' \\ge AB\' = \\sqrt{12^2 + 9^2} = 15$, with equality when $P$ lies on $AB\'$.']
    },
    {
      id: 'q-two-walls', level: 2, calc: false,
      prompt: 'A bee flies from $A(2, 4)$ to the $y$-axis, then to the $x$-axis, then to $B(6, 2)$, in straight lines. What is the shortest possible total distance?',
      figure: grid([-3.5, 7.5, -3.5, 5.5], [dot([2, 4], '$A$', 'ne'), dot([6, 2], '$B$', 'ne')]),
      answer: {type: 'number', value: 10},
      hint: 'Reflect $A$ in the $y$-axis and $B$ in the $x$-axis, then join the two images.',
      solution: ['Reflect $A$ in the $y$-axis to $A\'(-2, 4)$ and $B$ in the $x$-axis to $B\'(6, -2)$. The first leg equals the distance from $A\'$ and the last leg equals the distance to $B\'$.',
        'So the total is at least $A\'B\' = \\sqrt{8^2 + 6^2} = 10$.', 'The line $A\'B\'$ crosses the $y$-axis at $(0, 2.5)$ and the $x$-axis at $\\left(\\frac{10}{3}, 0\\right)$, in that order, so $10$ is achieved.']
    },
    {
      id: 'q-compose', level: 2, calc: false,
      prompt: 'The point $(5, 2)$ is reflected in the $x$-axis, and the image is then reflected in the line $y = x$. Find the final image.',
      answer: {type: 'point', value: [-2, 5]},
      hint: 'Do the two reflections one at a time, in order.',
      solution: ['Reflecting in the $x$-axis: $(5, 2) \\to (5, -2)$.', 'Reflecting in $y = x$ swaps: $(5, -2) \\to (-2, 5)$.', 'Together the two reflections are a quarter turn anticlockwise about the origin: the mirrors cross at $45^\\circ$, and $2 \\times 45^\\circ = 90^\\circ$.']
    },
    {
      id: 'q-mirrors', level: 2, calc: false,
      prompt: 'Let $T$ be the move "reflect in the line $x = 1$, then reflect in the line $x = 4$". Starting from $(-3, 2)$, the move $T$ is applied $10$ times. Where does the point end up?',
      answer: {type: 'point', value: [57, 2]},
      hint: 'Work out what $T$ does to a general point $(x, y)$.',
      solution: ['Reflection in $x = k$ sends $x \\to 2k - x$, so $T$ sends $x \\to 2 - x \\to 8 - (2 - x) = x + 6$.', '$T$ is a translation by $6$ to the right, twice the gap between the mirrors.', 'Ten times gives $(-3 + 60, 2) = (57, 2)$.']
    },
    {
      id: 'q-shifted', level: 2, calc: false,
      prompt: 'Find the image of the point $(2, 5)$ after reflection in the line $y = x + 1$.',
      figure: grid([-1.5, 6.5, -1.5, 6.5], [{line: [[0, 1], [1, 2]], color: 'muted', label: '$y = x + 1$', labelAt: 0.3}, dot([2, 5], '$P$', 'n')]),
      answer: {type: 'point', value: [4, 3]},
      hint: 'Slide everything down by $1$ so the mirror becomes $y = x$, reflect, and slide back up.',
      solution: ['Slide down by $1$: $(2, 5) \\to (2, 4)$, and the mirror becomes $y = x$.', 'Swap: $(2, 4) \\to (4, 2)$. Slide back up: $(4, 3)$.', 'Check: the midpoint $(3, 4)$ is on $y = x + 1$, and the segment has gradient $-1$, perpendicular to the mirror.']
    },
    {
      id: 'q-laser', level: 2, calc: false,
      prompt: 'A laser at $A(1, 2)$ is aimed at a mirror lying along the line $y = x$. The beam bounces off the mirror and hits a target at $B(8, 9)$. At which point does the beam hit the mirror?',
      figure: grid([-0.5, 10.5, -0.5, 10.5], [{line: [[0, 0], [1, 1]], color: 'muted', label: '$y = x$', labelAt: 0.6}, dot([1, 2], '$A$', 'w'), dot([8, 9], '$B$', 'n')]),
      answer: {type: 'point', value: [5, 5]},
      hint: 'Light takes the shortest path. Reflect $B$ in the mirror and aim straight at the image.',
      solution: ['Reflecting $B$ in $y = x$ gives $B\'(9, 8)$. The beam travels as if heading straight for $B\'$.',
        'The line from $(1, 2)$ to $(9, 8)$ has gradient $\\frac{6}{8} = \\frac{3}{4}$: $y = 2 + \\frac{3}{4}(x - 1)$.', 'Setting $y = x$: $x = 2 + \\frac{3}{4}x - \\frac{3}{4}$, so $\\frac{1}{4}x = \\frac{5}{4}$ and $x = 5$. The beam hits $(5, 5)$.']
    },
    {
      id: 'q-billiard', level: 2, calc: false,
      prompt: 'A ball is hit from a corner of a $10 \\times 6$ billiard table at $45^\\circ$ to the sides. It bounces off the cushions (angle in equals angle out) until it first reaches a corner. How many times does it bounce?',
      figure: BIL_FIG,
      answer: {type: 'number', value: 6},
      hint: 'Reflect the table instead of the ball. Where does the line $y = x$ first hit a corner of the grid of tables?',
      solution: ['Unfolded, the ball travels along $y = x$ and first reaches a grid corner at $(30, 30)$, since $\\text{lcm}(10, 6) = 30$.',
        'On the way it crosses $\\frac{30}{10} - 1 = 2$ vertical lines and $\\frac{30}{6} - 1 = 4$ horizontal lines.', 'Each crossing is a bounce: $2 + 4 = 6$.']
    },
    {
      id: 'q-centre', level: 2, calc: false,
      prompt: 'A rotation through $90^\\circ$ sends $A(4, 3)$ to $A\'(-2, 1)$ and $B(5, 0)$ to $B\'(1, 2)$. Find the centre of the rotation.',
      answer: {type: 'point', value: [2, -1]},
      hint: 'The centre is the same distance from $A$ and $A\'$, so it lies on the perpendicular bisector of $AA\'$. The same goes for $BB\'$.',
      solution: ['$AA\'$ has midpoint $(1, 2)$ and gradient $\\frac{1}{3}$, so its perpendicular bisector is $y - 2 = -3(x - 1)$, that is $y = -3x + 5$.',
        '$BB\'$ has midpoint $(3, 1)$ and gradient $-\\frac{1}{2}$, so its perpendicular bisector is $y - 1 = 2(x - 3)$, that is $y = 2x - 5$.',
        'They meet where $-3x + 5 = 2x - 5$: $x = 2$, $y = -1$. The centre is $(2, -1)$; check that $(4, 3) - (2, -1) = (2, 4)$ turns to $(-4, 2)$ and $(2, -1) + (-4, 2) = (-2, 1)$.']
    },
    {
      id: 'q-equi', level: 3, calc: false,
      prompt: '$P$ is a point inside equilateral triangle $ABC$ with $PA = 3$, $PB = 4$ and $PC = 5$. Find $\\angle APB$ in degrees.',
      figure: EQ_FIG,
      answer: {type: 'number', value: 150},
      hint: 'Rotate triangle $BPC$ through $60^\\circ$ about $B$ so that $C$ lands on $A$.',
      solution: ['Rotate triangle $BPC$ by $60^\\circ$ about $B$; $C$ goes to $A$ and $P$ goes to $P\'$. Then $BP\' = 4$, $AP\' = 5$ and $\\angle PBP\' = 60^\\circ$.',
        'Triangle $BPP\'$ is equilateral, so $PP\' = 4$ and $\\angle BPP\' = 60^\\circ$.', 'Triangle $APP\'$ has sides $3, 4, 5$, so $\\angle APP\' = 90^\\circ$, and $\\angle APB = 90^\\circ + 60^\\circ = 150^\\circ$.']
    },
    {
      id: 'q-square', level: 3, calc: false,
      prompt: '$P$ is a point inside square $ABCD$ with $PA = 1$, $PB = 2$ and $PC = 3$. Find $\\angle APB$ in degrees.',
      answer: {type: 'number', value: 135},
      hint: 'Rotate triangle $BPC$ through $90^\\circ$ about $B$ so that $C$ lands on $A$.',
      solution: ['Rotate triangle $BPC$ by $90^\\circ$ about $B$, sending $C$ to $A$ and $P$ to $P\'$. Then $BP\' = 2$, $AP\' = 3$ and $\\angle PBP\' = 90^\\circ$.',
        'Triangle $PBP\'$ is right-angled and isosceles, so $PP\'^2 = 8$ and $\\angle BPP\' = 45^\\circ$.', 'In triangle $APP\'$: $1^2 + 8 = 9 = 3^2$, so $\\angle APP\' = 90^\\circ$ and $\\angle APB = 90^\\circ + 45^\\circ = 135^\\circ$.']
    },
    {
      id: 'q-overlap', level: 3, calc: false,
      prompt: 'A square of side $2$ is rotated through $45^\\circ$ about its centre. Find the area of the region covered by both the original square and the rotated one.',
      figure: OCT,
      answer: {type: 'expr', value: '8sqrt(2) - 8', vars: []},
      hint: 'The overlap is a regular octagon. Cut it from the original square: what is left at each corner?',
      solution: ['The rotated square reaches $\\sqrt{2}$ from the centre along each axis, so it cuts a right isosceles triangle off each corner of the original square.',
        'Along a side of the original square, the part inside the overlap has length $2(\\sqrt{2} - 1)$, so each corner triangle has legs $1 - (\\sqrt{2} - 1) = 2 - \\sqrt{2}$ and area $\\frac{1}{2}(2 - \\sqrt{2})^2 = 3 - 2\\sqrt{2}$.',
        'The overlap is $4 - 4(3 - 2\\sqrt{2}) = 8\\sqrt{2} - 8$.']
    },
    {
      id: 'q-equi-area', level: 3, calc: false,
      prompt: '$P$ is a point inside equilateral triangle $ABC$ with $PA = 3$, $PB = 4$ and $PC = 5$. Find the area of triangle $ABC$.',
      answer: {type: 'expr', value: '9 + 25sqrt(3)/4', vars: []},
      hint: 'First find $\\angle APB$ by rotating. Then use the cosine rule in triangle $APB$.',
      solution: ['Rotating triangle $BPC$ by $60^\\circ$ about $B$ shows that $\\angle APB = 150^\\circ$.',
        'Cosine rule: $AB^2 = 3^2 + 4^2 - 2 \\times 3 \\times 4 \\cos 150^\\circ = 25 + 12\\sqrt{3}$.',
        'The area is $\\frac{\\sqrt{3}}{4} AB^2 = \\frac{25\\sqrt{3}}{4} + 9$.']
    }
  ],

  generators: [
    {
      // Reflect a point in an axis, y = ±x, or x = k / y = k
      id: 'g-reflect', level: 1,
      make(r) {
        const P = [r.nonzero(-8, 8), r.nonzero(-8, 8)];
        const kind = r.pick(['xaxis', 'yaxis', 'yx', 'ynx', 'xk', 'yk']);
        if (kind === 'xk' || kind === 'yk') {
          const k = r.nonzero(-5, 5);
          const Q = kind === 'xk' ? [2 * k - P[0], P[1]] : [P[0], 2 * k - P[1]];
          return {calc: false,
            prompt: `Reflect the point $${P2(P)}$ in the line $${kind === 'xk' ? 'x' : 'y'} = ${k}$.`,
            answer: {type: 'point', value: Q},
            hint: `The mirror is halfway between the point and its image, so the ${kind === 'xk' ? '$x$' : '$y$'}-coordinate becomes $2 \\times ${k}$ minus the old one.`,
            solution: [`The ${kind === 'xk' ? '$y$' : '$x$'}-coordinate does not change. The other becomes $2 \\times (${k}) - (${kind === 'xk' ? P[0] : P[1]}) = ${kind === 'xk' ? Q[0] : Q[1]}$.`, `The image is $${P2(Q)}$.`]};
        }
        const [name, f, why] = MIRRORS[kind];
        if (f(P)[0] === P[0] && f(P)[1] === P[1]) P[1] = P[1] > 0 ? -P[1] : P[1] - 2;   // not on the mirror
        const Q = neg0(f(P));
        return {calc: false, prompt: `Reflect the point $${P2(P)}$ in ${name}.`,
          answer: {type: 'point', value: Q}, hint: why, solution: [why, `$${P2(P)} \\to ${P2(Q)}$.`]};
      }
    },
    {
      // Rotate a point about the origin
      id: 'g-rotate', level: 1,
      make(r) {
        const P = [r.nonzero(-9, 9), r.nonzero(-9, 9)];
        const kind = r.pick(['acw', 'cw', 'half']);
        const [name, f, why] = TURNS[kind];
        const Q = neg0(f(P));
        return {calc: false,
          prompt: `The point $${P2(P)}$ is rotated ${name} about the origin. Find its image.`,
          answer: {type: 'point', value: Q},
          hint: kind === 'half' ? 'A half turn about the origin changes both signs.' : 'Check your rule on $(1, 0)$ first.',
          solution: [why, `$${P2(P)} \\to ${P2(Q)}$.`]};
      }
    },
    {
      // Rotate about a point other than the origin
      id: 'g-rot-about', level: 2,
      make(r) {
        const C = [r.int(-4, 4), r.int(-4, 4)];
        let P = [r.int(-6, 6), r.int(-6, 6)];
        if (P[0] === C[0] && P[1] === C[1]) P = [C[0] + 3, C[1] + 1];
        const kind = r.pick(['acw', 'cw', 'half']);
        const [name, f] = TURNS[kind];
        const v = [P[0] - C[0], P[1] - C[1]], w = neg0(f(v)), Q = [C[0] + w[0], C[1] + w[1]];
        return {calc: false,
          prompt: `The point $P${P2(P)}$ is rotated ${name} about $C${P2(C)}$. Find the image of $P$.`,
          answer: {type: 'point', value: Q},
          hint: 'Subtract $C$, rotate about the origin, then add $C$ back.',
          solution: [`Relative to $C$: $P - C = ${P2(v)}$.`, `Rotate ${name}: $${P2(v)} \\to ${P2(w)}$.`, `Add $C$ back: $${P2(w)} + ${P2(C)} = ${P2(Q)}$.`]};
      }
    },
    {
      // Compose two transformations
      id: 'g-compose', level: 2,
      make(r) {
        const MOVES = [
          ...Object.values(MIRRORS).map(([n, f]) => [`reflected in ${n}`, f]),
          ...Object.values(TURNS).map(([n, f]) => [`rotated ${n} about the origin`, f])
        ];
        let i, j, P, Q1, Q2;
        for (let k = 0; k < 40; k++) {
          i = r.int(0, MOVES.length - 1);
          j = r.int(0, MOVES.length - 2);
          if (j >= i) j++;
          P = [r.nonzero(-7, 7), r.nonzero(-7, 7)];
          Q1 = neg0(MOVES[i][1](P)); Q2 = neg0(MOVES[j][1](Q1));
          if ((Q2[0] !== P[0] || Q2[1] !== P[1]) && (Q1[0] !== P[0] || Q1[1] !== P[1])) break;
        }
        return {calc: false,
          prompt: `The point $${P2(P)}$ is ${MOVES[i][0]}, and then the image is ${MOVES[j][0]}. Find the final image.`,
          answer: {type: 'point', value: Q2},
          hint: 'Do one move at a time, in the order given.',
          solution: [`First: $${P2(P)} \\to ${P2(Q1)}$.`, `Then: $${P2(Q1)} \\to ${P2(Q2)}$.`]};
      }
    },
    {
      // Two parallel mirrors make a translation
      id: 'g-mirrors', level: 2,
      make(r) {
        const v = r.pick(['x', 'y']);
        const a = r.int(-4, 3), b = a + r.int(1, 5), n = r.int(2, 12);
        const P = [r.int(-6, 6), r.int(-6, 6)];
        const shift = 2 * (b - a) * n;
        const Q = v === 'x' ? [P[0] + shift, P[1]] : [P[0], P[1] + shift];
        const c = v === 'x' ? 'x' : 'y';
        return {calc: false,
          prompt: `Let $T$ be the move "reflect in the line $${c} = ${a}$, then reflect in the line $${c} = ${b}$". The point $${P2(P)}$ has $T$ applied to it $${n}$ times. Where does it end up?`,
          answer: {type: 'point', value: Q},
          hint: 'Find what one application of $T$ does to a general point.',
          solution: [`Reflection in $${c} = k$ sends $${c} \\to 2k - ${c}$, so $T$ sends $${c} \\to ${2 * a} - ${c} \\to ${2 * b} - (${2 * a} - ${c}) = ${c} + ${2 * (b - a)}$.`,
            `So $T$ is a translation by $${2 * (b - a)}$, twice the gap between the mirrors; $${n}$ times moves the point $${shift}$.`, `The point ends at $${P2(Q)}$.`]};
      }
    },
    {
      // Shortest path via a line, by reflection
      id: 'g-river', level: 2,
      make(r) {
        const [p, q, h] = r.pick(TRIPLES);
        const a2 = r.int(1, q - 1), b2 = q - a2;
        const a1 = r.int(-5, 5), b1 = a1 + (r.chance(0.5) ? p : -p);
        const swap = r.chance(0.35);   // mirror is the y-axis instead
        const A = swap ? [a2, a1] : [a1, a2], B = swap ? [b2, b1] : [b1, b2];
        const story = r.pick([['A walker', 'touch'], ['A horse', 'drink from the river along'], ['A runner', 'touch the wall along'], ['A bird', 'swoop down to']]);
        const axis = swap ? 'the $y$-axis' : 'the $x$-axis';
        const Bp = swap ? [-B[0], B[1]] : [B[0], -B[1]];
        return {calc: false,
          prompt: `${story[0]} at $A${P2(A)}$ must ${story[1]} ${axis} and then go to $B${P2(B)}$. How long is the shortest possible route?`,
          answer: {type: 'number', value: h},
          hint: `Reflect $B$ in ${axis}. Every route has the same length as a route to the image.`,
          solution: [`Reflect $B$ to $B'${P2(Bp)}$. For every point $P$ on ${axis}, $PB = PB'$.`,
            `So the route is at least $AB' = \\sqrt{${p}^2 + ${q}^2} = ${h}$, achieved when $P$ is where $AB'$ crosses ${axis}.`]};
      }
    },
    {
      // A → y-axis → x-axis → B, by two reflections
      id: 'g-two-walls', level: 3,
      make(r) {
        let A, B, T;
        for (let i = 0; i < 80; i++) {
          T = r.pick(TRIPLES);
          const a1 = r.int(1, T[0] - 1), a2 = r.int(1, T[1] - 1);
          A = [a1, a2]; B = [T[0] - a1, T[1] - a2];
          if (a2 * B[0] > B[1] * a1) break;
          A = null;
        }
        if (!A) { T = [8, 6, 10]; A = [2, 4]; B = [6, 2]; }
        const who = r.pick(['A bee', 'A drone', 'A ball', 'A messenger']);
        return {calc: false,
          prompt: `${who} travels in straight lines from $A${P2(A)}$ to a point on the $y$-axis, then to a point on the $x$-axis, then to $B${P2(B)}$. What is the shortest possible total distance?`,
          answer: {type: 'number', value: T[2]},
          hint: 'Reflect $A$ in the $y$-axis and $B$ in the $x$-axis, and join the images.',
          solution: [`Reflect $A$ in the $y$-axis to $A'(${-A[0]}, ${A[1]})$ and $B$ in the $x$-axis to $B'(${B[0]}, ${-B[1]})$.`,
            'The first leg is as long as the matching leg from $A\'$ and the last as long as the matching leg to $B\'$, so the route is at least $A\'B\'$.',
            `$A'B' = \\sqrt{${T[0]}^2 + ${T[1]}^2} = ${T[2]}$, and the line $A'B'$ crosses the $y$-axis above the origin and then the $x$-axis to the right of it, so this is achieved.`]};
      }
    },
    {
      // Billiards at 45°
      id: 'g-billiard', level: 3,
      make(r) {
        let m = 6, n = 4;
        for (let k = 0; k < 60; k++) {
          const a = r.int(2, 12), c = r.int(2, 10);
          if (a !== c && lcm(a, c) <= 60) { m = a; n = c; break; }
        }
        const L = lcm(m, n), b = billiard(m, n);
        const ask = r.pick(['bounce', 'length', 'corner']);
        const fig = {view: [-0.6, m + 0.6, -0.6, n + 0.6], equal: true, items: [{poly: [[0, 0], [m, 0], [m, n], [0, n]], color: 'green'}, {point: [0, 0], color: 'yellow'},
          lbl([m / 2, 0], `$${m}$`, 's'), lbl([0, n / 2], `$${n}$`, 'w')]};
        const intro = `A ball is hit from the corner $(0, 0)$ of ${m === 8 || m === 11 ? 'an' : 'a'} $${m} \\times ${n}$ table, with corners $(0, 0)$, $(${m}, 0)$, $(${m}, ${n})$, $(0, ${n})$, at $45^\\circ$ to the sides. It bounces off the cushions until it first reaches a corner.`;
        const s1 = `Unfold the table: the ball travels along $y = x$ and first reaches a grid corner at $(${L}, ${L})$, since $\\text{lcm}(${m}, ${n}) = ${L}$.`;
        if (ask === 'bounce') return {calc: false, prompt: `${intro} How many times does it bounce?`, figure: fig,
          answer: {type: 'number', value: b.bounces}, hint: 'Reflect the table, not the ball. Count the grid lines the straight path crosses.',
          solution: [s1, `It crosses $\\frac{${L}}{${m}} - 1 = ${L / m - 1}$ vertical and $\\frac{${L}}{${n}} - 1 = ${L / n - 1}$ horizontal lines: $${b.bounces}$ bounces.`]};
        if (ask === 'length') {
          const len = root(2 * L * L);
          return {calc: false, prompt: `${intro} How far does it travel?`, figure: fig,
            answer: {type: 'expr', value: len.plain, vars: []}, hint: 'Unfolded, the path is a straight diagonal line. Where does it end?',
            solution: [s1, `Its length is the diagonal of a square of side $${L}$: $${L}\\sqrt{2}$.`]};
        }
        return {calc: false, prompt: `${intro} At which corner does it stop?`, figure: fig,
          answer: {type: 'point', value: b.end},
          hint: 'Unfold, find where the straight path first hits a corner, then fold back: an even number of widths returns to the left side.',
          solution: [s1, `$${L} = ${L / m} \\times ${m}$: ${(L / m) % 2 ? 'an odd number of widths, so the right side' : 'an even number of widths, so the left side'}. $${L} = ${L / n} \\times ${n}$: ${(L / n) % 2 ? 'an odd number of heights, so the top' : 'an even number of heights, so the bottom'}.`,
            `It stops at $${P2(b.end)}$.`]};
      }
    },
    {
      // Rotating to find an angle: equilateral (60°) or square (90°)
      id: 'g-rot-angle', level: 3,
      make(r) {
        const sq = r.chance(0.4);
        if (sq) {
          const k = r.int(1, 6), ask = r.pick(['angle', 'side']);
          const a = k, b = 2 * k, c = 3 * k;
          return {calc: false,
            prompt: `$P$ is a point inside square $ABCD$ with $PA = ${a}$, $PB = ${b}$ and $PC = ${c}$. Find ${ask === 'angle' ? '$\\angle APB$ in degrees' : '$AB^2$, the area of the square'}.`,
            answer: ask === 'angle' ? {type: 'number', value: 135} : {type: 'expr', value: `${5 * k * k} + ${2 * k * k}sqrt(2)`, vars: []},
            hint: 'Rotate triangle $BPC$ through $90^\\circ$ about $B$ so that $C$ lands on $A$.',
            solution: [`The rotation sends $P$ to $P'$ with $BP' = ${b}$, $AP' = ${c}$, and $\\angle PBP' = 90^\\circ$, so $PP'^2 = ${2 * b * b}$ and $\\angle BPP' = 45^\\circ$.`,
              `$${a * a} + ${2 * b * b} = ${c * c}$, so $\\angle APP' = 90^\\circ$ and $\\angle APB = 135^\\circ$.`,
              ...(ask === 'side' ? [`Cosine rule: $AB^2 = ${a * a} + ${b * b} - 2 \\times ${a} \\times ${b} \\cos 135^\\circ = ${5 * k * k} + ${2 * k * k}\\sqrt{2}$.`] : [])]};
        }
        const [p, q, h] = r.pick(TRIPLES.filter(t => t[0] < t[1]));
        const k = r.pick([1, 1, 2]);
        const a = p * k, b = q * k, c = h * k;
        const ask = r.pick(['angle', 'side']);
        const [PA, PB] = r.chance(0.5) ? [a, b] : [b, a];
        return {calc: false,
          prompt: `$P$ is a point inside equilateral triangle $ABC$ with $PA = ${PA}$, $PB = ${PB}$ and $PC = ${c}$. Find ${ask === 'angle' ? '$\\angle APB$ in degrees' : '$AB^2$'}.`,
          answer: ask === 'angle' ? {type: 'number', value: 150} : {type: 'expr', value: `${a * a + b * b} + ${a * b}sqrt(3)`, vars: []},
          hint: 'Rotate triangle $BPC$ through $60^\\circ$ about $B$ so that $C$ lands on $A$.',
          solution: [`The rotation sends $P$ to $P'$ with $BP' = ${PB}$ and $AP' = ${c}$; triangle $BPP'$ is equilateral, so $PP' = ${PB}$ and $\\angle BPP' = 60^\\circ$.`,
            `Triangle $APP'$ has sides $${PA}, ${PB}, ${c}$ and $${PA}^2 + ${PB}^2 = ${c}^2$, so $\\angle APP' = 90^\\circ$ and $\\angle APB = 150^\\circ$.`,
            ...(ask === 'side' ? [`Cosine rule: $AB^2 = ${PA}^2 + ${PB}^2 - 2 \\times ${PA} \\times ${PB} \\cos 150^\\circ = ${a * a + b * b} + ${a * b}\\sqrt{3}$.`] : [])]};
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'Moves that keep lengths',
        layout: 'split',
        figure: grid([-5.5, 5.5, -4.5, 5.5]),
        beats: [
          {say: 'Reflections, rotations and translations move a shape without stretching it. Every length, angle and area stays the same.',
            do: [{title: 'Reflections, rotations & shortest paths'}, {draw: [{poly: TRI, color: 'blue', fill: true}, {poly: TRI, id: 'img', color: 'pink', fill: true}]}]},
          {say: 'Reflect the triangle in the y axis. Each point keeps its height and jumps to the same distance on the other side.',
            do: [{animate: {id: 'img', to: {poly: TRI.map(([x, y]) => [-x, y])}, dur: 1.8}, at: 0.3}, {math: '(x, y) \\to (-x, y)', id: 'm1'}]},
          {say: 'In the x axis, it is the y coordinate that changes sign.',
            do: [{animate: {id: 'img', to: {poly: TRI.map(([x, y]) => [x, -y])}, dur: 1.8}, at: 0.3}, {math: '(x, y) \\to (x, -y)', id: 'm2'}]},
          {say: 'A translation slides every point by the same vector. Here, three left and one down.',
            do: [{animate: {id: 'img', to: {poly: TRI.map(([x, y]) => [x - 3, y - 1])}, dur: 1.6}, at: 0.3}, {draw: {vector: [[4, 1], [1, 0]], color: 'orange'}},
              {math: '(x, y) \\to (x + p, y + q)', id: 'm3'}]}
        ]
      },
      {
        chapter: 'Diagonal mirrors',
        layout: 'split',
        figure: grid([-6.5, 6.5, -6.5, 6.5]),
        beats: [
          {say: 'Now a diagonal mirror, the line y equals x. Reflect the point five, two.',
            do: [{title: 'Diagonal mirrors'}, {draw: [{line: [[0, 0], [1, 1]], color: 'muted', label: '$y = x$', labelAt: 0.9}, dot([5, 2], '$P$', 'e'), {point: [5, 2], id: 'q', color: 'pink'}]}]},
          {say: 'It lands on two, five. Reflection in y equals x simply swaps the coordinates.',
            do: [{animate: {id: 'q', to: {point: [2, 5]}, dur: 1.5}, at: 0.2}, {draw: {seg: [[5, 2], [2, 5]], color: 'pink', dashed: true}}, {math: '(x, y) \\to (y, x)', id: 'r1'}, {box: 'r1'}]},
          {say: 'The mirror is the perpendicular bisector of the point and its image. That fact will power every shortest path problem.',
            do: [{draw: {point: [3.5, 3.5], color: 'white'}}, {text: 'The mirror bisects $PP\'$ at right angles.'}]},
          {say: 'For the other diagonal, y equals minus x, swap the coordinates and change both signs.',
            do: [{draw: [{line: [[0, 0], [1, -1]], color: 'muted', label: '$y = -x$', labelAt: 0.85}, dot([-2, -5], '$P\'\'$', 'w', 'green')]}, {math: '(x, y) \\to (-y, -x)', id: 'r2'}]},
          {say: 'For a shifted mirror like y equals x plus one, slide down by one, swap, then slide back up.',
            do: [{math: 'y = x + 1: \\; (x, y) \\to (y - 1, x + 1)', id: 'r3'}]}
        ]
      },
      {
        chapter: 'Rotations',
        layout: 'split',
        figure: grid([-5.5, 5.5, -2.5, 5.5]),
        beats: [
          {say: 'Rotate the point four, one a quarter turn anticlockwise about the origin.',
            do: [{title: 'Rotations'}, {draw: [{point: [0, 0], color: 'white'}, dot([4, 1], '$P$', 'e'), {seg: [[0, 0], [4, 1]], id: 'arm', color: 'orange'}, {point: [4, 1], id: 'rp', color: 'pink'}]}]},
          {say: 'The arm swings round through ninety degrees and lands on minus one, four.',
            do: [{animate: {id: 'arm', to: {seg: [[0, 0], rot([4, 1], [0, 0], 30)]}, dur: 0.7}, at: 0.2}, {animate: {id: 'rp', to: {point: rot([4, 1], [0, 0], 30)}, dur: 0.7}, at: 0.2},
              {animate: {id: 'arm', to: {seg: [[0, 0], rot([4, 1], [0, 0], 60)]}, dur: 0.7}, at: 0.9}, {animate: {id: 'rp', to: {point: rot([4, 1], [0, 0], 60)}, dur: 0.7}, at: 0.9},
              {animate: {id: 'arm', to: {seg: [[0, 0], [-1, 4]]}, dur: 0.7}, at: 1.6}, {animate: {id: 'rp', to: {point: [-1, 4]}, dur: 0.7}, at: 1.6},
              {draw: {arc: [[0, 0], 4.123, 14, 104], color: 'muted', dashed: true}, at: 1.6}]},
          {say: 'So an anticlockwise quarter turn sends x, y to minus y, x. Clockwise sends it to y, minus x. A half turn changes both signs.',
            do: [{math: '\\circlearrowleft: (-y, x), \\quad \\circlearrowright: (y, -x)', id: 't1'}, {math: '180^\\circ: (-x, -y)', id: 't2'}]},
          {say: 'To turn about another centre, work relative to it. Rotate five, four about two, one: subtract the centre to get three, three.',
            do: [{clear: 'all'}, {draw: [dot([2, 1], '$C$', 's', 'white'), dot([5, 4], '$P$', 'e'), {seg: [[2, 1], [5, 4]], color: 'orange'}]},
              {math: 'P - C = (3, 3)', id: 't3'}]},
          {say: 'Turn three, three to minus three, three, then add the centre back. The image is minus one, four.',
            do: [{draw: [{seg: [[2, 1], [-1, 4]], color: 'pink'}, dot([-1, 4], '$P\'$', 'w', 'pink'), {angle: [[5, 4], [2, 1], [-1, 4]], right: true, color: 'muted'}]},
              {math: '(-3, 3) + (2, 1) = (-1, 4)', id: 't4'}, {box: 't4'}]}
        ]
      },
      {
        chapter: 'Two mirrors make one move',
        layout: 'split',
        figure: grid([-2.5, 8.5, -2.5, 5.5]),
        beats: [
          {say: 'Reflect in the line x equals one, then in x equals four. The point minus one, two goes to three, two, then to five, two.',
            do: [{title: 'Composing moves'}, {draw: [{line: [[1, 0], [1, 1]], color: 'muted'}, {line: [[4, 0], [4, 1]], color: 'muted'},
              dot([-1, 2], '$P$', 'n'), dot([3, 2], '', 'n', 'pink'), dot([5, 2], '$P\'$', 'n', 'green'), {vector: [[-1, 2], [5, 2]], color: 'orange'}]}]},
          {say: 'Whatever the starting point, the pair adds six to x. Two parallel mirrors make a translation by twice the gap between them.',
            do: [{math: 'x \\to 2 - x \\to 8 - (2 - x) = x + 6', id: 'c1'}, {box: 'c1'}]},
          {say: 'Two mirrors that cross at an angle theta make a rotation about the crossing point, through two theta.',
            do: [{math: '\\text{crossing at } \\theta \\;\\Rightarrow\\; \\text{rotation by } 2\\theta', id: 'c2'}]},
          {say: 'For example, the x axis and the line y equals x cross at forty five degrees. Reflecting in one then the other is a quarter turn.',
            do: [{math: '(x, y) \\to (x, -y) \\to (-y, x)', id: 'c3'}, {text: 'Order matters: swap the mirrors and the turn goes the other way.'}]}
        ]
      },
      {
        chapter: 'Shortest paths by reflection',
        layout: 'split',
        figure: grid([-1.5, 9.5, -4.5, 4.5]),
        beats: [
          {say: 'A walker at A must touch the river, the x axis, and then reach B. Where should she touch it?',
            do: [{title: 'The river problem'}, {draw: [{seg: [[-1.5, 0], [9.5, 0]], color: 'blue'}, dot(RIVER.A, '$A$', 'w'), dot(RIVER.B, '$B$', 'e'),
              {seg: [RIVER.A, RIVER.P0, RIVER.B], id: 'path', color: 'pink'}, {point: RIVER.P0, id: 'pp', color: 'white'}]}]},
          {say: 'Reflect B in the river to B dash. For any point P on the river, P B equals P B dash.',
            do: [{draw: [dot(RIVER.B2, '$B\'$', 'e', 'green'), {seg: [RIVER.P0, RIVER.B2], id: 'ghost', color: 'green', dashed: true}]},
              {math: 'PB = PB\'', id: 'v1'}]},
          {say: 'So the walk has the same length as the broken line from A to B dash. Slide P along, and the broken line straightens.',
            do: [{animate: {id: 'path', to: {seg: [RIVER.A, RIVER.P1, RIVER.B]}, dur: 2}, at: 0.4}, {animate: {id: 'ghost', to: {seg: [RIVER.P1, RIVER.B2]}, dur: 2}, at: 0.4},
              {animate: {id: 'pp', to: {point: RIVER.P1}, dur: 2}, at: 0.4}, {math: 'AP + PB = AP + PB\' \\ge AB\'', id: 'v2'}]},
          {say: 'The shortest walk is the straight line from A to B dash: across eight and down six, so ten.',
            do: [{math: 'AB\' = \\sqrt{8^2 + 6^2} = 10', id: 'v3'}, {box: 'v3'}]},
          {say: 'Your turn. A is one, two, and B is five, one. Find the shortest path from A to the x axis and on to B.',
            do: [{try: '$A(1, 2)$, $B(5, 1)$, touch the $x$-axis. Shortest path?', seconds: 8}]},
          {say: 'Reflect B to five, minus one. The distance from A is across four and down three, which is five.',
            do: [{answer: '$\\sqrt{4^2 + 3^2} = 5$'}]}
        ]
      },
      {
        chapter: 'Billiards',
        layout: 'split',
        figure: {view: [-0.8, 6.8, -1, 5], equal: true},
        beats: [
          {say: 'A ball leaves the corner of a six by four table at forty five degrees. How many times does it bounce before it reaches a corner?',
            do: [{title: 'Billiards'}, {draw: [{poly: [[0, 0], [6, 0], [6, 4], [0, 4]], color: 'green'}, {point: [0, 0], color: 'yellow'}, lbl([3, 0], '$6$', 's'), lbl([0, 2], '$4$', 'w')]}]},
          {say: 'Follow it: up to the top cushion, off the right side, down to the bottom, and into the top left corner. Three bounces.',
            do: [{draw: {seg: BT.pts, color: 'pink', arrow: true}}, {math: '\\text{bounces} = 3', id: 'b1'}]},
          {say: 'The smart way: reflect the table instead of the ball. In a grid of reflected tables, the ball goes in a straight line along y equals x.',
            do: [{text: 'Unfold: the path becomes the line $y = x$.'}]},
          {say: 'It first meets a corner at twelve, twelve, because twelve is the lowest common multiple of six and four. It crosses one vertical line and two horizontal ones.',
            do: [{math: '\\tfrac{12}{6} + \\tfrac{12}{4} - 2 = 3', id: 'b2'}, {box: 'b2'}]}
        ]
      },
      {
        chapter: 'Rotate to find an angle',
        layout: 'split',
        figure: {view: [-1.9, 5.6, -0.9, 4.9], equal: true},
        beats: [
          {say: 'Point P is inside an equilateral triangle, with distances three, four and five to the corners. Find angle A P B.',
            do: [{title: 'The 3, 4, 5 point'}, {draw: EQ_FIG.items}]},
          {say: 'Rotate triangle B P C through sixty degrees about B. Since B C equals B A, the corner C lands exactly on A.',
            do: [{draw: {poly: [EQ.B, EQ.P, EQ.C], id: 'rt', color: 'pink', fill: true}},
              {animate: {id: 'rt', to: {poly: [EQ.B, rot(EQ.P, EQ.B, 30), rot(EQ.C, EQ.B, 30)]}, dur: 1}, at: 1.2},
              {animate: {id: 'rt', to: {poly: [EQ.B, EQ.Q, EQ.A]}, dur: 1}, at: 2.2}]},
          {say: 'Call the new position of P, P dash. Then B P dash is four and A P dash is five. Angle P B P dash is sixty degrees, so triangle B P P dash is equilateral.',
            do: [{draw: [pt("P'", EQ.Q, 'w', 'pink'), {seg: [EQ.P, EQ.Q], color: 'orange'}]}, {math: 'PP\' = 4, \\quad \\angle BPP\' = 60^\\circ', id: 'e1'}]},
          {say: 'Now triangle A P P dash has sides three, four and five. It is right angled at P.',
            do: [{math: '3^2 + 4^2 = 5^2 \\Rightarrow \\angle APP\' = 90^\\circ', id: 'e2'}]},
          {say: 'Add the two angles at P. Angle A P B is ninety plus sixty, which is one hundred and fifty degrees.',
            do: [{math: '\\angle APB = 90^\\circ + 60^\\circ = 150^\\circ', id: 'e3'}, {box: 'e3'}]}
        ]
      },
      {
        chapter: 'Traps and recap',
        layout: 'board',
        beats: [
          {say: 'Three traps. Anticlockwise is minus y, x, not y, minus x. Turning about a point other than the origin needs the shift first. And the order of two moves matters.',
            do: [{title: 'Traps'}, {list: ['$\\circlearrowleft$: $(x, y) \\to (-y, x)$', 'About $C$: subtract $C$, turn, add $C$', 'Order matters']}]},
          {say: 'To recap. Reflect to straighten a broken path, and unfold a table to straighten a bouncing ball.',
            do: [{clear: 'board'}, {title: 'Recap'}, {list: ['$AP + PB \\ge AB\'$', 'Billiards: $\\frac{L}{m} + \\frac{L}{n} - 2$ bounces']}]},
          {say: 'Two mirrors make a translation or a rotation, and rotating part of a figure can reveal a hidden right angle. Now try the practice questions.',
            do: [{list: ['Mirrors: translate $2d$ or rotate $2\\theta$', 'Rotate by $60^\\circ$ in an equilateral triangle']}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
