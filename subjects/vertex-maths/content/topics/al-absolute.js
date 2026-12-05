// Absolute value, floor and piecewise functions for contests: |x − a| as a distance, solving equations and
// inequalities by cases (and checking the cases), minimising a sum of absolute values at the median, graphs of
// |x| shapes and the areas they enclose, the floor and fractional parts x = ⌊x⌋ + {x}, floor equations, counting
// with ⌊n/k⌋ (Legendre’s formula for zeros of n!), and piecewise-defined functions.
import {tex, gcd, lcm} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** Lowest-terms 'p/q' for an `exact` answer. */
const fr = (p, q) => { const g = gcd(p, q) || 1; let a = p / g, b = q / g; if (b < 0) { a = -a; b = -b; } return b === 1 ? `${a}` : `${a}/${b}`; };
/** |x − a| in TeX, with a = 0 → |x| and a < 0 → |x + 3|. */
const absx = (a, k = 1, v = 'x') => `|${k === 1 ? '' : k}${v}${a === 0 ? '' : a > 0 ? ` - ${a}` : ` + ${-a}`}|`;
/** (x − a) as text for an expression to compile in figures. */
const absFn = a => `abs(x${a === 0 ? '' : a > 0 ? `-${a}` : `+${-a}`})`;
/** Count the integers in [lo, hi] that pass a test. */
const countInts = (lo, hi, test) => { let c = 0; for (let x = lo; x <= hi; x++) if (test(x)) c++; return c; };
/** Number line with ticks at every integer. */
const line = view => ({view, axes: 'x', ticks: 1});
/** A staircase for y = ⌊x⌋ from x = a to b: flat segments with a filled dot at each left end. */
const stairs = (a, b) => {
  const out = [];
  for (let n = a; n < b; n++) out.push({seg: [[n, n], [n + 1, n]], id: `s${n - a}`, color: 'blue'});
  for (let n = a; n < b; n++) out.push({point: [n, n], id: `d${n - a}`, color: 'blue'});
  return out;
};
const NAMES = ['Ava', 'Ben', 'Chloe', 'Dev', 'Ella', 'Finn'];

