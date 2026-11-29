// Coordinate geometry of circles (0606 section 8, 8.1 to 8.4): equation of a circle in both forms, centre and radius,
// line and circle (chord / tangent / no intersection, via the discriminant), tangents and normals through the radius
// gradient, and two circles (touching, common chord). No calculus is used, as the syllabus says. Finding the equation
// of the circle from three points is left out (not required by 8.1 to 8.4).
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17], [9, 12, 15], [12, 9, 15]];
/** A signed term with a space after the sign: sgn(-4, 'x') gives '- 4x', sgn(1, 'y') gives '+ y', sgn(15) gives '+ 15'. */
const sgn = (c, v = '') => `${c < 0 ? '-' : '+'} ${Math.abs(c) === 1 && v ? '' : Math.abs(c)}${v}`;
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** (x - a)^2 written so that a negative a gives (x + 3)^2. */
const sq1 = (v, a) => `(${v} ${a < 0 ? '+' : '-'} ${Math.abs(a)})^2`;
const circEq = (a, b, R) => `${sq1('x', a)} + ${sq1('y', b)} = ${R}`;
const expandedEq = (a, b, rad) => `x^2 + y^2 ${sgn(-2 * a, 'x')} ${sgn(-2 * b, 'y')} ${sgn(a * a + b * b - rad * rad)} = 0`;
const fracTex = (n, d) => `${n < 0 ? '-' : ''}\\dfrac{${Math.abs(n)}}{${d}}`;

/** Practice-card figure: circles (each [cx, cy, r]) on axes, plus extra items. The view is computed from the circles. */
function circFig(circles, extra = [], pad = 1.4) {
  const x0 = Math.min(...circles.map(([a, , r]) => a - r)), x1 = Math.max(...circles.map(([a, , r]) => a + r));
  const y0 = Math.min(...circles.map(([, b, r]) => b - r)), y1 = Math.max(...circles.map(([, b, r]) => b + r));
  return {view: [Math.min(x0, 0) - pad, Math.max(x1, 0) + pad, Math.min(y0, 0) - pad, Math.max(y1, 0) + pad],
    axes: true, grid: true, ticks: 1, equal: true, axisLabels: ['x', 'y'],
    items: [...circles.map(([a, b, r], i) => ({circle: [[a, b], r], color: i ? 'green' : 'blue'})), ...extra]};
}

