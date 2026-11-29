// Scatter diagrams and correlation (0580 C9.5 / E9.5, 0607 C10.7 / E10.7): plot and read scatter diagrams, name positive /
// negative / zero correlation, draw a line of best fit by eye (through the mean point), estimate by interpolation and be wary
// of extrapolation. Finding the EQUATION of a line of best fit is left to the graphs topics; the equation is given where needed.
import {tex, plain} from '../../js/gen.js';

// ---------------------------------------------------------------- shared data and figure helpers
/** Revision hours (x) against test mark (y): the line y = 6x + 30 passes through the mean point (5, 60). */
const D1 = [[1, 38], [2, 41], [3, 51], [4, 52], [5, 61], [6, 63], [7, 74], [8, 76], [9, 84]];
/** Temperature (x) against ice creams sold (y): the line y = 3x - 20 fits. */
const D2 = [[12, 18], [15, 22], [18, 36], [20, 38], [22, 48], [25, 52], [27, 64], [29, 65]];
/** Deviations from the line (sum 0, so the line goes through the mean point (5, a*5+b)) for x = 1..9. */
const DEV = [2, -1, 3, -2, 1, -3, 2, -2, 0];
const pts = (list, color = 'blue') => list.map(([x, y]) => ({point: [x, y], color}));
const chart = (view, items, ticks = 1, labels = ['x', 'y']) => ({view, axes: true, grid: true, axisLabels: labels, ticks, items});
const VIEW1 = [-1, 10.6, -8, 100];
const D1fig = (extra = [], data = D1) => chart(VIEW1, [...pts(data), {seg: [[0.5, 33], [9.5, 87]], color: 'orange'}, ...extra], [1, 10], ['hours', 'mark']);
const D2fig = () => chart([9, 32, -6, 80], [...pts(D2), {seg: [[11, 13], [30, 70]], color: 'orange'}], [2, 10], ['°C', 'sales']);
const POS = [[1, 1.5], [2, 2], [3, 3.5], [4, 3], [5, 5], [6, 5.5], [7, 7], [8, 7.5], [9, 9]];
const NEG = [[1, 8.5], [2, 8], [3, 6.5], [4, 6], [5, 5], [6, 3.5], [7, 3], [8, 2], [9, 1]];
const ZERO = [[1, 5], [2, 8], [3, 2], [4, 6], [5, 3], [6, 8.5], [7, 4], [8, 7], [9, 5.5]];
const SMALL = [-0.5, 10.5, -0.8, 10.5];