export default {
  id: 'al-absolute',
  title: 'Absolute value, floor & piecewise',
  unit: 'algebra',
  tier: 'contest',
  requires: ['al-equations'],
  contests: ['AMC 10', 'AMC 12', 'UKMT Senior', 'AIME'],
  summary: 'Read |x − a| as a distance, solve absolute-value equations and inequalities by cases, minimise sums of distances at the median, find areas bounded by V-shaped graphs, and handle floors, fractional parts and piecewise functions.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Absolute values and floors are **piecewise** functions: on each side of a critical point they are ordinary linear expressions, but the formula changes at the joins. Almost every problem is solved the same way: find the critical points, split into cases, solve each case, and **check** each answer against the case it came from. The pictures help too: $|x - a|$ is a distance, and the graphs are made of straight pieces.',
    sections: [
      {
        title: 'Absolute value as distance',
        body: [
          '$|x|$ is the distance from $x$ to $0$, so $|x - a|$ is the distance from $x$ to $a$ on the number line. Then $|x - 3| = 5$ says $x$ is $5$ away from $3$: $x = 8$ or $x = -2$. And $|x + 2| = |x - 6|$ says $x$ is equally far from $-2$ and $6$, so it is the midpoint, $x = 2$.',
          'Inequalities become intervals: $|x - a| \\le r$ means $a - r \\le x \\le a + r$, while $|x - a| > r$ means $x$ lies **outside** that interval. So $|x - 5| \\le 3$ holds for the $7$ integers $2, 3, \\dots, 8$.'
        ],
        formula: '|x - a| \\le r \\iff a - r \\le x \\le a + r'
      },
      {
        title: 'Solving by cases',
        body: [
          'For $|f(x)| = g(x)$, solve $f(x) = g(x)$ and $f(x) = -g(x)$, then keep only answers with $g(x) \\ge 0$. For $|2x - 5| = x + 1$: $x = 6$ or $3x = 4$, and both make $x + 1$ positive, so $x = 6$ or $x = \\tfrac43$. For $|2x - 5| = x - 4$ the same steps give $x = 1$ and $x = 3$, but $x - 4 < 0$ for both: **no** solutions.',
          'With several absolute values, mark the critical points (where each inside is zero) and treat each interval separately. For $|x - 1| + |x + 2| = 7$: on $x \\ge 1$ it is $2x + 1 = 7$, so $x = 3$; on $-2 \\le x \\le 1$ it is the constant $3$, so no solution there; on $x \\le -2$ it is $-2x - 1 = 7$, so $x = -4$.'
        ],
        tip: 'The triangle inequality $|a + b| \\le |a| + |b|$ holds with equality exactly when $a$ and $b$ have the same sign (or one is $0$).'
      },
      {
        title: 'Minimising a sum of distances',
        body: [
          '$f(x) = |x - a_1| + |x - a_2| + \\dots + |x - a_n|$ is the total distance from $x$ to the points $a_i$. Moving $x$ one step to the right adds $1$ for each point on its left and removes $1$ for each point on its right, so you should move towards the side with **more** points and stop where they balance: at the **median**.',
          'With an odd number of points the minimum is at the middle point. With an even number, every $x$ between the two middle points gives the same minimum. For $1, 4, 6, 10$ the minimum is $(10 - 1) + (6 - 4) = 11$, for any $4 \\le x \\le 6$: pair the outermost points, then the next pair, and so on.'
        ],
        formula: '\\min \\sum |x - a_i| \\text{ is reached at the median of the } a_i'
      },
      {
        title: 'Graphs and areas',
        body: [
          '$y = |x - h| + k$ is a V with its corner at $(h, k)$. A sum of absolute values is a chain of straight pieces whose slope changes at each critical point: $y = |x - 1| + |x - 3|$ has slope $-2$, then $0$, then $2$.',
          '$|x| + |y| = k$ is a square standing on a corner, with vertices $(\\pm k, 0)$ and $(0, \\pm k)$. Its diagonals have length $2k$, so its area is $\\tfrac12 (2k)(2k) = 2k^2$. Shifting to $|x - h| + |y - v| = k$ moves the square but does not change its area.',
          'For the area between a V-shaped graph and a horizontal line, find where they meet and split the region into triangles and trapezia.'
        ],
        formula: '|x| + |y| \\le k \\text{ has area } 2k^2'
      },
      {
        title: 'Floor, fractional part and piecewise functions',
        body: [
          'The **floor** $\\lfloor x \\rfloor$ is the greatest integer $\\le x$, and the **ceiling** $\\lceil x \\rceil$ is the least integer $\\ge x$. Careful with negatives: $\\lfloor -2.3 \\rfloor = -3$. The **fractional part** is $\\{x\\} = x - \\lfloor x \\rfloor$, so every real number is $x = n + f$ with $n = \\lfloor x \\rfloor$ an integer and $0 \\le f < 1$.',
          'To solve a floor equation, write $n = \\lfloor x \\rfloor$ and use $n \\le x < n + 1$. For $x\\lfloor x \\rfloor = 28$ with $x > 0$: $x = \\tfrac{28}{n}$ and $n \\le \\tfrac{28}{n} < n + 1$, so $n^2 \\le 28 < n^2 + n$. Only $n = 5$ works, giving $x = \\tfrac{28}{5}$.',
          '$\\lfloor \\tfrac nk \\rfloor$ counts the multiples of $k$ in $1, 2, \\dots, n$. Hence the number of zeros at the end of $n!$ (Legendre’s formula for the power of $5$) is $\\lfloor \\tfrac n5 \\rfloor + \\lfloor \\tfrac{n}{25} \\rfloor + \\lfloor \\tfrac{n}{125} \\rfloor + \\dots$: for $100!$ it is $20 + 4 = 24$.',
          'A **piecewise** function uses different rules on different intervals. Work out which rule applies before every evaluation, especially in compositions like $f(f(1))$.'
        ],
        formula: 'x = \\lfloor x \\rfloor + \\{x\\}, \\qquad 0 \\le \\{x\\} < 1'
      }
    ],
    keyFacts: [
      {label: '$|x - a|$ is the distance from $x$ to $a$', tex: '|x - a| \\le r \\iff a - r \\le x \\le a + r'},
      {label: 'Check every case of $|f(x)| = g(x)$', tex: 'f = \\pm g, \\ \\text{keep only } g(x) \\ge 0'},
      {label: 'A sum of distances is least at the median', tex: '\\min \\textstyle\\sum |x - a_i| \\text{ at the median}'},
      {label: 'Area inside $|x| + |y| = k$', tex: '2k^2'},
      {label: 'Floor and fractional part', tex: 'x = \\lfloor x \\rfloor + \\{x\\}, \\ \\ 0 \\le \\{x\\} < 1'},
      {label: 'Multiples of $k$ up to $n$', tex: '\\lfloor n / k \\rfloor'},
      {label: 'Zeros at the end of $n!$', tex: '\\lfloor \\tfrac n5 \\rfloor + \\lfloor \\tfrac{n}{25} \\rfloor + \\lfloor \\tfrac{n}{125} \\rfloor + \\cdots'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Two cases and a check',
      level: 1,
      question: 'Find the sum of all real solutions of $|2x - 5| = x + 1$.',
      steps: [
        {text: 'An absolute value equals $x + 1$ when the inside is $x + 1$ or $-(x + 1)$. Write both cases.', tex: '2x - 5 = x + 1 \\quad\\text{or}\\quad 2x - 5 = -x - 1'},
        {text: 'Solve each linear equation.', tex: 'x = 6 \\quad\\text{or}\\quad x = \\tfrac43'},
        {text: 'An absolute value is never negative, so the right side $x + 1$ must be $\\ge 0$. It is $7$ and $\\tfrac73$, so both solutions are genuine (check: $|7| = 7$ and $|-\\tfrac73| = \\tfrac73$).', tex: '6 + \\tfrac43 = \\tfrac{22}{3}'}
      ],
      answer: '$\\dfrac{22}{3}$'
    },
    {
      title: 'The median minimises',
      level: 2,
      question: 'Find the smallest value of $|x - 1| + |x - 4| + |x - 6| + |x - 10|$ for real $x$.',
      steps: [
        {text: 'Read each term as a distance: we want the point $x$ whose total distance to $1, 4, 6, 10$ is least.'},
        {text: 'Pair the outermost points. For any $x$, the distances to $1$ and $10$ add to at least $10 - 1 = 9$ (the triangle inequality), with equality when $x$ is between them.', tex: '|x - 1| + |x - 10| \\ge 9'},
        {text: 'Likewise the distances to $4$ and $6$ add to at least $2$, with equality for $4 \\le x \\le 6$.', tex: '|x - 4| + |x - 6| \\ge 2'},
        {text: 'Any $x$ between $4$ and $6$ (between the two medians) achieves both equalities at once, so the minimum is the sum of the bounds.', tex: '9 + 2 = 11'}
      ],
      answer: '$11$, for every $x$ with $4 \\le x \\le 6$'
    },
    {
      title: 'Area between a graph and a line',
      level: 2,
      question: 'Find the area of the region enclosed by the graph of $y = |x - 1| + |x - 3|$ and the line $y = 6$.',
      steps: [
        {text: 'Remove the absolute values on each side of the critical points $1$ and $3$, because the formula changes there.', tex: 'y = \\begin{cases} 4 - 2x & x \\le 1 \\\\ 2 & 1 \\le x \\le 3 \\\\ 2x - 4 & x \\ge 3 \\end{cases}'},
        {text: 'Find where the graph meets $y = 6$: $4 - 2x = 6$ gives $x = -1$, and $2x - 4 = 6$ gives $x = 5$.'},
        {text: 'The region is a trapezium: its top side runs from $x = -1$ to $x = 5$ (length $6$), its bottom side from $1$ to $3$ (length $2$), and its height is $6 - 2 = 4$.', tex: '\\text{Area} = \\frac{6 + 2}{2} \\times 4 = 16'}
      ],
      answer: '$16$'
    },
    {
      title: 'A floor equation',
      level: 3,
      question: 'Find the positive real number $x$ such that $x \\lfloor x \\rfloor = 28$.',
      steps: [
        {text: 'Name the unknown integer: let $n = \\lfloor x \\rfloor$. Since $x > 0$ and $xn = 28$, $n$ is a positive integer and $x = \\tfrac{28}{n}$.'},
        {text: 'The floor condition $n \\le x < n + 1$ becomes a condition on $n$ alone, after multiplying by $n > 0$.', tex: 'n \\le \\frac{28}{n} < n + 1 \\iff n^2 \\le 28 < n^2 + n'},
        {text: 'Test integers: $n = 4$ gives $16 \\le 28 < 20$ (false); $n = 5$ gives $25 \\le 28 < 30$ (true); $n = 6$ gives $36 \\le 28$ (false).', tex: 'n = 5'},
        {text: 'So $x = \\tfrac{28}{5} = 5.6$. Check: $\\lfloor 5.6 \\rfloor = 5$ and $5.6 \\times 5 = 28$.'}
      ],
      answer: '$x = \\dfrac{28}{5}$'
    },
    {
      title: 'Counting different floors',
      level: 3,
      question: 'How many different numbers appear in the list $\\left\\lfloor \\dfrac{1^2}{20} \\right\\rfloor, \\left\\lfloor \\dfrac{2^2}{20} \\right\\rfloor, \\dots, \\left\\lfloor \\dfrac{20^2}{20} \\right\\rfloor$?',
      steps: [
        {text: 'Look at the jump between neighbours: $\\dfrac{(k + 1)^2}{20} - \\dfrac{k^2}{20} = \\dfrac{2k + 1}{20}$. Whether this is below or above $1$ decides everything.'},
        {text: 'For $k \\le 9$ the jump is less than $1$, so consecutive floors differ by $0$ or $1$ and no value is skipped. The terms for $k = 1, \\dots, 10$ run from $0$ to $\\lfloor 100/20 \\rfloor = 5$ and take all $6$ values.', tex: '0, 1, 2, 3, 4, 5'},
        {text: 'For $k \\ge 10$ the jump is more than $1$, so the floors for $k = 10, 11, \\dots, 20$ are all different: the $10$ terms for $k = 11, \\dots, 20$ give $10$ new values.', tex: '6 + 10 = 16'}
      ],
      answer: '$16$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '$|x - 3| = -2$ gives $x = 1$ or $x = 5$.',
      right: 'There are no solutions.',
      why: 'An absolute value is a distance, so it is never negative. Check: $|1 - 3| = 2$, not $-2$.'
    },
    {
      wrong: 'Solving $|2x - 5| = x - 4$ and keeping $x = 1$ and $x = 3$.',
      right: 'Neither works: the right side $x - 4$ is negative at both, so there are no solutions.',
      why: 'Splitting into $f = \\pm g$ silently assumes $g \\ge 0$. Every case answer must be checked in the original equation.'
    },
    {
      wrong: '$\\lfloor -2.3 \\rfloor = -2$.',
      right: '$\\lfloor -2.3 \\rfloor = -3$ and $\\{-2.3\\} = 0.7$.',
      why: 'The floor rounds **down**, towards $-\\infty$, not towards zero. The fractional part is always in $[0, 1)$.'
    },
    {
      wrong: '$|x - 1| + |x - 2| + |x - 9|$ is smallest at the mean, $x = 4$.',
      right: 'It is smallest at the median, $x = 2$, where it equals $8$ (at $x = 4$ it is $10$).',
      why: 'Moving $x$ changes each distance by the same amount, so only the **number** of points on each side matters, not how far away they are.'
    },
    {
      wrong: '$\\lfloor x + y \\rfloor = \\lfloor x \\rfloor + \\lfloor y \\rfloor$.',
      right: '$\\lfloor x + y \\rfloor$ is $\\lfloor x \\rfloor + \\lfloor y \\rfloor$ or one more: $\\lfloor 0.6 + 0.6 \\rfloor = 1$ but $\\lfloor 0.6 \\rfloor + \\lfloor 0.6 \\rfloor = 0$.',
      why: 'The fractional parts can add up to $1$ or more. It is safe to add an **integer**: $\\lfloor x + n \\rfloor = \\lfloor x \\rfloor + n$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Find the sum of all the solutions of $|x - 7| = 4$.',
      answer: {type: 'number', value: 14},
      hint: 'Which numbers are at distance $4$ from $7$?',
      solution: ['$|x - 7| = 4$ means $x$ is $4$ away from $7$: $x = 3$ or $x = 11$.', 'The sum is $3 + 11 = 14$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'How many integers $x$ satisfy $|x - 5| \\le 3$?',
      answer: {type: 'number', value: 7},
      hint: 'Which numbers are within $3$ of $5$?',
      solution: ['$|x - 5| \\le 3$ means $2 \\le x \\le 8$.', 'The integers $2, 3, \\dots, 8$: there are $7$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Evaluate $\\lfloor 3.7 \\rfloor + \\lfloor -3.7 \\rfloor + \\lceil 2.1 \\rceil$.',
      answer: {type: 'number', value: 2},
      hint: 'The floor rounds down (towards $-\\infty$) and the ceiling rounds up.',
      solution: ['$\\lfloor 3.7 \\rfloor = 3$ and $\\lfloor -3.7 \\rfloor = -4$, because $-4$ is the greatest integer below $-3.7$.', '$\\lceil 2.1 \\rceil = 3$.', 'The total is $3 - 4 + 3 = 2$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Solve $|x + 2| = |x - 6|$.',
      figure: {...line([-4, 8, -1, 1.5]), items: [{point: [-2, 0], color: 'yellow'}, {point: [6, 0], color: 'yellow'}]},
      answer: {type: 'number', value: 2},
      hint: '$|x + 2|$ is the distance from $x$ to $-2$.',
      solution: ['The equation says $x$ is the same distance from $-2$ as from $6$.', 'So $x$ is the midpoint: $x = \\dfrac{-2 + 6}{2} = 2$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The function $f$ is defined by $f(x) = \\begin{cases} 2x + 1 & \\text{if } x < 3 \\\\ x^2 - 4 & \\text{if } x \\ge 3. \\end{cases}$ Find $f(f(1))$.',
      answer: {type: 'number', value: 5},
      hint: 'Work from the inside out, and check which rule applies each time.',
      solution: ['$1 < 3$, so $f(1) = 2 \\times 1 + 1 = 3$.', '$3 \\ge 3$, so $f(3) = 3^2 - 4 = 5$.', 'So $f(f(1)) = 5$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Find all real $x$ with $|2x - 3| = x + 6$.',
      answer: {type: 'set', values: [9, -1]},
      hint: 'Either $2x - 3 = x + 6$ or $2x - 3 = -(x + 6)$. Then check.',
      solution: ['$2x - 3 = x + 6$ gives $x = 9$.', '$2x - 3 = -x - 6$ gives $3x = -3$, so $x = -1$.', 'Both make $x + 6 > 0$ ($15$ and $5$), so both are solutions.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find all real $x$ with $|x - 1| + |x + 2| = 7$.',
      answer: {type: 'set', values: [3, -4]},
      hint: 'Split the number line at $x = -2$ and $x = 1$.',
      solution: ['For $x \\ge 1$: $(x - 1) + (x + 2) = 2x + 1 = 7$, so $x = 3$.', 'For $-2 \\le x \\le 1$: $(1 - x) + (x + 2) = 3 \\ne 7$, so no solutions.', 'For $x \\le -2$: $(1 - x) - (x + 2) = -2x - 1 = 7$, so $x = -4$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Five friends live on a long straight road, at the points $2$, $5$, $9$, $13$ and $20$ km from the start. They want to meet at a point on the road so that the total distance they walk is as small as possible. What is that total distance, in km?',
      answer: {type: 'number', value: 26},
      hint: 'The total distance is $|x - 2| + |x - 5| + \\dots + |x - 20|$. Where is a sum of distances smallest?',
      solution: ['A sum of distances is smallest at the median of the points, here $x = 9$.', 'The total is $7 + 4 + 0 + 4 + 11 = 26$ km.', '(Pairing: $(20 - 2) + (13 - 5) = 26$.)']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'What is the area of the region enclosed by the graph of $|x| + |y| = 5$?',
      figure: {view: [-6, 6, -6, 6], axes: true, grid: true, equal: true, items: [{poly: [[5, 0], [0, 5], [-5, 0], [0, -5]], color: 'blue'}]},
      answer: {type: 'number', value: 50},
      hint: 'In the first quadrant the graph is $x + y = 5$. What shape do the four quadrants make?',
      solution: ['The graph is a square with vertices $(\\pm5, 0)$ and $(0, \\pm5)$.', 'Its diagonals both have length $10$, so its area is $\\tfrac12 \\times 10 \\times 10 = 50$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'How many integers $x$ satisfy $|x - 3| + |x + 4| \\le 11$?',
      answer: {type: 'number', value: 12},
      hint: 'For $x$ between $-4$ and $3$ the sum is constant. What is it?',
      solution: ['For $-4 \\le x \\le 3$ the sum is the distance from $-4$ to $3$, which is $7 \\le 11$: all $8$ of these integers work.', 'For $x > 3$: $2x + 1 \\le 11$, so $x = 4, 5$. For $x < -4$: $-2x - 1 \\le 11$, so $x = -5, -6$.', 'In total $8 + 2 + 2 = 12$ integers, from $-6$ to $5$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Find the real number $x$ with $x + \\lfloor x \\rfloor = 20.6$.',
      answer: {type: 'number', value: 10.6},
      hint: 'Write $x = n + f$ with $n$ an integer and $0 \\le f < 1$.',
      solution: ['With $x = n + f$: $2n + f = 20.6$.', '$2n$ is an even integer and $0 \\le f < 1$, so $2n = 20$ and $f = 0.6$.', 'So $x = 10.6$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'How many of the integers $1, 2, 3, \\dots, 1000$ are multiples of $7$ but not multiples of $49$?',
      answer: {type: 'number', value: 122},
      hint: 'The number of multiples of $k$ up to $n$ is $\\lfloor n/k \\rfloor$.',
      solution: ['Multiples of $7$: $\\lfloor 1000/7 \\rfloor = 142$.', 'Multiples of $49$ (all of which are multiples of $7$): $\\lfloor 1000/49 \\rfloor = 20$.', '$142 - 20 = 122$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'Find the area of the region enclosed by the graph of $y = |x - 2| + |x + 2|$ and the line $y = 8$.',
      figure: {view: [-6, 6, -1, 10], axes: true, grid: true, items: [{fn: 'abs(x-2)+abs(x+2)', color: 'blue'}, {line: [[0, 8], [1, 8]], color: 'pink'}]},
      answer: {type: 'number', value: 24},
      hint: 'Write the graph without absolute values on $x \\le -2$, $-2 \\le x \\le 2$ and $x \\ge 2$.',
      solution: ['For $-2 \\le x \\le 2$, $y = 4$. For $x \\ge 2$, $y = 2x$; for $x \\le -2$, $y = -2x$. These meet $y = 8$ at $x = \\pm4$.', 'The region is a trapezium with parallel sides $8$ (from $-4$ to $4$) and $4$ (from $-2$ to $2$), and height $8 - 4 = 4$.', 'Area $= \\dfrac{8 + 4}{2} \\times 4 = 24$.']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: 'How many real solutions does $\\big|\\,|x - 3| - 2\\,\\big| = 1$ have?',
      answer: {type: 'number', value: 4},
      hint: 'Peel off the outer absolute value first.',
      solution: ['$|x - 3| - 2 = \\pm 1$, so $|x - 3| = 3$ or $|x - 3| = 1$.', '$|x - 3| = 3$ gives $x = 0, 6$; $|x - 3| = 1$ gives $x = 2, 4$.', 'So there are $4$ solutions.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'How many different numbers are in the list $\\left\\lfloor \\dfrac{1^2}{100} \\right\\rfloor, \\left\\lfloor \\dfrac{2^2}{100} \\right\\rfloor, \\left\\lfloor \\dfrac{3^2}{100} \\right\\rfloor, \\dots, \\left\\lfloor \\dfrac{100^2}{100} \\right\\rfloor$?',
      answer: {type: 'number', value: 76},
      hint: 'Compare the jump $\\dfrac{2k + 1}{100}$ between neighbouring terms with $1$.',
      solution: ['For $k \\le 49$ the jump $\\tfrac{2k + 1}{100}$ is less than $1$, so the terms for $k = 1, \\dots, 50$ take every value from $0$ to $\\lfloor 2500/100 \\rfloor = 25$: $26$ values.', 'For $k \\ge 50$ the jump is more than $1$, so the terms for $k = 51, \\dots, 100$ are all different and all bigger than $25$: $50$ more values.', 'In total $26 + 50 = 76$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Find the sum of the squares of all real solutions of $x^2 - 5\\lfloor x \\rfloor + 4 = 0$.',
      answer: {type: 'number', value: 34},
      hint: 'Let $n = \\lfloor x \\rfloor$, so $x^2 = 5n - 4$. Which integers $n$ allow $n \\le x < n + 1$?',
      solution: ['$x^2 = 5n - 4 \\ge 0$ forces $n \\ge 1$, so $x = \\sqrt{5n - 4} > 0$.', 'We need $n^2 \\le 5n - 4 < (n + 1)^2$. The left part is $(n - 1)(n - 4) \\le 0$, so $1 \\le n \\le 4$; the right part, $n^2 - 3n + 5 > 0$, is always true.', 'So $x^2 = 1, 6, 11, 16$ (that is $x = 1, \\sqrt6, \\sqrt{11}, 4$), and the sum of the squares is $34$.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Evaluate $\\lfloor \\sqrt1 \\rfloor + \\lfloor \\sqrt2 \\rfloor + \\lfloor \\sqrt3 \\rfloor + \\dots + \\lfloor \\sqrt{100} \\rfloor$.',
      answer: {type: 'number', value: 625},
      hint: 'For how many $k$ is $\\lfloor \\sqrt k \\rfloor$ equal to $n$?',
      solution: ['$\\lfloor \\sqrt k \\rfloor = n$ exactly when $n^2 \\le k < (n + 1)^2$: that is $2n + 1$ values of $k$.', 'So $n = 1, \\dots, 9$ contribute $\\sum n(2n + 1) = 2 \\times 285 + 45 = 615$, and $k = 100$ adds $10$.', 'The total is $625$.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'A function on the integers satisfies $f(n) = n - 3$ for $n \\ge 10$ and $f(n) = f(f(n + 5))$ for $n < 10$. Find $f(7)$.',
      answer: {type: 'number', value: 8},
      hint: 'Unwind the definition carefully, using the first rule as soon as the input is $10$ or more.',
      solution: ['$f(7) = f(f(12)) = f(9)$, since $f(12) = 9$.', '$f(9) = f(f(14)) = f(11) = 8$.', 'So $f(7) = 8$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // |kx − a| = r: solve, or sum / product / larger solution
      id: 'g-abs-eq', level: 1,
      make(r) {
        let k, x1, x2;
        do { k = r.pick([1, 1, 2, 3]); x1 = r.int(-9, 9); x2 = r.int(-9, 12); } while (x2 <= x1 || (k * (x1 + x2)) % 2 !== 0);
        const a = k * (x1 + x2) / 2, rr = k * (x2 - x1) / 2;
        const ask = r.pick(['set', 'sum', 'product', 'larger']);
        const lhs = absx(a, k);
        const prompt = ask === 'set' ? `Solve $${lhs} = ${rr}$.`
          : ask === 'sum' ? `Find the sum of all the solutions of $${lhs} = ${rr}$.`
            : ask === 'product' ? `Find the product of all the solutions of $${lhs} = ${rr}$.`
              : `Find the larger solution of $${lhs} = ${rr}$.`;
        const value = ask === 'sum' ? x1 + x2 : ask === 'product' ? x1 * x2 : x2;
        const inside = `${k === 1 ? '' : k}x ${a === 0 ? '' : a > 0 ? `- ${a}` : `+ ${-a}`}`;
        return {
          calc: false,
          prompt,
          answer: ask === 'set' ? {type: 'set', values: [x1, x2]} : {type: 'number', value},
          hint: `The inside, $${inside}$, must be $${rr}$ or $-${rr}$.`,
          solution: [`$${inside} = ${rr}$ gives $x = ${x2}$, and $${inside} = -${rr}$ gives $x = ${x1}$.`,
            ask === 'set' ? `So $x = ${x1}$ or $x = ${x2}$.` : ask === 'sum' ? `The sum is $${x1} + ${x2 < 0 ? `(${x2})` : x2} = ${x1 + x2}$.` : ask === 'product' ? `The product is $${x1} \\times ${x2 < 0 ? `(${x2})` : x2} = ${x1 * x2}$.` : `The larger is $${x2}$.`]
        };
      }
    },
    {
      // Count integers in |kx − a| < r, ≤ r, or in a band p ≤ |x − a| ≤ q
      id: 'g-abs-count', level: 1,
      make(r) {
        const a = r.int(-12, 15);
        if (r.chance(0.3)) {
          const p = r.int(1, 5), q = p + r.int(2, 8);
          const c = countInts(a - q - 1, a + q + 1, x => Math.abs(x - a) >= p && Math.abs(x - a) <= q);
          return {
            calc: false,
            prompt: `How many integers $x$ satisfy $${p} \\le ${absx(a)} \\le ${q}$?`,
            answer: {type: 'number', value: c},
            hint: `Read $${absx(a)}$ as the distance from $x$ to $${a}$.`,
            solution: [`$x$ is between $${p}$ and $${q}$ away from $${a}$, on either side.`, `On each side there are $${q} - ${p} + 1 = ${q - p + 1}$ integers, so $${c}$ in total.`]
          };
        }
        const k = r.pick([1, 1, 2, 3]), rr = r.int(2, 15), strict = r.chance(0.5);
        const c = countInts(-100, 100, x => strict ? Math.abs(k * x - a) < rr : Math.abs(k * x - a) <= rr);
        const lo = (a - rr) / k, hi = (a + rr) / k;
        const fmt = v => Number.isInteger(v) ? `${v}` : tex.frac(Math.round(v * k), k);
        return {
          calc: false,
          prompt: `How many integers $x$ satisfy $${absx(a, k)} ${strict ? '<' : '\\le'} ${rr}$?`,
          answer: {type: 'number', value: c},
          hint: 'An absolute value inequality $|u| < r$ means $-r < u < r$.',
          solution: [`$-${rr} ${strict ? '<' : '\\le'} ${k === 1 ? '' : k}x ${a === 0 ? '' : a > 0 ? `- ${a}` : `+ ${-a}`} ${strict ? '<' : '\\le'} ${rr}$, so $${fmt(lo)} ${strict ? '<' : '\\le'} x ${strict ? '<' : '\\le'} ${fmt(hi)}$.`,
            `Counting the integers in this interval gives $${c}$.`]
        };
      }
    },
    {
      // |x − a| + |x − b| = c, or |px − q| = x + s with a case to reject
      id: 'g-abs-cases', level: 2,
      make(r) {
        if (r.chance(0.5)) {
          let a, b, c;
          do { a = r.int(-9, 6); b = r.int(a + 1, 12); c = r.int(b - a + 1, b - a + 12); } while ((a + b + c) % 2 !== 0);
          const s1 = (a + b - c) / 2, s2 = (a + b + c) / 2;
          return {
            calc: false,
            prompt: `Find all real $x$ with $${absx(a)} + ${absx(b)} = ${c}$.`,
            answer: {type: 'set', values: [s1, s2]},
            hint: `Split the number line at $x = ${a}$ and $x = ${b}$.`,
            solution: [`Between $${a}$ and $${b}$ the sum is the constant $${b - a}$, which is not $${c}$.`,
              `For $x \\ge ${b}$: $2x ${tex.coef(-(a + b), '')} = ${c}$, so $x = ${s2}$. For $x \\le ${a}$: $${tex.coef(a + b, '', true)} - 2x = ${c}$, so $x = ${s1}$.`,
              `So $x = ${s1}$ or $x = ${s2}$.`]
          };
        }
        // |px − q| = mx + s, built from the two case answers x1 (inside = +rhs) and x2 (inside = −rhs)
        let p, m, s, x1, q, x2;
        do {
          p = r.int(1, 4); m = r.int(1, 3); x1 = r.int(-6, 9); x2 = r.int(-6, 9);
          q = ((p - m) * x1 + (p + m) * x2) / 2; s = ((p - m) * x1 - (p + m) * x2) / 2;
        } while (p === m || x1 === x2 || !Number.isInteger(q) || !Number.isInteger(s) || q === 0 || Math.abs(s) > 12 || (m * x1 + s < 0 && m * x2 + s < 0));
        const g = v => m * v + s;
        const sols = [x1, x2].filter(v => g(v) >= 0);
        const rhs = `${m === 1 ? '' : m}x ${s === 0 ? '' : s > 0 ? `+ ${s}` : `- ${-s}`}`;
        const inside = `${p === 1 ? '' : p}x ${q > 0 ? `- ${q}` : `+ ${-q}`}`;
        const verdict = v => g(v) >= 0 ? `$x = ${v}$ gives $${rhs} = ${g(v)} \\ge 0$, so it is a solution` : `$x = ${v}$ gives $${rhs} = ${g(v)} < 0$, so it is rejected`;
        return {
          calc: false,
          prompt: `Find all real $x$ with $|${inside}| = ${rhs}$.`,
          answer: {type: 'set', values: sols},
          hint: `Solve $${inside} = \\pm(${rhs})$, then check that $${rhs} \\ge 0$.`,
          solution: [`$${inside} = ${rhs}$ gives $x = ${x1}$; $${inside} = -(${rhs})$ gives $x = ${x2}$.`,
            `${verdict(x1)}; ${verdict(x2)}.`, `So the solution${sols.length > 1 ? 's are' : ' is'} $x = ${sols.join('$ and $x = ')}$.`]
        };
      }
    },
    {
      // Minimise a sum of distances (houses on a road, or |x − 1| + … + |x − n|)
      id: 'g-median', level: 2,
      make(r) {
        if (r.chance(0.3)) {
          const n = r.int(5, 60);
          const f = x => { let t = 0; for (let k = 1; k <= n; k++) t += Math.abs(x - k); return t; };
          const m = Math.floor((n + 1) / 2), best = f(m);
          return {
            calc: false,
            prompt: `Find the smallest value of $|x - 1| + |x - 2| + |x - 3| + \\dots + |x - ${n}|$ for real $x$.`,
            answer: {type: 'number', value: best},
            hint: 'Where is a sum of distances to some points smallest?',
            solution: [`The sum is least at the median of $1, \\dots, ${n}$, ${n % 2 ? `$x = ${m}$` : `any $x$ between $${m}$ and $${m + 1}$`}.`,
              `Pair the points from the outside in: $(${n} - 1) + (${n - 1} - 2) + \\dots$, the widths of the nested intervals.`,
              `This gives $${best}$ (that is, $\\lfloor ${n}^2/4 \\rfloor$).`]
          };
        }
        const k = r.int(3, 6);
        let pts;
        do { pts = Array.from({length: k}, () => r.int(0, 30)).sort((x, y) => x - y); } while (new Set(pts).size !== k);
        const f = x => pts.reduce((t, a) => t + Math.abs(x - a), 0);
        const best = Math.min(...pts.map(f));
        const mid = k % 2 ? `the median, $${pts[(k - 1) / 2]}$` : `any point between $${pts[k / 2 - 1]}$ and $${pts[k / 2]}$`;
        const pairs = [];
        for (let i = 0; i < Math.floor(k / 2); i++) pairs.push(`(${pts[k - 1 - i]} - ${pts[i]})`);
        const who = r.pick(['friends', 'shops', 'houses']);
        const prompt = who === 'friends'
          ? `${k} friends live along a straight road, at ${pts.slice(0, -1).map(p => `$${p}$`).join(', ')} and $${pts[k - 1]}$ km from one end. They meet at a point on the road chosen to make the total distance walked as small as possible. What is that total, in km?`
          : who === 'shops'
            ? `A delivery depot is to be built on a straight road with ${k} shops at positions ${pts.slice(0, -1).map(p => `$${p}$`).join(', ')} and $${pts[k - 1]}$ km. A van makes one return trip to each shop, so the daily distance is twice the sum of the distances from the depot to the shops. What is the smallest possible daily distance, in km?`
            : `Find the smallest value of $${pts.map(p => absx(p)).join(' + ')}$ for real $x$.`;
        const value = who === 'shops' ? 2 * best : best;
        return {
          calc: false,
          prompt,
          answer: {type: 'number', value},
          hint: 'A sum of distances to several points is smallest at their median.',
          solution: [`The sum of distances is least at ${mid}.`, `Pairing the outermost points: $${pairs.join(' + ')} = ${best}$.`, who === 'shops' ? `Doubling for the return trips gives $${value}$ km.` : `So the minimum is $${best}$.`]
        };
      }
    },
    {
      // Areas and lattice points of |x| + |y| shapes and V-shaped regions
      id: 'g-shape', level: 2,
      make(r) {
        const kind = r.pick(['diamond', 'scaled', 'vee', 'lattice']);
        if (kind === 'diamond') {
          const h = r.int(-5, 5), v = r.int(-5, 5), c = r.int(2, 12);
          const xs = h === 0 ? '|x|' : absx(h), ys = v === 0 ? '|y|' : absx(v, 1, 'y');
          return {
            calc: false,
            prompt: `What is the area of the region enclosed by the graph of $${xs} + ${ys} = ${c}$?`,
            answer: {type: 'number', value: 2 * c * c},
            hint: 'Shift the picture so that it is centred at the origin. What shape is $|x| + |y| = c$?',
            solution: [`It is the square $|X| + |Y| = ${c}$ shifted to centre $(${h}, ${v})$, with vertices $${c}$ units left, right, above and below the centre.`, `Its diagonals have length $${2 * c}$, so the area is $\\tfrac12 \\times ${2 * c} \\times ${2 * c} = ${2 * c * c}$.`]
          };
        }
        if (kind === 'scaled') {
          let p, q, c;
          do { p = r.int(1, 4); q = r.int(1, 4); c = r.int(2, 12); } while (p === q && p === 1);
          const area = [2 * c * c, p * q];
          return {
            calc: false,
            prompt: `What is the area of the region enclosed by the graph of $|${p === 1 ? '' : p}x| + |${q === 1 ? '' : q}y| = ${c}$?`,
            answer: {type: 'number', value: area[0] / area[1], exact: fr(area[0], area[1])},
            hint: 'Find where the graph crosses the two axes. The shape is a rhombus.',
            solution: [`The graph crosses the axes at $x = \\pm${tex.frac(c, p)}$ and $y = \\pm${tex.frac(c, q)}$, and is straight in each quadrant: a rhombus.`, `Its diagonals are $${tex.frac(2 * c, p)}$ and $${tex.frac(2 * c, q)}$, so its area is $\\tfrac12 \\times ${tex.frac(2 * c, p)} \\times ${tex.frac(2 * c, q)} = ${tex.frac(area[0], area[1])}$.`]
          };
        }
        if (kind === 'vee') {
          const h = r.int(-6, 6), d = r.int(2, 12), k = r.pick([1, 1, 2]);
          // region k|x − h| ≤ y ≤ d: triangle with base 2d/k and height d
          const area = [d * d, k];
          return {
            calc: false,
            prompt: `Find the area of the region enclosed by the graph of $y = ${k === 1 ? '' : k}${absx(h)}$ and the line $y = ${d}$.`,
            answer: {type: 'number', value: area[0] / area[1], exact: fr(area[0], area[1])},
            hint: 'The graph is a V with its corner on the $x$-axis. Where does it meet the line?',
            solution: [`The V has its corner at $(${h}, 0)$ and meets $y = ${d}$ where $${k === 1 ? '' : k}${absx(h)} = ${d}$, at $x = ${h} \\pm ${tex.frac(d, k)}$.`, `The region is a triangle with base $${tex.frac(2 * d, k)}$ and height $${d}$, so its area is $${tex.frac(area[0], area[1])}$.`]
          };
        }
        const n = r.int(2, 20);
        return {
          calc: false,
          prompt: `How many points $(x, y)$ with both coordinates integers satisfy $|x| + |y| \\le ${n}$?`,
          answer: {type: 'number', value: 2 * n * n + 2 * n + 1},
          hint: 'Count row by row: for each integer $y$, how many integers $x$ have $|x| \\le ' + n + ' - |y|$?',
          solution: [`For a given $y$ with $|y| \\le ${n}$ there are $2(${n} - |y|) + 1$ values of $x$.`, `Adding over $y = -${n}, \\dots, ${n}$: $(2 \\times ${n} + 1) + 2\\big((2 \\times ${n - 1} + 1) + \\dots + 1\\big) = ${2 * n + 1} + 2 \\times ${n * n} = ${2 * n * n + 2 * n + 1}$.`]
        };
      }
    },
    {
      // Counting with floors: multiples, inclusion–exclusion, zeros of n!
      id: 'g-floor-count', level: 2,
      make(r) {
        const kind = r.pick(['notmult', 'either', 'zeros']);
        if (kind === 'zeros') {
          const N = r.int(30, 999);
          let z = 0;
          const terms = [];
          for (let p = 5; p <= N; p *= 5) { z += Math.floor(N / p); terms.push(`\\lfloor ${N}/${p} \\rfloor`); }
          return {
            calc: false,
            prompt: `How many zeros are at the end of $${N}!$ when it is written out in full?`,
            answer: {type: 'number', value: z},
            hint: 'Each final zero needs a factor $10 = 2 \\times 5$, and there are more $2$s than $5$s. Count the factors of $5$.',
            solution: ['The number of zeros is the number of factors $5$ in $' + N + '!$.', `Multiples of $5$ give one each, multiples of $25$ one more, and so on: $${terms.join(' + ')} = ${z}$.`]
          };
        }
        const N = r.pick([100, 200, 300, 500, 1000, 2026]);
        if (kind === 'notmult') {
          const a = r.pick([3, 4, 6, 7, 8, 9, 11]), m = r.pick([2, 3, 5]);
          const b = a * m;
          const c = countInts(1, N, x => x % a === 0 && x % b !== 0);
          return {
            calc: false,
            prompt: `How many of the integers $1, 2, \\dots, ${tex.num(N)}$ are multiples of $${a}$ but not multiples of $${b}$?`,
            answer: {type: 'number', value: c},
            hint: 'The number of multiples of $k$ up to $n$ is $\\lfloor n/k \\rfloor$.',
            solution: [`Multiples of $${a}$: $\\lfloor ${N}/${a} \\rfloor = ${Math.floor(N / a)}$. Multiples of $${b}$ (all multiples of $${a}$): $\\lfloor ${N}/${b} \\rfloor = ${Math.floor(N / b)}$.`, `So $${Math.floor(N / a)} - ${Math.floor(N / b)} = ${c}$.`]
          };
        }
        let a, b;
        do { a = r.int(2, 12); b = r.int(2, 15); } while (a >= b || b % a === 0);
        const L = lcm(a, b), c = countInts(1, N, x => x % a === 0 || x % b === 0);
        return {
          calc: false,
          prompt: `How many of the integers $1, 2, \\dots, ${tex.num(N)}$ are multiples of $${a}$ or of $${b}$ (or both)?`,
          answer: {type: 'number', value: c},
          hint: 'Count multiples of each, and subtract the numbers counted twice.',
          solution: [`Multiples of $${a}$: $${Math.floor(N / a)}$; of $${b}$: $${Math.floor(N / b)}$; of both, that is of $${L}$: $${Math.floor(N / L)}$.`, `By inclusion–exclusion: $${Math.floor(N / a)} + ${Math.floor(N / b)} - ${Math.floor(N / L)} = ${c}$.`]
        };
      }
    },
    {
      // Floor equations: x + k⌊x⌋ = v, or x⌊x⌋ = M with x > 0
      id: 'g-floor-eq', level: 3,
      make(r) {
        if (r.chance(0.5)) {
          const k = r.int(1, 4), n = r.int(-6, 15), f = r.int(1, 9);
          const v10 = 10 * (k + 1) * n + f;   // ten times the right-hand side
          const x10 = 10 * n + f;
          return {
            calc: false,
            prompt: `Find the real number $x$ with $x + ${k === 1 ? '' : k}\\lfloor x \\rfloor = ${tex.num(v10 / 10)}$.`,
            answer: {type: 'number', value: x10 / 10},
            hint: 'Write $x = n + f$ with $n = \\lfloor x \\rfloor$ and $0 \\le f < 1$.',
            solution: [`With $x = n + f$: $${k + 1}n + f = ${tex.num(v10 / 10)}$.`, `$${k + 1}n$ is an integer and $0 \\le f < 1$, so $${k + 1}n = ${(k + 1) * n}$ and $f = 0.${f}$, giving $n = ${n}$.`, `So $x = ${tex.num(x10 / 10)}$.`]
          };
        }
        const n = r.int(2, 12), M = n * n + r.int(0, n - 1);
        return {
          calc: false,
          prompt: `Find the positive real number $x$ such that $x\\lfloor x \\rfloor = ${M}$.`,
          answer: {type: 'number', value: M / n, exact: fr(M, n)},
          hint: 'Let $n = \\lfloor x \\rfloor$. Then $x = M/n$ must lie in $[n, n + 1)$.'.replace('M/n', `${M}/n`),
          solution: [`With $n = \\lfloor x \\rfloor$, $x = \\tfrac{${M}}{n}$ and $n \\le \\tfrac{${M}}{n} < n + 1$, that is $n^2 \\le ${M} < n^2 + n$.`,
            `$n = ${n}$ works: $${n * n} \\le ${M} < ${n * n + n}$ (and $n = ${n - 1}$ and $n = ${n + 1}$ do not).`, `So $x = ${tex.frac(M, n)}$.`]
        };
      }
    },
    {
      // Sums and counts of floors
      id: 'g-floor-sum', level: 3,
      make(r) {
        const kind = r.pick(['sqrt', 'distinct', 'linear']);
        if (kind === 'sqrt') {
          const N = r.int(15, 150);
          let S = 0;
          for (let k = 1; k <= N; k++) S += Math.floor(Math.sqrt(k + 1e-9));
          const top = Math.floor(Math.sqrt(N + 1e-9));
          return {
            calc: false,
            prompt: `Evaluate $\\lfloor \\sqrt1 \\rfloor + \\lfloor \\sqrt2 \\rfloor + \\lfloor \\sqrt3 \\rfloor + \\dots + \\lfloor \\sqrt{${N}} \\rfloor$.`,
            answer: {type: 'number', value: S},
            hint: 'For how many $k$ is $\\lfloor \\sqrt k \\rfloor = n$?',
            solution: ['$\\lfloor \\sqrt k \\rfloor = n$ for the $2n + 1$ values $n^2 \\le k < (n + 1)^2$.',
              `So $n = 1, \\dots, ${top - 1}$ each contribute $n(2n + 1)$, and $n = ${top}$ contributes $${top} \\times ${N - top * top + 1}$ (for $k = ${top * top}, \\dots, ${N}$).`, `The total is $${S}$.`]
          };
        }
        if (kind === 'distinct') {
          const M = r.int(8, 120);
          const s = new Set();
          for (let k = 1; k <= M; k++) s.add(Math.floor(k * k / M));
          let k0 = 0;
          while ((2 * (k0 + 1) + 1) <= M) k0++;   // jumps (2k + 1)/M ≤ 1 for k ≤ k0
          return {
            calc: false,
            prompt: `How many different numbers are in the list $\\left\\lfloor \\dfrac{1^2}{${M}} \\right\\rfloor, \\left\\lfloor \\dfrac{2^2}{${M}} \\right\\rfloor, \\dots, \\left\\lfloor \\dfrac{${M}^2}{${M}} \\right\\rfloor$?`,
            answer: {type: 'number', value: s.size},
            hint: `Compare the jump $\\dfrac{2k + 1}{${M}}$ between neighbouring terms with $1$.`,
            solution: [`While the jump $\\tfrac{2k + 1}{${M}}$ is at most $1$ (for $k \\le ${k0}$), no value is skipped: the terms up to $k = ${k0 + 1}$ take every value from $0$ to $${Math.floor((k0 + 1) ** 2 / M)}$.`,
              `After that every jump is more than $1$, so each later term is a new value.`, `Counting both parts gives $${s.size}$.`]
          };
        }
        const m = r.int(2, 9), N = r.int(3 * m, 12 * m);
        let S = 0;
        for (let k = 1; k <= N; k++) S += Math.floor(k / m);
        const q = Math.floor(N / m), rem = N - q * m;
        return {
          calc: false,
          prompt: `Evaluate $\\left\\lfloor \\dfrac{1}{${m}} \\right\\rfloor + \\left\\lfloor \\dfrac{2}{${m}} \\right\\rfloor + \\left\\lfloor \\dfrac{3}{${m}} \\right\\rfloor + \\dots + \\left\\lfloor \\dfrac{${N}}{${m}} \\right\\rfloor$.`,
          answer: {type: 'number', value: S},
          hint: `Group the terms in blocks of $${m}$ with the same value.`,
          solution: [`$\\lfloor k/${m} \\rfloor = j$ for the ${m} values $k = ${m}j, \\dots, ${m}j + ${m - 1}$.`,
            `Values $1, \\dots, ${q - 1}$ each appear $${m}$ times, giving $${m} \\times ${q * (q - 1) / 2} = ${m * q * (q - 1) / 2}$, and the value $${q}$ appears $${rem + 1}$ time${rem ? 's' : ''} (for $k = ${rem ? `${q * m}, \\dots, ${N}` : N}$), giving $${q * (rem + 1)}$.`,
            `The total is $${S}$.`]
        };
      }
    },
    {
      // Piecewise functions: compose or add values
      id: 'g-piecewise', level: 1,
      make(r) {
        let c, a, b, sq, p, q, f, v, w;
        do {
          c = r.int(-2, 5); a = r.nonzero(-3, 3); b = r.int(-6, 6);
          sq = r.chance(0.5); p = r.nonzero(-3, 3); q = r.int(-8, 8);
          const A = a, B = b, C = c, SQ = sq, Pp = p, Q = q;
          f = x => (x < C ? A * x + B : SQ ? x * x + Q : Pp * x + Q);
          v = r.int(-4, 8); w = f(v);
        } while (Math.abs(w) > 12 || Math.abs(f(w)) > 150 || (v < c) === (w < c));
        const loT = tex.poly([a, b]), hiT = sq ? tex.poly([1, 0, q]) : tex.poly([p, q]);
        const rule = x => (x < c ? `$${x} < ${c}$, so the first rule applies` : `$${x} \\ge ${c}$, so the second rule applies`);
        return {
          calc: false,
          prompt: `The function $f$ is defined by $f(x) = \\begin{cases} ${loT} & \\text{if } x < ${c} \\\\ ${hiT} & \\text{if } x \\ge ${c}. \\end{cases}$ Find $f(f(${v}))$.`,
          answer: {type: 'number', value: f(w)},
          hint: 'Work from the inside out, checking which rule applies each time.',
          solution: [`${rule(v)}: $f(${v}) = ${w}$.`, `${rule(w)}: $f(${w}) = ${f(w)}$.`, `So $f(f(${v})) = ${f(w)}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Distance',
        layout: 'split',
        figure: line([-4, 10, -1.2, 2.2]),
        beats: [
          {say: 'The absolute value of a number is its distance from zero. So the absolute value of x minus three is the distance from x to three.',
            do: [{title: 'Absolute value'}, {math: '|x - 3| = \\text{distance from } x \\text{ to } 3', id: 'd'}, {draw: {point: [3, 0], id: 'c', color: 'yellow'}}]},
          {say: 'So when it equals five, x is five steps from three, in either direction. x is eight or minus two.',
            do: [{draw: [{seg: [[3, 0.7], [8, 0.7]], id: 'r', color: 'green', label: '$5$', anchor: 'n'}, {seg: [[-2, 0.7], [3, 0.7]], id: 'l', color: 'green', label: '$5$', anchor: 'n'}, {point: [8, 0], id: 'p8', color: 'pink'}, {point: [-2, 0], id: 'pm2', color: 'pink'}]},
              {math: '|x - 3| = 5 \\iff x = 8 \\text{ or } x = -2', id: 'e'}]},
          {say: 'An inequality becomes an interval. At most five from three means anywhere from minus two to eight.',
            do: [{math: '|x - 3| \\le 5 \\iff -2 \\le x \\le 8', id: 'i'}, {box: 'i'}]},
          {say: 'Two equal absolute values mean two equal distances. The absolute value of x plus two equals that of x minus six when x is the midpoint of minus two and six: x is two.',
            do: [{clear: 'all'}, {title: 'Equal distances'}, {math: '|x + 2| = |x - 6| \\iff x = 2', id: 'm'},
              {draw: [{point: [-2, 0], id: 'a', color: 'yellow'}, {point: [6, 0], id: 'b', color: 'yellow'}, {seg: [[-2, 0.7], [2, 0.7]], id: 'h1', color: 'green', label: '$4$', anchor: 'n'}, {seg: [[2, 0.7], [6, 0.7]], id: 'h2', color: 'green', label: '$4$', anchor: 'n'}, {point: [2, 0], id: 'mid', color: 'pink'}]}]}
        ]
      },
      {
        chapter: 'Solving by cases',
        layout: 'board',
        beats: [
          {say: 'With a harder inside, split into cases. The absolute value of two x minus five equals x plus one, so two x minus five is either x plus one, or minus the whole of x plus one.',
            do: [{title: 'Cases'}, {math: '|2x - 5| = x + 1', id: 'q'}, {math: '2x - 5 = x + 1 \\quad\\text{or}\\quad 2x - 5 = -(x + 1)', id: 'c'}]},
          {say: 'The first case gives x equals six. The second gives three x equals four, so x is four thirds.',
            do: [{math: 'x = 6 \\quad\\text{or}\\quad x = \\tfrac43', id: 's'}]},
          {say: 'Now check. The right side equals an absolute value, so it cannot be negative. Here both pass.',
            do: [{math: 'x + 1 \\ge 0 \\ \\checkmark', id: 'k'}, {box: 's'}]},
          {say: 'Here is why the check matters. For two x minus five equals x minus four, the same steps give x equals one and x equals three. But then x minus four is negative, so neither works.',
            do: [{clear: 'board'}, {title: 'The trap'}, {math: '|2x - 5| = x - 4 \\;\\Rightarrow\\; x = 1,\\ 3\\,?', id: 't'}, {strike: 't'}, {text: 'Both give $x - 4 < 0$: no solutions', tone: 'accent'}]},
          {say: 'Your turn. Solve the absolute value of x minus one, plus the absolute value of x plus two, equals seven.',
            do: [{clear: 'board'}, {math: '|x - 1| + |x + 2| = 7', id: 'y'}, {try: 'Split the line at −2 and at 1.', seconds: 8}]},
          {say: 'Between minus two and one the sum is always three, so nothing there. To the right, two x plus one is seven, so x is three. To the left, x is minus four.',
            do: [{answer: '$x = 3$ or $x = -4$'}]}
        ]
      },
      {
        chapter: 'Sum of distances',
        layout: 'split',
        figure: {view: [-0.5, 11, -1.5, 21], axes: true, grid: true, ticks: [1, 5], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Where should you stand to make your total distance to one, four, six and ten as small as possible?',
            do: [{title: 'Sum of distances'}, {math: 'f(x) = |x - 1| + |x - 4| + |x - 6| + |x - 10|', id: 'f'},
              {draw: [{point: [1, 0], id: 'a1', color: 'yellow'}, {point: [4, 0], id: 'a2', color: 'yellow'}, {point: [6, 0], id: 'a3', color: 'yellow'}, {point: [10, 0], id: 'a4', color: 'yellow'}]}]},
          {say: 'Each term is a V shape, so the sum is made of straight pieces. A step to the right adds one for every point on your left, and saves one for every point on your right.',
            do: [{draw: {fn: 'abs(x-1)+abs(x-4)+abs(x-6)+abs(x-10)', id: 'g', color: 'blue'}}]},
          {say: 'So walk towards the side with more points, and stop when they balance. That is the median. With four points, anywhere between the middle two is best.',
            do: [{draw: {seg: [[4, 11], [6, 11]], id: 'flat', color: 'pink'}}, {highlight: 'flat'}, {text: 'Least at the median: any $x$ from $4$ to $6$', tone: 'accent'}]},
          {say: 'The minimum pairs the points from the outside in: from one to ten is nine, from four to six is two. The total is eleven.',
            do: [{math: '\\min f = (10 - 1) + (6 - 4) = 11', id: 'm'}, {box: 'm'}]}
        ]
      },
      {
        chapter: 'Graphs and areas',
        layout: 'split',
        figure: {view: [-4.5, 4.5, -4, 4], axes: true, grid: true, ticks: 1, equal: true, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Graphs of absolute values are made of straight lines. The absolute value of x plus the absolute value of y equals three is a square, standing on its corner.',
            do: [{title: 'A tilted square'}, {math: '|x| + |y| = 3', id: 'e'}, {draw: {poly: [[3, 0], [0, 3], [-3, 0], [0, -3]], id: 'sq', color: 'blue', fill: true}}]},
          {say: 'In the first quadrant it is just the line x plus y equals three. The other quadrants are mirror images.',
            do: [{math: 'x + y = 3 \\quad (x, y \\ge 0)', id: 'q1'}, {highlight: 'sq'}]},
          {say: 'Both diagonals have length six, so the area is half of six times six: eighteen. In general, the area is two k squared.',
            do: [{math: '\\text{Area} = \\tfrac12 \\times 6 \\times 6 = 18', id: 'a'}, {box: 'a'}, {text: '$|x| + |y| = k$ encloses area $2k^2$', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'A trapezium',
        layout: 'split',
        figure: {view: [-2.5, 6.5, -1, 8], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Find the area between the graph of the absolute value of x minus one, plus the absolute value of x minus three, and the line y equals six.',
            do: [{title: 'Area under a line'}, {math: 'y = |x - 1| + |x - 3|, \\quad y = 6', id: 'e'}, {draw: [{fn: 'abs(x-1)+abs(x-3)', id: 'g', color: 'blue'}, {line: [[0, 6], [1, 6]], id: 'L', color: 'pink'}]}]},
          {say: 'Between one and three the graph is flat, at height two. Outside, it climbs with slope two, and meets the line at x equals minus one and x equals five.',
            do: [{math: '4 - 2x = 6 \\Rightarrow x = -1, \\quad 2x - 4 = 6 \\Rightarrow x = 5', id: 'm'}, {draw: [{point: [-1, 6], id: 'P', color: 'yellow', label: '$(-1, 6)$', anchor: 'nw'}, {point: [5, 6], id: 'Q', color: 'yellow', label: '$(5, 6)$', anchor: 'ne'}]}]},
          {say: 'The region is a trapezium. Its parallel sides are six and two, and its height is four. So the area is four times four: sixteen.',
            do: [{draw: {poly: [[-1, 6], [5, 6], [3, 2], [1, 2]], id: 'T', color: 'green', fill: true}}, {math: '\\tfrac{6 + 2}{2} \\times 4 = 16', id: 'a'}, {box: 'a'}]}
        ]
      },
      {
        chapter: 'Floors',
        layout: 'split',
        figure: {view: [-2.5, 4.5, -3, 4.5], axes: true, grid: true, ticks: 1, equal: true, axisLabels: ['x', 'y']},
        beats: [
          {say: 'The floor of x is the greatest integer that is at most x. Its graph is a staircase. Careful with negatives: the floor of minus two point three is minus three.',
            do: [{title: 'The floor function'}, {math: '\\lfloor 3.7 \\rfloor = 3, \\quad \\lfloor -2.3 \\rfloor = -3', id: 'f'}, {draw: stairs(-2, 4)}]},
          {say: 'Every number splits into its floor, which is an integer, plus a fractional part between zero and one.',
            do: [{math: 'x = \\lfloor x \\rfloor + \\{x\\}, \\quad 0 \\le \\{x\\} < 1', id: 's'}, {box: 's'}]},
          {say: 'Solve x times the floor of x equals 28, for positive x. Call the floor n. Then x is 28 over n, and it lies between n and n plus one.',
            do: [{clear: 'board'}, {title: 'A floor equation'}, {math: 'x\\lfloor x \\rfloor = 28, \\quad n = \\lfloor x \\rfloor', id: 'e'}, {math: 'n \\le \\tfrac{28}{n} < n + 1 \\iff n^2 \\le 28 < n^2 + n', id: 'c'}]},
          {say: 'Only n equals five works: 25 is at most 28, and 28 is less than 30. So x is 28 over five.',
            do: [{math: 'n = 5, \\quad x = \\tfrac{28}{5}', id: 'x'}, {box: 'x'}]}
        ]
      },
      {
        chapter: 'Counting with floors',
        layout: 'board',
        beats: [
          {say: 'Floors count things. Up to n, there are floor of n over k multiples of k. So up to 1000 there are 142 multiples of seven.',
            do: [{title: 'Counting with floors'}, {math: '\\#\\{\\text{multiples of } k \\text{ up to } n\\} = \\lfloor n/k \\rfloor', id: 'm'}, {math: '\\lfloor 1000/7 \\rfloor = 142', id: 'm2'}]},
          {say: 'How many zeros end 100 factorial? Each zero needs a factor five. Count the multiples of five, then count the multiples of twenty five again.',
            do: [{math: '\\lfloor 100/5 \\rfloor + \\lfloor 100/25 \\rfloor = 20 + 4 = 24', id: 'z'}, {box: 'z'}]},
          {say: 'Your turn. In the list of floor of k squared over twenty, for k from one to twenty, how many different numbers appear?',
            do: [{clear: 'board'}, {math: '\\left\\lfloor \\tfrac{k^2}{20} \\right\\rfloor, \\quad k = 1, \\dots, 20', id: 'y'}, {try: 'When is the jump from one term to the next more than 1?', seconds: 8}]},
          {say: 'Up to k equals ten the jumps are at most one, so all of zero to five appear: six values. After that every jump is more than one, giving ten new values. Sixteen in all.',
            do: [{answer: '$6 + 10 = 16$'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Two traps. The floor of a negative number rounds down, away from zero. And an absolute value can never equal a negative number, so check every case.',
            do: [{title: 'Watch out'}, {list: ['$\\lfloor -2.3 \\rfloor = -3$, not $-2$', 'Check $g(x) \\ge 0$ in $|f(x)| = g(x)$']}]},
          {say: 'To recap. Read the absolute value of x minus a as a distance. Split at the critical points and check each case.',
            do: [{clear: 'board'}, {title: 'Recap'}, {list: ['$|x - a|$ is a distance', 'Split at critical points; check each case']}]},
          {say: 'Sums of distances are least at the median. The shape with absolute x plus absolute y equal to k has area two k squared. And for floors, write x as n plus f. Now try the practice questions.',
            do: [{list: ['Sum of distances: least at the median', '$|x| + |y| = k$: area $2k^2$', 'Floors: $x = n + f$, $0 \\le f < 1$']}, {text: 'Now try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