export default {
  id: 'circle-coordinates',
  title: 'Coordinate geometry of circles',
  unit: 'circle-coordinate',
  tier: 'additional',
  requires: ['distance-midpoint', 'quad-parameters'],
  syllabus: {'0606': ['8.1', '8.2', '8.3', '8.4']},
  summary: 'Find a circle’s centre, radius, intersections and tangent equation.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Satellite dishes, roundabouts and the range of a radio mast are all circles, and a circle drawn on coordinate axes can be described by a single equation. Once you have the equation you can answer questions that a ruler never could: where does a straight road meet the circle, and does it just touch it?',
    sections: [
      {
        title: 'The equation of a circle',
        body: [
          'A circle is all the points that are the same distance, the **radius** $r$, from a fixed point, the **centre** $(a, b)$. Take any point $(x, y)$ on it. Going across from the centre gives $x - a$ and going up gives $y - b$, and these are the two shorter sides of a right-angled triangle whose hypotenuse is the radius.',
          'Pythagoras then gives the equation of the circle. Notice that the right-hand side is $r^2$, not $r$.',
          'For example, $(x - 3)^2 + (y + 2)^2 = 25$ has centre $(3, -2)$ and radius $5$. The signs **flip** because $y + 2$ is $y - (-2)$. A circle with its centre at the origin is just $x^2 + y^2 = r^2$.'
        ],
        formula: '(x - a)^2 + (y - b)^2 = r^2',
        tip: 'Check a point: from the centre $(3, -2)$ go $5$ to the right to reach $(8, -2)$. Substituting gives $5^2 + 0^2 = 25$, so it is on the circle.'
      },
      {
        title: 'The expanded form',
        body: [
          'Exam questions often give the equation multiplied out: $x^2 + y^2 + 2gx + 2fy + c = 0$. To find the centre and radius, **complete the square** in $x$ and in $y$. Whatever you add to the left to complete a square must also be added to the right.',
          'For $x^2 + y^2 - 6x + 4y - 12 = 0$: write $x^2 - 6x + y^2 + 4y = 12$. Half of $-6$ is $-3$ and half of $4$ is $2$, so $(x - 3)^2 - 9 + (y + 2)^2 - 4 = 12$. Moving the $9$ and the $4$ across gives $(x - 3)^2 + (y + 2)^2 = 25$.',
          'Doing this once in general gives a shortcut: the centre is $(-g, -f)$ and $r^2 = g^2 + f^2 - c$. If $g^2 + f^2 - c$ is not positive, there is no circle.'
        ],
        formula: '\\text{centre } (-g, -f), \\quad r^2 = g^2 + f^2 - c',
        tip: 'In the expanded form the coefficient of $x$ is $2g$, so the centre uses **half** the coefficient with the sign changed.'
      },
      {
        title: 'Lines, tangents and normals',
        body: [
          'To find where a line meets a circle, **substitute** the line into the circle. This leaves a quadratic in one letter. Each solution is the coordinate of a meeting point; put it back into the line to find the other coordinate.',
          'The discriminant $b^2 - 4ac$ of that quadratic tells you what the line does: two solutions means a **chord** (the line cuts the circle twice), one repeated solution means a **tangent** (it just touches), and no real solutions means the line misses the circle.',
          'A repeated root shows up as a perfect square, such as $(x - 4)^2 = 0$. That is the sign of a tangent.',
          'A tangent is **perpendicular to the radius** at the point of contact. So find the gradient of the radius from the centre to the point, then the tangent has gradient $-1$ divided by it. The **normal** is the line through the point along the radius, so it passes through the centre.',
          'From centre $(3, 2)$ to $P(7, 5)$ the radius has gradient $\\frac{3}{4}$, so the tangent at $P$ has gradient $-\\frac{4}{3}$. Use $y - y_1 = m(x - x_1)$ with $P$ to write its equation.'
        ],
        formula: 'm_{\\text{tangent}} \\times m_{\\text{radius}} = -1',
        tip: 'A radius that is horizontal has a vertical tangent, and the other way round. For any other direction, use $m_{\\text{tangent}} = -1 \\div m_{\\text{radius}}$.'
      },
      {
        title: 'Two circles',
        body: [
          'Compare the distance $d$ between the centres with the radii $r_1$ and $r_2$. If $d = r_1 + r_2$ the circles touch from outside. If $d = r_1 - r_2$ (larger radius minus smaller radius, so $r_1 > r_2$) one touches the other from inside. If $d$ is between $r_1 - r_2$ and $r_1 + r_2$ they cross at two points, and otherwise they do not meet.',
          'To find where two circles cross, subtract one equation from the other. The $x^2$ and $y^2$ terms cancel, leaving a straight line: the **common chord**. Then substitute it into either circle.'
        ]
      }
    ],
    keyFacts: [
      {label: 'Circle, centre $(a, b)$, radius $r$', tex: '(x - a)^2 + (y - b)^2 = r^2'},
      {label: 'Circle in expanded form', tex: 'x^2 + y^2 + 2gx + 2fy + c = 0'},
      {label: 'Centre and radius from the expanded form', tex: '(-g, -f), \\quad r = \\sqrt{g^2 + f^2 - c}'},
      {label: 'Tangent perpendicular to the radius', tex: 'm_{\\text{tangent}} \\times m_{\\text{radius}} = -1'},
      {label: 'Line and circle: after substituting, the discriminant of the quadratic is', tex: 'b^2 - 4ac > 0 \\text{ chord}, \\; = 0 \\text{ tangent}, \\; < 0 \\text{ no meeting}'},
      {label: 'Two circles touching (distance between centres)', tex: 'd = r_1 + r_2 \\text{ or } d = |r_1 - r_2|'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Centre and radius from the expanded form',
      level: 1,
      question: 'Find the centre and radius of the circle $x^2 + y^2 - 6x + 4y - 12 = 0$.',
      steps: [
        {text: 'Group the $x$ terms and the $y$ terms, and move the number to the right, so each group can be made into a square.', tex: 'x^2 - 6x + y^2 + 4y = 12'},
        {text: 'Half of $-6$ is $-3$, so $x^2 - 6x = (x - 3)^2 - 9$. Half of $4$ is $2$, so $y^2 + 4y = (y + 2)^2 - 4$.', tex: '(x - 3)^2 - 9 + (y + 2)^2 - 4 = 12'},
        {text: 'Completing the squares took away $9$ and $4$ on the left, so add them to the right to keep the equation balanced.', tex: '(x - 3)^2 + (y + 2)^2 = 12 + 9 + 4 = 25'},
        {text: 'Now read it off. The signs flip for the centre, and the radius is the square root of the right-hand side.', tex: '\\text{centre } (3, -2), \\quad r = \\sqrt{25} = 5'},
        {text: 'Check with the shortcut: $g = -3$, $f = 2$, $c = -12$, so $r^2 = 9 + 4 + 12 = 25$ and the centre is $(3, -2)$. It agrees.'}
      ],
      answer: 'Centre $(3, -2)$, radius $5$'
    },
    {
      title: 'A circle on a diameter',
      level: 2,
      question: 'The points $A(1, 2)$ and $B(7, 10)$ are the ends of a diameter of a circle. Find the equation of the circle.',
      steps: [
        {text: 'The centre of a circle is the midpoint of any diameter, so average the coordinates.', tex: '\\left(\\dfrac{1 + 7}{2}, \\dfrac{2 + 10}{2}\\right) = (4, 6)'},
        {text: 'The radius is half the diameter, and the diameter is the distance $AB$. Use Pythagoras for the distance.', tex: 'AB^2 = (7 - 1)^2 + (10 - 2)^2 = 36 + 64 = 100'},
        {text: '$AB = 10$, so the radius is $5$. We only need $r^2$ in the equation, which is $25$.', tex: 'r = 5, \\quad r^2 = 25'},
        {text: 'Put the centre $(4, 6)$ into the standard form, taking care that the signs in the brackets are minus.', tex: '(x - 4)^2 + (y - 6)^2 = 25'},
        {text: 'Check that $A$ is on the circle: $(1 - 4)^2 + (2 - 6)^2 = 9 + 16 = 25$. It is.'}
      ],
      answer: '$(x - 4)^2 + (y - 6)^2 = 25$'
    },
    {
      title: 'Exam-style: showing a line is a tangent',
      level: 3,
      question: 'Show that the line $y = 2x - 10$ is a tangent to the circle $x^2 + y^2 = 20$, and find the coordinates of the point of contact. Hence find the gradient of the radius to that point and verify that it is perpendicular to the tangent.',
      steps: [
        {text: 'To find where the line meets the circle, substitute $y = 2x - 10$ into the circle equation. That gives one equation in $x$ only.', tex: 'x^2 + (2x - 10)^2 = 20'},
        {text: 'Expand the bracket carefully: $(2x - 10)^2 = 4x^2 - 40x + 100$. Then collect everything on one side.', tex: '5x^2 - 40x + 80 = 0'},
        {text: 'Every term has a factor of $5$, so divide by it to make the quadratic simpler.', tex: 'x^2 - 8x + 16 = 0'},
        {text: 'This factorises as a perfect square. A single repeated solution means the line meets the circle at exactly one point, so it is a tangent.', tex: '(x - 4)^2 = 0, \\quad x = 4'},
        {text: 'Put $x = 4$ into the line to find $y$.', tex: 'y = 2(4) - 10 = -2'},
        {text: 'The radius goes from the centre $(0, 0)$ to $(4, -2)$, so its gradient is $\\frac{-2}{4} = -\\frac{1}{2}$. The tangent has gradient $2$.', tex: '-\\dfrac{1}{2} \\times 2 = -1'},
        {text: 'The product is $-1$, so the radius and the tangent are perpendicular, exactly as the theory says.'}
      ],
      answer: 'The point of contact is $(4, -2)$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Reading the centre of $(x + 2)^2 + (y - 5)^2 = 16$ as $(2, 5)$, or even $(2, -5)$.',
      right: 'The centre is $(-2, 5)$: $x + 2 = x - (-2)$, and $y - 5$ gives $+5$.',
      why: 'The bracket is $x - a$, so a plus sign means $a$ is negative. Test with a point: the centre $(-2, 5)$ makes both brackets zero, while $(2, 5)$ makes the first bracket $4$.'
    },
    {
      wrong: 'Completing the square and forgetting the balance: $x^2 + y^2 - 6x + 4y - 12 = 0$ becomes $(x - 3)^2 + (y + 2)^2 = 12$, so $r = \\sqrt{12}$.',
      right: 'You also add $9$ and $4$ to the right: $(x - 3)^2 + (y + 2)^2 = 12 + 9 + 4 = 25$, so $r = 5$.',
      why: 'Writing $x^2 - 6x$ as $(x - 3)^2$ adds $9$ that was not there, and $(y + 2)^2$ adds $4$. To keep the equation true, the same amounts go on the right. Test it: $(8, -2)$ satisfies the original equation, since $64 + 4 - 48 - 8 - 12 = 0$, but it is $5$ from the centre, which $r = \\sqrt{12}$ cannot allow.'
    },
    {
      wrong: 'Using the gradient of the radius as the gradient of the tangent, or just flipping it: radius gradient $\\frac{3}{4}$, tangent gradient $\\frac{4}{3}$.',
      right: 'Flip it **and** change the sign: the tangent gradient is $-\\frac{4}{3}$.',
      why: 'Perpendicular gradients multiply to $-1$. Check: $\\frac{3}{4} \\times \\frac{4}{3} = 1$, not $-1$, so those two lines are not perpendicular.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'A circle has equation $(x - 4)^2 + (y + 1)^2 = 49$. Write down the coordinates of its centre.',
      answer: {type: 'point', value: [4, -1]},
      hint: 'Compare each bracket with $(x - a)$ and $(y - b)$. A plus sign means the coordinate is negative.',
      solution: ['$(x - 4)$ gives $a = 4$.', '$(y + 1) = (y - (-1))$ gives $b = -1$.', 'The centre is $(4, -1)$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'A circle has equation $(x - 4)^2 + (y + 1)^2 = 49$. Write down its radius.',
      answer: {type: 'number', value: 7},
      hint: 'The right-hand side is $r^2$, not $r$.',
      solution: ['$r^2 = 49$', '$r = \\sqrt{49} = 7$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Which is the equation of the circle with centre $(-3, 5)$ and radius $2$?',
      answer: {type: 'mcq',
        choices: ['$(x + 3)^2 + (y - 5)^2 = 4$', '$(x - 3)^2 + (y + 5)^2 = 4$', '$(x + 3)^2 + (y - 5)^2 = 2$', '$(x - 3)^2 + (y + 5)^2 = 2$'], correct: 0,
        why: {1: 'The signs are the wrong way round: the centre $(-3, 5)$ gives $(x + 3)$ and $(y - 5)$.',
          2: 'The right-hand side must be $r^2 = 4$, not $r = 2$.',
          3: 'Both slips: the signs are flipped the wrong way and the right-hand side is $r$ instead of $r^2$.'}},
      hint: 'Use $(x - a)^2 + (y - b)^2 = r^2$ and substitute $a = -3$, $b = 5$.',
      solution: ['$(x - (-3))^2 + (y - 5)^2 = 2^2$', '$(x + 3)^2 + (y - 5)^2 = 4$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The point $(4, k)$ lies on the circle $x^2 + y^2 = 25$, with $k > 0$. Find $k$.',
      answer: {type: 'number', value: 3},
      hint: 'A point is on the circle when its coordinates satisfy the equation: substitute $x = 4$.',
      solution: ['$4^2 + k^2 = 25$', '$k^2 = 25 - 16 = 9$', '$k = 3$ (taking the positive value)']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Find the coordinates of the centre of the circle $x^2 + y^2 - 10x + 6y + 9 = 0$.',
      answer: {type: 'point', value: [5, -3]},
      hint: 'Halve the coefficients of $x$ and $y$ and change their signs.',
      solution: ['Here $2g = -10$ and $2f = 6$, so $g = -5$ and $f = 3$.', 'The centre is $(-g, -f) = (5, -3)$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Find the radius of the circle $x^2 + y^2 - 10x + 6y + 9 = 0$.',
      answer: {type: 'number', value: 5},
      hint: 'Use $r^2 = g^2 + f^2 - c$, or complete the square in $x$ and in $y$.',
      solution: ['$g = -5$, $f = 3$, $c = 9$', '$r^2 = 25 + 9 - 9 = 25$', '$r = 5$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: '$A(-2, 1)$ and $B(6, 7)$ are the ends of a diameter of a circle. Find the coordinates of the centre of the circle.',
      figure: {view: [-4, 8, -2, 9], axes: true, grid: true, ticks: 1, equal: true, axisLabels: ['x', 'y'], items: [
        {seg: [[-2, 1], [6, 7]], color: 'orange'},
        {point: [-2, 1], label: '$A$', anchor: 'w', color: 'white'}, {point: [6, 7], label: '$B$', anchor: 'e', color: 'white'}]},
      answer: {type: 'point', value: [2, 4]},
      hint: 'The centre is the midpoint of the diameter: average the $x$-coordinates and average the $y$-coordinates.',
      solution: ['$\\left(\\dfrac{-2 + 6}{2}, \\dfrac{1 + 7}{2}\\right)$', '$= (2, 4)$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: '$A(-2, 1)$ and $B(6, 7)$ are the ends of a diameter of a circle. Find the radius of the circle.',
      answer: {type: 'number', value: 5},
      hint: 'First find the length of the diameter $AB$ using Pythagoras. The radius is half of it.',
      solution: ['$AB^2 = (6 - (-2))^2 + (7 - 1)^2 = 64 + 36 = 100$', '$AB = 10$', 'Radius $= 10 \\div 2 = 5$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The line $y = x$ meets the circle $x^2 + y^2 = 18$ at two points. Find the $x$-coordinates of these points.',
      answer: {type: 'set', values: [-3, 3]},
      hint: 'Replace $y$ by $x$ in the circle equation and solve for $x$.',
      solution: ['$x^2 + x^2 = 18$', '$2x^2 = 18$, so $x^2 = 9$', '$x = 3$ or $x = -3$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Substitute the line $y = x + 6$ into the circle $x^2 + y^2 = 16$ and use the discriminant. What does the line do?',
      answer: {type: 'mcq',
        choices: ['It is a tangent to the circle.', 'It is a chord: it cuts the circle at two points.', 'It does not meet the circle.', 'You cannot tell without drawing a graph.'], correct: 2,
        why: {0: 'A tangent needs the discriminant to be exactly $0$. Here it is negative.',
          1: 'Two crossing points need a positive discriminant. Here it is negative.',
          3: 'The discriminant answers the question without a graph.'}},
      hint: 'Substitute, expand, collect into the form $ax^2 + bx + c = 0$, then work out $b^2 - 4ac$.',
      solution: ['$x^2 + (x + 6)^2 = 16$ gives $2x^2 + 12x + 20 = 0$, which is $x^2 + 6x + 10 = 0$.', '$b^2 - 4ac = 36 - 40 = -4$', 'The discriminant is negative, so there are no solutions: the line does not meet the circle.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The point $P(3, 4)$ lies on the circle $x^2 + y^2 = 25$. Find the gradient of the tangent to the circle at $P$. Give your answer as a fraction.',
      answer: {type: 'number', value: -0.75, exact: '-3/4'},
      hint: 'The centre is the origin. Find the gradient of the radius to $P$; the tangent is perpendicular to it.',
      solution: ['Gradient of radius $= \\dfrac{4 - 0}{3 - 0} = \\dfrac{4}{3}$', 'Tangent gradient $= -1 \\div \\dfrac{4}{3} = -\\dfrac{3}{4}$']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'The circle $x^2 + y^2 - 8x + 2y - 8 = 0$ passes through the point $P(1, 3)$. Find the gradient of the tangent to the circle at $P$. Give your answer as a fraction.',
      answer: {type: 'number', value: 0.75, exact: '3/4'},
      hint: 'First find the centre from the equation, then the gradient of the radius to $P$.',
      solution: ['$2g = -8$ and $2f = 2$, so the centre is $(4, -1)$.', 'Gradient of radius $= \\dfrac{3 - (-1)}{1 - 4} = \\dfrac{4}{-3} = -\\dfrac{4}{3}$', 'Tangent gradient $= -1 \\div \\left(-\\dfrac{4}{3}\\right) = \\dfrac{3}{4}$']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'The line $y = 2x - 10$ is a tangent to the circle $x^2 + y^2 = 20$. Find the coordinates of the point where the line touches the circle.',
      figure: circFig([[0, 0, Math.sqrt(20)]], [{fn: '2x-10', color: 'orange'}]),
      answer: {type: 'point', value: [4, -2]},
      hint: 'Substitute $y = 2x - 10$ into the circle equation. The quadratic should have a repeated root.',
      solution: ['$x^2 + (2x - 10)^2 = 20$, so $5x^2 - 40x + 80 = 0$, which is $x^2 - 8x + 16 = 0$.', '$(x - 4)^2 = 0$, so $x = 4$.', '$y = 2(4) - 10 = -2$. The point is $(4, -2)$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'The circles $x^2 + y^2 = 25$ and $(x - 8)^2 + y^2 = 9$ touch at exactly one point. Find the coordinates of that point.',
      figure: circFig([[0, 0, 5], [8, 0, 3]]),
      answer: {type: 'point', value: [5, 0]},
      hint: 'Both centres are on the $x$-axis. The point of contact is on the line joining the centres, at distance $5$ from the origin.',
      solution: ['The centres are $(0, 0)$ and $(8, 0)$, and the distance between them is $8 = 5 + 3$, so the circles touch from outside.', 'The point of contact is on the $x$-axis, $5$ from the origin: $(5, 0)$.', 'Check: $5^2 + 0 = 25$ and $(5 - 8)^2 + 0 = 9$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The circles $x^2 + y^2 = 25$ and $(x - 4)^2 + y^2 = 9$ meet at two points. Find the length of their common chord.',
      figure: circFig([[0, 0, 5], [4, 0, 3]]),
      answer: {type: 'number', value: 6},
      hint: 'Subtract the second equation from the first to find the equation of the common chord.',
      solution: ['Expanding the second circle gives $x^2 + y^2 - 8x + 16 = 9$.', 'Subtracting from $x^2 + y^2 = 25$: $8x - 16 = 16$, so $x = 4$.', 'Then $16 + y^2 = 25$, so $y = 3$ or $-3$.', 'The common chord joins $(4, 3)$ and $(4, -3)$, so its length is $6$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The line $y = x + k$, where $k > 0$, is a tangent to the circle $x^2 + y^2 = 8$. Find the value of $k$.',
      answer: {type: 'number', value: 4},
      hint: 'Substitute the line into the circle. For a tangent, the quadratic in $x$ must have a discriminant of $0$.',
      solution: ['$x^2 + (x + k)^2 = 8$, so $2x^2 + 2kx + k^2 - 8 = 0$.', '$b^2 - 4ac = 4k^2 - 8(k^2 - 8) = 64 - 4k^2 = 0$.', '$k^2 = 16$, so $k = 4$ (positive).']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'The point $P(4, 2)$ lies on the circle $(x - 1)^2 + (y + 2)^2 = 25$. The tangent to the circle at $P$ meets the $y$-axis at $Q$. Find the coordinates of $Q$.',
      figure: circFig([[1, -2, 5]], [{point: [4, 2], label: '$P$', anchor: 'e', color: 'yellow'}, {point: [1, -2], label: '$C$', anchor: 'sw', color: 'white'}, {seg: [[1, -2], [4, 2]], color: 'orange'}]),
      answer: {type: 'point', value: [0, 5]},
      hint: 'Find the gradient of the radius $CP$, then the tangent gradient, then the equation of the tangent through $P$.',
      solution: ['The centre is $C(1, -2)$. Gradient of $CP = \\dfrac{2 - (-2)}{4 - 1} = \\dfrac{4}{3}$.', 'Tangent gradient $= -\\dfrac{3}{4}$.', '$y - 2 = -\\dfrac{3}{4}(x - 4)$, so $y = -\\dfrac{3}{4}x + 5$.', 'At $x = 0$, $y = 5$, so $Q$ is $(0, 5)$.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'The circles $x^2 + y^2 = 25$ and $x^2 + y^2 - 6x - 8y + 9 = 0$ meet at two points. Which is the equation of their common chord?',
      answer: {type: 'mcq',
        choices: ['$3x + 4y = 17$', '$3x + 4y = 8$', '$3x + 4y = 34$', '$6x + 8y = 17$'], correct: 0,
        why: {1: 'The constant has the wrong sign: subtracting gives $6x + 8y - 9 = 25$, not $6x + 8y + 9 = 25$.',
          2: 'This is $6x + 8y = 34$ with only the left side divided by $2$. Divide both sides.',
          3: 'Again only one side was divided by $2$: $6x + 8y = 34$ gives $3x + 4y = 17$.'}},
      hint: 'Subtract one equation from the other so that the $x^2$ and $y^2$ terms cancel.',
      solution: ['Subtract the second from the first: $0 - (-6x - 8y + 9) = 25 - 0$.', '$6x + 8y - 9 = 25$, so $6x + 8y = 34$.', 'Dividing by $2$: $3x + 4y = 17$.']
    },
    {
      id: 'q19', level: 3, calc: false,
      prompt: 'The circles $x^2 + y^2 = 36$ and $(x - 3)^2 + (y - 4)^2 = 1$ are drawn on the same axes. What do they do?',
      answer: {type: 'mcq',
        choices: ['They touch internally.', 'They touch externally.', 'They cross at two points.', 'They do not meet.'], correct: 0,
        why: {1: 'Touching externally needs $d = 6 + 1 = 7$. Here $d = 5$.',
          2: 'Crossing needs $d$ strictly between $6 - 1 = 5$ and $6 + 1 = 7$. Here $d = 5$ exactly.',
          3: 'Circles that do not meet have $d < 5$ or $d > 7$. Here $d = 5$.'}},
      hint: 'Find the distance $d$ between the centres, then compare it with the sum and the difference of the radii.',
      solution: ['The centres are $(0, 0)$ and $(3, 4)$, so $d = \\sqrt{9 + 16} = 5$.', 'The radii are $6$ and $1$, and $6 - 1 = 5$.', '$d = r_1 - r_2$, so the small circle touches the large one from inside.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Read the centre or the radius from the standard form
      id: 'g-read', level: 1,
      make(r) {
        const a = r.nonzero(-7, 7), b = r.nonzero(-7, 7), rad = r.int(2, 9);
        const askCentre = r.chance(0.5);
        const eq = circEq(a, b, rad * rad);
        return {
          level: 1, calc: false,
          prompt: `A circle has equation $${eq}$. ${askCentre ? 'Write down the coordinates of its centre.' : 'Write down its radius.'}`,
          answer: askCentre ? {type: 'point', value: [a, b]} : {type: 'number', value: rad},
          hint: askCentre ? 'Compare each bracket with $(x - a)$ and $(y - b)$. A plus sign means the coordinate is negative.' : 'The right-hand side is $r^2$, not $r$. Take its square root.',
          solution: askCentre
            ? ['Compare with $(x - a)^2 + (y - b)^2 = r^2$.', `$a = ${tex.num(a)}$ and $b = ${tex.num(b)}$.`, `The centre is $(${tex.num(a)}, ${tex.num(b)})$.`]
            : ['Compare with $(x - a)^2 + (y - b)^2 = r^2$.', `$r^2 = ${rad * rad}$`, `$r = \\sqrt{${rad * rad}} = ${rad}$`]
        };
      }
    },
    {
      // A point on x^2 + y^2 = r^2 with one coordinate given
      id: 'g-point-on', level: 1,
      make(r) {
        const [p0, q0, h] = r.pick(TRIPLES);
        const sx = r.sign(), letter = r.pick(['k', 'a', 'm', 'p']);
        const swap = r.chance(0.5);
        const given = swap ? q0 : sx * p0, other = swap ? p0 : q0;
        const pt = swap ? `(${letter}, ${given})` : `(${tex.num(given)}, ${letter})`;
        return {
          level: 1, calc: false,
          prompt: `The point $${pt}$ lies on the circle $x^2 + y^2 = ${h * h}$, and $${letter} > 0$. Find $${letter}$.`,
          answer: {type: 'number', value: swap ? p0 : q0},
          hint: 'A point is on the circle when its coordinates satisfy the equation. Substitute the known coordinate.',
          solution: swap
            ? [`$${letter}^2 + ${q0}^2 = ${h * h}$`, `$${letter}^2 = ${h * h} - ${q0 * q0} = ${p0 * p0}$`, `$${letter} = ${p0}$ (taking the positive value)`]
            : [`$${par(given)}^2 + ${letter}^2 = ${h * h}$`, `$${letter}^2 = ${h * h} - ${p0 * p0} = ${other * other}$`, `$${letter} = ${other}$ (taking the positive value)`]
        };
      }
    },
    {
      // Centre or radius from the expanded form
      id: 'g-expanded', level: 2,
      make(r) {
        const a = r.nonzero(-6, 6), b = r.nonzero(-6, 6);
        let rad = r.int(2, 8);
        while (a * a + b * b - rad * rad === 0) rad++;
        const c = a * a + b * b - rad * rad, askCentre = r.chance(0.5);
        const sol = [`$x^2 ${sgn(-2 * a, 'x')} + y^2 ${sgn(-2 * b, 'y')} = ${tex.num(-c)}$`,
          `$${sq1('x', a)} - ${a * a} + ${sq1('y', b)} - ${b * b} = ${tex.num(-c)}$`,
          `$${sq1('x', a)} + ${sq1('y', b)} = ${tex.num(-c)} + ${a * a} + ${b * b} = ${rad * rad}$`];
        return {
          level: 2, calc: false,
          prompt: `A circle has equation $${expandedEq(a, b, rad)}$. ${askCentre ? 'Find the coordinates of its centre.' : 'Find its radius.'}`,
          answer: askCentre ? {type: 'point', value: [a, b]} : {type: 'number', value: rad},
          hint: 'Complete the square for the $x$ terms and for the $y$ terms. Add the same amounts to the right-hand side.',
          solution: [...sol, askCentre ? `The centre is $(${tex.num(a)}, ${tex.num(b)})$.` : `$r = \\sqrt{${rad * rad}} = ${rad}$`]
        };
      }
    },
    {
      // Circle on a diameter AB: centre or radius
      id: 'g-diameter', level: 2,
      make(r) {
        const a = r.int(-7, 7), b = r.int(-7, 7);
        const [p, q, h] = r.pick(TRIPLES);
        const s1 = r.sign(), s2 = r.sign();
        const A = [a - s1 * p, b - s2 * q], B = [a + s1 * p, b + s2 * q];
        const askCentre = r.chance(0.5);
        const dx = B[0] - A[0], dy = B[1] - A[1];
        return {
          level: 2, calc: false,
          prompt: `$A(${tex.num(A[0])}, ${tex.num(A[1])})$ and $B(${tex.num(B[0])}, ${tex.num(B[1])})$ are the ends of a diameter of a circle. ${askCentre ? 'Find the coordinates of the centre of the circle.' : 'Find the radius of the circle.'}`,
          answer: askCentre ? {type: 'point', value: [a, b]} : {type: 'number', value: h},
          hint: askCentre ? 'The centre is the midpoint of the diameter.' : 'Find the length of $AB$ with Pythagoras, then halve it.',
          solution: askCentre
            ? [`The centre is the midpoint of $AB$.`, `$\\left(\\dfrac{${tex.num(A[0])} + ${par(B[0])}}{2}, \\dfrac{${tex.num(A[1])} + ${par(B[1])}}{2}\\right) = (${tex.num(a)}, ${tex.num(b)})$`]
            : [`$AB^2 = ${par(dx)}^2 + ${par(dy)}^2 = ${dx * dx} + ${dy * dy} = ${4 * h * h}$`, `$AB = ${2 * h}$`, `The radius is half the diameter: $${h}$.`]
        };
      }
    },
    {
      // x- or y-coordinates where a line meets a circle
      id: 'g-line-circle', level: 2,
      make(r) {
        const [p, q, h] = r.pick(TRIPLES), v = r.int(0, 3);
        if (v === 0) {
          return {level: 2, calc: false,
            prompt: `The line $y = ${q}$ meets the circle $x^2 + y^2 = ${h * h}$ at two points. Find the $x$-coordinates of these points.`,
            answer: {type: 'set', values: [-p, p]},
            hint: 'Substitute the value of $y$ into the circle equation and solve for $x$.',
            solution: [`$x^2 + ${q}^2 = ${h * h}$`, `$x^2 = ${h * h} - ${q * q} = ${p * p}$`, `$x = ${p}$ or $x = -${p}$`]};
        }
        if (v === 1) {
          return {level: 2, calc: false,
            prompt: `The line $x = ${p}$ meets the circle $x^2 + y^2 = ${h * h}$ at two points. Find the $y$-coordinates of these points.`,
            answer: {type: 'set', var: 'y', values: [-q, q]},
            hint: 'Substitute the value of $x$ into the circle equation and solve for $y$.',
            solution: [`$${p}^2 + y^2 = ${h * h}$`, `$y^2 = ${h * h} - ${p * p} = ${q * q}$`, `$y = ${q}$ or $y = -${q}$`]};
        }
        if (v === 2) {
          const t = r.int(2, 7);
          return {level: 2, calc: false,
            prompt: `The line $y = x$ meets the circle $x^2 + y^2 = ${2 * t * t}$ at two points. Find the $x$-coordinates of these points.`,
            answer: {type: 'set', values: [-t, t]},
            hint: 'Replace $y$ by $x$ in the circle equation and solve for $x$.',
            solution: [`$x^2 + x^2 = ${2 * t * t}$`, `$2x^2 = ${2 * t * t}$, so $x^2 = ${t * t}$`, `$x = ${t}$ or $x = -${t}$`]};
        }
        const a = r.nonzero(-5, 5), b = r.nonzero(-5, 5);
        return {level: 2, calc: false,
          prompt: `The line $y = ${tex.num(b + q)}$ meets the circle $${circEq(a, b, h * h)}$ at two points. Find the $x$-coordinates of these points.`,
          answer: {type: 'set', values: [a - p, a + p]},
          hint: 'Substitute the value of $y$ into the circle equation. The $y$ bracket becomes a number.',
          solution: [`$${sq1('x', a)} + (${tex.num(b + q)} ${b < 0 ? '+' : '-'} ${Math.abs(b)})^2 = ${h * h}$`, `$${sq1('x', a)} + ${q * q} = ${h * h}$, so $${sq1('x', a)} = ${p * p}$`,
            `$x ${a < 0 ? '+' : '-'} ${Math.abs(a)} = \\pm ${p}$, so $x = ${tex.num(a - p)}$ or $x = ${tex.num(a + p)}$`]};
      }
    },
    {
      // Gradient of the tangent at a point on a circle
      id: 'g-tangent-grad', level: 2,
      make(r) {
        const a = r.nonzero(-4, 4), b = r.nonzero(-4, 4);
        const [p, q, h] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10]]);
        const s1 = r.sign(), s2 = r.sign();
        const P = [a + s1 * p, b + s2 * q];
        let num = -(s1 * p), den = s2 * q;
        if (den < 0) { num = -num; den = -den; }
        const g = (function gg(x, y) { return y ? gg(y, x % y) : Math.abs(x); })(num, den);
        num /= g; den /= g;
        const rn = s2 * q, rd = s1 * p;                         // gradient of the radius = rn / rd
        return {
          level: 2, calc: false,
          prompt: `The circle $${circEq(a, b, h * h)}$ passes through $P(${tex.num(P[0])}, ${tex.num(P[1])})$. Find the gradient of the tangent at $P$. Give your answer as a fraction in its simplest form.`,
          figure: circFig([[a, b, h]], [{point: [a, b], label: '$C$', anchor: 'nw', color: 'white'}, {point: P, label: '$P$', anchor: s1 > 0 ? 'e' : 'w', color: 'yellow'}, {seg: [[a, b], P], color: 'orange'}]),
          answer: {type: 'number', value: num / den, exact: `${num}/${den}`},
          hint: 'The tangent is perpendicular to the radius $CP$. Find the gradient of $CP$ first, then flip it and change the sign.',
          solution: [`The centre is $C(${tex.num(a)}, ${tex.num(b)})$.`, `Gradient of $CP = \\dfrac{${tex.num(P[1])} - ${par(b)}}{${tex.num(P[0])} - ${par(a)}} = \\dfrac{${rn}}{${rd}}$`,
            `Tangent gradient $= -1 \\div \\dfrac{${rn}}{${rd}} = ${fracTex(num, den)}$`]
        };
      }
    },
    {
      // Tangent condition: find k with the discriminant
      id: 'g-tangent-k', level: 3,
      make(r) {
        const m = r.pick([1, 2, 3, 4]), t = r.int(2, 6), sg = r.sign();
        const A = 1 + m * m, B = 2 * sg * m;
        const R = A * t * t, k = A * t;                          // k^2 = A R
        const line = `y = ${tex.coef(sg * m, 'x', true)} + k`;
        return {
          level: 3, calc: false,
          prompt: `The line $${line}$, where $k > 0$, is a tangent to the circle $x^2 + y^2 = ${R}$. Find the value of $k$.`,
          answer: {type: 'number', value: k},
          hint: 'Substitute the line into the circle. For a tangent, the quadratic in $x$ must have a discriminant of $0$.',
          solution: [`$x^2 + (${tex.coef(sg * m, 'x', true)} + k)^2 = ${R}$ gives $${A}x^2 ${sgn(B, 'kx')} + k^2 - ${R} = 0$.`,
            `$b^2 - 4ac = (${B}k)^2 - 4(${A})(k^2 - ${R}) = ${4 * A * R} - ${4}k^2 = 0$`,
            `$k^2 = ${A * R}$, so $k = ${k}$ (positive).`]
        };
      }
    },
    {
      // Two circles that touch: find the distance between centres
      id: 'g-two-circles', level: 3,
      make(r) {
        const r1 = r.int(4, 12), r2 = r.int(2, r1 - 2), ext = r.chance(0.5), d = ext ? r1 + r2 : r1 - r2;
        return {
          level: 3, calc: false,
          prompt: `The circles $x^2 + y^2 = ${r1 * r1}$ and $(x - d)^2 + y^2 = ${r2 * r2}$, where $d > 0$, touch ${ext ? 'externally (each circle lies outside the other)' : 'internally (the smaller circle lies inside the larger one)'}. Find $d$.`,
          figure: circFig([[0, 0, r1], [d, 0, r2]]),
          answer: {type: 'number', value: d},
          hint: ext ? 'The distance between the centres equals the sum of the radii.' : 'The distance between the centres equals the difference of the radii.',
          solution: [`The centres are $(0, 0)$ and $(d, 0)$, so the distance between them is $d$. The radii are $${r1}$ and $${r2}$.`,
            ext ? `$d = ${r1} + ${r2} = ${d}$` : `$d = ${r1} - ${r2} = ${d}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'The equation', layout: 'split',
        figure: {view: [-3.5, 9.5, -4, 8], equal: true, axes: true, grid: true, ticks: 2},
        beats: [
          {say: 'Every point on a circle is the same distance from one fixed point, the centre.',
            do: [{title: 'The equation of a circle'},
              {draw: [{circle: [[3, 2], 5], id: 'c', color: 'blue'}, {point: [3, 2], id: 'C', color: 'yellow', label: '$C$', anchor: 'sw'}]}]},
          {say: 'Take any point P on the circle. Its distance from the centre is the radius, five.',
            do: [{draw: [{point: [7, 5], id: 'P', color: 'white', label: '$P(x, y)$', anchor: 'ne'}, {seg: [[3, 2], [7, 5]], id: 'rad', color: 'orange', label: '$5$', anchor: 'nw'}]}]},
          {say: 'Go across from the centre, then up to P. The gaps are x minus three, and y minus two.',
            do: [{draw: [{seg: [[3, 2], [7, 2]], color: 'green', dashed: true, label: '$x - 3$', anchor: 's'},
              {seg: [[7, 2], [7, 5]], color: 'pink', dashed: true, label: '$y - 2$', anchor: 'e'}, {angle: [[3, 2], [7, 2], [7, 5]], right: true, color: 'muted'}]}]},
          {say: 'That is a right-angled triangle with the radius as hypotenuse, so Pythagoras gives the equation of this circle.',
            do: [{math: '(x - 3)^2 + (y - 2)^2 = 5^2', id: 'e1'}]},
          {say: 'With centre a, b and radius r, we get this general form. Notice the right side is r squared.',
            do: [{math: '(x - a)^2 + (y - b)^2 = r^2', id: 'e2'}, {box: 'e2'}]}
        ]
      },
      {
        chapter: 'Reading it', layout: 'split',
        figure: {view: [-7.5, 5.5, -2, 8], equal: true, axes: true, grid: true, ticks: 2},
        beats: [
          {say: 'Now work backwards. Here, x plus two squared, plus y minus three squared, equals sixteen.',
            do: [{clear: 'all'}, {title: 'Reading the equation'}, {math: '(x + 2)^2 + (y - 3)^2 = 16', id: 'q'}]},
          {say: 'The signs flip. x plus two is x minus minus two, so the centre’s x coordinate is minus two.',
            do: [{math: 'x + 2 = x - (-2)', id: 's1', note: 'so $a = -2$'}]},
          {say: 'And y minus three gives a y coordinate of three. The centre is minus two, three.',
            do: [{math: 'y - 3 \\Rightarrow b = 3', id: 's2'}, {draw: {point: [-2, 3], color: 'yellow', label: '$(-2, 3)$', anchor: 'nw'}}]},
          {say: 'Sixteen is r squared, not r. The radius is the square root of sixteen, which is four.',
            do: [{math: 'r^2 = 16 \\Rightarrow r = 4', id: 's3'}, {draw: [{circle: [[-2, 3], 4], color: 'blue'}, {seg: [[-2, 3], [2, 3]], color: 'orange', label: '$4$', anchor: 's'}]}]},
          {say: 'Check: the point two, three should be on the circle. Four squared plus zero is sixteen. It is.',
            do: [{math: '(2 + 2)^2 + (3 - 3)^2 = 16', id: 'chk'}, {draw: {point: [2, 3], color: 'green'}}]}
        ]
      },
      {
        chapter: 'Expanded form', layout: 'board',
        beats: [
          {say: 'Often the equation arrives expanded. To find the centre, we complete the square.',
            do: [{title: 'Completing the square'}, {math: 'x^2 + y^2 - 6x + 4y - 12 = 0', id: 'e0'}]},
          {say: 'Group the x terms and the y terms, and move the number across.',
            do: [{math: 'x^2 - 6x + y^2 + 4y = 12', id: 'e1'}]},
          {say: 'Half of minus six is minus three. Half of four is two. Complete each square.',
            do: [{math: '(x - 3)^2 - 9 + (y + 2)^2 - 4 = 12', id: 'e2'}]},
          {say: 'Move the nine and the four across. Twelve plus nine plus four is twenty five.',
            do: [{math: '(x - 3)^2 + (y + 2)^2 = 25', id: 'e3'}, {box: 'e3'}]},
          {say: 'The centre is three, minus two, and the radius is five.',
            do: [{math: '\\text{centre } (3, -2), \\quad r = 5', id: 'e4'}]},
          {say: 'A common slip is forgetting the nine and the four, and getting twelve. Always balance both sides.',
            do: [{math: '(x - 3)^2 + (y + 2)^2 = 12', id: 'w', note: 'wrong: add $9$ and $4$ too'}, {strike: 'w'}]},
          {say: 'For x squared plus y squared plus two g x plus two f y plus c, the centre is minus g, minus f. And r squared is g squared plus f squared minus c.',
            do: [{clear: 'board'}, {math: 'x^2 + y^2 + 2gx + 2fy + c = 0', id: 'gf'}, {math: '(-g, -f), \\quad r^2 = g^2 + f^2 - c', id: 'gf2'}, {box: 'gf2'}]},
          {say: 'Your turn. Find the centre and the radius.',
            do: [{clear: 'board'}, {math: 'x^2 + y^2 - 2x - 8y + 8 = 0', id: 'tq'}, {try: 'Find the centre and radius of $x^2 + y^2 - 2x - 8y + 8 = 0$.', seconds: 8}]},
          {say: 'The centre is one, four. And r squared is one plus sixteen minus eight, which is nine. So the radius is three.',
            do: [{answer: '$(x - 1)^2 + (y - 4)^2 = 9$: centre $(1, 4)$, radius $3$'}]}
        ]
      },
      {
        chapter: 'Line and circle', layout: 'split',
        figure: {view: [-7, 7, -7, 7], equal: true, axes: true, grid: true, ticks: 1},
        beats: [
          {say: 'Where does the line y equals x minus one meet the circle x squared plus y squared equals twenty five? Here are both.',
            do: [{clear: 'all'}, {title: 'A line meets a circle'}, {draw: [{circle: [[0, 0], 5], color: 'blue'}, {fn: 'x-1', color: 'orange'}]}, {math: 'x^2 + y^2 = 25, \\quad y = x - 1', id: 'a1'}]},
          {say: 'At a crossing point both equations are true, so substitute the line into the circle.',
            do: [{math: 'x^2 + (x - 1)^2 = 25', id: 'a2'}]},
          {say: 'Expand, collect terms, and divide by two.',
            do: [{math: '2x^2 - 2x - 24 = 0 \\Rightarrow x^2 - x - 12 = 0', id: 'a3'}]},
          {say: 'It factorises as x minus four, times x plus three. So x is four, or minus three.',
            do: [{math: '(x - 4)(x + 3) = 0', id: 'a4'}, {math: 'x = 4 \\text{ or } x = -3', id: 'a5'}]},
          {say: 'Put those into the line to find y: three, and minus four. So the points are four, three and minus three, minus four.',
            do: [{draw: [{point: [4, 3], color: 'yellow', label: '$(4, 3)$', anchor: 'se'}, {point: [-3, -4], color: 'yellow'}, {label: [-5.6, -3.2], text: '$(-3, -4)$', color: 'yellow'}]}, {math: '(4, 3) \\text{ and } (-3, -4)', id: 'a6'}, {box: 'a6'}]},
          {say: 'Two solutions mean a chord. One repeated solution means a tangent. None means the line misses. The discriminant decides.',
            do: [{clear: 'board'}, {text: 'Two solutions, $b^2 - 4ac > 0$: a **chord**'}, {text: 'One repeated solution, $b^2 - 4ac = 0$: a **tangent**'}, {text: 'No solutions, $b^2 - 4ac < 0$: the line **misses**'}]}
        ]
      },
      {
        chapter: 'Tangents', layout: 'split',
        figure: {view: [-3.5, 9.5, -4, 10], equal: true, axes: true, grid: true, ticks: 1},
        beats: [
          {say: 'A tangent touches the circle at one point, and it is perpendicular to the radius there.',
            do: [{clear: 'all'}, {title: 'Tangent to a circle'},
              {draw: [{circle: [[3, 2], 5], color: 'blue'}, {seg: [[3, 2], [7, 5]], color: 'orange'}, {line: [[7, 5], [10, 1]], color: 'pink'}, {point: [7, 5], color: 'white', label: '$P$', anchor: 'ne'}]},
              {draw: {angle: [[3, 2], [7, 5], [10, 1]], right: true, color: 'muted'}}]},
          {say: 'From the centre, three, two, to P, seven, five, the radius goes up three while going across four.',
            do: [{math: 'm_{\\text{radius}} = \\dfrac{5 - 2}{7 - 3} = \\dfrac{3}{4}', id: 'g1'}]},
          {say: 'Perpendicular gradients multiply to minus one, so the tangent’s gradient is minus four thirds.',
            do: [{math: 'm_{\\text{tangent}} = -\\dfrac{4}{3}', id: 'g2'}]},
          {say: 'Use the point P: y minus five equals minus four thirds, times x minus seven.',
            do: [{math: 'y - 5 = -\\dfrac{4}{3}(x - 7)', id: 'g3'}]},
          {say: 'Multiply by three and tidy up: four x plus three y equals forty three.',
            do: [{math: '4x + 3y = 43', id: 'g4'}, {box: 'g4'}]}
        ]
      },
      {
        chapter: 'Exam style', layout: 'board',
        beats: [
          {say: 'Exam style. Show that y equals two x minus ten is a tangent to this circle, and find where it touches.',
            do: [{title: 'Show it is a tangent'}, {math: 'x^2 + y^2 = 20, \\quad y = 2x - 10', id: 'x1'}]},
          {say: 'Substitute the line into the circle.',
            do: [{math: 'x^2 + (2x - 10)^2 = 20', id: 'x2'}]},
          {say: 'Expand, collect, and divide by five.',
            do: [{math: '5x^2 - 40x + 80 = 0 \\Rightarrow x^2 - 8x + 16 = 0', id: 'x3'}]},
          {say: 'That is x minus four, squared, equals zero. One repeated solution: the line touches just once, so it is a tangent.',
            do: [{math: '(x - 4)^2 = 0', id: 'x4', note: 'repeated root'}]},
          {say: 'So x is four, and y is two times four minus ten, which is minus two. The point of contact is four, minus two.',
            do: [{math: 'y = 2(4) - 10 = -2', id: 'x5'}, {math: '\\text{contact point } (4, -2)', id: 'x6'}, {box: 'x6'}]}
        ]
      },
      {
        chapter: 'Two circles', layout: 'split',
        figure: {view: [-6.5, 12.7, -4.5, 4.5], equal: true, axes: true, grid: true, ticks: 2},
        beats: [
          {say: 'Two circles. One is at the origin with radius five. The other is at eight, zero with radius three.',
            do: [{clear: 'all'}, {title: 'Two circles'}, {draw: [{circle: [[0, 0], 5], color: 'blue'}, {circle: [[8, 0], 3], id: 'k2', color: 'green'}]}]},
          {say: 'The distance between the centres is eight, and five plus three is eight. So they touch at exactly one point.',
            do: [{math: 'd = 8 = 5 + 3', id: 'd1'}, {draw: [{point: [5, 0], id: 'T', color: 'yellow'}, {label: [5, 1.1], text: '$(5, 0)$', id: 'Tl', color: 'yellow'}]}]},
          {say: 'Make the second circle bigger and it cuts the first at two points. That happens when d is between the difference and the sum of the radii.',
            do: [{fade: 'T'}, {fade: 'Tl'}, {animate: {id: 'k2', to: {r: 4}, dur: 1.8}}, {math: 'r_1 - r_2 < d < r_1 + r_2', id: 'd2'}]},
          {say: 'To find where two circles cross, subtract one equation from the other. The squared terms cancel, leaving a straight line, the common chord.',
            do: [{draw: [{point: [4.5625, 2.0453], color: 'yellow'}, {point: [4.5625, -2.0453], color: 'yellow'}]}, {text: 'Subtract the equations: $x^2$ and $y^2$ cancel, leaving the **common chord**.'}]}
        ]
      },
      {
        chapter: 'Recap', layout: 'board',
        beats: [
          {say: 'Recap. A circle with centre a, b and radius r has this equation. The signs in the brackets flip.',
            do: [{title: 'Summary'}, {math: '(x - a)^2 + (y - b)^2 = r^2', id: 'r1'}, {box: 'r1'}]},
          {say: 'Expanded form? Complete the square. Line and circle? Substitute, then use the discriminant.',
            do: [{text: 'Expanded form: **complete the square**'}, {text: 'Line and circle: **substitute**, then the discriminant'}]},
          {say: 'Tangent? It is perpendicular to the radius. Two circles? Compare the distance between centres with the radii.',
            do: [{text: 'Tangent: **perpendicular** to the radius'}, {text: 'Two circles: touch when $d = r_1 + r_2$ or $d = |r_1 - r_2|$'}]}
        ]
      }
    ]
  }
};
