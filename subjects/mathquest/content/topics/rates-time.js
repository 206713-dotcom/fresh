// Time, speed and rates (0580 C1.12, C1.15; 0607 C1.11, C1.14): time units, decimal hours, 12/24-hour clock, durations,
// timetables, time zones, rates (pay, flow, fuel) and average speed with km/h ↔ m/s. Left to other topics: exchange
// rates (`percent-change`), density and pressure (`calculator`), distance–time graphs (`travel`).
import {tex, roundTo} from '../../js/gen.js';

const mod = (n, k) => ((n % k) + k) % k;
const two = n => String(n).padStart(2, '0');
// T = minutes after midnight (wraps): t24(1465) → '00:25', t12 → '4.35 p.m.'.
const t24 = T => { const m = mod(T, 1440); return `${two(Math.floor(m / 60))}:${two(m % 60)}`; };
const t12 = T => { const m = mod(T, 1440), h = Math.floor(m / 60); return `${h % 12 || 12}.${two(m % 60)} ${h < 12 ? 'a.m.' : 'p.m.'}`; };
// Accepted typings: 16:35, 1635, 16.35, 1635 hrs (9:05 too) · 4.35 p.m., 4:35 pm · "1 h 27 min", "1 hour and 27 minutes".
function acc24(T) {
  const m = mod(T, 1440), h = Math.floor(m / 60), H = two(h), M = two(m % 60);
  const out = [`${H}:${M}`, `${H}${M}`, `${H}.${M}`, `${H}${M} hours`, `${H}${M} hrs`];
  if (h < 10) out.push(`${h}:${M}`, `${h}.${M}`, `${h}${M}`);
  return out;
}
function acc12(T) {
  const m = mod(T, 1440), h = Math.floor(m / 60), M = two(m % 60), k = h % 12 || 12, out = [];
  for (const hh of k < 10 ? [String(k), two(k)] : [String(k)]) for (const sep of ['.', ':']) for (const tg of (h < 12 ? ['a.m.', 'am'] : ['p.m.', 'pm'])) out.push(`${hh}${sep}${M} ${tg}`);
  return out;
}
const MIN = ['min', 'mins', 'minute', 'minutes', 'm'];
function accHM(d, big = ['h', 'hr', 'hrs', 'hour', 'hours'], small = MIN) {
  const h = Math.floor(d / 60), m = d % 60, out = [];
  if (!h) return small.map(w => `${m} ${w}`);
  if (!m) return big.map(w => `${h} ${w}`);
  for (const a of big) for (const b of small) out.push(`${h} ${a} ${m} ${b}`, `${h} ${a} and ${m} ${b}`, `${h} ${a}, ${m} ${b}`);
  return out;
}
const accMS = d => accHM(d, MIN, ['s', 'sec', 'secs', 'second', 'seconds']);
// "$1$ hour $35$ minutes" (prompts), "$1$ h $35$ min" (working).
const hmWords = d => {
  const h = Math.floor(d / 60), m = d % 60;
  return [h ? `$${h}$ hour${h === 1 ? '' : 's'}` : '', m ? `$${m}$ minute${m === 1 ? '' : 's'}` : ''].filter(Boolean).join(' ');
};
const hm = d => { const h = Math.floor(d / 60), m = d % 60; return [h ? `$${h}$ h` : '', m || !h ? `$${m}$ min` : ''].filter(Boolean).join(' '); };
// T minutes in hours as TeX (a fraction over 60 when the decimal does not end).
const hrs = T => (T % 3 === 0 ? tex.num(T / 60) : `\\tfrac{${T}}{60}`);
const money = x => (Number.isInteger(roundTo(x, 6)) ? String(roundTo(x, 0)) : roundTo(x, 2).toFixed(2));   // 94.5 → '94.50'
const CURRENCIES = [{pre: 'RM ', unit: 'RM'}, {pre: '\\$', unit: '$'}];
const NAMES = ['Amira', 'Ben', 'Chen', 'Dev', 'Farah', 'Hassan', 'Kofi', 'Lena', 'Nadia', 'Omar', 'Priya', 'Ravi', 'Wei', 'Zara'];
const isTenth = x => Number.isInteger(roundTo(x * 10, 6));
// A generated question; number and text answers.
const Q = (level, calc, prompt, answer, hint, solution) => ({level, calc, prompt, answer, hint, solution});
const N = (value, unit) => (unit ? {type: 'number', value, unit} : {type: 'number', value});
const TX = accept => ({type: 'text', accept});

// Counting on from S to E (may pass midnight).
function countOn(S, E, inMin) {
  const a = Math.ceil(S / 60) * 60, b = Math.floor(E / 60) * 60, J = [];
  if (b < a) return [`From ${t24(S)} to ${t24(E)} is $${E - S}$ minutes.`];
  if (a > S) J.push([`${t24(S)} to ${t24(a)}`, a - S, 'min']);
  if (b > a) J.push([`${t24(a)} to ${t24(b)}`, (b - a) / 60, 'h']);
  if (E > b) J.push([`${t24(b)} to ${t24(E)}`, E - b, 'min']);
  const lines = [`Count on: ${J.map(([w, n, u]) => `${w} is $${n}$ ${u}`).join(', ')}.`];
  if (J.length === 1) return J[0][2] === 'h' && inMin ? [...lines, `$${J[0][1]}$ h $= ${E - S}$ minutes`] : lines;
  if (inMin) lines.push(`Total: $${J.map(([, n, u]) => (u === 'h' ? 60 * n : n)).join(' + ')} = ${E - S}$ minutes`);
  else {
    const mins = J.filter(j => j[2] === 'min').map(j => j[1]), sum = mins[0] + (mins[1] ?? 0);
    lines.push(`Total: ${J.map(([, n, u]) => `$${n}$ ${u}`).join(' $+$ ')} $=$ ${hm(E - S)}${mins.length === 2 && sum >= 60 ? ` (the minutes make $${mins[0]} + ${mins[1]} = ${sum}$, which is $1$ h $${sum - 60}$ min)` : ''}`);
  }
  return lines;
}
// Start S plus duration d: hours first, then minutes through the hour.
function addOn(S, d) {
  const h = Math.floor(d / 60), m = d % 60, X = S + 60 * h, up = 60 - (X % 60), lines = [];
  if (h) lines.push(`${t24(S)} $+ ${h}$ h $=$ ${t24(X)}`);
  if (m > up && up < 60) lines.push(`${t24(X)} $+ ${up}$ min $=$ ${t24(X + up)}, then $+ ${m - up}$ min $=$ ${t24(X + m)}`);
  else if (m) lines.push(`${t24(X)} $+ ${m}$ min $=$ ${t24(X + m)}`);
  if (Math.floor((S + d) / 1440) > Math.floor(S / 1440)) lines.push(`That is ${t24(S + d)} the next day.`);
  return lines;
}
// End E minus duration d.
function takeOff(E, d) {
  const h = Math.floor(d / 60), m = d % 60, X = E - 60 * h, down = X % 60, lines = [];
  if (h) lines.push(`${t24(E)} $- ${h}$ h $=$ ${t24(X)}`);
  if (m > down && down > 0) lines.push(`${t24(X)} $- ${down}$ min $=$ ${t24(X - down)}, then $- ${m - down}$ min $=$ ${t24(X - m)}`);
  else if (m) lines.push(`${t24(X)} $- ${m}$ min $=$ ${t24(X - m)}`);
  return lines;
}
// 12-hour → 24-hour solution line.
function to24Line(T) {
  const H = Math.floor(mod(T, 1440) / 60);
  if (H === 0) return `The hour after midnight is $00$ on the 24-hour clock, so it is ${t24(T)}.`;
  if (H < 12) return `a.m. times keep their hour, written with two digits: ${t24(T)}.`;
  if (H === 12) return `From noon to 1 p.m. the hour stays $12$: ${t24(T)}.`;
  return `For p.m., add $12$ to the hour: $${H - 12} + 12 = ${H}$, so ${t24(T)}.`;
}

const pol = (r, deg) => [roundTo(r * Math.cos(deg * Math.PI / 180), 3), roundTo(r * Math.sin(deg * Math.PI / 180), 3)];
// Clock face (radius 3); `ring` adds 13–23 and 00 outside. Hands: minute blue, hour orange.
function clockFace(ring = false) {
  const items = [{circle: [[0, 0], 3], color: 'white'}];
  for (let k = 1; k <= 12; k++) {
    const a = 90 - 30 * k;
    items.push({seg: [pol(2.72, a), pol(3, a)], color: 'muted'}, {label: pol(2.3, a), text: `$${k}$`, color: 'white'});
    if (ring) items.push({label: pol(3.48, a), text: `$${k === 12 ? '00' : k + 12}$`, color: 'pink'});
  }
  return items;
}
const hands = (h, m, id = '') => [
  {seg: [[0, 0], pol(1.8, 90 - 6 * m)], color: 'blue', id: `mh${id}`},
  {seg: [[0, 0], pol(1.25, 90 - 30 * ((h % 12) + m / 60))], color: 'orange', id: `hh${id}`},
  {point: [0, 0], color: 'white', id: `pin${id}`}
];
const clockFigure = (h, m) => ({view: [-3.6, 3.6, -3.4, 3.4], equal: true, aspect: 1.6, items: [...clockFace(), ...hands(h, m)]});