export default {
  id: 'scatter', title: 'Scatter diagrams and correlation', unit: 'statistics', tier: 'core',
  requires: ['charts', 'coordinates'],
  syllabus: {'0580': ['C9.5', 'E9.5'], '0607': ['C10.7', 'E10.7']},
  summary: 'Recognise correlation and estimate values from a line of best fit.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Does more revision really mean better marks? Does a hotter day mean more ice cream sold? A scatter diagram lets you see whether two things are linked, and a line of best fit lets you make a sensible prediction.',
    sections: [
      {
        title: 'Plotting and correlation',
        body: [
          'A scatter diagram shows **paired data**: each pair of values is one point, marked clearly with a small cross. With $x$ the hours revised and $y$ the test mark, one student is one cross.',
          'Look at the overall pattern. If the points drift **upwards** from left to right, the variables show **positive correlation**: as one goes up, the other tends to go up. If they drift **downwards**, that is **negative correlation**. If there is no pattern at all, there is **zero correlation**.',
          'The words "tends to" matter. A few points may not follow the pattern, and the closer the points lie to a straight line, the stronger the correlation.'
        ],
        tip: 'Read the picture from left to right, like a sentence: does the cloud climb, fall or just sit there?'
      },
      {
        title: 'The line of best fit',
        body: [
          'A **line of best fit** is a single straight line, drawn by eye with a ruler, that follows the trend. It does not have to touch any point. Draw it so that there are roughly as many points above it as below it, all along its length, and let it run across the whole set of data.',
          'The mean of the $x$ values and the mean of the $y$ values give the **mean point**. A good line of best fit passes close to it, so (as an extra step, if you are asked) you can mark it and tilt the ruler around it until the points are balanced.',
          'Never join the dots with a zigzag, and never bend the line to pass through every point: the line shows the trend, not each individual result.'
        ],
        formula: '\\text{mean point} = \\left(\\dfrac{\\sum x}{n},\\ \\dfrac{\\sum y}{n}\\right)'
      },
      {
        title: 'Making estimates',
        body: [
          'To estimate $y$ for a given $x$, find $x$ on the horizontal axis, go up to the line, then across to the $y$-axis. To estimate $x$, start from $y$ and go across, then down.',
          'An estimate **inside** the range of the data is **interpolation** and is fairly reliable. An estimate **outside** the range is **extrapolation**: the pattern may not continue, so it is much less reliable, and it can even give impossible answers such as negative sales.',
          'Correlation shows that two things are linked, not that one **causes** the other. Ice cream sales and sunburn both rise on hot days, but ice cream does not cause sunburn.'
        ]
      }
    ],
    keyFacts: [
      {label: 'Positive correlation', tex: 'x \\text{ increases} \\Rightarrow y \\text{ tends to increase}'},
      {label: 'Negative correlation', tex: 'x \\text{ increases} \\Rightarrow y \\text{ tends to decrease}'},
      {label: 'Mean point', tex: '(\\bar{x}, \\bar{y}) = \\left(\\dfrac{\\sum x}{n}, \\dfrac{\\sum y}{n}\\right)'},
      {label: 'Reliability of estimates', tex: '\\text{inside the data range: interpolation (reliable)}'},
      {label: 'Extrapolation', tex: '\\text{outside the data range: extrapolation (unreliable)}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Finding the mean point',
      level: 1,
      question: 'The table shows the hours of sunshine ($x$) and the number of ice creams sold ($y$) on five days. Find the mean point. $$\\begin{array}{c|ccccc} x & 1 & 2 & 3 & 4 & 5 \\\\ \\hline y & 12 & 15 & 14 & 18 & 21 \\end{array}$$',
      steps: [
        {text: 'The mean point has the mean of the $x$ values as its first coordinate, so add the $x$ values and divide by how many there are.', tex: '\\bar{x} = \\dfrac{1 + 2 + 3 + 4 + 5}{5} = \\dfrac{15}{5} = 3'},
        {text: 'Do the same for the $y$ values: this gives the second coordinate.', tex: '\\bar{y} = \\dfrac{12 + 15 + 14 + 18 + 21}{5} = \\dfrac{80}{5} = 16'},
        {text: 'Write the two means as a point. A line of best fit for this data should pass through it, so it is the first point to mark.', tex: '(\\bar{x}, \\bar{y}) = (3, 16)'}
      ],
      answer: 'The mean point is $(3, 16)$.'
    },
    {
      title: 'Reading an estimate from the line',
      level: 2,
      question: 'A line of best fit for revision hours $x$ ($1 \\le x \\le 9$) and test mark $y$ has equation $y = 6x + 30$. Estimate the mark for a student who revises for $4$ hours, and say whether an estimate for $12$ hours is reliable.',
      steps: [
        {text: 'Substitute $x = 4$ into the equation of the line. This is the same as going up from $4$ to the line and across.', tex: 'y = 6(4) + 30 = 24 + 30 = 54'},
        {text: '$4$ hours is inside the range $1$ to $9$ hours, so this is interpolation and it is a reasonable estimate: about $54$ marks.'},
        {text: 'Now try $12$ hours, which is beyond the data. Substituting still gives a number, but the pattern may not continue that far.', tex: 'y = 6(12) + 30 = 102'},
        {text: 'A mark of $102$ is impossible if the test is out of $100$. This is extrapolation, so the estimate is not reliable.'}
      ],
      answer: '$54$ marks for $4$ hours. The estimate for $12$ hours ($102$ marks) is extrapolation and not reliable.'
    },
    {
      title: 'An exam-style question',
      level: 3,
      question: 'The scatter diagram shows the temperature $x$ ($^\\circ$C) and the number of ice creams $y$ sold by a kiosk on eight days. The line of best fit is $y = 3x - 20$ and the data lie between $12^\\circ$C and $29^\\circ$C. (a) Describe the correlation. (b) Estimate the number sold at $24^\\circ$C. (c) Explain why the line should not be used at $5^\\circ$C.',
      steps: [
        {text: '(a) The points drift upwards from left to right: as the temperature rises, the sales tend to rise.', tex: '\\text{positive correlation}'},
        {text: '(b) $24^\\circ$C is inside the data range, so substitute it into the line.', tex: 'y = 3(24) - 20 = 72 - 20 = 52'},
        {text: 'About $52$ ice creams. Reading up from $24$ on the diagram to the line gives the same.'},
        {text: '(c) At $5^\\circ$C the line gives a negative answer. This is the sense check that fails.', tex: 'y = 3(5) - 20 = -5'},
        {text: '$5^\\circ$C is far outside the data (extrapolation), and sales cannot be negative, so the line does not hold there.'}
      ],
      answer: '(a) Positive correlation. (b) About $52$ ice creams. (c) $5^\\circ$C is outside the data range, and the line gives $-5$, which is impossible.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Joining the points with a zigzag, or bending the line so it hits every point.',
      right: 'One straight ruled line that follows the trend, with roughly as many points above as below.',
      why: 'The dots are individual results with natural variation. The line shows the underlying trend, so it must be straight and balanced, not forced through each point.'
    },
    {
      wrong: 'Ice cream sales and sunburn are positively correlated, so ice cream causes sunburn.',
      right: 'They are linked because both rise on hot sunny days.',
      why: 'Correlation only describes a pattern. Something else (here the weather) can affect both variables, so a strong correlation never proves cause and effect.'
    },
    {
      wrong: 'The line gives $-5$ ice creams at $5^\\circ$C, so the kiosk must have sold $-5$ ice creams.',
      right: 'The line should not be trusted outside the range of the data.',
      why: 'The data only cover $12^\\circ$C to $29^\\circ$C. Beyond that the pattern may change (sales cannot be negative), so extrapolated values are unreliable.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The scatter diagram shows the age in years (across) and the value in thousands of dollars (up) of nine second-hand cars. What type of correlation is shown?',
      figure: chart(SMALL, pts(NEG), 1, ['age', 'value']),
      answer: {type: 'mcq', choices: ['Positive correlation', 'Negative correlation', 'Zero correlation'], correct: 1,
        why: {0: 'Positive would mean the points climb from left to right. Here the value falls as the age increases.', 2: 'Zero correlation means no pattern at all. These points follow a clear downward trend.'}},
      hint: 'Read the points from left to right. Do they climb, fall or scatter?',
      solution: ['Moving to the right (older cars), the points go down (lower value).', 'A downward trend is negative correlation.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'As the outside temperature rises, the sales of hot soup in a café fall. What type of correlation would a scatter diagram show? Answer positive, negative or zero.',
      answer: {type: 'text', accept: ['negative', 'negative correlation']},
      hint: 'One variable goes up while the other goes down.',
      solution: ['Temperature increases and soup sales decrease.', 'This is negative correlation.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'The scatter diagram shows hours of revision (across) and test mark (up) for nine students, with a line of best fit. Use the line to estimate the mark of a student who revised for $4$ hours.',
      figure: D1fig(),
      answer: {type: 'number', value: 54, tol: 1},
      hint: 'Find $4$ on the horizontal axis, go up to the line, then across to the mark axis.',
      solution: ['Go up from $4$ hours to the line.', 'Then across to the mark axis: about $54$ marks.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Use the same line of best fit to estimate how many hours of revision give a mark of $66$.',
      figure: D1fig(),
      answer: {type: 'number', value: 6, tol: 0.2},
      hint: 'Start on the mark axis at $66$, go across to the line, then down to the hours axis.',
      solution: ['Across from $66$ to the line.', 'Down to the hours axis: $6$ hours.']
    },
    {
      id: 'q5', level: 2, calc: false,
      prompt: 'The scatter diagram shows hours of revision and test mark. One student\'s result does not follow the pattern of the others. Write down the coordinates of this point.',
      figure: D1fig([], [[1, 38], [2, 41], [3, 51], [4, 52], [5, 61], [6, 35], [7, 74], [8, 76], [9, 84]]),
      answer: {type: 'point', value: [6, 35], tol: 0.3},
      hint: 'Look for the cross that is far from the line while all the others are close to it.',
      solution: ['Eight points are close to the line, but one cross is well below it.', 'It is at $6$ hours and $35$ marks, so the point is $(6, 35)$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'A line of best fit is drawn for revision hours between $1$ and $9$ and the test mark. Which estimate from the line is the **least** reliable?',
      answer: {type: 'mcq', choices: ['The mark for $2$ hours', 'The mark for $5$ hours', 'The mark for $15$ hours', 'The mark for $8$ hours'], correct: 2,
        why: {0: '$2$ hours is inside the data range, so this is interpolation: fairly reliable.', 1: '$5$ hours is in the middle of the data: this is the most reliable.', 3: '$8$ hours is inside the data range, so it is interpolation.'}},
      hint: 'Which value lies outside the range of the data?',
      solution: ['The data cover $1$ to $9$ hours.', '$15$ hours is outside this range, so it is extrapolation, which is not reliable.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'A line of best fit for revision hours ($1 \\le x \\le 9$) and test mark has equation $y = 6x + 30$. Estimate the mark for a student who revises for $7.5$ hours.',
      answer: {type: 'number', value: 75},
      hint: 'Substitute $x = 7.5$ into the equation. Is it inside the data range?',
      solution: ['$y = 6(7.5) + 30 = 45 + 30 = 75$', '$7.5$ is within $1$ to $9$, so about $75$ marks is a reliable estimate.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'A teacher plots each student\'s shoe size against their score in a maths test. What type of correlation would you expect? Answer positive, negative or zero.',
      answer: {type: 'text', accept: ['zero', 'zero correlation', 'no correlation', 'none']},
      hint: 'Is there any reason a bigger shoe size should change a maths score?',
      solution: ['Shoe size and maths ability are not connected.', 'The points would be scattered with no pattern: zero correlation.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'A scatter diagram shows strong positive correlation between ice cream sales and the number of people with sunburn. Which statement is the best conclusion?',
      answer: {type: 'mcq', choices: ['Both tend to be higher on hot sunny days, so there may be a common cause', 'Eating ice cream causes sunburn', 'Sunburn makes people buy more ice cream', 'The two variables are not linked'], correct: 0,
        why: {1: 'Correlation does not prove cause. A third factor, hot sunny weather, explains both.', 2: 'There is no evidence that sunburn causes ice cream sales. Correlation does not show the direction of any cause.', 3: 'Strong positive correlation means they are linked: the question is why.'}},
      hint: 'Ask what else changes on a hot sunny day.',
      solution: ['Hot sunny weather raises both ice cream sales and sunburn.', 'Correlation shows a link, not a cause, so the first statement is the best conclusion.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Use the line of best fit to estimate the number of hours of revision that give marks of $48$ and $72$.',
      figure: D1fig(),
      answer: {type: 'set', values: [3, 7], tol: 0.2},
      hint: 'For each mark, go across to the line and then down to the hours axis.',
      solution: ['A mark of $48$: across to the line, down to $3$ hours.', 'A mark of $72$: across to the line, down to $7$ hours.']
    },
    {
      id: 'q11', level: 3, calc: false,
      prompt: 'The scatter diagram shows the temperature ($^\\circ$C) and the number of ice creams sold by a kiosk on eight days, with a line of best fit. Estimate the number of ice creams sold on a day when the temperature is $24^\\circ$C.',
      figure: D2fig(),
      answer: {type: 'number', value: 52, tol: 1.5},
      hint: 'Find $24$ on the horizontal axis, go up to the line, then across.',
      solution: ['Up from $24^\\circ$C to the line.', 'Across to the sales axis: about $52$ ice creams.', '$24$ is inside the data range ($12$ to $29$), so this is a reliable estimate.']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'The line of best fit for the kiosk data has equation $y = 3x - 20$. On one day, when the temperature was $22^\\circ$C, the kiosk sold $48$ ice creams. How many more ice creams than the line predicts were sold that day?',
      figure: D2fig(),
      answer: {type: 'number', value: 2},
      hint: 'First work out what the line predicts for $22^\\circ$C, then compare with $48$.',
      solution: ['Line prediction: $y = 3(22) - 20 = 66 - 20 = 46$.', 'Actual sales were $48$, so $48 - 46 = 2$ more than predicted.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'The data for the kiosk cover temperatures from $12^\\circ$C to $29^\\circ$C. Anna extends the line $y = 3x - 20$ and reads that at $5^\\circ$C the kiosk would sell $-5$ ice creams. What is the best conclusion?',
      answer: {type: 'mcq', choices: ['The line is not reliable at $5^\\circ$C because this is outside the data and sales cannot be negative', 'The kiosk made a loss of $5$ ice creams, so the line is correct', 'The line must be wrong and should be redrawn through the origin', '$-5$ rounds to $0$, so no ice creams were sold at $5^\\circ$C'], correct: 0,
        why: {1: 'Sales cannot be negative, so there is no such thing as a "loss" of ice creams: the number is an artefact of extending the line past the data.', 2: 'The line fits the data well where there is data. Forcing it through the origin would make it fit worse.', 3: 'The value is not a real prediction. Extrapolation this far gives meaningless values, so do not round and trust it.'}},
      hint: 'Is $5^\\circ$C inside or outside the temperatures in the data?',
      solution: ['$5^\\circ$C is below $12^\\circ$C, so this is extrapolation.', 'A negative number of sales is impossible, which shows the line cannot be trusted there.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'The table shows the number of hours of training ($x$) and the number of press-ups ($y$) for five athletes. A line of best fit passes through the mean point. Find the coordinates of the mean point. $$\\begin{array}{c|ccccc} x & 2 & 4 & 6 & 8 & 10 \\\\ \\hline y & 8 & 11 & 12 & 15 & 19 \\end{array}$$',
      answer: {type: 'point', value: [6, 13]},
      hint: 'Add the $x$ values and divide by $5$, then do the same for the $y$ values.',
      solution: ['$\\bar{x} = (2 + 4 + 6 + 8 + 10) \\div 5 = 30 \\div 5 = 6$', '$\\bar{y} = (8 + 11 + 12 + 15 + 19) \\div 5 = 65 \\div 5 = 13$', 'The mean point is $(6, 13)$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Name the correlation from a context
      id: 'g-corr', level: 1,
      make(r) {
        const bank = {
          positive: ['The more kilometres a taxi travels, the higher the fare.', 'Taller students tend to have longer arm spans.', 'On hotter days, more bottles of water are sold at a school shop.', 'The longer a plant is in sunlight, the taller it grows.', 'The more hours a student trains each week, the more press-ups they can do.'],
          negative: ['As a car gets older, its value goes down.', 'The higher a climber goes up a mountain, the lower the air temperature.', 'The longer a phone is used, the less battery charge remains.', 'The more miles a bicycle tyre has travelled, the less tread it has.', 'The more a candle burns, the shorter it gets.'],
          zero: ['A teacher plots each student\'s house number against their mark in a spelling test.', 'A school plots the number of letters in each student\'s surname against their height.', 'A scientist plots the day\'s rainfall against the number of goals scored in a football match.', 'A shop plots each customer\'s favourite number against the amount they spend.']
        };
        const kind = r.pick(['positive', 'negative', 'zero']);
        const s = r.pick(bank[kind]);
        const why = {
          positive: 'As one variable goes up, the other goes up too: positive correlation.',
          negative: 'As one variable goes up, the other goes down: negative correlation.',
          zero: 'There is no connection between the two quantities, so the points would show no pattern: zero correlation.'
        };
        return {
          level: 1, calc: false,
          prompt: `${s} What type of correlation would a scatter diagram of these quantities show? Answer positive, negative or zero.`,
          answer: {type: 'text', accept: kind === 'zero' ? ['zero', 'zero correlation', 'no correlation', 'none'] : [kind, `${kind} correlation`]},
          hint: 'Ask: when one quantity increases, does the other increase, decrease, or do nothing in particular?',
          solution: [why[kind]]
        };
      }
    },
    {
      // Read an estimate from a drawn line of best fit
      id: 'g-read', level: 1,
      make(r) {
        const a = r.int(2, 4), b = r.pick([10, 20, 30]);
        const ctx = r.pick(['the hours of revision ($x$) and the test mark ($y$) of nine students', 'the hours of sunshine ($x$) and the number of ice creams sold ($y$) on nine days', 'the number of weeks ($x$) and the height in cm ($y$) of a plant', 'the hours of training ($x$) and the number of press-ups ($y$) of nine athletes']);
        const ymax = 10 * Math.ceil((10 * a + b) / 10) + 10, step = ymax <= 40 ? 5 : 10;
        const x0 = r.int(2, 8), y0 = a * x0 + b, askY = r.chance(0.5);
        const data = DEV.map((d, i) => [i + 1, a * (i + 1) + b + d]);
        const fig = chart([-1, 10.6, -ymax * 0.08, ymax], [...pts(data), {seg: [[0.5, a * 0.5 + b], [9.5, a * 9.5 + b]], color: 'orange'}], [1, step]);
        return {
          level: 1, calc: false,
          prompt: `The scatter diagram shows ${ctx}, with a line of best fit. ${askY ? `Use the line to estimate $y$ when $x = ${x0}$.` : `Use the line to estimate $x$ when $y = ${y0}$.`}`,
          figure: fig,
          answer: {type: 'number', value: askY ? y0 : x0, tol: askY ? 1 : 0.2},
          hint: askY ? `Find $${x0}$ on the $x$-axis, go up to the line, then across to the $y$-axis.` : `Find $${y0}$ on the $y$-axis, go across to the line, then down to the $x$-axis.`,
          solution: askY ? [`Go up from $x = ${x0}$ to the line.`, `Then across to the $y$-axis: $y = ${y0}$.`] : [`Go across from $y = ${y0}$ to the line.`, `Then down to the $x$-axis: $x = ${x0}$.`]
        };
      }
    },
    {
      // Mean point from a table of five pairs
      id: 'g-mean', level: 2,
      make(r) {
        const s = r.int(1, 6), d = r.pick([1, 2, 3]);
        const xs = [0, 1, 2, 3, 4].map(i => s + d * i);
        const ys = [r.int(3, 12), r.int(3, 14), r.int(5, 16), r.int(5, 18)];
        const S4 = ys.reduce((p, q) => p + q, 0);
        let y5 = r.int(8, 20);
        y5 += (5 - ((S4 + y5) % 5)) % 5;
        ys.push(y5);
        const mx = s + 2 * d, my = (S4 + y5) / 5;
        const [nx, ny] = r.pick([['hours of study per week', 'test score'], ['daily temperature in $^\\circ$C', 'number of ice creams sold'], ['number of weeks', 'height of a plant in cm']]);
        const table = `\\begin{array}{c|ccccc} x & ${xs.join(' & ')} \\\\ \\hline y & ${ys.join(' & ')} \\end{array}`;
        return {
          level: 2, calc: false,
          prompt: `The table shows the ${nx} ($x$) and the ${ny} ($y$) for five cases. A line of best fit passes through the mean point. Find its coordinates. $$${table}$$`,
          answer: {type: 'point', value: [mx, my]},
          hint: 'Add the five $x$ values and divide by $5$, then do the same with the $y$ values.',
          solution: [`$\\bar{x} = (${xs.join(' + ')}) \\div 5 = ${xs.reduce((p, q) => p + q, 0)} \\div 5 = ${mx}$`,
            `$\\bar{y} = (${ys.join(' + ')}) \\div 5 = ${S4 + y5} \\div 5 = ${my}$`, `The mean point is $(${mx}, ${my})$.`]
        };
      }
    },
    {
      // Substitute into a given line of best fit: interpolation or extrapolation
      id: 'g-line', level: 2,
      make(r) {
        const [ctx, neg] = r.pick([['the age of a car ($x$, in years) and its value ($y$, in hundreds of dollars)', true], ['the time a plant has grown ($x$, in weeks) and its height ($y$, in cm)', false], ['the hours of study ($x$) and the score ($y$)', false]]);
        const m = neg ? -r.int(2, 4) : r.int(2, 5), c = neg ? r.int(70, 100) : r.int(10, 50);
        const lo = r.int(1, 4), hi = lo + r.int(5, 8), inside = r.chance(0.5);
        const k = inside ? r.int(lo + 1, hi - 1) : hi + r.int(1, 3);
        const y = m * k + c;
        const eq = `${neg ? '-' : ''}${Math.abs(m)}x + ${c}`;
        return {
          level: 2, calc: false,
          prompt: `A line of best fit for ${ctx}, using data with $${lo} \\le x \\le ${hi}$, has equation $y = ${eq}$. Use it to estimate $y$ when $x = ${k}$.`,
          answer: {type: 'number', value: y},
          hint: `Substitute $x = ${k}$ into $y = ${eq}$.`,
          solution: [`$y = ${m < 0 ? `-${-m}` : m}(${k}) ${c < 0 ? '-' : '+'} ${Math.abs(c)} = ${m * k} ${c < 0 ? '-' : '+'} ${Math.abs(c)} = ${y}$`,
            inside ? `$${k}$ is inside the data range ($${lo}$ to $${hi}$), so this is interpolation and fairly reliable.` : `$${k}$ is outside the data range ($${lo}$ to $${hi}$), so this is extrapolation and less reliable.`]
        };
      }
    },
    {
      // How far a marked point lies above or below the line
      id: 'g-above', level: 3,
      make(r) {
        const a = r.int(2, 4), b = r.pick([10, 20, 30]);
        const x0 = r.int(2, 8), off = r.int(2, 7), above = r.chance(0.5);
        const yl = a * x0 + b, yP = above ? yl + off : yl - off;
        const ymax = 10 * Math.ceil((10 * a + b) / 10) + 10, step = ymax <= 40 ? 5 : 10;
        const data = DEV.map((d, i) => [i + 1, a * (i + 1) + b + d]).filter(([x]) => x !== x0);
        const fig = chart([-1, 10.6, -ymax * 0.08, ymax], [...pts(data), {seg: [[0.5, a * 0.5 + b], [9.5, a * 9.5 + b]], color: 'orange'},
          {point: [x0, yP], color: 'pink', label: '$P$', anchor: above ? 'n' : 's'}], [1, step]);
        const ctx = r.pick(['revision hours', 'hours of sunshine', 'weeks of growth']);
        return {
          level: 3, calc: false,
          prompt: `The scatter diagram shows ${ctx} ($x$) against $y$ for nine cases, with a line of best fit. The point $P$ is $(${x0}, ${yP})$. The line of best fit is used to estimate $y$ when $x = ${x0}$. How much ${above ? 'higher' : 'lower'} is the actual value at $P$ than this estimate?`,
          figure: fig,
          answer: {type: 'number', value: off},
          hint: `Read the line's value at $x = ${x0}$, then compare it with ${yP}.`,
          solution: [`At $x = ${x0}$ the line is at $y = ${yl}$.`, `$P$ has $y = ${yP}$, so the difference is $${above ? `${yP} - ${yl}` : `${yl} - ${yP}`} = ${off}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Picture the data', layout: 'split',
        figure: {view: VIEW1, axes: true, grid: true, ticks: [1, 10], axisLabels: ['hours', 'mark']},
        beats: [
          {say: 'Do students who revise more get higher marks? Here are nine students. Each cross is one student: hours revised across, test mark up.',
            do: [{title: 'Scatter diagrams'}, {draw: pts(D1)}]},
          {say: 'The horizontal axis shows hours of revision, and the vertical axis shows the mark out of one hundred.',
            do: [{text: 'across: hours, up: mark', tone: 'muted'}]},
          {say: 'Look at this student. Five hours of revision, sixty one marks. One cross holds two facts at once.',
            do: [{draw: [{label: [5, 61], text: '$(5, 61)$', anchor: 'se', color: 'yellow'}]}]},
          {say: 'Now step back and see the whole cloud. The crosses drift upwards from left to right.',
            do: [{text: 'The points drift **upwards**.'}]},
          {say: 'More revision tends to go with higher marks. We call this positive correlation.',
            do: [{math: '\\text{positive correlation}', id: 'pc'}, {box: 'pc'}]},
          {say: 'Notice the word tends. Not every student fits, but the overall pattern is clear.',
            do: [{text: 'a **trend**, not a rule', tone: 'muted'}]}
        ]
      },
      {
        chapter: 'Three kinds of correlation', layout: 'split',
        figure: {view: SMALL, axes: true, grid: true, ticks: 1, equal: true},
        beats: [
          {say: 'Here the points climb. As one thing goes up, the other goes up too, like height and arm span. That is positive correlation.',
            do: [{title: 'Types of correlation'}, {draw: pts(POS)}, {text: 'Positive: both go up', tone: 'good'}]},
          {say: 'Now the points fall. As one thing goes up, the other goes down, like the age of a car and its value. That is negative correlation.',
            do: [{clear: 'figure'}, {draw: pts(NEG, 'pink')}, {text: 'Negative: one up, one down', tone: 'warn'}]},
          {say: 'And here there is no pattern at all. Shoe size and maths marks, for example. That is zero correlation.',
            do: [{clear: 'figure'}, {draw: pts(ZERO, 'yellow')}, {text: 'Zero: no pattern', tone: 'muted'}]},
          {say: 'The closer the points hug a straight line, the stronger the correlation.',
            do: [{clear: 'figure'}, {draw: [...pts(POS), {seg: [[0.5, 1], [9.5, 9]], color: 'orange'}]}, {text: 'Closer to a line: stronger', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'The line of best fit', layout: 'split',
        figure: {view: VIEW1, axes: true, grid: true, ticks: [1, 10], axisLabels: ['hours', 'mark']},
        beats: [
          {say: 'To make predictions, we draw a line of best fit through the middle of the cloud.',
            do: [{title: 'Line of best fit'}, {draw: pts(D1)}]},
          {say: 'Draw it with a ruler, by eye. Keep about the same number of points above and below it.',
            do: [{draw: {seg: [[0.5, 33], [9.5, 87]], id: 'L', color: 'orange'}}, {text: 'One ruled line, balanced either side'}]},
          {say: 'A good trick: find the mean point and pin your ruler there, then tilt the ruler until the crosses balance. The mean hours is five, and the mean mark is sixty.',
            do: [{draw: [{point: [5, 60], id: 'M', color: 'yellow', label: 'mean point', anchor: 'se'}]}, {math: '(\\bar{x}, \\bar{y}) = (5, 60)', id: 'mp'}]},
          {say: 'It should run along the whole cloud, from the first point to the last.',
            do: [{text: 'Along the whole data set'}]},
          {say: 'A good line passes close to the mean point, and ours does. Some courses ask you to work out the mean point as an extra step.',
            do: [{text: 'The line passes close to the mean point', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Making estimates', layout: 'split',
        figure: {view: VIEW1, axes: true, grid: true, ticks: [1, 10], axisLabels: ['hours', 'mark']},
        beats: [
          {say: 'Now use the line. How many marks for four hours of revision? Find four on the bottom axis and go up to the line.',
            do: [{title: 'Reading the line'}, {draw: [...pts(D1), {seg: [[0.5, 33], [9.5, 87]], color: 'orange'}, {seg: [[4, 0], [4, 54]], id: 'up', color: 'green', dashed: true}]}]},
          {say: 'Then go across to the mark axis. About fifty four marks.',
            do: [{draw: {seg: [[0, 54], [4, 54]], id: 'across', color: 'pink', dashed: true}}, {math: '4 \\text{ hours} \\to 54 \\text{ marks}', id: 'est'}, {box: 'est'}]},
          {say: 'Four hours is inside the data, between one and nine. That is interpolation, and it is fairly reliable.',
            do: [{text: 'Inside the data: **interpolation**', tone: 'good'}]},
          {say: 'Extend the line to ten hours and we read ninety. But ten is outside the data. That is extrapolation, and it is much less reliable.',
            do: [{draw: [{seg: [[9.5, 87], [10.4, 92.4]], color: 'orange', dashed: true}, {seg: [[10, 0], [10, 90]], color: 'green', dashed: true}, {point: [10, 90], color: 'pink', label: '$(10, 90)$', anchor: 'nw'}]}, {text: 'Outside the data: **extrapolation**', tone: 'warn'}]},
          {say: 'The pattern might level off, and marks cannot go past one hundred. So be careful beyond the data.',
            do: [{text: 'Be careful beyond the data.', tone: 'muted'}]}
        ]
      },
      {
        chapter: 'Your turn', layout: 'split',
        figure: {view: VIEW1, axes: true, grid: true, ticks: [1, 10], axisLabels: ['hours', 'mark']},
        beats: [
          {say: 'Same picture, same line of best fit. This time the question is about a longer revision session.',
            do: [{title: 'Over to you'}, {draw: [...pts(D1), {seg: [[0.5, 33], [9.5, 87]], color: 'orange'}]}]},
          {say: 'Your turn. Use the line to estimate the mark for a student who revised for eight hours.',
            do: [{text: 'Estimate the mark for $8$ hours.'}, {try: 'Use the line to estimate the mark for $8$ hours of revision.', seconds: 7}]},
          {say: 'Go up from eight to the line, then across. About seventy eight marks.',
            do: [{draw: [{seg: [[8, 0], [8, 78]], color: 'green', dashed: true}, {seg: [[0, 78], [8, 78]], color: 'pink', dashed: true}]}, {answer: '$8$ hours gives about $78$ marks'}]},
          {say: 'Check: eight hours is inside the data, so this is interpolation and the estimate is trustworthy.',
            do: [{text: 'Inside the data: reliable', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Exam-style example', layout: 'split',
        figure: {view: [9, 32, -12, 80], axes: true, grid: true, ticks: [2, 10], axisLabels: ['°C', 'sales']},
        beats: [
          {say: 'Exam style. A kiosk records the temperature and the ice creams sold on eight days. A line of best fit is drawn.',
            do: [{title: 'Ice cream sales'}, {draw: [...pts(D2), {seg: [[11, 13], [30, 70]], color: 'orange'}]}]},
          {say: 'First, describe the correlation. As the temperature rises, sales rise. Positive correlation.',
            do: [{math: '\\text{positive correlation}', id: 'a'}, {box: 'a'}]},
          {say: 'Now estimate the sales at twenty four degrees. Go up to the line, then across.',
            do: [{draw: [{seg: [[24, -12], [24, 52]], color: 'green', dashed: true}, {seg: [[9, 52], [24, 52]], color: 'pink', dashed: true}]}, {math: '24^\\circ\\text{C} \\to 52', id: 'b'}]},
          {say: 'Twenty four is between twelve and twenty nine, so this is interpolation. We can trust about fifty two ice creams.',
            do: [{box: 'b'}, {text: 'Inside the data: reliable', tone: 'good'}]},
          {say: 'A student extends the line down to five degrees, and reads minus five ice creams. That is impossible.',
            do: [{draw: [{seg: [[11, 13], [5, -5]], color: 'orange', dashed: true}, {point: [5, -5], color: 'pink'}]}, {math: 'y = 3(5) - 20 = -5', id: 'c'}]},
          {say: 'Five degrees is far outside the data. The line does not hold there. Always say so in your answer.',
            do: [{text: 'Outside the data: not reliable', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Common mistakes', layout: 'split',
        figure: {view: VIEW1, axes: true, grid: true, ticks: [1, 10], axisLabels: ['hours', 'mark']},
        beats: [
          {say: 'Mistake one: joining the dots with a zigzag. That is not a line of best fit.',
            do: [{title: 'Common mistakes'}, {draw: [...pts(D1), ...D1.slice(0, -1).map(([x, y], i) => ({seg: [[x, y], D1[i + 1]], color: 'pink'}))]}, {text: 'Zigzag: wrong', tone: 'warn'}]},
          {say: 'A single straight line through the trend, with points balanced on each side, is what examiners want.',
            do: [{clear: 'figure'}, {draw: [...pts(D1), {seg: [[0.5, 33], [9.5, 87]], color: 'orange'}]}, {text: 'One ruled line: right', tone: 'good'}]},
          {say: 'Mistake two: correlation is not cause. Ice cream sales and sunburn both rise on hot days. The sunshine causes both.',
            do: [{text: 'Correlation does **not** prove cause.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Recap', layout: 'split',
        figure: {view: VIEW1, axes: true, grid: true, ticks: [1, 10], axisLabels: ['hours', 'mark']},
        beats: [
          {say: 'Recap. Positive correlation: both rise. Negative: one rises and the other falls. Zero: no pattern.',
            do: [{title: 'Recap'}, {draw: [...pts(D1), {seg: [[0.5, 33], [9.5, 87]], color: 'orange'}, {point: [5, 60], color: 'yellow'}]}, {text: 'Positive, negative, zero'}]},
          {say: 'Draw a ruled line by eye, balanced either side, along the whole cloud, through the mean point.',
            do: [{text: 'Line of best fit through the mean point'}]},
          {say: 'Trust estimates inside the data. Be wary of extrapolation, and remember that correlation never proves a cause.',
            do: [{text: 'Inside: reliable. Outside: be wary.'}]}
        ]
      }
    ]
  }
};
