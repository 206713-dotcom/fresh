// Every written question's model answer must score full marks against its own mark points, and a copy of the question must not.
// Run: node subjects/geography/test/marks.js
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..'), P = require(path.join(dir, 'js/parse.js')), { norm, hit } = require(path.join(dir, 'js/kw.js'));
const G = {}, warn = [];
for (const f of fs.readdirSync(path.join(dir, 'src')).filter(f => f.endsWith('.txt'))) P.parseGuides(fs.readFileSync(path.join(dir, 'src', f), 'utf8'), G, warn);
let bad = 0, n = 0, copy = 0;
for (const L of Object.values(G)) for (const q of L.q) {
  n++;
  const t = norm(q.a), hits = q.p.map(p => hit(t, p[1])), s = Math.min(q.k, hits.filter(Boolean).length);
  if (s < q.k) { bad++; console.log(L.id, s + '/' + q.k, q.q.slice(0, 60)); q.p.forEach((p, i) => hits[i] || console.log('   miss:', p[0], '::', p[1])); }
  const tq = norm(q.q), sq = Math.min(q.k, q.p.map(p => hit(tq, p[1])).filter(Boolean).length);
  if (sq >= q.k) { copy++; console.log('COPY scores full:', L.id, q.q.slice(0, 60)); }
}
console.log(n, 'questions,', bad, 'model answers short,', copy, 'copies full', warn);
if (bad || copy || warn.length) process.exitCode = 1;