// Timeline (x = hours): a labelled tick, and a jump drawn as a hump.
const tick = (x, text, color = 'white') => [{seg: [[x, -0.07], [x, 0.07]], color}, {label: [x, -0.1], text, anchor: 's', color}];
const hump = (a, b, text, color) => [{param: [`${roundTo(a, 4)}+${roundTo(b - a, 4)}*t`, '0.5*sin(pi*t)'], t: [0, 1], color},
  {label: [roundTo((a + b) / 2, 4), 0.55], text, anchor: 'n', color}];
// Minutes (top, y = 1.2) and hours (bottom, y = 0) lined up at x = minutes ÷ 5.
const mark = (min, top, bottom, color) => {
  const x = min / 5;
  return [{seg: [[x, 1.13], [x, 1.27]], color}, {seg: [[x, -0.07], [x, 0.07]], color}, {seg: [[x, 0.14], [x, 1.06]], color, dashed: true},
    {label: [x, 1.3], text: top, anchor: 'n', color}, {label: [x, -0.1], text: bottom, anchor: 's', color}];
};
// Speed–distance–time triangle (6 wide, 5.2 tall).
const TRIANGLE = [
  {poly: [[0, 0], [6, 0], [3, 5.2]], color: 'blue', fill: true},
  {seg: [[1.21, 2.1], [4.79, 2.1]], color: 'white'}, {seg: [[3, 0], [3, 2.1]], color: 'white'},
  {label: [3, 3.05], text: '$D$', color: 'yellow'}, {label: [1.95, 0.95], text: '$S$', color: 'pink'}, {label: [4.05, 0.95], text: '$T$', color: 'green'},
  {label: [3, -0.15], text: '$D$ distance, $S$ speed, $T$ time', anchor: 's', color: 'muted'}
];

