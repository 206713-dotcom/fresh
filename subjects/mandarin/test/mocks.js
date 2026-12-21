// Checks every mock paper in js/mocks/: the marks add up to the paper's, every key is valid, every model answer scores full
// marks, and pasting the text back does not. Speaking papers: every question has its Chinese, pinyin and English, every model
// answer ticks its checklist (and the checklists of the marks given for its part), and the pinyin has no characters left in it.
// Run: node subjects/mandarin/test/mocks.js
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
  const pyOk = s => typeof s === 'string' && s.trim() && !/[㐀-鿿]/.test(s) && /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(s);
  if (M.prep && !(M.secs[M.prep.sec] && M.secs[M.prep.sec].card)) bad.push(`${P.id}: preparation needs a section with a card`);
  if (!!M.speak !== !!P.sp) bad.push(`${P.id}: speak in the paper and sp in PAPERS must agree`);
  M.secs.forEach((S, si) => {
    const w = `${P.id} ${S.h}`;
    if (S.L && !lessons.has(S.L)) bad.push(`${w}: no lesson ${S.L}`);
    S.items.forEach((it, ii) => {
      nq++; const at = `${w} item ${ii + 1}`;
      if (it.sp != null) {
        total += it.sp;
        if (!M.speak) bad.push(`${at}: a spoken question in a paper that is not speak`);
        if (!/[㐀-鿿]/.test(it.ask || '') || !pyOk(it.apy) || !it.aen) bad.push(`${at}: the question needs ask, apy (pinyin) and aen`);
        if (!it.m || !pyOk(it.mpy) || !it.men) bad.push(`${at}: the model needs m, mpy (pinyin) and men`);
        else if (new Set([it.m, it.mpy, it.men].map(t => t.split('\n').length)).size > 1) bad.push(`${at}: m, mpy and men need the same paragraphs`);
        if (!it.p || !it.p.length) bad.push(`${at}: no checklist`);
        else { const miss = it.p.filter(p => !hit(norm(it.m), p[1])); if (miss.length) bad.push(`${at}: model misses "${miss.map(p => p[0]).join('", "')}"`); }
        if (it.sp && !(S.lv && S.lv[0][0].split('–').pop() == it.sp)) bad.push(`${at}: a marked question needs its section's levels, starting at ${it.sp}`);
        return;
      }
      if (it.rate) {
        total += it.rate;
        const of = (it.of || []).map(i => M.secs[i]);
        if (!of.length || of.some(T => !T || !T.items.some(x => x.sp != null))) bad.push(`${at}: of must name sections with spoken questions`);
        else { const models = norm(of.flatMap(T => T.items.filter(x => x.m).map(x => x.m)).join(' ')), miss = (it.p || []).filter(p => !hit(models, p[1])); if (miss.length) bad.push(`${at}: the models miss "${miss.map(p => p[0]).join('", "')}"`); }
        if (!it.q || !it.lv || it.lv[0][0].split('–').pop() != it.rate) bad.push(`${at}: needs a name and levels starting at ${it.rate}`);
        return;
      }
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
