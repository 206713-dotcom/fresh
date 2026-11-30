/* Fresh Mathematics: practice skills for IGCSE Probability (8) and Statistics (9). */
(function () {
  'use strict';
  const P = window.Practice, H = P.H, add = P.add;
  const { gcd, fr, round, sf, nf, tfrac } = H;

  /* ---------- 8 Probability ---------- */
  add('pb-simple', 'Probability of an event', { lec: 'mi-8-1', quick: true }, R => { const r = R.int(2, 9), b = R.int(2, 9), g = R.int(1, 7), t = r + b + g, k = R.int(0, 2), [n, d] = fr(k === 0 ? r : k === 1 ? b + g : r + g, t);
    return { q: `A bag has ${r} red, ${b} blue and ${g} green counters. One is taken at random. Find the probability that it is ${k === 0 ? 'red' : k === 1 ? 'not red' : 'not blue'}.`, a: { f: [n, d] }, s: [`Total: ${t}.`, `${k === 0 ? 'Red' : k === 1 ? 'Not red' : 'Not blue'}: ${k === 0 ? r : k === 1 ? b + g : r + g}.`, `$${tfrac(n, d)}$`] }; });
  add('pb-complement', 'Probabilities that add to 1', { lec: 'mi-8-1', quick: true }, R => { const a = R.int(5, 40) / 100, b = R.int(5, 40) / 100, c = round(1 - a - b, 2); if (c <= 0) return null;
    return { q: `A spinner has three colours. P(red) = ${a} and P(blue) = ${b}. Find P(green).`, a: c, s: ['All the probabilities add up to 1.', `1 − ${a} − ${b} = ${c}`] }; });
  add('pb-expected', 'Expected frequency', { lec: 'mi-8-2', quick: true }, R => { const p = R.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.6, 0.05]), n = R.pick([40, 60, 80, 100, 200, 300, 400, 500]);
    if (R.bool()) return { q: `The probability that a seed grows is ${p}. How many of ${n} seeds are expected to grow?`, a: round(p * n, 4), s: [`${p} × ${n} = ${nf(p * n)}`] };
    const f = Math.round(p * n); return { q: `A spinner landed on red ${f} times in ${n} spins. Find the relative frequency of red.`, a: { f: [f, n] }, s: [`${f} ÷ ${n} = ${nf(f / n)}`] }; });
  add('pb-two-dice', 'Two dice', { lec: 'mi-8-3' }, R => { const t = R.int(2, 12), c = 6 - Math.abs(t - 7), [n, d] = fr(c, 36);
    return { q: `Two fair dice are rolled and the scores added. Find the probability of a total of ${t}.`, a: { f: [n, d] }, s: [`There are 36 equally likely outcomes.`, `${c} of them give ${t}.`, `$\\frac{${c}}{36}${d !== 36 ? ` = ${tfrac(n, d)}` : ''}$`] }; });
  add('pb-tree', 'Tree diagrams', { lec: 'mi-8-3', lv: 2 }, R => { const r = R.int(2, 7), b = R.int(2, 7), t = r + b, rep = R.bool(), k = R.int(0, 2);
    const t2 = rep ? t : t - 1, pRR = [r * (rep ? r : r - 1), t * t2], pBB = [b * (rep ? b : b - 1), t * t2], pRB = [2 * r * b, t * t2], C = [pRR, pBB, pRB][k], [n, d] = fr(C[0], C[1]);
    const name = ['both red', 'both blue', 'one of each colour'][k];
    return { q: `A bag has ${r} red and ${b} blue balls. Two are taken ${rep ? 'with' : 'without'} replacement. Find P(${name}).`, a: { f: [n, d] }, s: [rep ? 'With replacement the second pick is the same as the first.' : 'Without replacement the second pick has one fewer ball.', k === 0 ? `$\\frac{${r}}{${t}} \\times \\frac{${rep ? r : r - 1}}{${t2}}$` : k === 1 ? `$\\frac{${b}}{${t}} \\times \\frac{${rep ? b : b - 1}}{${t2}}$` : `RB + BR: $\\frac{${r}}{${t}} \\times \\frac{${b}}{${t2}} + \\frac{${b}}{${t}} \\times \\frac{${r}}{${t2}}$`, `$= ${tfrac(n, d)}$`] }; });
  add('pb-atleast', '"At least one"', { lec: 'mi-8-3', lv: 2 }, R => { const p = R.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), n = R.int(2, 4), v = 1 - (1 - p) ** n;
    return { q: `The probability of rain on any day is ${p}, independently. Find the probability of rain on at least one of ${n} days, correct to 3 s.f.`, a: { n: +sf(v, 3).toPrecision(3), sf: 3 }, s: [`P(no rain on one day) = ${round(1 - p, 2)}.`, `P(no rain on ${n} days) = ${round(1 - p, 2)}^${n} = ${nf(round((1 - p) ** n, 5))}.`, `1 − that = ${nf(round(v, 5))}`] }; });
  add('pb-cond', 'Conditional probability from a table', { lec: 'mi-8-4', t: 'e', lv: 3 }, R => { const a = R.int(5, 25), b = R.int(5, 25), c = R.int(5, 25), d = R.int(5, 25), [n, dd] = fr(b, b + d);
    return { q: `In a two-way table: boys who walk ${a}, boys who take the bus ${b}, girls who walk ${c}, girls who take the bus ${d}. A student who takes the bus is chosen. Find P(boy).`, a: { f: [n, dd] }, s: [`Given bus: the total is ${b} + ${d} = ${b + d}.`, `Boys among them: ${b}.`, `$${tfrac(n, dd)}$`] }; });

  /* ---------- 9 Statistics ---------- */
  const list = (R, n, lo, hi) => Array.from({ length: n }, () => R.int(lo, hi));
  add('st-averages', 'Mean, median, mode and range', { lec: 'mi-9-3', quick: true }, R => { const n = R.int(5, 9), x = list(R, n, 1, 20), s = x.slice().sort((a, b) => a - b), k = R.int(0, 2);
    if (k === 0) { const m = x.reduce((a, b) => a + b, 0) / n; if (Math.abs(m * 100 - Math.round(m * 100)) > 1e-9) return null; return { q: `Find the mean of ${x.join(', ')}.`, a: round(m, 2), s: [`Total: ${x.reduce((a, b) => a + b, 0)}.`, `÷ ${n} = ${nf(m)}`] }; }
    if (k === 1) { const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; return { q: `Find the median of ${x.join(', ')}.`, a: med, s: [`In order: ${s.join(', ')}.`, n % 2 ? `The middle value is ${med}.` : `Halfway between ${s[n / 2 - 1]} and ${s[n / 2]}: ${nf(med)}.`] }; }
    return { q: `Find the range of ${x.join(', ')}.`, a: s[n - 1] - s[0], s: [`${s[n - 1]} − ${s[0]} = ${s[n - 1] - s[0]}`] }; });
  add('st-freq-mean', 'Mean from a frequency table', { lec: 'mi-9-3', lv: 2 }, R => { const v = [0, 1, 2, 3, 4], f = list(R, 5, 1, 12), tf = f.reduce((a, b) => a + b, 0), tx = f.reduce((a, b, i) => a + b * v[i], 0), m = tx / tf;
    return { q: `Values 0, 1, 2, 3, 4 have frequencies ${f.join(', ')}. Find the mean, correct to 3 s.f.`, a: { n: +sf(m, 3).toPrecision(3), sf: 3 }, s: [`Σfx = ${f.map((x, i) => `${i} × ${x}`).join(' + ')} = ${tx}`, `Σf = ${tf}`, `Mean = ${tx} ÷ ${tf} = ${nf(round(m, 4))}`] }; });
  add('st-grouped-mean', 'Estimated mean of grouped data', { lec: 'mi-9-3', t: 'e', lv: 2 }, R => { const w = R.pick([5, 10, 20]), f = list(R, 4, 2, 15), mids = [0, 1, 2, 3].map(i => w * i + w / 2), tf = f.reduce((a, b) => a + b, 0), tx = f.reduce((a, b, i) => a + b * mids[i], 0), m = tx / tf;
    return { q: `Classes 0–${w}, ${w}–${2 * w}, ${2 * w}–${3 * w}, ${3 * w}–${4 * w} have frequencies ${f.join(', ')}. Estimate the mean, correct to 3 s.f.`, a: { n: +sf(m, 3).toPrecision(3), sf: 3 }, s: [`Midpoints: ${mids.join(', ')}.`, `Σfx = ${tx}, Σf = ${tf}.`, `${tx} ÷ ${tf} = ${nf(round(m, 4))}`] }; });
  add('st-missing', 'Find a missing value from the mean', { lec: 'mi-9-3', lv: 2 }, R => { const n = R.int(4, 7), m = R.int(5, 20), x = list(R, n - 1, 1, 2 * m), last = n * m - x.reduce((a, b) => a + b, 0); if (last < 0) return null;
    return { q: `The mean of ${n} numbers is ${m}. ${n - 1} of them are ${x.join(', ')}. Find the other number.`, a: last, s: [`Total = ${n} × ${m} = ${n * m}.`, `${n * m} − ${x.reduce((a, b) => a + b, 0)} = ${last}`] }; });
  add('st-iqr', 'Quartiles and interquartile range', { lec: 'mi-9-3', t: 'e', lv: 2 }, R => { const x = list(R, 7, 1, 40).sort((a, b) => a - b), n = 7;
    return { q: `Find the interquartile range of ${x.join(', ')}.`, a: x[5] - x[1], s: ['7 values in order: Q1 is the 2nd, Q3 is the 6th.', `Q1 = ${x[1]}, Q3 = ${x[5]}.`, `IQR = ${x[5] - x[1]}`] }; });
  add('st-pie', 'Pie chart angles', { lec: 'mi-9-4', quick: true }, R => { const t = R.pick([24, 30, 36, 40, 45, 60, 72, 90, 120]), each = 360 / t, f = R.int(2, Math.floor(t / 2));
    if (R.bool()) return { q: `A pie chart shows ${t} people. ${f} of them chose blue. Find the angle for blue.`, a: f * each, unit: '°', s: [`Each person: 360 ÷ ${t} = ${nf(each)}°.`, `${f} × ${nf(each)} = ${nf(f * each)}°`] };
    return { q: `A pie chart of ${t} people has a sector of ${nf(f * each)}°. How many people does it show?`, a: f, s: [`${nf(f * each)} ÷ 360 × ${t} = ${f}`] }; });
  add('st-cf', 'Reading cumulative frequency', { lec: 'mi-9-6', t: 'e' }, R => { const n = R.pick([40, 60, 80, 100, 120, 200]), k = R.int(0, 2);
    return { q: `A cumulative frequency graph has total ${n}. At what cumulative frequency do you read the ${['median', 'lower quartile', 'upper quartile'][k]}?`, a: [n / 2, n / 4, 3 * n / 4][k], s: [`${['½', '¼', '¾'][k]} of ${n} = ${[n / 2, n / 4, 3 * n / 4][k]}`] }; });
  add('st-histogram', 'Histograms and frequency density', { lec: 'mi-9-7', t: 'e', lv: 2 }, R => { const w = R.pick([2, 4, 5, 10, 15, 20, 25]), d = R.pick([0.4, 0.8, 1.2, 1.5, 2, 2.4, 3, 3.6]), f = round(w * d, 4);
    if (Math.abs(f - Math.round(f)) > 1e-9) return null;
    if (R.bool()) return { q: `A class of width ${w} has frequency ${f}. Find its frequency density.`, a: d, s: [`${f} ÷ ${w} = ${nf(d)}`] };
    return { q: `A histogram bar has width ${w} and frequency density ${nf(d)}. Find the frequency.`, a: f, s: [`Area = ${nf(d)} × ${w} = ${f}`] }; });
  add('st-bestfit', 'Using a line of best fit', { lec: 'mi-9-5', quick: true }, R => { const m = R.pick([2, 3, 4, 5, -2, -3, 0.5, 1.5]), c = R.int(5, 40), x = R.int(2, 12), y = m * x + c;
    return { q: `A line of best fit is $y = ${m === 1 ? '' : nf(m)}x + ${c}$. Estimate y when x = ${x}.`, a: round(y, 4), s: [`${nf(m)} × ${x} + ${c} = ${nf(y)}`] }; });
})();