export default {
  id: 'rates-time',
  title: 'Time, speed and rates',
  unit: 'number',
  tier: 'core',
  requires: ['ratio'],
  syllabus: {'0580': ['C1.12', 'C1.15', 'E1.12', 'E1.15'], '0607': ['C1.11', 'C1.14', 'E1.11', 'E1.14']},
  summary: 'Work with hours and minutes, the 12- and 24-hour clock and timetables, and use rates such as speed, pay and flow.',

  learn: {
    intro: 'Journey planners, payslips and timetables all run on time and rates. If you can count time correctly and use "per" (kilometres per hour, ringgit per hour, litres per minute), you can work out when you will arrive, what you will earn and how long a job will take.',
    sections: [
      {
        title: 'Clocks, durations and time zones',
        body: [
          'The **12-hour clock** counts to 12 twice a day: a.m. before noon, p.m. after noon. The **24-hour clock** keeps counting through the afternoon, so 3.15 p.m. is 15:15 and 3.15 a.m. is 03:15. (Cambridge papers write these as 15 15 and 03 15.)',
          'For a p.m. time, add $12$ to the hour, except between noon and 1 p.m., where the hour stays $12$. An a.m. time keeps its hour, written with two digits. The hour after midnight is $00$, so 12.30 a.m. is 00:30.',
          'To find how long something takes, **count on**: up to the next whole hour, then whole hours, then the minutes left. From 16:48 to 18:15 is $12$ min $+ 1$ h $+ 15$ min $= 1$ h $27$ min. It works across midnight too: 23:40 to 01:10 is $20$ min $+ 1$ h $+ 10$ min.',
          'In a **timetable**, read down one column to follow one bus or train. When a journey crosses **time zones**, work out the arrival time in the departure time zone first, then add or subtract the time difference.'
        ],
        tip: 'Never subtract clock times like decimals: $18.15 - 16.48 = 1.67$ would mean "1 hour 67 minutes", and no hour has $67$ minutes.'
      },
      {
        title: 'Hours and minutes as decimals',
        body: [
          'An hour has $60$ minutes, not $100$, so the digits after the point are not minutes. $0.5$ h is half an hour, $30$ minutes; $0.25$ h is a quarter of an hour, $15$ minutes.',
          'Minutes into hours: **divide by $60$**. $45$ min $= \\frac{45}{60}$ h $= 0.75$ h, so $3$ h $45$ min $= 3.75$ h. Use this form in any calculation with a rate per hour.',
          'Hours into minutes: **multiply the decimal part by $60$**. $2.6$ h $= 2$ h $+ 0.6 \\times 60$ min $= 2$ h $36$ min. A calculator answer of $3.25$ hours means $3$ h $15$ min.',
          'The other units of time: $60$ seconds in a minute, $24$ hours in a day, $7$ days in a week and $365$ days in a year.'
        ],
        formula: 'h \\text{ hours } m \\text{ minutes} = \\left(h + \\frac{m}{60}\\right) \\text{ hours}',
        tip: 'Learn the common ones: $6$ min $= 0.1$ h, $15$ min $= 0.25$ h, $30$ min $= 0.5$ h, $45$ min $= 0.75$ h, and $20$ min $= \\frac{1}{3}$ h.'
      },
      {
        title: 'Rates: how much for each one',
        body: [
          'A **rate** compares two different quantities: RM 15 per hour, $12$ litres per minute, $14$ km per litre of petrol. "Per" means "for each one", and it also means "divided by": a pay rate is money ÷ hours.',
          'To use a rate, multiply: $7$ hours at RM 15 per hour earns $7 \\times 15 = 105$ ringgit. To find a rate, divide: $96$ litres in $8$ minutes is $96 \\div 8 = 12$ litres per minute. To find a time, divide the amount by the rate.',
          '**Fuel consumption** is given as distance per litre (km per litre) or as litres per $100$ km. At $6$ litres per $100$ km, a $250$ km journey uses $2.5 \\times 6 = 15$ litres. Overtime is often paid at **time-and-a-half**: $1.5$ times the normal hourly rate.'
        ],
        tip: 'Let the units guide you: litres per minute × minutes gives litres, and litres ÷ litres per minute gives minutes.'
      },
      {
        title: 'Speed, distance and time',
        body: [
          'Speed is a rate: distance per unit of time. A car at $60$ km/h covers $60$ km in each hour. So speed = distance ÷ time, distance = speed × time, and time = distance ÷ speed.',
          'The units must match. For a speed in km/h, the distance must be in km and the time in hours, so $3$ h $45$ min is $3.75$ h. For m/s, use metres and seconds.',
          'To change km/h into m/s, **divide by $3.6$**, because $1$ km/h is $1000$ m in $3600$ s. To change m/s into km/h, multiply by $3.6$. So $72$ km/h $= 20$ m/s.',
          '**Average speed** for a whole journey is the total distance divided by the total time, including any stops. It is usually **not** the average of the speeds, because more time is spent at the slower speed.'
        ],
        formula: '\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}}',
        tip: 'Sense check: the number in m/s is always smaller than the same speed in km/h. And for a journey longer than an hour, the speed in km/h must be less than the distance in km.'
      }
    ],
    keyFacts: [
      {label: 'Speed, distance and time', tex: '\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}} \\qquad \\text{distance} = \\text{speed} \\times \\text{time}'},
      {label: 'Average speed for a whole journey', tex: '\\text{average speed} = \\dfrac{\\text{total distance}}{\\text{total time}}'},
      {label: 'Minutes into hours', tex: 'm \\text{ min} = \\dfrac{m}{60} \\text{ h} \\qquad 45 \\text{ min} = 0.75 \\text{ h}'},
      {label: 'Changing speed units', tex: '\\text{km/h} \\div 3.6 = \\text{m/s} \\qquad \\text{m/s} \\times 3.6 = \\text{km/h}'},
      {label: 'Units of time', tex: '60 \\text{ s} = 1 \\text{ min} \\quad 60 \\text{ min} = 1 \\text{ h} \\quad 24 \\text{ h} = 1 \\text{ day} \\quad 365 \\text{ days} = 1 \\text{ year}'},
      {label: '12-hour and 24-hour clock', tex: '3.15 \\text{ p.m.} = 15{:}15 \\qquad 12.30 \\text{ a.m.} = 00{:}30'}
    ]
  },

  examples: [
    {
      title: 'How long is the journey?',
      level: 1,
      question: 'A train leaves at 16:48 and arrives at 18:15. How long does the journey take?',
      steps: [
        {text: 'An hour has $60$ minutes, not $100$, so clock times cannot be subtracted like decimals. Count on instead, first up to the next whole hour.', tex: '16{:}48 \\to 17{:}00: \\quad 12 \\text{ min}'},
        {text: 'Then jump in whole hours, as far as you can without passing the arrival time.', tex: '17{:}00 \\to 18{:}00: \\quad 1 \\text{ h}'},
        {text: 'Then add the minutes that are left.', tex: '18{:}00 \\to 18{:}15: \\quad 15 \\text{ min}'},
        {text: 'Add the jumps. The minutes make $12 + 15 = 27$, which is less than $60$, so nothing carries over into the hours.', tex: '12 \\text{ min} + 1 \\text{ h} + 15 \\text{ min} = 1 \\text{ h } 27 \\text{ min}'}
      ],
      answer: '$1$ hour $27$ minutes'
    },
    {
      title: 'Average speed with hours and minutes',
      level: 2,
      question: 'A cyclist travels $45$ km in $3$ hours $45$ minutes. What is her average speed in km/h?',
      steps: [
        {text: 'The speed is wanted per hour, so the time must be in hours. $45$ minutes is $\\frac{45}{60}$ of an hour.', tex: '45 \\text{ min} = \\tfrac{45}{60} \\text{ h} = 0.75 \\text{ h}'},
        {text: 'So the whole time is $3.75$ hours, not $3.45$ hours.', tex: '3 \\text{ h } 45 \\text{ min} = 3.75 \\text{ h}'},
        {text: 'Speed is distance per unit of time, so divide the distance by the time.', tex: '\\text{speed} = \\dfrac{45}{3.75} = 12 \\text{ km/h}'},
        {text: 'Sense check: $12$ km in each hour for $3.75$ hours gives $12 \\times 3.75 = 45$ km, the whole distance.'}
      ],
      answer: '$12$ km/h'
    },
    {
      title: 'Exam-style: there and back',
      level: 3,
      question: 'Amira drives $135$ km from her home to a lake at an average speed of $60$ km/h. She leaves home at 09:50. (a) At what time does she arrive at the lake? (b) She drives home along the same road at an average speed of $90$ km/h. Find her average speed for the whole journey.',
      steps: [
        {text: '(a) Time = distance ÷ speed. The speed is in km per hour, so the time comes out in hours.', tex: '\\text{time} = \\dfrac{135}{60} = 2.25 \\text{ h}'},
        {text: '$0.25$ h is a quarter of an hour, $15$ minutes. Add $2$ hours to 09:50 to get 11:50, then $15$ minutes more.', tex: '09{:}50 + 2 \\text{ h } 15 \\text{ min} = 12{:}05'},
        {text: '(b) The way home is also $135$ km, but at $90$ km/h it takes less time.', tex: '\\text{time} = \\dfrac{135}{90} = 1.5 \\text{ h}'},
        {text: 'Average speed for the whole journey is the total distance divided by the total time.', tex: '\\dfrac{135 + 135}{2.25 + 1.5} = \\dfrac{270}{3.75} = 72 \\text{ km/h}'},
        {text: 'Sense check: it is not $75$, the mean of $60$ and $90$. She drove for longer at $60$ km/h, so the average is pulled towards $60$.'}
      ],
      answer: '(a) 12:05 (b) $72$ km/h'
    }
  ],

  mistakes: [
    {
      wrong: 'Writing $3$ h $45$ min as $3.45$ h: speed $= 45 \\div 3.45 \\approx 13.0$ km/h.',
      right: '$45$ min $= \\frac{45}{60} = 0.75$ h, so the time is $3.75$ h and the speed is $45 \\div 3.75 = 12$ km/h.',
      why: 'An hour has $60$ minutes, not $100$. The digits after the point are not minutes: $0.45$ h is $0.45 \\times 60 = 27$ minutes.'
    },
    {
      wrong: 'Subtracting clock times like decimals: from 16:48 to 18:15 is $18.15 - 16.48 = 1.67$, so "1 hour 67 minutes".',
      right: 'Count on: $12$ min to 17:00, $1$ h to 18:00, then $15$ min to 18:15. That is $1$ h $27$ min.',
      why: 'After 16:59 a clock goes to 17:00, not to 16:60. Clock times jump every $60$ minutes, so ordinary subtraction gives nonsense.'
    },
    {
      wrong: 'Averaging the speeds: $60$ km/h there and $90$ km/h back, so the average speed is $\\frac{60 + 90}{2} = 75$ km/h.',
      right: 'Total distance ÷ total time: $270 \\div (2.25 + 1.5) = 72$ km/h.',
      why: 'The two speeds do not last for the same time. More of the journey time is spent at the slower speed, so it counts for more.'
    }
  ],

  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The clock shows a time in the evening. Write this time using the 24-hour clock.',
      figure: clockFigure(7, 20),
      answer: {type: 'text', accept: acc24(19 * 60 + 20)},
      hint: 'Read the time first: the long hand gives the minutes ($5$ for each number). Evening is p.m., and the 24-hour clock keeps counting after noon.',
      solution: ['The long hand points to $4$: $4 \\times 5 = 20$ minutes. The short hand is just past $7$. So it is 7.20 p.m.', 'For p.m., add $12$ to the hour: $7 + 12 = 19$, so the time is 19:20.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Kofi is paid RM 14.50 per hour. How much does he earn for $8$ hours of work?',
      answer: {type: 'number', value: 116, unit: 'RM'},
      hint: '"Per hour" means for each hour, so multiply the rate by the number of hours.',
      solution: ['Pay $=$ rate $\\times$ hours', '$14.50 \\times 8 = 116$, so Kofi earns RM 116.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'A runner runs $400$ m in $80$ seconds. Find her average speed in metres per second.',
      answer: {type: 'number', value: 5, unit: 'm/s'},
      hint: 'Metres per second means metres ÷ seconds.',
      solution: ['speed $= \\dfrac{\\text{distance}}{\\text{time}} = \\dfrac{400}{80} = 5$ m/s']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Which of these is the same as $3.25$ hours?',
      answer: {type: 'mcq', choices: ['$3$ h $15$ min', '$3$ h $25$ min', '$325$ min'], correct: 0,
        why: {1: 'An hour is not split into $100$ minutes. $0.25$ of an hour is $0.25 \\times 60 = 15$ minutes.',
          2: 'The $3$ hours alone are $3 \\times 60 = 180$ minutes, so $3.25$ hours is far less than $325$ minutes.'}},
      hint: 'What fraction of an hour is $0.25$ of an hour? How many minutes is that?',
      solution: ['$0.25$ h $= 0.25 \\times 60 = 15$ min', 'So $3.25$ h $= 3$ h $15$ min (which is $195$ minutes).']
    },
    {
      id: 'q5', level: 2, calc: false,
      prompt: 'A night bus leaves at 22:50. The journey takes $1$ hour $35$ minutes. At what time does the bus arrive? Give your answer using the 24-hour clock.',
      answer: {type: 'text', accept: acc24(25)},
      hint: 'Add the hour first, then the minutes. After 23:59 the clock starts again at 00:00.',
      solution: ['22:50 $+ 1$ h $=$ 23:50', '23:50 $+ 10$ min $=$ 00:00 (midnight), then $+ 25$ min $=$ 00:25', 'The bus arrives at 00:25 the next day.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'A cyclist rides at an average speed of $18$ km/h for $35$ minutes. How far does she ride?',
      answer: {type: 'number', value: 10.5, unit: 'km'},
      hint: 'The speed is per hour, so write $35$ minutes as a fraction of an hour first.',
      solution: ['$35$ min $= \\frac{35}{60}$ h', 'distance $= 18 \\times \\frac{35}{60} = \\frac{630}{60} = 10.5$ km']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Water flows into an empty tank at $12$ litres per minute. The tank holds $330$ litres. How long does it take to fill the tank? Give your answer in minutes and seconds, e.g. $5$ min $10$ s.',
      answer: {type: 'text', accept: accMS(27 * 60 + 30)},
      hint: 'Time = amount ÷ rate. Then change the decimal part of a minute into seconds.',
      solution: ['time $= 330 \\div 12 = 27.5$ minutes', '$0.5$ min $= 0.5 \\times 60 = 30$ s', 'So it takes $27$ min $30$ s.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'A car travels $120$ km in $1$ hour $30$ minutes. Which calculation gives its average speed in km/h?',
      answer: {type: 'mcq', choices: ['$120 \\div 1.5$', '$120 \\div 1.3$', '$120 \\times 1.5$', '$120 \\div 90$'], correct: 0,
        why: {1: '$30$ minutes is half an hour, $0.5$ h, not $0.3$ h: an hour has $60$ minutes, not $100$.',
          2: 'Speed is distance **divided by** time: km per hour means km ÷ hours.',
          3: '$120 \\div 90$ gives kilometres per **minute**. For km/h the time must be in hours.'}},
      hint: 'km/h means kilometres ÷ hours. How many hours is $1$ hour $30$ minutes?',
      solution: ['$1$ h $30$ min $= 1.5$ h', 'speed $= 120 \\div 1.5 = 80$ km/h']
    },
    {
      id: 'q9', level: 3, calc: true,
      prompt: 'Part of a bus timetable is shown. $$\\begin{array}{l|ccc} \\text{Ashby} & 08{:}45 & 10{:}15 & 13{:}40 \\\\ \\text{Brook} & 09{:}12 & 10{:}42 & 14{:}07 \\\\ \\text{Carlton} & 09{:}50 & 11{:}20 & 14{:}45 \\end{array}$$ Maya arrives at the Brook bus stop at 10:20 and catches the next bus to Carlton. The distance from Brook to Carlton is $19$ km. Find the average speed of the bus between Brook and Carlton, in km/h.',
      answer: {type: 'number', value: 30, unit: 'km/h'},
      hint: 'Which bus does Maya catch? Find how long it takes from Brook to Carlton, then write that time in hours.',
      solution: ['The next bus leaves Brook at 10:42 and reaches Carlton at 11:20.', 'Journey time: $18 + 20 = 38$ minutes $= \\frac{38}{60}$ h', 'speed $= 19 \\div \\frac{38}{60} = 19 \\times \\frac{60}{38} = 30$ km/h']
    },
    {
      id: 'q10', level: 3, calc: false,
      prompt: 'A plane leaves Singapore at 23:45 local time. The flight takes $13$ hours $50$ minutes. On that day, London time is $8$ hours behind Singapore time. What is the local time in London when the plane lands? Give your answer using the 24-hour clock.',
      answer: {type: 'text', accept: acc24(5 * 60 + 35)},
      hint: 'Work out the landing time in Singapore time first. Then change it to London time.',
      solution: ['Singapore time: 23:45 $+ 13$ h $=$ 12:45 the next day, then $+ 50$ min $=$ 13:35.', 'London is $8$ hours behind, so subtract: 13:35 $- 8$ h $=$ 05:35.', 'The plane lands at 05:35 London time.']
    },
    {
      id: 'q11', level: 3, calc: false,
      prompt: 'A train $180$ m long travels at $72$ km/h towards a tunnel $420$ m long. How many seconds pass from the moment the front of the train enters the tunnel until the back of the train comes out?',
      figure: {view: [-2.6, 8.6, -1.5, 3.3], equal: true, items: [
        {seg: [[-2.4, 0], [8.4, 0]], color: 'muted'},
        {rect: [[1, 0], 7, 2], color: 'muted', fill: true},
        {rect: [[-2, 0.1], 3, 1], color: 'blue', fill: true},
        {vector: [[-1.4, 1.55], [0.6, 1.55]], color: 'orange', label: '$72$ km/h', anchor: 'n'},
        {seg: [[1, 2.45], [8, 2.45]], color: 'white', label: '$420$ m', anchor: 'n'},
        {seg: [[-2, -0.45], [1, -0.45]], color: 'white', label: '$180$ m', anchor: 's'}]},
      answer: {type: 'number', value: 30, unit: 's'},
      hint: 'Change the speed into m/s. How far does the front of the train travel between those two moments?',
      solution: ['$72$ km/h $= 72 \\div 3.6 = 20$ m/s', 'The front travels the length of the tunnel and then one train length more: $420 + 180 = 600$ m.', 'time $= 600 \\div 20 = 30$ s']
    },
    {
      id: 'q12', level: 3, calc: true,
      prompt: 'Lena is paid \\$12.40 per hour for the first $38$ hours she works each week. For every extra hour she is paid time-and-a-half (one and a half times the normal rate). One week she works $45$ hours. How much does she earn that week?',
      answer: {type: 'number', value: 601.4, unit: '$'},
      hint: 'Split the week into normal hours and overtime hours. Work out the overtime rate first.',
      solution: ['Normal pay: $38 \\times 12.40 = 471.20$', 'Overtime: $1.5 \\times 12.40 = 18.60$ per hour, for $45 - 38 = 7$ hours: $7 \\times 18.60 = 130.20$', 'Total: $471.20 + 130.20 = 601.40$, so she earns \\$601.40.']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: 'A car uses $6.5$ litres of petrol for every $100$ km it travels. Petrol costs \\$1.80 per litre. Find the cost of the petrol for a journey of $340$ km.',
      answer: {type: 'number', value: 39.78, unit: '$'},
      hint: 'Find how much petrol the journey uses first: how many lots of $100$ km are there in $340$ km?',
      solution: ['$340$ km is $3.4$ lots of $100$ km, so the car uses $3.4 \\times 6.5 = 22.1$ litres.', 'Cost: $22.1 \\times 1.80 = 39.78$', 'The petrol costs \\$39.78.']
    }
  ],

  generators: [
    {
      // 12-hour ↔ 24-hour clock, sometimes read from a clock face
      id: 'g-clock', level: 1,
      make(r) {
        const mode = r.pick(['to24', 'to24', 'to12', 'to12', 'face']), face = mode === 'face';
        const H = r.pick([0, ...(face ? [] : [1, 4, 5]), ...Array.from({length: face ? 17 : 18}, (_, i) => i + 6)]);
        const m = face ? r.int(H % 12 ? 0 : 1, 11) * 5 : r.int(H % 12 ? 0 : 1, 59), T = H * 60 + m;
        const k = H === 0 ? 0 : H < 12 ? 1 : H === 12 ? 2 : 3;   // after midnight, morning, the noon hour, afternoon or evening
        if (face) {
          return {...Q(1, false, `The clock shows a time ${['after midnight', 'in the morning', 'after noon', H < 17 ? 'in the afternoon' : 'in the evening'][k]}. Write this time using the 24-hour clock.`, TX(acc24(T)),
            'Read the minutes from the long hand ($5$ for each number) and the hour from the short hand. Then decide: a.m. or p.m.?',
            [`The long hand points to $${m ? m / 5 : 12}$, so it is $${m}$ minutes past. The short hand is ${m ? 'just past' : 'on'} $${H % 12 || 12}$. So the time is ${t12(T)}`, to24Line(T)]), figure: clockFigure(H, m)};
        }
        if (mode === 'to24') {
          return Q(1, false, `Write ${t12(T)} using the 24-hour clock.`, TX(acc24(T)),
            ['The hour straight after midnight is hour $00$ on the 24-hour clock.', 'a.m. times keep their hour. The 24-hour clock always uses four digits.',
              'This is just after noon. From noon, the 24-hour clock hours go 12, 13, 14, …', 'For p.m. times the 24-hour clock carries on counting past 12: add $12$ to the hour.'][k], [to24Line(T)]);
        }
        return Q(1, false, `Write ${t24(T)} using the 12-hour clock, with a.m. or p.m.`, TX(acc12(T)),
          ['Hour $00$ is the hour just after midnight. What is that hour called on a 12-hour clock?', 'Hours before 12 are in the morning (a.m.) and keep their number.',
            'Hour $12$ starts at noon. Is that a.m. or p.m.?', 'Hours after 12 are p.m.: subtract $12$ from the hour.'][k],
          [['Hour $00$ is the hour after midnight, which the 12-hour clock calls 12 a.m.', `Hour $${H}$ is before noon, so it is a.m. and the hour stays $${H}$.`,
            'Hour $12$ runs from noon to 1 p.m., so it is p.m. and the hour stays $12$.', `Hour $${H}$ is after noon, so it is p.m.: $${H} - 12 = ${H - 12}$.`][k], `So ${t24(T)} is ${t12(T)}`]);
      }
    },
    {
      // Hours and minutes ↔ decimal hours, and other units of time
      id: 'g-units', level: 1,
      make(r) {
        const kind = r.pick(['toDec', 'toDec', 'toMin', 'toHM', 'units']), h = r.int(1, 5);
        if (kind === 'toDec') {
          const m = r.pick([6, 12, 15, 18, 24, 30, 36, 42, 45, 48, 54]), M = 60 * h + m, v = roundTo(h + m / 60, 2), V = tex.num(v);
          return r.chance(0.4)
            ? Q(1, false, `Change $${M}$ minutes into hours. Give your answer as a decimal.`, N(v, 'h'), 'There are $60$ minutes in an hour, so divide by $60$.',
              [`$${M} \\div 60 = ${V}$`, `So $${M}$ min $= ${V}$ h (that is, $${h}$ h $${m}$ min)`])
            : Q(1, false, `Write ${hmWords(M)} in hours, as a decimal.`, N(v, 'h'), `An hour has $60$ minutes, so $${m}$ minutes is $\\frac{${m}}{60}$ of an hour.`,
              [`$${m}$ min $= \\frac{${m}}{60}$ h $= ${tex.num(m / 60)}$ h`, `So $${h}$ h $${m}$ min $= ${V}$ h`]);
        }
        if (kind !== 'units') {
          const m = r.int(1, 19) * 3, dec = tex.num(roundTo(m / 60, 2)), H = tex.num(roundTo(h + m / 60, 2)), M = 60 * h + m;
          if (kind === 'toHM') {
            return Q(1, false, r.pick([`Write $${H}$ hours in hours and minutes.`, `A calculator gives a journey time of $${H}$ hours. Write this time in hours and minutes.`]), TX(accHM(M)),
              'Keep the whole hours. The decimal part is a fraction of an hour: multiply it by $60$ to get minutes.', [`$${dec}$ h $= ${dec} \\times 60 = ${m}$ min`, `So $${H}$ h $= ${h}$ h $${m}$ min`]);
          }
          return Q(1, false, `How many minutes are there in $${H}$ hours?`, N(M, 'min'), 'Each hour is $60$ minutes, and that includes the decimal part.',
            [`$${h}$ h $= ${h} \\times 60 = ${60 * h}$ min`, `$${dec}$ h $= ${dec} \\times 60 = ${m}$ min`, `Total: $${60 * h} + ${m} = ${M}$ minutes`]);
        }
        const n = r.int(2, 6);
        const [ask, unit, value, line] = r.pick([
          [`seconds are there in $${n}$ hours`, 's', 3600 * n, [`$1$ h $= 60 \\times 60 = 3600$ s`, `$${n} \\times 3600 = ${tex.num(3600 * n)}$ s`]],
          [`minutes are there in $${n}$ days`, 'min', 1440 * n, [`$1$ day $= 24 \\times 60 = 1440$ min`, `$${n} \\times 1440 = ${tex.num(1440 * n)}$ min`]],
          [`hours are there in $${n}$ weeks`, 'h', 168 * n, [`$1$ week $= 7 \\times 24 = 168$ h`, `$${n} \\times 168 = ${tex.num(168 * n)}$ h`]]
        ]);
        return Q(1, false, `How many ${ask}?`, N(value, unit), unit === 's' ? 'Find how many seconds there are in one hour first, then multiply.'
          : unit === 'min' ? 'Find how many minutes there are in one day first, then multiply.' : 'Find how many hours there are in one week first, then multiply.', line);
      }
    },
    {
      // Using a simple rate: pay, flow, fuel and speed (whole numbers)
      id: 'g-rate', level: 1,
      make(r) {
        const kind = r.pick(['pay', 'flow', 'fuel', 'speed']), name = r.pick(NAMES), findRate = r.chance(0.4);
        if (kind === 'pay') {
          const c = r.pick(CURRENCIES), p = r.pick([8, 9, 10, 11, 12, 13.5, 14, 15, 16.5, 18, 20, 22.5]), n = r.int(3, 9), P = money(p), tot = money(p * n);
          return findRate
            ? Q(1, false, `${name} earns ${c.pre}${tot} for $${n}$ hours of work. What is ${name}’s rate of pay per hour?`, N(p, c.unit),
              'Pay per hour means the money for one hour: share the total equally between the hours.', [`Rate $=$ pay $\\div$ hours $= ${tot} \\div ${n} = ${P}$`, `${name} is paid ${c.pre}${P} per hour.`])
            : Q(1, false, `${name} is paid ${c.pre}${P} per hour. How much does ${name} earn for $${n}$ hours of work?`, N(roundTo(p * n, 2), c.unit),
              '"Per hour" means for each hour, so multiply by the number of hours.', [`Pay $=$ rate $\\times$ hours $= ${P} \\times ${n} = ${tot}$`, `${name} earns ${c.pre}${tot}.`]);
        }
        if (kind === 'flow') {
          const q = r.pick([4, 5, 6, 8, 9, 12, 15, 18, 20, 25]), t = r.int(3, 15), V = q * t;
          const [thing, verb] = r.pick([['A tap fills a bath', 'fill the bath'], ['A hose fills a paddling pool', 'fill the pool'], ['A pump empties a garden pond', 'empty the pond'], ['Water drains from a tank', 'drain the tank']]);
          if (!findRate) {
            return Q(1, false, `${thing} at $${q}$ litres per minute. How many minutes does it take to ${verb}, which holds $${V}$ litres?`, N(t, 'min'),
              'Each minute moves the same amount. How many lots of that amount make the total?', [`time $=$ amount $\\div$ rate $= ${V} \\div ${q} = ${t}$ minutes`]);
          }
          return Q(1, false, `${thing}. It takes $${t}$ minutes to ${verb}, which holds $${V}$ litres. Find the rate of flow in litres per minute.`, N(q),
            'Litres per minute means litres ÷ minutes.', [`rate $=$ litres $\\div$ minutes $= ${V} \\div ${t} = ${q}$ litres per minute`]);
        }
        if (kind === 'fuel') {
          const k = r.pick([12, 14, 15, 16, 18, 20]), L = r.int(4, 30), D = k * L;
          return findRate
            ? Q(1, false, `${name}’s car uses $${L}$ litres of petrol to travel $${D}$ km. How many kilometres does it travel per litre?`, N(k, 'km'),
              'Kilometres per litre means kilometres ÷ litres.', [`$${D} \\div ${L} = ${k}$ km per litre`])
            : Q(1, false, `${name}’s car travels $${k}$ km on each litre of petrol. How many litres does it use for a journey of $${D}$ km?`, N(L, 'litres'),
              'Each litre takes the car the same distance. How many of those distances fit into the journey?', [`litres $=$ distance $\\div$ km per litre $= ${D} \\div ${k} = ${L}$ litres`]);
        }
        const s = r.pick([30, 40, 45, 48, 50, 60, 64, 70, 80, 90]), t = r.int(2, 5), D = s * t, ask = r.pick(['distance', 'speed', 'time']);
        if (ask === 'distance') {
          return Q(1, false, `A car travels at an average speed of $${s}$ km/h for $${t}$ hours. How far does it travel?`, N(D, 'km'),
            `$${s}$ km/h means $${s}$ km in each hour.`, [`distance $=$ speed $\\times$ time $= ${s} \\times ${t} = ${D}$ km`]);
        }
        if (ask === 'speed') {
          return Q(1, false, `A coach travels $${D}$ km in $${t}$ hours. Find its average speed in km/h.`, N(s, 'km/h'),
            'km/h means kilometres ÷ hours.', [`speed $=$ distance $\\div$ time $= ${D} \\div ${t} = ${s}$ km/h`]);
        }
        return Q(1, false, `A train travels $${D}$ km at an average speed of $${s}$ km/h. How many hours does the journey take?`, N(t, 'h'),
          `Each hour the train covers $${s}$ km. How many hours to cover the whole distance?`, [`time $=$ distance $\\div$ speed $= ${D} \\div ${s} = ${t}$ hours`]);
      }
    },
    {
      // How long (counting on), the finishing time, or the starting time
      id: 'g-duration', level: 2,
      make(r) {
        const kind = r.pick(['length', 'length', 'end', 'start']), d = r.pick([r.int(7, 23) * 5, r.int(36, 74) * 3, r.int(13, 47) * 5]);
        if (kind === 'length') {
          const [subj, go, stop, q] = r.pick([['A film', 'starts', 'finishes', 'How long is the film?'], ['A train', 'leaves', 'arrives', 'How long does the journey take?'],
            ['A concert', 'starts', 'ends', 'How long does the concert last?'], ['A flight', 'takes off', 'lands', 'How long is the flight?']]);
          const S = r.int(84, 275) * 5 + r.pick([0, 1, 2, 3, 4]), E = S + d, inMin = d < 60 || r.chance(0.5);
          return Q(2, false, `${subj} ${go} at ${t24(S)} and ${stop} at ${t24(E)}${E >= 1440 ? ' the next day' : ''}. ${q} Give your answer in ${inMin ? 'minutes' : 'hours and minutes'}.`,
            inMin ? N(d, 'min') : TX(accHM(d)), `Count on from ${t24(S)}: first to the next whole hour, then whole hours, then the minutes left.`, countOn(S, E, inMin));
        }
        if (kind === 'end') {
          const S = r.chance(0.35) ? r.int(258, 287) * 5 : r.int(72, 250) * 5;
          return Q(2, false, `${r.pick(['A coach', 'A ferry', 'A train', 'A bus'])} leaves at ${t24(S)}. The journey takes ${hmWords(d)}. At what time does it arrive? Give your answer using the 24-hour clock.`,
            TX(acc24(S + d)), 'Add the whole hours first, then the minutes. Remember the clock goes from :59 to the next hour.', addOn(S, d));
        }
        const E = r.int(Math.ceil(d / 5) + 60, 280) * 5;
        return Q(2, false, `A train arrives at ${t24(E)} after a journey of ${hmWords(d)}. At what time did it leave? Give your answer using the 24-hour clock.`,
          TX(acc24(E - d)), 'Count back from the arrival time: the whole hours first, then the minutes.', takeOff(E, d));
      }
    },
    {
      // Speed, distance or time with the time in hours and minutes
      id: 'g-speed', level: 2,
      make(r) {
        const [who, verb, speeds] = r.pick([['A cyclist', 'rides', [12, 15, 16, 18, 20, 24]], ['A car', 'travels', [40, 45, 48, 50, 60, 64, 72, 75, 80, 90]],
          ['A train', 'travels', [80, 90, 96, 120, 144, 150]], ['A runner', 'runs', [8, 9, 10, 12]]]), go = `${who} ${verb}`;
        const s = r.pick(speeds), ok = [20, 25, 30, 40, 45, 50, 75, 80, 90, 100, 105, 135, 150].filter(T => isTenth(s * T / 60));
        const T = ok.length ? r.pick(ok) : 60, D = tex.num(roundTo(s * T / 60, 1)), ask = r.pick(['speed', 'distance', 'time']), inHours = `${hmWords(T)} $= ${hrs(T)}$ h`;
        if (ask === 'speed') {
          return Q(2, true, `${go} $${D}$ km in ${hmWords(T)}. Find the average speed in km/h.`, N(s, 'km/h'),
            'The speed is in km per hour, so write the time in hours first. Then divide the distance by the time.',
            [inHours, T % 3 === 0 ? `speed $= \\dfrac{${D}}{${hrs(T)}} = ${s}$ km/h` : `speed $= ${D} \\div \\tfrac{${T}}{60} = \\dfrac{${D} \\times 60}{${T}} = ${s}$ km/h`]);
        }
        if (ask === 'distance') {
          return Q(2, true, `${go} at an average speed of $${s}$ km/h for ${hmWords(T)}. How far does ${who.replace('A', 'the')} ${verb.slice(0, -1)}?`, N(roundTo(s * T / 60, 1), 'km'),
            'The speed is per hour, so write the time in hours first. Then multiply.', [inHours, `distance $= ${s} \\times ${hrs(T)} = ${D}$ km`]);
        }
        const asHM = T >= 60 && r.chance(0.6);
        const lines = T % 3 === 0 ? [`time $= \\dfrac{${D}}{${s}} = ${tex.num(T / 60)}$ h`, `$${tex.num(T / 60)}$ h $= ${tex.num(T / 60)} \\times 60 = ${T}$ min`]
          : [`time $= \\dfrac{${D}}{${s}}$ h $= \\dfrac{${D}}{${s}} \\times 60$ min $= ${T}$ min`];
        if (asHM) lines.push(`$${T}$ min $=$ ${hm(T)}`);
        return Q(2, true, `${go} $${D}$ km at an average speed of $${s}$ km/h. How long does this take? Give your answer in ${asHM ? 'hours and minutes' : 'minutes'}.`,
          asHM ? TX(accHM(T)) : N(T, 'min'), 'Time = distance ÷ speed. That gives hours, because the speed is per hour.', lines);
      }
    },
    {
      // km/h ↔ m/s
      id: 'g-convert', level: 2,
      make(r) {
        const who = w => (w <= 10 ? r.pick(['A cyclist', 'A horse']) : w <= 25 ? r.pick(['A car', 'A bus', 'A motorbike']) : r.pick(['A train', 'A racing car']));
        if (r.chance(0.5)) {
          const w = r.int(4, 40), K = tex.num(roundTo(3.6 * w, 1)), M = tex.num(3600 * w);
          return Q(2, true, r.chance(0.5) ? `Change $${K}$ km/h into m/s.` : `${who(w)} travels at $${K}$ km/h. Write this speed in metres per second.`, N(w, 'm/s'),
            '$1$ km is $1000$ m and $1$ hour is $3600$ s. (Shortcut: km/h to m/s, divide by $3.6$.)',
            [`$${K}$ km/h means $${M}$ m in $3600$ s.`, `$${M} \\div 3600 = ${w}$ m/s (the same as $${K} \\div 3.6$)`]);
        }
        const w = r.chance(0.5) ? r.int(3, 40) : r.int(3, 30) + 0.5, kmh = roundTo(3.6 * w, 2), W = tex.num(w), K = tex.num(kmh);
        return Q(2, true, r.chance(0.5) ? `Change $${W}$ m/s into km/h.` : `${who(w)} moves at $${W}$ m/s. What is this speed in km/h?`, N(kmh, 'km/h'),
          'How many metres in one hour ($3600$ seconds)? Then change metres to kilometres. (Shortcut: m/s to km/h, multiply by $3.6$.)',
          [`In $1$ hour ($3600$ s) it goes $${W} \\times 3600 = ${tex.num(roundTo(w * 3600, 6))}$ m $= ${K}$ km.`, `So the speed is $${K}$ km/h (the same as $${W} \\times 3.6$).`]);
      }
    },
    {
      // Average speed for a whole journey (there and back, or two stages), sometimes with a stop
      id: 'g-average', level: 3,
      make(r) {
        const name = r.pick(NAMES), stop = r.pick([0, 0, 15, 30, 45]);
        let D1, D2, t1, t2, legs, first, second;
        if (r.chance(0.6)) {
          const [a, b, D, how] = r.pick([[60, 90, 135, 'drives'], [60, 40, 120, 'drives'], [60, 30, 90, 'drives'], [45, 90, 45, 'drives'], [50, 75, 150, 'drives'],
            [80, 120, 240, 'drives'], [80, 120, 120, 'drives'], [40, 60, 60, 'drives'], [12, 18, 36, 'cycles'], [15, 10, 30, 'cycles'], [20, 30, 15, 'cycles'],
            [16, 12, 24, 'cycles'], [18, 12, 27, 'cycles']]);
          [D1, D2, t1, t2] = [D, D, D / a, D / b];
          first = `there $${D} \\div ${a} = ${tex.num(t1)}$ h`; second = `back $${D} \\div ${b} = ${tex.num(t2)}$ h`;
          legs = `${name} ${how} $${D}$ km from home to ${r.pick(['a lake', 'the coast', 'a museum', 'a friend’s house', 'a market'])} at an average speed of $${a}$ km/h${stop ? `, stays there for $${stop}$ minutes,` : ','} then ${how} home along the same route at an average speed of $${b}$ km/h.`;
        } else {
          const [s1, T1] = r.pick([[60, 1.5], [80, 2.25], [90, 2], [48, 1.25], [64, 0.75], [100, 1.5], [72, 2.5]]), T2 = r.pick([30, 45, 75, 90, 105, 135]), s2 = r.pick([40, 48, 60, 64, 80]);
          [D1, t1, t2] = [s1 * T1, T1, T2 / 60]; D2 = roundTo(s2 * t2, 1);
          first = `first part $${tex.num(D1)} \\div ${s1} = ${tex.num(t1)}$ h`; second = `second part ${hmWords(T2)} $= ${tex.num(t2)}$ h`;
          legs = `${name} drives $${tex.num(D1)}$ km along a motorway at an average speed of $${s1}$ km/h${stop ? `, stops for $${stop}$ minutes,` : ','} then drives a further $${tex.num(D2)}$ km in ${hmWords(T2)}.`;
        }
        const total = roundTo(t1 + t2 + stop / 60, 6), dist = roundTo(D1 + D2, 6), avg = dist / total;
        const exact = isTenth(avg), shown = exact ? tex.num(roundTo(avg, 1)) : Number(avg.toPrecision(3)).toPrecision(3);
        return Q(3, true, `${legs} Find ${name}’s average speed for the whole journey${stop ? ', including the stop' : ''}.${exact ? '' : ' Give your answer correct to 3 significant figures.'}`,
          exact ? N(roundTo(avg, 1), 'km/h') : {type: 'number', value: avg, sf: 3, unit: 'km/h'},
          'Average speed = total distance ÷ total time. Find the time for each part first' + (stop ? ', and include the stop.' : '.'),
          [`Times: ${first}, ${second}${stop ? `, stop $${stop}$ min $= ${tex.num(roundTo(stop / 60, 2))}$ h` : ''}.`,
            `Total distance $= ${tex.num(D1)} + ${tex.num(D2)} = ${tex.num(dist)}$ km. Total time $= ${tex.num(total)}$ h.`,
            `Average speed $= ${tex.num(dist)} \\div ${tex.num(total)} = ${exact ? `${shown}$ km/h` : `${(Math.floor(avg * 1000) / 1000).toFixed(3)}\\ldots$, so $${shown}$ km/h (3 s.f.)`}`]);
      }
    },
    {
      // Arrival times: a road journey from distance and speed, or a flight across time zones
      id: 'g-journey', level: 3,
      make(r) {
        if (r.chance(0.5)) {
          const s = r.pick([48, 50, 54, 60, 64, 72, 75, 80, 90]), ok = [];
          for (let T = 60; T <= 300; T += 3) if (Number.isInteger(roundTo(s * T / 60, 6)) && T % 60) ok.push(T);   // T/60 always ends
          const T = r.pick(ok), D = roundTo(s * T / 60, 0), stop = r.pick([0, 0, 15, 20, 30]), S = r.int(60, 286) * 5, all = T + stop;
          return Q(3, true, `${r.pick(['A coach', 'A delivery van', 'A bus', 'A lorry'])} leaves at ${t24(S)} and travels $${D}$ km at an average speed of $${s}$ km/h${stop ? `. It also stops for $${stop}$ minutes on the way` : ''}. At what time does it arrive? Give your answer using the 24-hour clock.`,
            TX(acc24(S + all)), 'Time = distance ÷ speed gives hours. Change the decimal part of the hours into minutes before you add it on.',
            [`Driving time $= \\dfrac{${D}}{${s}} = ${tex.num(T / 60)}$ h $= ${Math.floor(T / 60)}$ h $+ ${tex.num(roundTo((T % 60) / 60, 2))} \\times 60$ min $=$ ${hm(T)}`,
              ...(stop ? [`With the stop: ${hm(T)} $+ ${stop}$ min $=$ ${hm(all)}`] : []), ...addOn(S, all)]);
        }
        const [A, B, off, base, varies] = r.pick([
          ['Singapore', 'London', -480, 820, true], ['Dubai', 'London', -240, 450, true], ['Kuala Lumpur', 'Dubai', -240, 425, false],
          ['Mumbai', 'Singapore', 150, 330, false], ['Nairobi', 'Dubai', 60, 300, false], ['Tokyo', 'Singapore', -60, 435, false],
          ['Karachi', 'Dubai', -60, 130, false], ['Jakarta', 'Tokyo', 120, 435, false], ['London', 'Singapore', 480, 790, true]]);
        const d = base + r.int(-4, 4) * 5, S = r.int(0, 287) * 5, L = S + d, E = L + off, gap = Math.abs(off), ahead = off > 0;
        return Q(3, false, `A plane leaves ${A} at ${t24(S)} local time. The flight takes ${hmWords(d)}. ${varies ? 'On that day, ' : ''}${B} time is ${hmWords(gap)} ${ahead ? 'ahead of' : 'behind'} ${A} time. What is the local time in ${B} when the plane lands? Give your answer using the 24-hour clock.`,
          TX(acc24(E)), `Work out the landing time in ${A} time first. Then ${ahead ? 'add' : 'subtract'} the time difference.`,
          [`In ${A} time: ${t24(S)} $+$ ${hm(d)} $=$ ${t24(L)}${L >= 1440 ? ' the next day' : ''}.`,
            `${B} is ${hm(gap)} ${ahead ? 'ahead, so add' : 'behind, so subtract'}: ${t24(L)} $${ahead ? '+' : '-'}$ ${hm(gap)} $=$ ${t24(E)}.`,
            `The plane lands at ${t24(E)} ${B} time${Math.floor(E / 1440) > Math.floor(S / 1440) ? ', the day after it left' : ''}.`]);
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'figure',
        figure: {view: [-1.25, 3.75, -1.05, 1.95]},
        beats: [
          {say: 'A car on a motorway travels sixty kilometres every hour. Its speed is sixty kilometres per hour.',
            do: [{title: 'Time, speed and rates'},
              {draw: [{seg: [[0, 1], [3.45, 1]], color: 'white'}, {seg: [[0, 0], [3.45, 0]], color: 'white'},
                ...[0, 1, 2, 3].flatMap(k => [{seg: [[k, 0.93], [k, 1.07]], color: 'white'}, {seg: [[k, -0.07], [k, 0.07]], color: 'white'},
                  {label: [k, 1.1], text: k ? `$${60 * k}$ km` : '$0$', anchor: 'n'}, {label: [k, -0.1], text: k ? `$${k}$ h` : '$0$', anchor: 's'}]),
                {label: [-0.2, 1], text: 'distance', anchor: 'w', color: 'muted'}, {label: [-0.2, 0], text: 'time', anchor: 'w', color: 'muted'}]},
              {draw: [{seg: [[0, 0], [0, 1]], id: 'link', color: 'yellow', dashed: true}, {point: [0, 1], id: 'car', color: 'yellow'}, {point: [0, 0], id: 'clk', color: 'yellow'}]},
              {math: '\\text{speed} = 60 \\text{ km per hour} = 60 \\text{ km/h}', id: 's'}]},
          {say: 'Watch: sixty kilometres after one hour, one hundred and twenty after two, one hundred and eighty after three.',
            do: [{animate: {id: 'car', to: {point: [3, 1]}, dur: 6.5}, at: 0.4}, {animate: {id: 'clk', to: {point: [3, 0]}, dur: 6.5}, at: 0.4},
              {animate: {id: 'link', to: {seg: [[3, 0], [3, 1]]}, dur: 6.5}, at: 0.4}]},
          {say: 'A rate is an amount for each one of something else: pay per hour, litres per minute, kilometres per litre.',
            do: [{text: 'A **rate** is an amount **per** one: ringgit per hour, litres per minute, km per litre.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Hours and minutes',
        layout: 'figure',
        figure: {view: [-1.9, 12.7, -1.15, 2.35]},
        beats: [
          {say: 'An hour has sixty minutes, not one hundred. Minutes on top, the same times in hours underneath.',
            do: [{title: 'Time does not count in tens'},
              {draw: [{seg: [[0, 1.2], [12, 1.2]], color: 'white'}, {seg: [[0, 0], [12, 0]], color: 'white'},
                ...mark(0, '$0$', '$0$', 'white'), ...mark(60, '$60$ min', '$1$ h', 'white'),
                {label: [-0.35, 1.2], text: 'minutes', anchor: 'w', color: 'muted'}, {label: [-0.35, 0], text: 'hours', anchor: 'w', color: 'muted'}]}]},
          {say: 'Half an hour is thirty minutes, so zero point five hours lines up with thirty minutes.',
            do: [{draw: mark(30, '$30$', '$0.5$', 'green')}, {math: '0.5 \\text{ h} = 30 \\text{ min}', id: 'm1'}]},
          {say: 'A quarter of an hour is fifteen minutes: zero point two five hours. Twenty five minutes is further along.',
            do: [{draw: mark(15, '$15$', '$0.25$', 'pink')}, {math: '0.25 \\text{ h} = 15 \\text{ min}', id: 'm2', note: 'not $25$ min'},
              {draw: mark(25, '$25$', '$\\approx 0.42$', 'orange')}]},
          {say: 'To change minutes into hours, divide by sixty. Forty five minutes is zero point seven five hours.',
            do: [{draw: mark(45, '$45$', '$0.75$', 'blue')}, {math: '45 \\text{ min} = \\tfrac{45}{60} \\text{ h} = 0.75 \\text{ h}', id: 'm3'}]},
          {say: 'So three hours forty five is three point seven five hours, not three point four five.',
            do: [{math: '3 \\text{ h } 45 \\text{ min} = 3.75 \\text{ h}', id: 'm4', note: 'not $3.45$ h'}, {box: 'm4'}]},
          {say: 'Going back, multiply the decimal part by sixty: two point six hours is two hours thirty six minutes.',
            do: [{clear: 'board'}, {draw: mark(36, '$36$', '$0.6$', 'yellow')}, {math: '2.6 \\text{ h} = 2 \\text{ h} + 0.6 \\times 60 \\text{ min} = 2 \\text{ h } 36 \\text{ min}', id: 'm5'}]}
        ]
      },
      {
        chapter: 'Two kinds of clock',
        layout: 'split',
        figure: {view: [-4.1, 4.1, -4.1, 4.1], equal: true},
        beats: [
          {say: 'A twelve hour clock goes round twice a day: A M before noon, and P M after noon.',
            do: [{title: 'The 24-hour clock'}, {draw: clockFace()}, {text: '12-hour clock: a.m. before noon, p.m. after noon'}]},
          {say: 'The twenty four hour clock keeps counting: one P M is thirteen hundred, two P M is fourteen hundred.',
            do: [{draw: clockFace(true).filter(it => it.color === 'pink')}, {math: '1 \\text{ p.m.} = 13{:}00 \\qquad 2 \\text{ p.m.} = 14{:}00', id: 'c1'}]},
          {say: 'For a P M time, add twelve to the hour. Three fifteen P M is fifteen fifteen.',
            do: [{draw: hands(3, 15)}, {math: '3.15 \\text{ p.m.} \\to 15{:}15', id: 'c2', note: '$3 + 12 = 15$'}]},
          {say: 'Morning times keep their hour, with four digits: seven forty A M is zero seven forty.',
            do: [{fade: 'mh'}, {fade: 'hh'}, {draw: hands(7, 40, 'b')}, {math: '7.40 \\text{ a.m.} \\to 07{:}40', id: 'c3'}]},
          {say: 'Careful after midnight: twelve thirty A M is zero zero thirty. Twelve thirty P M stays twelve thirty.',
            do: [{fade: 'mhb'}, {fade: 'hhb'}, {draw: hands(12, 30, 'c')}, {math: '12.30 \\text{ a.m.} \\to 00{:}30 \\qquad 12.30 \\text{ p.m.} \\to 12{:}30', id: 'c4'}]}
        ]
      },
      {
        chapter: 'How long?',
        layout: 'figure',
        figure: {view: [16.42, 18.58, -0.72, 1.2]},
        beats: [
          {say: 'A train leaves at sixteen forty eight and arrives at eighteen fifteen. How long is the journey?',
            do: [{title: 'How long does it take?'},
              {draw: [{seg: [[16.5, 0], [18.5, 0]], color: 'white', arrow: true}, ...tick(16.8, '$16{:}48$', 'yellow'), ...tick(18.25, '$18{:}15$', 'yellow')]},
              {text: 'A train leaves at 16:48 and arrives at 18:15. How long is the journey?'}]},
          {say: 'Don’t subtract them like decimals: one point six seven would mean sixty seven minutes in an hour.',
            do: [{math: '18.15 - 16.48 = 1.67', id: 'w', note: '"$1$ h $67$ min"? An hour has only $60$ minutes.'}, {strike: 'w'}]},
          {say: 'Count on instead. From sixteen forty eight to seventeen hundred is twelve minutes.',
            do: [{draw: [...tick(17, '$17{:}00$'), ...hump(16.8, 17, '$12$ min', 'pink')]}, {math: '16{:}48 \\to 17{:}00: \\ 12 \\text{ min}', id: 'j1'}]},
          {say: 'Then one hour to eighteen hundred, and fifteen more minutes to eighteen fifteen.',
            do: [{draw: [...tick(18, '$18{:}00$'), ...hump(17, 18, '$1$ h', 'blue')]}, {draw: hump(18, 18.25, '$15$ min', 'pink'), at: 2.2},
              {math: '17{:}00 \\to 18{:}00: \\ 1 \\text{ h}, \\quad 18{:}00 \\to 18{:}15: \\ 15 \\text{ min}', id: 'j2'}]},
          {say: 'Add the jumps: one hour, and twelve plus fifteen minutes. One hour twenty seven minutes.',
            do: [{math: '1 \\text{ h} + 12 \\text{ min} + 15 \\text{ min} = 1 \\text{ h } 27 \\text{ min}', id: 'ans'}, {box: 'ans'}]},
          {say: 'Your turn: a bus from sixteen thirty five to eighteen twenty. How long is the journey?',
            do: [{clear: 'all'},
              {draw: [{seg: [[16.5, 0], [18.5, 0]], color: 'white', arrow: true}, ...tick(16 + 35 / 60, '$16{:}35$', 'yellow'), ...tick(18 + 20 / 60, '$18{:}20$', 'yellow')]},
              {text: 'A bus leaves at 16:35 and arrives at 18:20.'}, {try: 'How long is the bus journey?', seconds: 7}]},
          {say: 'Twenty five minutes, then one hour, then twenty minutes. One hour forty five minutes.',
            do: [{draw: [...tick(17, '$17{:}00$'), ...tick(18, '$18{:}00$'), ...hump(16 + 35 / 60, 17, '$25$ min', 'pink'), ...hump(17, 18, '$1$ h', 'blue'), ...hump(18, 18 + 20 / 60, '$20$ min', 'pink')]},
              {answer: '$1$ h $45$ min'}]}
        ]
      },
      {
        chapter: 'Speed, distance and time',
        layout: 'split',
        figure: {view: [-0.5, 6.5, -0.9, 5.5], equal: true},
        beats: [
          {say: 'Speed is a rate too: distance per unit of time. Kilometres per hour means kilometres divided by hours.',
            do: [{title: 'Speed, distance and time'}, {math: '\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}}', id: 'f1'}, {draw: TRIANGLE}]},
          {say: 'The triangle holds all three versions: distance is speed times time, and time is distance over speed.',
            do: [{math: '\\text{distance} = \\text{speed} \\times \\text{time}', id: 'f2'}, {math: '\\text{time} = \\dfrac{\\text{distance}}{\\text{speed}}', id: 'f3'}]},
          {say: 'A cyclist rides forty five kilometres in three hours forty five minutes. What is her average speed?',
            do: [{clear: 'board'}, {text: 'A cyclist rides $45$ km in $3$ h $45$ min. Find her average speed.'}]},
          {say: 'The speed is per hour, so write the time in hours: three point seven five.',
            do: [{math: '3 \\text{ h } 45 \\text{ min} = 3.75 \\text{ h}', id: 'e1', note: '$45 \\div 60 = 0.75$'}]},
          {say: 'Divide distance by time: forty five divided by three point seven five is twelve kilometres per hour.',
            do: [{math: '\\text{speed} = 45 \\div 3.75 = 12 \\text{ km/h}', id: 'e2'}, {box: 'e2'}]},
          {say: 'Check: twelve kilometres each hour for three point seven five hours is forty five kilometres.',
            do: [{text: 'Check: $12 \\times 3.75 = 45$ km $\\checkmark$', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Changing units',
        layout: 'board',
        beats: [
          {say: 'Sometimes you need metres per second. Seventy two kilometres per hour is seventy two thousand metres per hour.',
            do: [{title: 'Changing the units'}, {math: '72 \\text{ km/h} = 72\\,000 \\text{ m per hour}', id: 'u1', note: '$1$ km $= 1000$ m'}]},
          {say: 'An hour is sixty times sixty, three thousand six hundred seconds. Divide: twenty metres per second.',
            do: [{math: '1 \\text{ h} = 60 \\times 60 = 3600 \\text{ s}', id: 'u2'}, {math: '72\\,000 \\div 3600 = 20 \\text{ m/s}', id: 'u3'}, {box: 'u3'}]},
          {say: 'That’s the same as dividing by three point six. To go back, multiply by three point six.',
            do: [{math: '\\text{km/h} \\xrightarrow{\\ \\div\\, 3.6\\ } \\text{m/s}', id: 'u4'}, {math: '\\text{m/s} \\xrightarrow{\\ \\times\\, 3.6\\ } \\text{km/h}', id: 'u5'}]},
          {say: 'Your turn. Change ninety kilometres per hour into metres per second.',
            do: [{clear: 'board'}, {math: '90 \\text{ km/h} = \\ ?\\ \\text{m/s}', id: 'tq'}, {try: 'Change $90$ km/h into m/s.', seconds: 7}]},
          {say: 'Ninety divided by three point six is twenty five metres per second: a smaller number, as expected.',
            do: [{answer: '$90 \\div 3.6 = 25$ m/s'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.45, 4.45, -1.2, 2.9], axes: 'x', ticks: 1},
        beats: [
          {say: 'Exam style. Amira drives one hundred and thirty five kilometres at sixty kilometres per hour, leaving at nine fifty. When does she arrive?',
            do: [{title: 'Exam-style'}, {text: 'Amira drives $135$ km at $60$ km/h, leaving at 09:50. (a) When does she arrive?'},
              {draw: {label: [2, -0.62], text: 'time (hours)', color: 'muted'}}]},
          {say: 'Time is distance over speed: two point two five hours, which is two hours fifteen minutes.',
            do: [{math: '\\text{time} = \\dfrac{135}{60} = 2.25 \\text{ h}', id: 'a1'}, {math: '= 2 \\text{ h } 15 \\text{ min}', id: 'a2'},
              {draw: [{rect: [[0, 0.35], 2.25, 1], id: 'b1', color: 'blue', fill: true, label: '$60$ km/h'}, {label: [1.125, 1.4], text: '$135$ km', anchor: 'n'}]}]},
          {say: 'Nine fifty plus two hours is eleven fifty. Fifteen more minutes: she arrives at twelve oh five.',
            do: [{math: '09{:}50 + 2 \\text{ h} = 11{:}50', id: 'a3'}, {math: '11{:}50 + 15 \\text{ min} = 12{:}05', id: 'a4'}, {box: 'a4'}]},
          {say: 'She drives home the same way at ninety kilometres per hour. Find her average speed for the whole journey.',
            do: [{clear: 'board'}, {text: '(b) She drives home at $90$ km/h. Find her average speed for the whole journey.'}]},
          {say: 'The way home takes one point five hours. Altogether, two hundred and seventy kilometres in three point seven five hours.',
            do: [{math: '\\text{time} = \\dfrac{135}{90} = 1.5 \\text{ h}', id: 'b2m'},
              {draw: [{rect: [[2.25, 0.35], 1.5, 1], id: 'b2', color: 'green', fill: true, label: '$90$ km/h'}, {label: [3, 1.4], text: '$135$ km', anchor: 'n'}]},
              {math: '270 \\text{ km in } 2.25 + 1.5 = 3.75 \\text{ h}', id: 'b3m'},
              {draw: [{seg: [[0, 2.15], [3.75, 2.15]], color: 'yellow', label: '$270$ km in $3.75$ h', anchor: 'n'}, {seg: [[0, 2.03], [0, 2.27]], color: 'yellow'}, {seg: [[3.75, 2.03], [3.75, 2.27]], color: 'yellow'}]}]},
          {say: 'Total distance over total time: seventy two kilometres per hour.',
            do: [{math: '270 \\div 3.75 = 72 \\text{ km/h}', id: 'b4m'}, {box: 'b4m'}]},
          {say: 'Not seventy five, the mean of the speeds. She spends longer at sixty, so the average is pulled towards sixty.',
            do: [{math: '(60 + 90) \\div 2 = 75', id: 'w', note: 'wrong: not the same time at each speed'}, {strike: 'w'},
              {draw: {label: [1.9, -0.98], text: '$2.25$ h at $60$ vs $1.5$ h at $90$', color: 'yellow'}}, {highlight: 'b1'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.7, 6.7, -0.95, 8.45], equal: true},
        beats: [
          {say: 'To recap. Divide minutes by sixty to get hours, and count on to find how long something takes.',
            do: [{title: 'Recap'}, {list: ['Minutes to hours: divide by $60$', 'How long? Count on through the whole hours']},
              {draw: [{seg: [[0, 7.6], [6, 7.6]], color: 'white'}, {seg: [[0, 6.6], [6, 6.6]], color: 'white'},
                ...[0, 15, 30, 45, 60].flatMap(m => [{seg: [[m / 10, 7.53], [m / 10, 7.67]], color: 'white'}, {seg: [[m / 10, 6.53], [m / 10, 6.67]], color: 'white'},
                  {seg: [[m / 10, 6.72], [m / 10, 7.48]], color: 'muted', dashed: true},
                  {label: [m / 10, 7.7], text: `$${m}$${m === 60 ? ' min' : ''}`, anchor: 'n'}, {label: [m / 10, 6.5], text: `$${tex.num(m / 60)}$${m === 60 ? ' h' : ''}`, anchor: 's'}])]}]},
          {say: 'Speed is distance over time, with matching units. Average speed is total distance over total time.',
            do: [{math: 'S = \\dfrac{D}{T}', id: 'r1', note: 'time in hours for km/h'}, {math: '\\text{average speed} = \\dfrac{\\text{total distance}}{\\text{total time}}', id: 'r2'}, {draw: TRIANGLE}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
