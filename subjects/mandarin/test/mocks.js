// Checks every mock paper in js/mocks/: the marks add up to the paper's, every key is valid, every model answer scores full
// marks, and pasting the text back does not. Run: node subjects/mandarin/test/mocks.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.join(__dirname, '..'), src = fs.readFileSync(path.join(dir, 'js/app.js'), 'utf8');
const norm = eval(src.match(/const norm = (s => [^\n]*);/)[1]);
const hit = eval('(' + src.slice(src.indexOf('function hit('), src.indexOf('function onQuiz')) + ')');
const unlift = eval('(' + src.slice(src.indexOf('function unlift('), src.indexOf('function hit(')) + ')');
const ctx = { window: {}, document: { querySelector() { return null; } } }; vm.createContext(ctx);
const mockSrc = fs.readFileSync(path.join(dir, 'js/mock.js'), 'utf8');
const PAPERS = vm.runInContext(mockSrc.match(/const PAPERS = (\[[\s\S]*?\n  \]);/)[1], ctx);
const tree = JSON.parse(fs.readFileSync(path.join(dir, 'data/tree.json'), 'utf8')), lessons = new Set(tree.stages.flatMap(s => s.topics.flatMap(t => t.lectures.map(l => l.id))));
const zhLen = s => (String(s || '').match(/[㐀-鿿]/g) || []).length;
const bad = []; let nq = 0;
for (const P of PAPERS) {
  const f = path.join(dir, 'js/mocks', P.id + '.js'); if (!fs.existsSync(f)) { bad.push(P.id + ': no file'); continue; }
  vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
  const M = ctx.window.XY_MOCK[P.id]; if (!M) { bad.push(P.id + ': file adds nothing'); continue; }
  let total = 0;
  M.secs.forEach((S, si) => {
    const w = `${P.id} ${S.h}`;
    if (S.L && !lessons.has(S.L)) bad.push(`${w}: no lesson ${S.L}`);
    S.items.forEach((it, ii) => {
      nq++; const at = `${w} item ${ii + 1}`;
      if (it.w) {
        total += it.w;
        const tasks = it.alt || [it];
        tasks.forEach((T, k) => {
          if (!T.q || !T.p || !T.p.length) bad.push(`${at} task ${k + 1}: no task or checklist`);
          if (T.m && !/^提纲/.test(T.m)) {
            const t = norm(T.m), miss = T.p.filter(p => !hit(t, p[1])), n = zhLen(T.m);
            if (miss.length) bad.push(`${at} task ${k + 1}: model misses "${miss.map(p => p[0]).join('", "')}"`);
            if (it.len && (n < it.len[0] * 0.9 || n > it.len[1] * 1.15)) bad.push(`${at} task ${k + 1}: model is ${n} characters, asked ${it.len.join('–')}`);
          }
        });
        if (!it.lv || it.lv[0][0].split('–').pop() != it.w) bad.push(`${at}: levels must start at the full mark`);
      } else if (it.p) {
        total += it.k;
        if (it.p.length < it.k) bad.push(`${at}: fewer points than marks`);
        if (!it.m) bad.push(`${at}: no model answer`);
        const text = (S.text || '') + ' ' + (S.say || []).join(' ') + ' ' + (it.say || []).join(' ') + ' ' + it.q;
        const score = a => { const L = unlift(norm(a), text, it.m || ''); return Math.min(it.k, it.p.filter(p => p[1] === '@zh' ? /[㐀-鿿]/.test(a) && zhLen(a) <= 14 : hit(L.t, p[1])).length); };
        if (score(it.m) < it.k) bad.push(`${at}: model scores ${score(it.m)} of ${it.k} (${it.q.slice(0, 30)})`);
        if (!it.p.some(p => p[1] === '@zh')) for (const c of [S.text, (S.say || []).join(''), (it.say || []).join('')].filter(Boolean)) if (score(c) >= it.k && it.k > 0 && c.length > 30) bad.push(`${at}: pasting the text scores full (${it.q.slice(0, 30)})`);
      } else {
        total += 1;
        if (it.o) { if (!(it.a >= 0 && it.a < it.o.length) || it.o.length < 3) bad.push(`${at}: bad options or answer`); }
        else if (!S.opts || !S.opts.some(o => o[0] === it.a)) bad.push(`${at}: answer ${it.a} is not an option`);
        if (!it.y) bad.push(`${at}: no explanation`);
      }
    });
  });
  if (total !== P.marks) bad.push(`${P.id}: marks add up to ${total}, the paper has ${P.marks}`);
}
console.log(PAPERS.length, 'papers,', nq, 'questions');
if (bad.length) { console.log(bad.join('\n')); process.exitCode = 1; } else console.log('all mock papers pass');
