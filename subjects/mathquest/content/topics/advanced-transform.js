// Negative enlargements and oblique reflections (0580 E7.1, 0607 E8.1): enlargement with a negative or
// fractional scale factor from any centre, reflection in y = x, y = -x, x = m and y = m, lengths and areas
// under enlargement, and finding the centre or mirror line from an object and its image. Positive enlargements
// and basic reflections/rotations/translations are in `enlarge` and `transform`; vectors are in `vector-methods`.
import {tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const pt = (x, y) => `(${tex.num(x)}, ${tex.num(y)})`;
const vec = (x, y) => `\\binom{${tex.num(x)}}{${tex.num(y)}}`;
const kt = k => (k === -0.5 ? '-\\frac{1}{2}' : tex.num(k));
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** Axes-and-grid figure with equal scales. */
const ax = (x0, x1, y0, y1, items = []) => ({view: [x0, x1, y0, y1], axes: true, grid: true, ticks: 1, equal: true, items});
const dot = (p, label, anchor = 'ne', color = 'white') => ({point: p, label: `$${label}$`, anchor, color});

/** Reflect (a, b) in a mirror line {kind: 'd1' (y = x) | 'd2' (y = -x) | 'x' (x = m) | 'y' (y = m), m}. */
function reflect([a, b], L) {
  if (L.kind === 'd1') return [b, a];
  if (L.kind === 'd2') return [-b, -a];
  if (L.kind === 'x') return [2 * L.m - a, b];
  return [a, 2 * L.m - b];
}
const lineName = L => (L.kind === 'd1' ? 'y = x' : L.kind === 'd2' ? 'y = -x' : L.kind === 'x' ? `x = ${tex.num(L.m)}` : `y = ${tex.num(L.m)}`);
/** One line of working for a reflection. */
function reflectStep([a, b], L) {
  const [c, d] = reflect([a, b], L);
  const how = L.kind === 'd1' ? 'swap the coordinates'
    : L.kind === 'd2' ? 'swap the coordinates and change both signs'
      : L.kind === 'x' ? `new $x = 2(${tex.num(L.m)}) - ${par(a)} = ${tex.num(c)}$, and $y$ stays the same`
        : `new $y = 2(${tex.num(L.m)}) - ${par(b)} = ${tex.num(d)}$, and $x$ stays the same`;
  return `In $${lineName(L)}$: ${how}, so $${pt(a, b)} \\to ${pt(c, d)}$`;
}

export default {
  id: 'advanced-transform',
  title: 'Negative enlargements and oblique reflections',
  unit: 'vectors',
  tier: 'extended',
  requires: ['enlarge', 'transform'],
  syllabus: {'0580': ['E7.1'], '0607': ['E8.1']},
  summary: 'Use negative scale factors and mirror lines at 45° to the axes.',

  learn: {
    intro: 'Map makers, animators and game designers all flip, shrink and swing shapes about a point. A negative scale factor does all three at once, and a mirror line at 45° swaps the roles of $x$ and $y$.',
    sections: [
      {
        title: 'Negative scale factors',
        body: [
          'An enlargement needs a **centre** and a **scale factor** $k$. The image of a point $P$ is found by taking the journey from the centre $C$ to $P$, multiplying it by $k$, and starting again from $C$.',
          'If $k$ is positive the image lies on the same side of the centre as $P$. If $k$ is **negative** it lies on the **opposite side**, so the whole shape turns upside down (it looks like a half turn about the centre) as well as changing size.',
          'The size depends only on the number without its sign: $k = -3$ makes every length three times as long, and $k = -\\frac{1}{2}$ makes every length half as long. Lengths are multiplied by $|k|$, areas by $k^2$.'
        ],
        formula: 'P^{\\prime} = C + k\\,(P - C)',
        tip: 'Always draw a quick sketch: the centre should sit between a point and its image whenever $k$ is negative. If it does not, check your sign.'
      },
      {
        title: 'Reflection in $y = x$ and $y = -x$',
        body: [
          'A mirror line sits exactly halfway between a point and its image, and the line joining them crosses the mirror at a right angle.',
          'The line $y = x$ runs at 45° through the origin. Reflecting in it swaps the roles of the two axes, so $(a, b)$ becomes $(b, a)$.',
          'The line $y = -x$ is the other diagonal. Reflecting in it swaps the coordinates **and** changes both signs, so $(a, b)$ becomes $(-b, -a)$.'
        ],
        formula: 'y = x:\\ (a, b) \\to (b, a) \\qquad y = -x:\\ (a, b) \\to (-b, -a)'
      },
      {
        title: 'Vertical and horizontal mirror lines',
        body: [
          'For $x = m$, count how far the point is from the line, then go the same distance to the other side. In a formula, the new $x$-coordinate is $2m - a$, and $y$ does not change. For $y = m$ the new $y$-coordinate is $2m - b$.',
          'To **describe** a transformation fully, name its type and give the extras: an enlargement needs a scale factor and a centre; a reflection needs the equation of the mirror line. Join corresponding points: the lines all meet at the centre of an enlargement.'
        ]
      }
    ],
    keyFacts: [
      {label: 'Enlargement image of P (centre C, factor k)', tex: 'P^{\\prime} = C + k\\,(P - C)'},
      {label: 'Effect of a negative scale factor', tex: 'k < 0:\\ \\text{image on the opposite side of the centre}'},
      {label: 'Lengths and areas under enlargement', tex: '\\text{length} \\times |k|, \\quad \\text{area} \\times k^2'},
      {label: 'Reflection in y = x', tex: '(a, b) \\to (b, a)'},
      {label: 'Reflection in y = -x', tex: '(a, b) \\to (-b, -a)'},
      {label: 'Reflection in x = m or y = m', tex: '(a, b) \\to (2m - a,\\, b) \\quad \\text{or} \\quad (a,\\, 2m - b)'}
    ]
  },

  examples: [
    {
      title: 'Enlarging a triangle by a negative scale factor',
      level: 1,
      question: 'Triangle $T$ has vertices $(1, 1)$, $(3, 1)$ and $(3, 2)$. Find the vertices of its image after an enlargement with scale factor $-2$ and centre $(0, 0)$.',
      steps: [
        {text: 'The centre is the origin, so each point is just the journey from the centre. Multiply both coordinates by $-2$.', tex: '(1, 1) \\to (-2, -2)'},
        {text: 'Do the same for the other two vertices. The minus sign puts each image on the opposite side of the origin from its object.', tex: '(3, 1) \\to (-6, -2) \\qquad (3, 2) \\to (-6, -4)'},
        {text: 'Check the size: the base was $2$ units long and is now $4$ units long. The scale factor is $-2$, so lengths double and the shape is upside down.'}
      ],
      answer: '$(-2, -2)$, $(-6, -2)$, $(-6, -4)$'
    },
    {
      title: 'A centre that is not the origin',
      level: 2,
      question: 'Point $P(3, 2)$ is enlarged with scale factor $-2$ about the centre $C(1, 1)$. Find the image of $P$.',
      steps: [
        {text: 'Find the journey from the centre to the point. The centre is not the origin, so we must subtract it first.', tex: 'P - C = \\binom{3 - 1}{2 - 1} = \\binom{2}{1}'},
        {text: 'Multiply the journey by the scale factor. The minus sign sends us the opposite way.', tex: '-2\\binom{2}{1} = \\binom{-4}{-2}'},
        {text: 'This journey starts at the centre, not the origin, so add the centre back on.', tex: 'P^{\\prime} = (1, 1) + (-4, -2) = (-3, -1)'},
        {text: 'Sense check: the centre $(1, 1)$ lies between $P$ and $P^{\\prime}$, and $P^{\\prime}$ is twice as far from it as $P$ is.'}
      ],
      answer: '$P^{\\prime} = (-3, -1)$'
    },
    {
      title: 'Describing the transformation',
      level: 3,
      question: 'Line $PQ$ has $P(5, 4)$ and $Q(5, 2)$. A single transformation maps it onto $P^{\\prime}Q^{\\prime}$, with $P^{\\prime}(-1, -2)$ and $Q^{\\prime}(-1, 2)$. Describe the transformation fully.',
      steps: [
        {text: 'Compare lengths first. $PQ = 2$ and $P^{\\prime}Q^{\\prime} = 4$, so lengths are doubled: the size of the scale factor is $2$.', tex: '|k| = 4 \\div 2 = 2'},
        {text: '$PQ$ points downwards but $P^{\\prime}Q^{\\prime}$ points upwards. The direction has reversed, so the scale factor is negative.', tex: 'k = -2'},
        {text: 'Join each point to its image. The lines $PP^{\\prime}$ and $QQ^{\\prime}$ meet at the centre of enlargement.', tex: 'PP^{\\prime}: y = x - 1 \\qquad QQ^{\\prime}: y = 2'},
        {text: 'They cross where $x - 1 = 2$, so $x = 3$ and the centre is $(3, 2)$.'},
        {text: 'Check: $P - C = (2, 2)$. Times $-2$ gives $(-4, -4)$, and adding $C$ gives $(-1, -2) = P^{\\prime}$. It works.'}
      ],
      answer: 'An enlargement with scale factor $-2$ and centre $(3, 2)$.'
    }
  ],

  mistakes: [
    {
      wrong: 'Enlarge $P(3, 2)$ by scale factor $-2$ about $C(1, 1)$: $(3, 2) \\times (-2) = (-6, -4)$.',
      right: 'Subtract the centre, multiply, then add the centre back: $(2, 1) \\times (-2) = (-4, -2)$, so $P^{\\prime} = (-3, -1)$.',
      why: 'Multiplying the coordinates only works when the centre is the origin. The centre must lie on the straight line joining $P$ and its image, but $(1, 1)$ is not on the line through $(3, 2)$ and $(-6, -4)$.'
    },
    {
      wrong: 'Reflect $(4, 1)$ in $y = -x$: change both signs to get $(-4, -1)$.',
      right: 'Swap **and** change both signs: $(4, 1) \\to (-1, -4)$.',
      why: 'The midpoint of $(4, 1)$ and $(-4, -1)$ is $(0, 0)$, which is on the line but the join has gradient $\\frac{1}{4}$, not $1$, so it is not perpendicular to $y = -x$. That is a half turn, not a reflection.'
    },
    {
      wrong: 'Reflect $(5, 3)$ in the line $x = 2$: $(-5, 3)$.',
      right: 'The point is $3$ to the right of the mirror, so the image is $3$ to the left: $(-1, 3)$, from $2(2) - 5 = -1$.',
      why: '$(-5, 3)$ is the reflection in the $y$-axis ($x = 0$). The mirror line is at $x = 2$, so distances are measured from $2$, not from $0$.'
    }
  ],

  questions: [
    {id: 'q1', level: 1, calc: false,
      prompt: 'Point $A(3, -2)$ is enlarged with scale factor $-2$ and centre the origin. Write down the coordinates of the image of $A$.',
      answer: {type: 'point', value: [-6, 4]},
      hint: 'The centre is the origin, so multiply both coordinates by the scale factor.',
      solution: ['$(3, -2) \\times (-2) = (3 \\times (-2),\\ -2 \\times (-2))$', 'The image is $(-6, 4)$.']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'Reflect the point $(-2, 5)$ in the line $y = x$. Write down the coordinates of the image.',
      answer: {type: 'point', value: [5, -2]},
      hint: 'Reflection in $y = x$ swaps the roles of $x$ and $y$.',
      solution: ['In $y = x$ the coordinates swap: $(a, b) \\to (b, a)$.', 'The image is $(5, -2)$.']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'The point $(4, 1)$ is reflected in the line $y = -x$. What is the image?',
      answer: {type: 'mcq', choices: ['$(-1, -4)$', '$(1, 4)$', '$(-4, -1)$', '$(-4, 1)$'], correct: 0,
        why: {1: 'That only swaps the coordinates, which is reflection in $y = x$.',
          2: 'That only changes both signs and does not swap. It is a half turn about the origin.',
          3: 'That is the reflection in the $y$-axis.'}},
      hint: 'For $y = -x$ you do two things to $(a, b)$: swap, and change signs.',
      solution: ['Swap the coordinates: $(1, 4)$.', 'Change both signs: $(-1, -4)$.']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'Point $B(6, -4)$ is enlarged with scale factor $-\\frac{1}{2}$ and centre the origin. Write down the coordinates of the image of $B$.',
      answer: {type: 'point', value: [-3, 2]},
      hint: 'Multiply each coordinate by $-\\frac{1}{2}$: half the size, on the opposite side.',
      solution: ['$6 \\times (-\\frac{1}{2}) = -3$ and $-4 \\times (-\\frac{1}{2}) = 2$.', 'The image is $(-3, 2)$.']},
    {id: 'q5', level: 1, calc: false,
      prompt: 'Triangle $ABC$ is enlarged with scale factor $-3$. The side $AB$ is $4$ cm long. How long is $A^{\\prime}B^{\\prime}$ on the image?',
      answer: {type: 'number', value: 12, unit: 'cm'},
      hint: 'The minus sign only changes the direction. What does the $3$ do to lengths?',
      solution: ['Lengths are multiplied by $|k| = 3$.', '$A^{\\prime}B^{\\prime} = 4 \\times 3 = 12$ cm.']},
    {id: 'q6', level: 2, calc: false,
      prompt: 'Point $P(5, 3)$ is enlarged with scale factor $-2$ about the centre $C(1, 1)$. Find the coordinates of the image of $P$.',
      figure: ax(-9, 7, -5, 5, [dot([1, 1], 'C', 'se'), dot([5, 3], 'P', 'ne')]),
      answer: {type: 'point', value: [-7, -3]},
      hint: 'Find the journey from $C$ to $P$ first, multiply it by $-2$, then start again from $C$.',
      solution: ['$P - C = (5 - 1,\\ 3 - 1) = (4, 2)$', '$-2 \\times (4, 2) = (-8, -4)$', '$P^{\\prime} = (1, 1) + (-8, -4) = (-7, -3)$']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'Reflect the point $(2, 6)$ in the line $x = 4$. Write down the coordinates of the image.',
      answer: {type: 'point', value: [6, 6]},
      hint: 'How far is the point from the mirror line? Go the same distance the other way.',
      solution: ['$2$ is $2$ to the left of $x = 4$, so the image is $2$ to the right: $x = 6$.', '$y$ does not change. The image is $(6, 6)$.']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'Reflect the point $(3, -5)$ in the line $y = -2$. Write down the coordinates of the image.',
      answer: {type: 'point', value: [3, 1]},
      hint: 'Horizontal mirror, so $x$ stays the same. Measure the vertical distance to the line.',
      solution: ['$-5$ is $3$ below $y = -2$, so the image is $3$ above it: $y = -2 + 3 = 1$.', 'Check: $2(-2) - (-5) = 1$. The image is $(3, 1)$.']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'A reflection maps $(1, 4)$ onto $(-4, -1)$. Which of these is the equation of the mirror line?',
      figure: ax(-6, 6, -6, 6, [dot([1, 4], '(1, 4)', 'ne'), dot([-4, -1], '(-4, -1)', 'sw')]),
      answer: {type: 'mcq', choices: ['$y = -x$', '$y = x$', '$x = 0$', '$y = 0$'], correct: 0,
        why: {1: 'Reflecting $(1, 4)$ in $y = x$ gives $(4, 1)$, not $(-4, -1)$.',
          2: 'Reflection in the $y$-axis would give $(-1, 4)$.',
          3: 'Reflection in the $x$-axis would give $(1, -4)$.'}},
      hint: 'Find the midpoint of the two points: the mirror line must pass through it.',
      solution: ['Midpoint $= (\\frac{1 + (-4)}{2}, \\frac{4 + (-1)}{2}) = (-1.5, 1.5)$.', 'This is on $y = -x$, and the join has gradient $1$, perpendicular to $y = -x$.', 'The mirror line is $y = -x$.']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'A shape of area $5$ cm² is enlarged with scale factor $-3$. Find the area of the image.',
      answer: {type: 'number', value: 45, unit: 'cm²'},
      hint: 'Areas are multiplied by the square of the scale factor. What is $(-3)^2$?',
      solution: ['Area scale factor $= k^2 = (-3)^2 = 9$.', 'Image area $= 5 \\times 9 = 45$ cm².']},
    {id: 'q11', level: 2, calc: false,
      prompt: 'Point $Q(-2, 6)$ is enlarged with scale factor $-\\frac{1}{2}$ about the centre $(2, 0)$. Find the coordinates of the image of $Q$.',
      answer: {type: 'point', value: [4, -3]},
      hint: 'Journey from the centre to $Q$, times $-\\frac{1}{2}$, then add the centre.',
      solution: ['$Q - C = (-2 - 2,\\ 6 - 0) = (-4, 6)$', '$-\\frac{1}{2} \\times (-4, 6) = (2, -3)$', '$Q^{\\prime} = (2, 0) + (2, -3) = (4, -3)$']},
    {id: 'q12', level: 3, calc: false,
      prompt: 'An enlargement with scale factor $-2$ maps $P(5, 4)$ onto $P^{\\prime}(-1, -2)$. Find the coordinates of the centre of enlargement.',
      figure: ax(-3, 7, -4, 6, [dot([5, 4], 'P', 'ne'), dot([-1, -2], "P'", 'sw')]),
      answer: {type: 'point', value: [3, 2]},
      hint: 'Call the centre $(x, y)$. The journey from the centre to $P^{\\prime}$ is $-2$ times the journey from the centre to $P$. Use the $x$-coordinates first.',
      solution: ['$P^{\\prime} - C = -2(P - C)$, so for $x$: $-1 - x = -2(5 - x) = -10 + 2x$', '$9 = 3x$, so $x = 3$. For $y$: $-2 - y = -2(4 - y) = -8 + 2y$, so $y = 2$.', 'Check: $(5, 4) - (3, 2) = (2, 2)$; $-2 \\times (2, 2) = (-4, -4)$; $(3, 2) + (-4, -4) = (-1, -2)$. The centre is $(3, 2)$.']},
    {id: 'q13', level: 3, calc: false,
      prompt: 'The point $A(3, 1)$ is reflected in the line $y = x$ to give $B$. Then $B$ is reflected in the line $y = -x$ to give $C$. Find the coordinates of $C$.',
      figure: ax(-5, 5, -5, 5, [dot([3, 1], 'A', 'ne')]),
      answer: {type: 'point', value: [-3, -1]},
      hint: 'Do the two reflections one at a time. Write down $B$ before you find $C$.',
      solution: ['In $y = x$, swap: $B = (1, 3)$.', 'In $y = -x$, swap and change both signs: $C = (-3, -1)$.', 'Overall this is a half turn about the origin.']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'The point $(2, -3)$ is reflected in a mirror line to give the image $(3, -2)$. The mirror line passes through the origin and has equation $y = mx$. Find the value of $m$.',
      answer: {type: 'number', value: -1},
      hint: 'The mirror line goes through the midpoint of the point and its image. Find the midpoint, then the gradient of the line from the origin to it.',
      solution: ['Midpoint $= (\\frac{2 + 3}{2}, \\frac{-3 + (-2)}{2}) = (2.5, -2.5)$.', 'The line through the origin and $(2.5, -2.5)$ has gradient $\\frac{-2.5}{2.5} = -1$.', 'The mirror line is $y = -x$, so $m = -1$.']},
    {id: 'q15', level: 3, calc: false,
      prompt: 'Triangle $A$ has an area of $6$ cm². It is enlarged with scale factor $-2$ to give triangle $B$, and one side of $A$ is $3.5$ cm. Find the length of the matching side of $B$ in centimetres.',
      answer: {type: 'number', value: 7, unit: 'cm'},
      hint: 'You only need the size of the scale factor for a length. The area is extra information you do not need here.',
      solution: ['Lengths are multiplied by $|k| = 2$.', '$3.5 \\times 2 = 7$ cm. (The area of $B$ would be $6 \\times 4 = 24$ cm².)']},
    {id: 'q16', level: 3, calc: false,
      prompt: 'Point $P(6, 2)$ is mapped onto $P^{\\prime}(0, -4)$ by an enlargement with scale factor $-1$. Find the centre of the enlargement.',
      answer: {type: 'point', value: [3, -1]},
      hint: 'With scale factor $-1$ the image is the same distance from the centre on the other side. Where is the centre in relation to $P$ and $P^{\\prime}$?',
      solution: ['With $k = -1$ the centre is exactly halfway between $P$ and $P^{\\prime}$.', 'Midpoint $= (\\frac{6 + 0}{2}, \\frac{2 + (-4)}{2}) = (3, -1)$.']}
  ],

  generators: [
    {
      // Enlargement about the origin with a negative scale factor
      id: 'g-neg-origin', level: 1,
      make(r) {
        const k = r.pick([-1, -2, -3, -0.5]);
        const a = k === -0.5 ? 2 * r.nonzero(-4, 4) : r.nonzero(-6, 6);
        const b = k === -0.5 ? 2 * r.nonzero(-4, 4) : r.nonzero(-6, 6);
        const name = r.pick(['A', 'P', 'M', 'T']);
        const opener = r.pick([`Point $${name}${pt(a, b)}$ is enlarged`, `The point $${name}${pt(a, b)}$ is mapped by an enlargement`]);
        return {
          level: 1, calc: false,
          prompt: `${opener} with scale factor $${kt(k)}$ and centre the origin. Write down the coordinates of the image of $${name}$.`,
          answer: {type: 'point', value: [k * a, k * b]},
          hint: 'The centre is the origin, so multiply both coordinates by the scale factor.',
          solution: [`Multiply each coordinate by $${kt(k)}$: $${par(a)} \\times ${kt(k) === tex.num(k) ? par(k) : '(' + kt(k) + ')'} = ${tex.num(k * a)}$ and $${par(b)} \\times ${kt(k) === tex.num(k) ? par(k) : '(' + kt(k) + ')'} = ${tex.num(k * b)}$.`, `The image is $${pt(k * a, k * b)}$.`]
        };
      }
    },
    {
      // Reflection of a point in y = x or y = -x
      id: 'g-diag', level: 1,
      make(r) {
        const neg = r.chance(0.5);
        let a = r.nonzero(-7, 7), b = r.nonzero(-7, 7);
        while (Math.abs(a) === Math.abs(b)) b = r.nonzero(-7, 7);
        const line = neg ? 'y = -x' : 'y = x';
        const ans = neg ? [-b, -a] : [b, a];
        return {
          level: 1, calc: false,
          prompt: r.pick([`Reflect the point $${pt(a, b)}$ in the line $${line}$. Write down the coordinates of the image.`, `The point $${pt(a, b)}$ is reflected in the line $${line}$. What are the coordinates of its image?`]),
          answer: {type: 'point', value: ans},
          hint: neg ? 'Reflection in $y = -x$ swaps the coordinates and changes both signs.' : 'Reflection in $y = x$ swaps the roles of $x$ and $y$.',
          solution: neg
            ? [`Swap the coordinates: $${pt(b, a)}$.`, `Change both signs: $${pt(-b, -a)}$.`]
            : [`In $y = x$ the coordinates swap: $(a, b) \\to (b, a)$.`, `The image is $${pt(b, a)}$.`]
        };
      }
    },
    {
      // Enlargement about any centre, negative or negative fractional factor
      id: 'g-neg-centre', level: 2,
      make(r) {
        const k = r.pick([-1, -2, -2, -3, -0.5]);
        const cx = r.int(-3, 3), cy = r.int(-3, 3);
        const half = k === -0.5;
        const dx = half ? 2 * r.nonzero(-3, 3) : r.nonzero(-4, 4);
        const dy = half ? 2 * r.nonzero(-3, 3) : r.nonzero(-4, 4);
        const px = cx + dx, py = cy + dy;
        const qx = k * dx, qy = k * dy;
        const ans = [cx + qx, cy + qy];
        return {
          level: 2, calc: false,
          prompt: r.pick([
            `Point $P${pt(px, py)}$ is enlarged with scale factor $${kt(k)}$ about the centre $C${pt(cx, cy)}$. Find the coordinates of the image of $P$.`,
            `An enlargement has centre $${pt(cx, cy)}$ and scale factor $${kt(k)}$. Find the image of the point $${pt(px, py)}$.`]),
          answer: {type: 'point', value: ans},
          hint: 'Find the journey from the centre to the point, multiply it by the scale factor, then add the centre back.',
          solution: [`Journey from the centre: $${pt(px, py)} - ${pt(cx, cy)} = ${pt(dx, dy)}$.`, `Multiply by $${kt(k)}$: $${pt(qx, qy)}$.`, `Add the centre: $${pt(cx, cy)} + ${pt(qx, qy)} = ${pt(ans[0], ans[1])}$.`]
        };
      }
    },
    {
      // Reflection in a vertical or horizontal mirror line
      id: 'g-axis-parallel', level: 2,
      make(r) {
        const m = r.int(-4, 4);
        const vertical = r.chance(0.5);
        const a = r.nonzero(-7, 7), b = r.nonzero(-7, 7);
        const along = vertical ? a : b;
        const x = along === m ? along + 2 : along;
        const P = vertical ? [x, b] : [a, x];
        const L = {kind: vertical ? 'x' : 'y', m};
        const Q = reflect(P, L);
        const dist = Math.abs(x - m);
        return {
          level: 2, calc: false,
          prompt: `Reflect the point $${pt(P[0], P[1])}$ in the line $${lineName(L)}$. Write down the coordinates of the image.`,
          answer: {type: 'point', value: Q},
          hint: `The point is ${dist} unit${dist === 1 ? '' : 's'} from the mirror line. The image is the same distance away on the other side.`,
          solution: [`The ${vertical ? '$x$' : '$y$'}-coordinate $${tex.num(x)}$ is ${dist} from $${tex.num(m)}$, on the ${x > m ? (vertical ? 'right' : 'upper') : (vertical ? 'left' : 'lower')} side.`,
            `The image is ${dist} on the other side: $2(${tex.num(m)}) - ${par(x)} = ${tex.num(2 * m - x)}$, and the other coordinate does not change.`,
            `The image is $${pt(Q[0], Q[1])}$.`]
        };
      }
    },
    {
      // Length and area scale factors with a negative k
      id: 'g-length-area', level: 2,
      make(r) {
        const k = r.pick([-2, -3, -4, -0.5]);
        const half = k === -0.5;
        const area = r.chance(0.5);
        const L = half ? 2 * r.int(2, 7) : r.int(2, 9);
        const A = half ? 4 * r.int(2, 8) : r.int(3, 12);
        const what = r.pick(['shape', 'triangle', 'flag']);
        if (area) {
          const fac = k * k;
          return {
            level: 2, calc: false,
            prompt: `A ${what} of area $${A}$ cm² is enlarged with scale factor $${kt(k)}$. Find the area of the image in cm².`,
            answer: {type: 'number', value: A * fac, unit: 'cm²'},
            hint: 'Areas are multiplied by the square of the scale factor. The minus sign disappears when you square.',
            solution: [`Area scale factor $= k^2 = (${kt(k)})^2 = ${tex.num(fac)}$.`, `Image area $= ${A} \\times ${tex.num(fac)} = ${tex.num(A * fac)}$ cm².`]
          };
        }
        return {
          level: 2, calc: false,
          prompt: `A ${what} has a side of length $${L}$ cm. It is enlarged with scale factor $${kt(k)}$. How long is the matching side of the image, in cm?`,
          answer: {type: 'number', value: L * Math.abs(k), unit: 'cm'},
          hint: 'The minus sign changes the direction, not the length. Multiply by the size of the scale factor.',
          solution: [`Lengths are multiplied by $|k| = ${tex.num(Math.abs(k))}$.`, `$${L} \\times ${tex.num(Math.abs(k))} = ${tex.num(L * Math.abs(k))}$ cm.`]
        };
      }
    },
    {
      // Find the centre of an enlargement from a point and its image
      id: 'g-find-centre', level: 3,
      make(r) {
        const k = r.pick([-1, -2, -2, -3]);
        const cx = r.int(-3, 3), cy = r.int(-3, 3);
        const dx = r.nonzero(-4, 4), dy = r.nonzero(-4, 4);
        const P = [cx + dx, cy + dy], Q = [cx + k * dx, cy + k * dy];
        const f = 1 - k;
        return {
          level: 3, calc: false,
          prompt: `An enlargement with scale factor $${tex.num(k)}$ maps $P${pt(P[0], P[1])}$ onto $P^{\\prime}${pt(Q[0], Q[1])}$. Find the coordinates of the centre of enlargement.`,
          answer: {type: 'point', value: [cx, cy]},
          hint: 'Call the centre $(x, y)$. The journey from the centre to $P^{\\prime}$ is $k$ times the journey from the centre to $P$. Work with the $x$-coordinates first, then the $y$-coordinates.',
          solution: [`$P^{\\prime} - C = ${tex.num(k)}(P - C)$, so $P^{\\prime} - ${par(k)}P = ${tex.num(f)}C$.`,
            `$x$: $${par(Q[0])} - ${par(k)} \\times ${par(P[0])} = ${tex.num(Q[0] - k * P[0])}$, so $${tex.num(f)}x = ${tex.num(f * cx)}$ and $x = ${tex.num(cx)}$.`,
            `$y$: $${par(Q[1])} - ${par(k)} \\times ${par(P[1])} = ${tex.num(Q[1] - k * P[1])}$, so $${tex.num(f)}y = ${tex.num(f * cy)}$ and $y = ${tex.num(cy)}$.`,
            `The centre is $${pt(cx, cy)}$.`]
        };
      }
    },
    {
      // Two reflections in succession
      id: 'g-two-reflections', level: 3,
      make(r) {
        const mk = kind => ({kind, m: kind === 'd1' || kind === 'd2' ? 0 : r.int(-3, 3)});
        const kinds = ['d1', 'd2', 'x', 'y'];
        const k1 = r.pick(kinds);
        const k2 = r.pick(kinds.filter(k => k !== k1));
        const L1 = mk(k1), L2 = mk(k2);
        let a, b, B, C;
        for (let t = 0; t < 50; t++) {
          a = r.nonzero(-5, 5); b = r.nonzero(-5, 5);
          B = reflect([a, b], L1); C = reflect(B, L2);
          const onL2 = L2.kind === 'd1' ? B[0] === B[1] : L2.kind === 'd2' ? B[0] === -B[1] : L2.kind === 'x' ? B[0] === L2.m : B[1] === L2.m;
          if (!onL2 && !(C[0] === a && C[1] === b)) break;
        }
        return {
          level: 3, calc: false,
          prompt: `The point $A${pt(a, b)}$ is reflected in the line $${lineName(L1)}$ to give $B$. Then $B$ is reflected in the line $${lineName(L2)}$ to give $C$. Find the coordinates of $C$.`,
          answer: {type: 'point', value: C},
          hint: 'Do the reflections one at a time and write down $B$ before you find $C$.',
          solution: [reflectStep([a, b], L1) + '.', reflectStep(B, L2) + '.', `So $C = ${pt(C[0], C[1])}$.`]
        };
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'Through the centre',
        layout: 'split',
        figure: {view: [-7.5, 4.5, -5.5, 3.5], equal: true, axes: true, grid: true, ticks: 1},
        beats: [
          {say: 'A normal enlargement pushes a shape away from its centre. So what could a negative scale factor possibly do?',
            do: [{title: 'Negative scale factors'}, {draw: [{poly: [[1, 1], [3, 1], [3, 2]], id: 'T', color: 'blue', fill: true}, {point: [0, 0], id: 'O', color: 'white', label: '$O$', anchor: 'nw'}]}]},
          {say: 'Take this triangle, with the origin as the centre. We enlarge it by scale factor minus two.',
            do: [{text: 'Centre $O$, scale factor $-2$.'}, {highlight: 'T'}]},
          {say: 'Start with one corner, at one, one. A negative factor sends it the opposite way, through the centre.',
            do: [{draw: {seg: [[1, 1], [-2, -2]], id: 'r1', color: 'orange', dashed: true}}, {draw: {point: [-2, -2], id: 'A2', color: 'yellow', label: '$(-2, -2)$', anchor: 'sw'}}]},
          {say: 'It lands at minus two, minus two. That is twice as far from the centre, on the other side.',
            do: [{math: '(1, 1) \\to (-2, -2)', id: 'm1'}]},
          {say: 'Do the same for the other two corners.',
            do: [{draw: [{seg: [[3, 1], [-6, -2]], color: 'orange', dashed: true}, {seg: [[3, 2], [-6, -4]], color: 'orange', dashed: true}, {point: [-6, -2], color: 'yellow', label: '$(-6, -2)$', anchor: 'n'}, {point: [-6, -4], color: 'yellow', label: '$(-6, -4)$', anchor: 's'}]}]},
          {say: 'Join them up. The image is twice as big, and upside down.',
            do: [{draw: {poly: [[-2, -2], [-6, -2], [-6, -4]], id: 'T2', color: 'pink', fill: true}}]},
          {say: 'So the size comes from the two, and the minus sign sends the image to the opposite side of the centre.',
            do: [{text: 'Size: lengths $\\times\\, 2$', tone: 'accent'}, {text: 'Sign: opposite side of $O$', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'The rule',
        layout: 'board',
        beats: [
          {say: 'Here is a rule that always works, wherever the centre is. It has three steps.',
            do: [{title: 'The rule for any centre'}, {math: `P' = C + k\\,(P - C)`, id: 'rule', note: '$k$ can be negative or a fraction'}]},
          {say: 'First, find the journey from the centre to the point. Then multiply that journey by the scale factor.',
            do: [{text: '1. Journey: $P - C$', tone: 'accent'}, {text: '2. Multiply by $k$', tone: 'accent'}]},
          {say: 'Finally, start again from the centre and follow the new journey. That step is easy to forget.',
            do: [{text: '3. Add the centre back: $C + \\ldots$', tone: 'accent'}, {box: 'rule'}]}
        ]
      },
      {
        chapter: 'A centre off the origin',
        layout: 'split',
        figure: {view: [-5, 5, -3.5, 4], equal: true, axes: true, grid: true, ticks: 1},
        beats: [
          {say: 'Now the centre is not the origin. Point P is at three, two, and the centre C is at one, one. The scale factor is minus two.',
            do: [{title: 'Centre at $(1, 1)$'}, {draw: [{point: [1, 1], id: 'C', color: 'white', label: '$C$', anchor: 'sw'}, {point: [3, 2], id: 'P', color: 'blue', label: '$P$', anchor: 'ne'}]}]},
          {say: 'From C to P is two right and one up.',
            do: [{draw: {seg: [[1, 1], [3, 2]], id: 'cp', color: 'green', dashed: true}}, {math: `P - C = \\binom{2}{1}`, id: 'j'}]},
          {say: 'Multiply by minus two. That is four left and two down, starting from C.',
            do: [{draw: {seg: [[1, 1], [-3, -1]], id: 'j2', color: 'orange', dashed: true}}, {math: `-2\\binom{2}{1} = \\binom{-4}{-2}`, id: 'j3'}]},
          {say: 'Add that to the centre, one, one. The image lands at minus three, minus one.',
            do: [{draw: {point: [-3, -1], id: 'Pi', color: 'pink', label: `$P'$`, anchor: 'sw'}}, {math: `P' = (1, 1) + (-4, -2)`, id: 'add'}, {math: `P' = (-3, -1)`, id: 'ans'}, {box: 'ans'}]},
          {say: 'Forget to add the centre and you get minus four, minus two. That is the wrong place, nowhere near the centre.',
            do: [{clear: 'board'}, {math: `P' = (-4, -2)`, id: 'w', note: 'wrong: the centre was left out'}, {strike: 'w'}]},
          {say: 'Your turn. Enlarge four, three by scale factor minus two, with centre two, one.',
            do: [{clear: 'board'}, {text: 'Enlarge $(4, 3)$, scale factor $-2$, centre $(2, 1)$.'}, {try: 'Find the image of $(4, 3)$.', seconds: 8}]},
          {say: 'The journey is two right, two up. Times minus two is four left, four down. Add the centre: minus two, minus three.',
            do: [{answer: '$(2, 2) \\to (-4, -4)$, then $+\\,(2, 1) = (-2, -3)$'}]}
        ]
      },
      {
        chapter: 'Mirror lines at 45 degrees',
        layout: 'split',
        figure: {view: [-5, 5, -5, 5], equal: true, axes: true, grid: true, ticks: 1},
        beats: [
          {say: 'Now reflections. The line y equals x runs at forty five degrees through the origin.',
            do: [{title: 'Diagonal mirror lines'}, {draw: {fn: 'x', id: 'L1', color: 'yellow', label: '$y = x$', labelAt: 3.6}}]},
          {say: 'Reflect the point four, one. The line joining the point and its image meets the mirror at right angles, and they are the same distance away.',
            do: [{draw: [{point: [4, 1], id: 'A', color: 'blue', label: '$(4, 1)$', anchor: 'ne'}, {seg: [[4, 1], [1, 4]], color: 'muted', dashed: true}]}]},
          {say: 'The image is at one, four. The coordinates have swapped.',
            do: [{draw: {point: [1, 4], id: 'A1', color: 'pink', label: '$(1, 4)$', anchor: 'ne'}}, {math: '(a, b) \\to (b, a)', id: 'r1', note: 'mirror $y = x$'}]},
          {say: 'Now the other diagonal, y equals minus x.',
            do: [{draw: {fn: '-x', id: 'L2', color: 'green', label: '$y = -x$', labelAt: -3.6}}]},
          {say: 'Reflect four, one here. It lands at minus one, minus four. Swap, and change both signs.',
            do: [{draw: [{seg: [[4, 1], [-1, -4]], color: 'muted', dashed: true}, {point: [-1, -4], id: 'A2', color: 'pink', label: '$(-1, -4)$', anchor: 'sw'}]}, {math: '(a, b) \\to (-b, -a)', id: 'r2', note: 'mirror $y = -x$'}]},
          {say: 'Check it. The midpoint of the two points is one and a half, minus one and a half, which is on the mirror line.',
            do: [{math: '\\text{midpoint} = (1.5, -1.5)', id: 'mid', note: 'on $y = -x$'}]},
          {say: 'A common slip is to change both signs but forget to swap. That gives minus four, minus one, which is a half turn, not a reflection.',
            do: [{clear: 'board'}, {draw: {point: [-4, -1], id: 'W', color: 'orange', label: '$(-4, -1)$', anchor: 'sw'}}, {math: '(4, 1) \\to (-4, -1)', id: 'w', note: 'wrong: no swap'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Vertical and horizontal mirrors',
        layout: 'split',
        figure: {view: [-3, 8, -2, 6], equal: true, axes: true, grid: true, ticks: 1},
        beats: [
          {say: 'For a mirror like x equals two, count distances. Reflect the point five, three.',
            do: [{title: 'Mirror $x = 2$'}, {draw: [{line: [[2, -2], [2, 6]], id: 'M', color: 'yellow', label: '$x = 2$', labelAt: 0.9}, {point: [5, 3], id: 'B', color: 'blue', label: '$(5, 3)$', anchor: 'ne'}]}]},
          {say: 'Five is three to the right of the mirror, so the image is three to the left of it.',
            do: [{draw: [{seg: [[5, 3], [2, 3]], color: 'green', dashed: true, label: '$3$', anchor: 's'}, {seg: [[2, 3], [-1, 3]], color: 'green', dashed: true, label: '$3$', anchor: 's'}]}]},
          {say: 'That is minus one. As a formula, the new x is two times the mirror value, minus the old x.',
            do: [{draw: {point: [-1, 3], id: 'B2', color: 'pink', label: '$(-1, 3)$', anchor: 'nw'}}, {math: 'x^{\\prime} = 2(2) - 5 = -1', id: 'f', note: '$y$ stays the same'}, {box: 'f'}]}
        ]
      },
      {
        chapter: 'Exam question',
        layout: 'split',
        figure: {view: [-3, 7, -4, 6], equal: true, axes: true, grid: true, ticks: 1},
        beats: [
          {say: 'Exam style. Line P Q has P at five, four and Q at five, two. It maps to P dash, Q dash, at minus one, minus two and minus one, two. Describe the transformation.',
            do: [{title: 'Describe fully'}, {draw: [{seg: [[5, 4], [5, 2]], color: 'blue'}, {seg: [[-1, -2], [-1, 2]], color: 'pink'}, {point: [5, 4], color: 'blue', label: '$P$', anchor: 'ne'}, {point: [5, 2], color: 'blue', label: '$Q$', anchor: 'se'}, {point: [-1, -2], color: 'pink', label: `$P'$`, anchor: 'sw'}, {point: [-1, 2], color: 'pink', label: `$Q'$`, anchor: 'nw'}]}]},
          {say: 'Lengths first. P Q is two and P dash Q dash is four, so the size of the scale factor is two.',
            do: [{math: '|k| = 4 \\div 2 = 2', id: 'k1'}]},
          {say: 'P Q points down but P dash Q dash points up. The direction reversed, so the scale factor is negative.',
            do: [{math: 'k = -2', id: 'k2'}, {box: 'k2'}]},
          {say: 'For the centre, join each point to its image. These lines must cross at the centre.',
            do: [{draw: [{seg: [[5, 4], [-1, -2]], color: 'orange', dashed: true}, {seg: [[5, 2], [-1, 2]], color: 'orange', dashed: true}]}]},
          {say: 'They cross at three, two. So it is an enlargement, scale factor minus two, centre three, two.',
            do: [{draw: {point: [3, 2], id: 'C', color: 'yellow', label: '$C$', anchor: 'se'}}, {text: 'Enlargement, scale factor $-2$, centre $(3, 2)$', tone: 'good'}]},
          {say: 'Check it. From the centre to P is two right, two up. Times minus two is four left, four down, which lands on P dash.',
            do: [{math: '(3, 2) + (-4, -4) = (-1, -2) = P^{\\prime}', id: 'chk'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. A negative scale factor puts the image on the opposite side of the centre.',
            do: [{title: 'Remember'}, {text: 'Negative $k$: image on the **opposite** side of the centre.'}]},
          {say: 'Multiply the journey from the centre by k, then add the centre back.',
            do: [{math: `P' = C + k\\,(P - C)`, id: 'r1'}]},
          {say: 'In y equals x, swap the coordinates. In y equals minus x, swap and change both signs.',
            do: [{math: '(a, b) \\to (b, a) \\qquad (a, b) \\to (-b, -a)', id: 'r2'}]},
          {say: 'For vertical or horizontal mirrors, count the distance to the line, then go the same distance beyond.',
            do: [{math: 'x = m:\\ (a, b) \\to (2m - a,\\, b)', id: 'r3'}, {box: 'r3'}]}
        ]
      }
    ]
  }
};
