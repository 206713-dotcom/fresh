// Every written question's model answer must score full marks against its own mark points, and a copy of the question must not.
// Run: node subjects/mandarin/test/marks.js
const fs = require('fs'), path = require('path');
const dir = process.argv[2] || path.join(__dirname, '..'), P = require(path.join(dir, 'js/parse.js'));
const src = fs.readFileSync(path.join(dir, 'js/app.js'), 'utf8');
const norm = eval(src.match(/const norm = (s => [^\n]*);/)[1]);
const hitSrc = src.slice(src.indexOf('function hit('), src.indexOf('function onQuiz'));
const hit = eval('(' + hitSrc + ')');
const unlift = eval('(' + src.slice(src.indexOf('function unlift('), src.indexOf('function hit(')) + ')');
// the passage a question quotes (its Chinese), pasted back as an answer
const passage = s => (String(s).match(/[^\x00-\x7f]+/g) || []).join(' ');
const G = {}, warn = [];
for (const f of fs.readdirSync(path.join(dir, 'src'))) P.parseGuides(fs.readFileSync(path.join(dir, 'src', f), 'utf8'), G, warn);
let bad = 0, n = 0, blank = 0;
for (const L of Object.values(G)) for (const q of L.q) {
  n++;
  const t = unlift(norm(q.a), q.q, q.a).t, hits = q.p.map(p => hit(t, p[1])), s = Math.min(q.k, hits.filter(Boolean).length);
  if (s < q.k) { bad++; console.log(L.id, s + '/' + q.k, q.q.slice(0, 60)); q.p.forEach((p, i) => hits[i] || console.log('   miss:', p[0], '::', p[1])); }
  // a blank-ish copy of the question should not score full
  for (const c of [q.q, passage(q.q)]) {
    const tq = unlift(norm(c), q.q, q.a).t, sq = Math.min(q.k, q.p.map(p => hit(tq, p[1])).filter(Boolean).length);
    if (sq >= q.k) { blank++; console.log('COPY scores full:', L.id, q.q.slice(0, 60)); break; }
  }
}
console.log(n, 'questions,', bad, 'model answers short,', blank, 'copies full', warn);
