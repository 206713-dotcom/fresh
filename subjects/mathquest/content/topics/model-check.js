// Building and evaluating a model (0607 Extended: modelling skills from the Paper 6 assessment objectives, with
// E1.16 exponential growth and E2.8 proportion as the models; sequences/linear patterns from earlier topics).
// Covers: choosing a model from the pattern in data (constant difference, constant multiplier, constant product,
// constant second difference), predicting, residual = observed - predicted, interpolation vs extrapolation, and
// saying where a model fails. Fitting curves on a GDC (regression) is left to the GDC topics.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** "a + bt" or "a - bt" as TeX (b nonzero, a positive). */
const lin = (a, b, v = 't') => `${tex.num(a)} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : tex.num(Math.abs(b))}${v}`;
/** Axes figure for a practice card. */
const grid = (view, ticks, items, labels = ['t', 'V']) => ({view, axes: true, grid: true, axisLabels: labels, ticks, items});
/** Table of values as display TeX. */
const table = (xl, xs, yl, ys) => `\\begin{array}{c|${'c'.repeat(xs.length)}} ${xl} & ${xs.map(tex.num).join(' & ')} \\\\ \\hline ${yl} & ${ys.map(tex.num).join(' & ')} \\end{array}`;

export default {
  id: 'model-check',
  title: 'Building and evaluating a model',
  unit: 'modelling',
  tier: 'intl-extended',
  requires: ['investigation', 'vary', 'function-models'],
  syllabus: {'0607': ['E1.16', 'E2.8']},
  summary: 'Choose a model from the pattern in data, use it to predict, test it with residuals and say where it stops being reliable.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Scientists, engineers and economists all predict things they have not yet measured: how fast a culture grows, when a tank empties, what a loan will cost. They do it with a model, a rule that fits the data so far, and then they check that the rule can be trusted.',
    sections: [
      {
        title: 'Choose a model from the pattern',
        body: [
          'Look at how the values change when the input goes up in equal steps. If the **same amount is added** each time, the model is **linear**: $y = a + bt$, where $b$ is the amount added. For $5, 9, 13, 17$ the difference is always $4$, so $y = 5 + 4t$.',
          'If the values are **multiplied by the same number** each time, the model is **exponential**: $y = a \\times r^t$, where $a$ is the starting value and $r$ is the multiplier. For $200, 300, 450$ the differences ($100$ then $150$) are not constant, but $300 \\div 200 = 1.5$ and $450 \\div 300 = 1.5$, so $N = 200 \\times 1.5^t$.',
          'Two more patterns come up. If the **second differences** are constant, the model is **quadratic**. If $x \\times y$ is always the same number $k$, then $y$ is inversely proportional to $x$ and $y = \\dfrac{k}{x}$.'
        ],
        formula: 'y = a + bt \\qquad y = a \\times r^t',
        tip: 'Work out the differences first. If they are not constant, divide each value by the one before. If neither works, try second differences.'
      },
      {
        title: 'Test it: the residual',
        body: [
          'A model is only useful if it matches reality. Use it to **predict** a value, then compare with an **observed** value that was measured. The difference is the **residual**.',
          'Residual $=$ observed $-$ predicted. A positive residual means the model predicted too low; a negative one means too high. Small residuals, compared with the size of the values, mean a good fit.',
          'Sometimes you are asked for the **percentage error**: $\\dfrac{|\\text{residual}|}{\\text{observed}} \\times 100\\%$.'
        ],
        formula: '\\text{residual} = \\text{observed} - \\text{predicted}',
        tip: 'Say it as "observed minus predicted" every time. The order decides the sign.'
      },
      {
        title: 'Use it with care',
        body: [
          'Predicting **inside** the range of the data is **interpolation**, and is usually safe. Predicting **outside** that range is **extrapolation**, and the further out you go, the less you can trust it.',
          'Real things have limits. A linear model for a draining tank eventually gives a negative volume. An exponential model for a culture eventually needs more food and space than exist. When you evaluate a model, say what assumption would stop being true, and give a value where the prediction is impossible.'
        ],
        tip: 'A good evaluation has three parts: a calculation (the residual or a prediction), a verdict (good fit or not), and a limitation in context.'
      }
    ],
    keyFacts: [
      {label: 'Linear model (constant difference)', tex: 'y = a + bt'},
      {label: 'Exponential model (constant multiplier)', tex: 'y = a \\times r^t'},
      {label: 'Residual', tex: '\\text{observed} - \\text{predicted}'},
      {label: 'Percentage error', tex: '\\dfrac{|\\text{residual}|}{\\text{observed}} \\times 100\\%'},
      {label: 'Inverse proportion model', tex: 'y = \\dfrac{k}{x}, \\ k = xy'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Linear or not?',
      level: 1,
      question: 'A taxi firm charges these amounts for journeys of $d$ km: $$\\begin{array}{c|cccc} d & 1 & 2 & 3 & 4 \\\\ \\hline \\text{cost} & 35 & 50 & 65 & 80 \\end{array}$$ Find a model for the cost $C$ and predict the cost of a $6$ km journey.',
      steps: [
        {text: 'Check the differences between neighbouring costs, because equal steps in $d$ with equal differences in cost point to a linear model.', tex: '50 - 35 = 15, \\quad 65 - 50 = 15, \\quad 80 - 65 = 15'},
        {text: 'The difference is constant, so the model is linear and $15$ is the amount added per kilometre.', tex: 'C = a + 15d'},
        {text: 'Use one data point to find $a$. At $d = 1$ the cost is $35$, so $a = 35 - 15 = 20$: a fixed starting charge.', tex: 'C = 20 + 15d'},
        {text: 'Substitute $d = 6$. This is extrapolation (the data stopped at $4$), but a taxi tariff really is linear, so it is reasonable.', tex: 'C = 20 + 15 \\times 6 = 110'}
      ],
      answer: '$C = 20 + 15d$, and the cost of a $6$ km journey is $110$.'
    },
    {
      title: 'A growth model and its residual',
      level: 2,
      question: 'A culture has $200$ cells at the start, $300$ after one hour and $450$ after two hours. (a) Find a model for the number $N$ of cells after $t$ hours. (b) Predict the number after $3$ hours. (c) After $3$ hours, $750$ cells are counted. Find the residual.',
      steps: [
        {text: 'The differences are $100$ then $150$, which are not equal, so the model is not linear. Try dividing instead.', tex: '\\dfrac{300}{200} = 1.5, \\quad \\dfrac{450}{300} = 1.5'},
        {text: 'The multiplier is constant, so the model is exponential. The start value is $200$ and the multiplier is $1.5$.', tex: 'N = 200 \\times 1.5^t'},
        {text: 'Predict by substituting $t = 3$.', tex: 'N = 200 \\times 1.5^3 = 200 \\times 3.375 = 675'},
        {text: 'The residual is observed minus predicted, in that order.', tex: '750 - 675 = 75'},
        {text: 'The residual is positive, so the model under-predicted. It is $10\\%$ of the observed value, so the model is a fair fit.'}
      ],
      answer: '$N = 200 \\times 1.5^t$; predicted $675$ cells; residual $75$.'
    },
    {
      title: 'Evaluating a model: the draining tank',
      level: 3,
      question: 'The volume $V$ litres of water in a tank, measured for the first $8$ minutes, fits the model $V = 60 - 5t$, where $t$ is in minutes. (a) At $t = 6$ the observed volume is $33$ litres. Find the residual. (b) Find when the model says the tank is empty. (c) Explain why the model cannot be used at $t = 15$.',
      steps: [
        {text: 'First the prediction at $t = 6$, then compare with the observed value.', tex: 'V = 60 - 5(6) = 30'},
        {text: 'Residual is observed minus predicted.', tex: '33 - 30 = 3 \\text{ litres}'},
        {text: 'A residual of $3$ litres on a volume of about $30$ is small, so the model fits well inside the data.'},
        {text: 'For (b), the tank is empty when the volume is zero, so solve $V = 0$.', tex: '60 - 5t = 0 \\;\\Rightarrow\\; t = 12'},
        {text: 'This is extrapolation (the data stopped at $8$ minutes), so $12$ minutes is only an estimate: the flow may slow down as the tank empties.'},
        {text: 'For (c), substitute $t = 15$ to see what the model claims.', tex: 'V = 60 - 5(15) = -15'},
        {text: 'A tank cannot hold $-15$ litres. The model assumes a steady flow, which stops being true once the tank is empty, so it is invalid for $t > 12$.'}
      ],
      answer: '(a) $3$ litres. (b) $12$ minutes (an estimate). (c) It gives $V = -15$ litres, which is impossible: the tank is empty after $12$ minutes.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Predicted $42$, observed $47$: residual $= 42 - 47 = -5$.',
      right: 'Residual $= \\text{observed} - \\text{predicted} = 47 - 42 = 5$.',
      why: 'The order is fixed: observed first. Turning it round flips the sign, and the sign tells you whether the model predicted too low or too high.'
    },
    {
      wrong: 'The values $80, 120, 180$ go up by $40$ and then $60$, so I will use $y = 80 + 50t$.',
      right: 'The differences are not equal, but $120 \\div 80 = 1.5$ and $180 \\div 120 = 1.5$, so $y = 80 \\times 1.5^t$.',
      why: 'A linear model needs a constant difference. Averaging unequal differences gives a line that misses the data: at $t = 1$ it gives $130$, not $120$. Check the ratios when the differences are not constant.'
    },
    {
      wrong: 'The model fits all my data, so its prediction at $t = 100$ must be right.',
      right: 'The prediction is an extrapolation: it may be wrong, and it must be checked against the real situation.',
      why: 'A model is only tested where there is data. Far outside that range, limits such as running out of water or food can make the rule fail. A fit does not prove the rule holds forever.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {id: 'q1', level: 1, calc: false,
      prompt: 'The values $5, 9, 13, 17$ are recorded at $t = 0, 1, 2, 3$. They fit a linear model. Write $y$ in terms of $t$.',
      answer: {type: 'expr', value: '5+4t', vars: ['t']},
      hint: 'Find the difference between neighbouring values: that is the number multiplying $t$. The first value is $y$ when $t = 0$.',
      solution: ['The differences are $9 - 5 = 4$, $13 - 9 = 4$, $17 - 13 = 4$: constant.', 'At $t = 0$ the value is $5$, so $y = 5 + 4t$.']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'A model predicts a value of $42$. The observed value is $47$. Find the residual.',
      answer: {type: 'number', value: 5},
      hint: 'Residual means observed minus predicted.',
      solution: ['Residual $= 47 - 42$', '$= 5$.']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'Measurements taken at equal time steps are $80, 120, 180$. Which model fits these values?',
      answer: {type: 'mcq', choices: ['Multiply by $1.5$ each step', 'Add $40$ each step', 'Add $50$ each step', 'Multiply by $2$ each step'], correct: 0,
        why: {1: 'Adding $40$ gives $80, 120, 160$: the third value would be $160$, not $180$.',
          2: 'Averaging the differences $40$ and $60$ gives a line that misses the data. A linear model needs a constant difference.',
          3: 'Multiplying by $2$ would give $80, 160$: the second value would be $160$, not $120$.'}},
      hint: 'The differences are $40$ and $60$. When they are not equal, divide each value by the one before.',
      solution: ['$120 \\div 80 = 1.5$ and $180 \\div 120 = 1.5$.', 'The multiplier is constant, so the model is exponential: multiply by $1.5$ each step.']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'A production model was fitted to data collected at $2, 4, 6$ and $8$ hours. Which prediction is an extrapolation?',
      answer: {type: 'mcq', choices: ['The output after $3$ hours', 'The output after $5$ hours', 'The output after $7$ hours', 'The output after $10$ hours'], correct: 3,
        why: {0: '$3$ hours lies between $2$ and $8$, so it is interpolation.',
          1: '$5$ hours lies between $2$ and $8$, so it is interpolation.',
          2: '$7$ hours lies between $2$ and $8$, so it is interpolation.'}},
      hint: 'Extrapolation means going outside the range of the data used to build the model.',
      solution: ['The data covers $2$ to $8$ hours.', '$10$ is outside that range, so predicting it is extrapolation.']},
    {id: 'q5', level: 1, calc: false,
      prompt: 'A culture has $200$ cells, then $300$ cells an hour later, then $450$ cells an hour after that. Find the multiplier for each hour.',
      answer: {type: 'number', value: 1.5},
      hint: 'Divide a value by the one before it, and check with the next pair.',
      solution: ['$300 \\div 200 = 1.5$', '$450 \\div 300 = 1.5$', 'The multiplier is $1.5$.']},

    {id: 'q6', level: 2, calc: false,
      prompt: 'A taxi firm uses the model $C = 20 + 15d$ for the cost in dollars of a journey of $d$ km. Find the cost of a journey of $6$ km.',
      answer: {type: 'number', value: 110},
      hint: 'Substitute $d = 6$ into the model: multiply first, then add.',
      solution: ['$C = 20 + 15 \\times 6$', '$C = 20 + 90 = 110$ dollars.']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'The model $V = 45 - 3t$ predicts the volume of water, in litres, in a container after $t$ minutes. At $t = 8$ minutes the observed volume is $24$ litres. Find the residual.',
      figure: grid([-1, 16, -3, 50], [1, 5], [{fn: '45-3x', color: 'blue', domain: [0, 15]}, {point: [8, 24], color: 'pink'}]),
      answer: {type: 'number', value: 3, unit: 'litres'},
      hint: 'Find the model value at $t = 8$ first, then subtract it from the observed value.',
      solution: ['Predicted: $V = 45 - 3(8) = 45 - 24 = 21$ litres.', 'Residual $= 24 - 21 = 3$ litres.']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'A town has $5000$ people and its population grows by $20\\%$ each year. Using the model $P = 5000 \\times 1.2^t$, predict the population after $2$ years.',
      answer: {type: 'number', value: 7200},
      hint: 'Square the multiplier first: $1.2^2$.',
      solution: ['$P = 5000 \\times 1.2^2$', '$= 5000 \\times 1.44 = 7200$.']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'Data for two quantities are $$\\begin{array}{c|cccc} x & 1 & 2 & 3 & 6 \\\\ \\hline y & 12 & 6 & 4 & 2 \\end{array}$$ The product $xy$ is constant. Use this to predict $y$ when $x = 8$.',
      answer: {type: 'number', value: 1.5},
      hint: 'Find $xy$ for any column of the table, then divide that constant by $8$.',
      solution: ['$xy = 1 \\times 12 = 12$, and $2 \\times 6 = 12$, $3 \\times 4 = 12$, $6 \\times 2 = 12$.', 'So $y = \\dfrac{12}{x}$.', 'At $x = 8$: $y = \\dfrac{12}{8} = 1.5$.']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'The values $3, 6, 11, 18$ are recorded for $n = 1, 2, 3, 4$. Decide which type of model fits the pattern, then predict $y$ when $n = 6$.',
      answer: {type: 'number', value: 38},
      hint: 'Work out the differences, and then the differences of those. Constant second differences point to a quadratic model.',
      solution: ['Differences: $3, 5, 7$. Second differences: $2, 2$, which are constant, so the model is quadratic: $y = n^2 + 2$.', 'Check:$1^2 + 2 = 3$, $2^2 + 2 = 6$, $3^2 + 2 = 11$, $4^2 + 2 = 18$. All match.', '$y = 6^2 + 2 = 36 + 2 = 38$.']},

    {id: 'q11', level: 3, calc: false,
      prompt: 'A tank is draining. Measurements during the first $8$ minutes fit the model $V = 60 - 5t$, where $V$ litres is the volume after $t$ minutes. According to the model, after how many minutes is the tank empty?',
      figure: grid([-1, 14, -10, 65], [1, 10], [{fn: '60-5x', color: 'blue', domain: [0, 8]}]),
      answer: {type: 'number', value: 12, unit: 'minutes'},
      hint: 'The tank is empty when $V = 0$. Solve the equation.',
      solution: ['Set $V = 0$: $60 - 5t = 0$.', '$5t = 60$, so $t = 12$ minutes.', 'This is outside the measured range, so it is only an estimate.']},
    {id: 'q12', level: 3, calc: false,
      prompt: 'A model predicts that a school will have $640$ students in $2030$. The actual number is $600$. The percentage error is $\\dfrac{|\\text{residual}|}{\\text{observed}} \\times 100\\%$. Find the percentage error, correct to $1$ decimal place.',
      answer: {type: 'number', value: 100 * 40 / 600, dp: 1},
      hint: 'Residual is observed minus predicted. Ignore its sign for the percentage error, then divide by the observed value.',
      solution: ['Residual $= 600 - 640 = -40$, so $|\\text{residual}| = 40$.', 'Percentage error $= \\dfrac{40}{600} \\times 100\\% = 6.666\\ldots\\%$', '$= 6.7\\%$ (1 d.p.).']},
    {id: 'q13', level: 3, calc: true,
      prompt: 'A culture has $200$ cells at the start and $300$ cells after one hour. Assume the number is multiplied by the same amount every hour. After $3$ hours, $700$ cells are counted. Find the residual between the observed and the predicted number of cells.',
      answer: {type: 'number', value: 25},
      hint: 'First find the multiplier and write the model $N = 200 \\times r^t$. Then predict $N$ at $t = 3$.',
      solution: ['Multiplier: $300 \\div 200 = 1.5$, so $N = 200 \\times 1.5^t$.', 'Predicted at $t = 3$: $200 \\times 1.5^3 = 200 \\times 3.375 = 675$.', 'Residual $= 700 - 675 = 25$ cells.']},
    {id: 'q14', level: 2, calc: true,
      prompt: 'The data $(x, y) = (1, 5), (2, 7), (3, 11), (4, 17)$ have constant second differences and fit the model $y = x^2 - x + 5$. Find the smallest whole number $x$ for which the model predicts $y > 100$.',
      answer: {type: 'number', value: 11},
      hint: 'Try whole numbers of $x$ in the model until the value passes $100$.',
      solution: ['$x = 10$: $100 - 10 + 5 = 95$, which is not above $100$.', '$x = 11$: $121 - 11 + 5 = 115 > 100$.', 'The smallest whole number is $11$.']},
    {id: 'q15', level: 3, calc: false,
      prompt: 'Data from the first $8$ minutes of a draining tank fit the model $V = 60 - 5t$. A student uses it to predict the volume at $t = 15$ minutes and gets $-15$ litres. Which is the best evaluation?',
      answer: {type: 'mcq', choices: ['The model fails beyond $t = 12$, when the tank is empty.', 'The model is correct, so the tank really holds $-15$ litres.', 'The model is wrong for every value of $t$.', 'The residual at $t = 15$ is $15$ litres.'], correct: 0,
        why: {1: 'A volume cannot be negative. A model that gives an impossible value has failed there, not been confirmed.',
          2: 'The model fits well for $t$ from $0$ to $8$ and is sensible up to $t = 12$. It fails only beyond that.',
          3: 'A residual needs an observed value, and none exists at $t = 15$. The prediction itself is already impossible.'}},
      hint: 'Ask what a negative volume means, and when the model reaches $V = 0$.',
      solution: ['$V = 60 - 5(15) = -15$, which is impossible for a volume.', 'The model reaches $V = 0$ at $t = 12$ and assumes a steady flow that stops then.', 'So it cannot be used for $t > 12$: this is the limitation of the model.']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Residual for a linear model: observed minus predicted, sign matters
      id: 'g-residual', level: 1,
      make(r) {
        const ctx = r.pick([
          {y: 'h', what: 'The height of a seedling is modelled by', unit: 'cm', xu: 'weeks', up: true, tail: 'is measured and is'},
          {y: 'L', what: 'The length of a candle is modelled by', unit: 'cm', xu: 'hours', up: false, tail: 'is measured and is'},
          {y: 'D', what: 'The distance a cyclist has travelled is modelled by', unit: 'km', xu: 'hours', up: true, tail: 'it is measured and is'}
        ]);
        const b = ctx.up ? r.int(2, 9) : -r.int(2, 4);
        const t = r.int(3, 8);
        const a = ctx.up ? r.int(5, 40) : r.int(40, 60);
        const pred = a + b * t;
        const d = r.nonzero(-6, 6);
        const obs = pred + d;
        return {
          level: 1, calc: false,
          prompt: `${ctx.what} $${ctx.y} = ${lin(a, b)}$ ${ctx.unit}, where $t$ is the time in ${ctx.xu}. After $${t}$ ${ctx.xu} a measurement gives $${obs}$ ${ctx.unit}. Find the residual (observed minus predicted).`,
          answer: {type: 'number', value: d, unit: ctx.unit},
          hint: 'Substitute the time into the model to get the predicted value, then subtract it from the observed value.',
          solution: [`Predicted: $${ctx.y} = ${a} ${b < 0 ? '-' : '+'} ${Math.abs(b)}(${t}) = ${pred}$`, `Residual $= ${obs} - ${tex.num(pred)} = ${tex.num(d)}$ ${ctx.unit}.`]
        };
      }
    },
    {
      // Constant multiplier: find it, then the next value
      id: 'g-next-term', level: 1,
      make(r) {
        const m = r.pick([2, 3, 1.5, 2.5]);
        const a = 8 * r.int(1, 12);
        const v1 = a, v2 = roundTo(a * m, 6), v3 = roundTo(a * m * m, 6), next = roundTo(a * m ** 3, 6);
        const thing = r.pick(['bacteria', 'followers', 'visitors']);
        const when = r.pick(['hour', 'day']);
        return {
          level: 1, calc: false,
          prompt: `The number of ${thing} is counted at the end of successive ${when}s and is $${v1}, ${v2}, ${v3}$. Each value is the same multiple of the one before. Predict the next value.`,
          answer: {type: 'number', value: next},
          hint: 'Divide the second value by the first to find the multiplier, and check it with the next pair.',
          solution: [`$${v2} \\div ${v1} = ${tex.num(m)}$ and $${v3} \\div ${v2} = ${tex.num(m)}$: the multiplier is $${tex.num(m)}$.`, `Next value $= ${v3} \\times ${tex.num(m)} = ${next}$.`]
        };
      }
    },
    {
      // Build a linear model from the start value and one step, then predict
      id: 'g-linear-predict', level: 2,
      make(r) {
        const grow = r.chance(0.6);
        const n = r.int(4, 9);
        if (grow) {
          const c = r.int(10, 40), m = r.int(2, 8);
          return {
            level: 2, calc: false,
            prompt: `A plant is $${c}$ cm tall when first measured and $${c + m}$ cm tall one week later. Assume it grows by the same amount each week. Predict its height after $${n}$ weeks.`,
            answer: {type: 'number', value: c + m * n, unit: 'cm'},
            hint: 'The growth each week is the difference between the two heights. Build $h = c + mt$, then substitute.',
            solution: [`Growth per week $= ${c + m} - ${c} = ${m}$ cm, so $h = ${c} + ${m}t$.`, `$h = ${c} + ${m} \\times ${n} = ${c + m * n}$ cm.`]
          };
        }
        const m = r.int(2, 6), c = m * n + r.int(5, 30);
        return {
          level: 2, calc: false,
          prompt: `A tank holds $${c}$ litres at the start and $${c - m}$ litres one minute later. Assume it drains at a steady rate. Predict the volume after $${n}$ minutes.`,
          answer: {type: 'number', value: c - m * n, unit: 'litres'},
          hint: 'The volume falls by the same amount each minute. Build $V = c - mt$, then substitute.',
          solution: [`Loss per minute $= ${c} - ${c - m} = ${m}$ litres, so $V = ${c} - ${m}t$.`, `$V = ${c} - ${m} \\times ${n} = ${c - m * n}$ litres.`]
        };
      }
    },
    {
      // Percentage growth model: P x (1 + g/100)^n with a whole-number result
      id: 'g-percent-growth', level: 2,
      make(r) {
        const g = r.pick([10, 20, 25, 50]);
        const n = g === 25 ? 2 : r.pick([2, 3]);
        const f = roundTo(1 + g / 100, 2);
        const ps = [200, 400, 500, 800, 1000, 2000, 2500, 4000, 5000].filter(p => Number.isInteger(roundTo(p * f ** n, 6)));
        const P = r.pick(ps);
        const val = roundTo(P * f ** n, 6);
        const ctx = r.pick([
          {what: 'A town has $P$ people and its population is modelled as growing by $g\\%$ each year.', ask: 'population', unit: 'years'},
          {what: 'A website has $P$ users and its number of users is modelled as growing by $g\\%$ each month.', ask: 'number of users', unit: 'months'}
        ]);
        return {
          level: 2, calc: true,
          prompt: `${ctx.what.replace('$P$', `$${tex.num(P)}$`).replace('$g\\%$', `$${g}\\%$`)} Use the model $N = ${tex.num(P)} \\times ${tex.num(f)}^t$ to predict the ${ctx.ask} after $${n}$ ${ctx.unit}.`,
          answer: {type: 'number', value: val},
          hint: `Work out $${tex.num(f)}^{${n}}$ first, then multiply by the starting value.`,
          solution: [`$N = ${tex.num(P)} \\times ${tex.num(f)}^{${n}}$`, `$${tex.num(f)}^{${n}} = ${tex.num(roundTo(f ** n, 6))}$`, `$N = ${tex.num(P)} \\times ${tex.num(roundTo(f ** n, 6))} = ${tex.num(val)}$.`]
        };
      }
    },
    {
      // When does a linear model say the quantity reaches zero? (extrapolation)
      id: 'g-empty-time', level: 2,
      make(r) {
        const b = r.int(2, 8), T = r.int(8, 20), A = b * T, s = r.int(4, T - 3);
        const ctx = r.pick([
          {thing: 'water in a tank', unit: 'litres', tu: 'minutes'},
          {thing: 'fuel in a generator\'s tank', unit: 'litres', tu: 'hours'}
        ]);
        return {
          level: 2, calc: false,
          prompt: `The amount of ${ctx.thing} is measured for the first $${s}$ ${ctx.tu} and fits the model $V = ${A} - ${b}t$ ${ctx.unit}, where $t$ is in ${ctx.tu}. According to the model, after how many ${ctx.tu} is none left?`,
          answer: {type: 'number', value: T, unit: ctx.tu},
          hint: 'None left means $V = 0$. Solve for $t$.',
          solution: [`Set $V = 0$: $${A} - ${b}t = 0$.`, `$${b}t = ${A}$, so $t = ${T}$ ${ctx.tu}.`, `This is beyond the measured ${s} ${ctx.tu}, so it is an estimate.`]
        };
      }
    },
    {
      // Fit an exponential from two values, predict at t = 3, find the residual
      id: 'g-exp-residual', level: 3,
      make(r) {
        const m = r.pick([2, 3, 1.5]);
        const c = 8 * r.int(1, 10);
        const pred = roundTo(c * m ** 3, 6);
        const d = r.nonzero(-6, 6) * 5;
        const obs = pred + d;
        const thing = r.pick(['yeast cells', 'bacteria', 'insects']);
        return {
          level: 3, calc: true,
          prompt: `A sample starts with $${c}$ ${thing} and has $${roundTo(c * m, 6)}$ after one hour. Assume the number is multiplied by the same amount every hour. After $3$ hours, $${obs}$ are counted. Find the residual between the observed and predicted numbers.`,
          answer: {type: 'number', value: d},
          hint: 'Find the multiplier, write the model $N = c \\times r^t$, predict at $t = 3$, then subtract.',
          solution: [`Multiplier $= ${roundTo(c * m, 6)} \\div ${c} = ${tex.num(m)}$, so $N = ${c} \\times ${tex.num(m)}^t$.`, `Predicted at $t = 3$: $${c} \\times ${tex.num(m)}^3 = ${tex.num(pred)}$.`, `Residual $= ${obs} - ${tex.num(pred)} = ${tex.num(d)}$.`]
        };
      }
    },
    {
      // Doubling or tripling: first whole number of steps to pass a target
      id: 'g-first-exceed', level: 3,
      make(r) {
        const m = r.pick([2, 3]);
        const N0 = r.pick([5, 10, 20, 25, 50]);
        const k = m === 2 ? r.int(4, 7) : r.int(3, 5);
        const lo = N0 * m ** (k - 1), hi = N0 * m ** k;
        let target = Math.round((lo + (hi - lo) * r.pick([0.3, 0.5, 0.7])) / 10) * 10;
        if (target < lo) target = lo;
        if (target >= hi) target = hi - 10;
        const word = m === 2 ? 'doubles' : 'triples';
        const vals = [];
        for (let i = 0; i <= k; i++) vals.push(N0 * m ** i);
        const thing = r.pick(['bacteria', 'followers']);
        return {
          level: 3, calc: true,
          prompt: `A model says the number of ${thing} ${word} every hour, starting from $${N0}$ at $t = 0$. After how many whole hours does the model first predict more than $${target}$?`,
          answer: {type: 'number', value: k},
          hint: `Write the model $N = ${N0} \\times ${m}^t$ and try $t = 1, 2, 3, \\ldots$ until the value is above $${target}$.`,
          solution: [`$N = ${N0} \\times ${m}^t$.`, `Values for $t = 0, 1, 2, \\ldots$: $${vals.join(', ')}$.`, `$${vals[k - 1]} \\le ${target}$ but $${vals[k]} > ${target}$, so $t = ${k}$ hours.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Why model?',
        layout: 'split',
        figure: {view: [-0.5, 4.5, -100, 1100], axes: true, grid: true, ticks: [1, 200], axisLabels: ['t', 'N']},
        beats: [
          {say: 'A culture of bacteria is counted every hour. Two hundred cells at the start, three hundred after one hour, four hundred and fifty after two.',
            do: [{title: 'Building a model'}, {math: '\\begin{array}{c|ccc} t & 0 & 1 & 2 \\\\ \\hline N & 200 & 300 & 450 \\end{array}', id: 'tab'},
              {draw: [{point: [0, 200], color: 'pink'}, {point: [1, 300], color: 'pink'}, {point: [2, 450], color: 'pink'}]}]},
          {say: 'How many cells after three hours? To predict, we need a rule that fits the data. That rule is called a model.',
            do: [{text: 'A **model** is a rule that fits the data and predicts new values.'}]},
          {say: 'Good modelling follows one cycle: choose a model, fit it, test it against real data, and use it with care.',
            do: [{list: ['Choose the model', 'Fit it', 'Test it', 'Use it with care']}]}
        ]
      },
      {
        chapter: 'Spot the pattern',
        layout: 'board',
        beats: [
          {say: 'Look at how the values change. Five, nine, thirteen, seventeen. The same amount is added every time.',
            do: [{title: 'Which model?'}, {math: '\\begin{array}{c|cccc} t & 0 & 1 & 2 & 3 \\\\ \\hline y & 5 & 9 & 13 & 17 \\end{array}', id: 'lin', note: 'add $4$ each time'}]},
          {say: 'A constant difference means a linear model. It starts at five and adds four each step: y equals five plus four t.',
            do: [{math: 'y = 5 + 4t', id: 'ly'}, {box: 'ly'}]},
          {say: 'Now two hundred, three hundred, four hundred and fifty. The differences are a hundred, then a hundred and fifty. Not constant.',
            do: [{clear: 'board'}, {math: '\\begin{array}{c|ccc} t & 0 & 1 & 2 \\\\ \\hline N & 200 & 300 & 450 \\end{array}', id: 'exp'}, {math: '+100, \\ +150', id: 'dif', note: 'not constant'}]},
          {say: 'Try dividing instead. Three hundred over two hundred is one point five, and four fifty over three hundred is also one point five.',
            do: [{math: '\\dfrac{300}{200} = 1.5, \\quad \\dfrac{450}{300} = 1.5', id: 'rat', note: 'constant'}]},
          {say: 'A constant multiplier means an exponential model: N equals two hundred times one point five to the power t.',
            do: [{math: 'N = 200 \\times 1.5^t', id: 'en'}, {box: 'en'}]}
        ]
      },
      {
        chapter: 'Fit and predict',
        layout: 'split',
        figure: {view: [-0.5, 4.5, -100, 1100], axes: true, grid: true, ticks: [1, 200], axisLabels: ['t', 'N']},
        beats: [
          {say: 'Plot the model on the same axes as the data. The curve passes through all three points.',
            do: [{title: 'Fit it'}, {draw: [{point: [0, 200], color: 'pink'}, {point: [1, 300], color: 'pink'}, {point: [2, 450], color: 'pink'}, {fn: '200*1.5^x', id: 'M', color: 'blue', domain: [0, 4]}]}, {math: 'N = 200 \\times 1.5^t', id: 'm'}]},
          {say: 'Now predict. After three hours, t is three, so N is two hundred times one point five cubed.',
            do: [{math: 'N = 200 \\times 1.5^3', id: 'p1'}]},
          {say: 'One point five cubed is three point three seven five. The model predicts six hundred and seventy five cells.',
            do: [{math: '= 200 \\times 3.375 = 675', id: 'p2'}, {box: 'p2'}, {draw: {point: [3, 675], id: 'pred', color: 'yellow'}}]},
          {say: 'Three hours is beyond our data, which stopped at two. Going outside the data is extrapolation, so we must test the answer.',
            do: [{text: 'Beyond the data: **extrapolation**', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Test the model',
        layout: 'split',
        figure: {view: [-0.5, 4.5, -100, 1100], axes: true, grid: true, ticks: [1, 200], axisLabels: ['t', 'N']},
        beats: [
          {say: 'We count the culture after three hours and find seven hundred and fifty cells. That is the observed value.',
            do: [{title: 'Test it'}, {draw: [{fn: '200*1.5^x', color: 'blue', domain: [0, 4]}, {point: [3, 675], id: 'pred', color: 'yellow'}, {point: [3, 750], id: 'obs', color: 'pink'}]},
              {text: 'Predicted $675$, observed $750$.'}]},
          {say: 'The residual is observed minus predicted. Seven hundred and fifty minus six hundred and seventy five is seventy five.',
            do: [{draw: {seg: [[3, 675], [3, 750]], color: 'white', label: '$75$', anchor: 'e'}}, {math: '\\text{residual} = 750 - 675 = 75', id: 'res'}, {box: 'res'}]},
          {say: 'A positive residual means the model predicted too low. Seventy five out of seven hundred and fifty is ten percent, so the fit is fair.',
            do: [{text: 'Positive: model too low. Small compared with $750$: a fair fit.', tone: 'good'}]},
          {say: 'Your turn. A model predicts forty two. The observed value is forty seven. Find the residual.',
            do: [{clear: 'board'}, {text: 'Predicted $42$, observed $47$.'}, {try: 'Find the residual.', seconds: 7}]},
          {say: 'Forty seven minus forty two is five. Observed minus predicted, never the other way round.',
            do: [{answer: '$47 - 42 = 5$'}]}
        ]
      },
      {
        chapter: 'Exam-style: a draining tank',
        layout: 'split',
        figure: {view: [-1, 16.5, -22, 70], axes: true, grid: true, ticks: [5, 10], axisLabels: ['t', 'V']},
        beats: [
          {say: 'An exam question. A tank drains. Measurements in the first eight minutes fit the model V equals sixty minus five t litres.',
            do: [{title: 'Evaluate the model'}, {math: 'V = 60 - 5t', id: 'v'}, {draw: {fn: '60-5x', id: 'L', color: 'blue', domain: [0, 8]}}]},
          {say: 'At six minutes the model says sixty minus thirty, which is thirty litres. The tank actually held thirty three.',
            do: [{math: 'V = 60 - 5(6) = 30', id: 'p'}, {draw: [{point: [6, 30], color: 'yellow'}, {point: [6, 33], color: 'pink'}]}]},
          {say: 'The residual is thirty three minus thirty, which is three litres. That is small, so the model fits well inside the data.',
            do: [{math: '33 - 30 = 3 \\text{ litres}', id: 'r'}, {box: 'r'}]},
          {say: 'When does the model say the tank is empty? Set sixty minus five t equal to zero. That gives t equals twelve.',
            do: [{clear: 'board'}, {math: '60 - 5t = 0', id: 'e1'}, {math: 't = 12', id: 'e2'}, {draw: [{fn: '60-5x', color: 'orange', dashed: true, domain: [8, 12]}, {point: [12, 0], color: 'orange'}]}]},
          {say: 'Twelve minutes lies beyond our data, so it is extrapolation. It is an estimate, because the flow might slow down.',
            do: [{text: 'Beyond $8$ minutes: only an estimate.', tone: 'warn'}]},
          {say: 'Push on to fifteen minutes and the model gives minus fifteen litres. A tank cannot hold negative water, so the model has failed.',
            do: [{math: 'V = 60 - 5(15) = -15', id: 'neg'}, {draw: [{fn: '60-5x', color: 'pink', dashed: true, domain: [12, 15]}, {point: [15, -15], color: 'pink'}]}]},
          {say: 'Always say why. The model assumes a steady flow, which stops once the tank is empty at twelve minutes.',
            do: [{text: 'Limitation: steady flow stops once empty.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'board',
        beats: [
          {say: 'Three slips to avoid. First, flipping the residual. Predicted minus observed gives minus five, which has the wrong sign.',
            do: [{title: 'Watch out'}, {math: '42 - 47 = -5', id: 'w1', note: 'wrong: observed first'}, {strike: 'w1'}, {math: '47 - 42 = 5', id: 'r1'}]},
          {say: 'Second, using a linear model when values multiply. Eighty, a hundred and twenty, a hundred and eighty add forty, then sixty.',
            do: [{math: '80, \\ 120, \\ 180: \\ +40, \\ +60', id: 'w2', note: 'not linear'}, {math: '\\dfrac{120}{80} = \\dfrac{180}{120} = 1.5', id: 'r2', note: 'exponential'}]},
          {say: 'Third, trusting a prediction far outside the data. A model is only tested where measurements exist.',
            do: [{text: 'A good fit is not a promise. Check the limits in context.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. Constant difference means linear. Constant multiplier means exponential.',
            do: [{clear: 'board'}, {title: 'Recap'}, {math: '\\text{same difference} \\Rightarrow y = a + bt', id: 'c1'}, {math: '\\text{same multiplier} \\Rightarrow y = a \\times r^t', id: 'c2'}]},
          {say: 'Test the model: the residual is observed minus predicted.',
            do: [{math: '\\text{residual} = \\text{observed} - \\text{predicted}', id: 'c3'}, {box: 'c3'}]},
          {say: 'Finally, inside the data is interpolation and safe. Outside it is extrapolation, so name the limit that could make it fail.',
            do: [{text: 'Interpolation: inside the data. Extrapolation: outside, take care.', tone: 'accent'}]}
        ]
      }
    ]
  }
};
