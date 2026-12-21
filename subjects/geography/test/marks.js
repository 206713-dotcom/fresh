// Every written question's model answer must score full marks against its own mark points, and a copy of the question must not.
// A 6-mark question's Level 1 and Level 2 answers must score less than full, Level 1 no more than Level 2.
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
  // a 6-mark question has an answer at Level 1 and Level 2 below the model's (Level 3), each with why: they must make fewer points
  if (q.k >= 6) {
    if (!q.lv || !q.lv[0] || !q.lv[1] || !q.l3 || q.lv.some(l => !l[0] || !l[1])) { bad++; console.log(L.id, 'needs L1, L2 (answer || why) and L3:', q.q.slice(0, 60)); }
    else { const sc = q.lv.map(l => Math.min(q.k, q.p.map(p => hit(norm(l[0]), p[1])).filter(Boolean).length)); if (!(sc[0] <= sc[1] && sc[1] < q.k)) { bad++; console.log(L.id, 'level answers score', sc.join(' and '), 'of', q.k, q.q.slice(0, 60)); } }
  }
  const tq = norm(q.q), sq = Math.min(q.k, q.p.map(p => hit(tq, p[1])).filter(Boolean).length);
  if (sq >= q.k) { copy++; console.log('COPY scores full:', L.id, q.q.slice(0, 60)); }
}
console.log(n, 'questions,', bad, 'model answers short,', copy, 'copies full', warn);
if (bad || copy || warn.length) process.exitCode = 1;
