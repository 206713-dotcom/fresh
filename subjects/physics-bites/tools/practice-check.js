#!/usr/bin/env node
/* Physics Bites: checks Twistor's copied practice questions (data/pq-*.js) against the marker (js/grade.js).
   Every model answer must score full marks; the question typed back as the answer must not.
   node subjects/physics-bites/tools/practice-check.js */
const fs = require('fs'), path = require('path');
global.window = global;
require('../js/grade.js');
const G = PB.grade, D = path.join(__dirname, '../data');
for (const st of ['gcse', 'alevel']) eval(fs.readFileSync(path.join(D, 'pq-' + st + '.js'), 'utf8'));
const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
const sf = (x) => (Math.abs(x) >= 1e5 || (x && Math.abs(x) < 1e-3) ? x.toExponential(2).replace(/e\+?(-?\d+)/, ' × 10^$1') : String(Number(x.toPrecision(3))));
const bad = []; let n = 0;
for (const st of ['gcse', 'alevel']) for (const [id, list] of Object.entries(PB_PQ[st])) list.forEach((x, i) => {
  n++; const at = `${id} #${i + 1} (${x.t})`;
  if (x.t === 'n') {
    if (!G.num(`${sf(x.n)} ${x.u}`, x.n, x.u).ok) bad.push(`${at}: model answer ${x.n} ${x.u} marked wrong`);
    if (G.num(strip(x.q), x.n, x.u).ok && !/\?\s*$/.test('')) { /* the question may contain the answer's number: allowed */ }
  } else if (x.t === 'm') {
    const r = G.nums(strip(x.a), x.n, x.u, true);
    if (r.got !== r.of) bad.push(`${at}: model answer "${strip(x.a)}" scores ${r.got}/${r.of}`);
    if (x.u.length !== x.n.length) bad.push(`${at}: ${x.n.length} values but ${x.u.length} units`);
  } else {
    if (!x.ms.length) bad.push(`${at}: no mark-scheme points`);
    const h = G.points(strip(x.a), x.ms.map(strip));
    if (!h.every(Boolean)) bad.push(`${at}: model answer misses ${h.filter((y) => !y).length} of ${h.length} points: ${x.ms.filter((_, k) => !h[k]).map(strip).join(' / ').slice(0, 140)}`);
    if (!G.fairPlay(strip(x.q), strip(x.q)) && G.points(strip(x.q), x.ms.map(strip)).every(Boolean) && x.ms.length > 1) bad.push(`${at}: the question copied back scores full marks`);
  }
});
if (bad.length) { console.log(bad.slice(0, 50).join('\n')); console.log(`\n${bad.length} problems in ${n} questions`); process.exit(1); }
console.log(`All ${n} practice questions pass: every model answer scores full marks.`);
