// Fresh IELTS Test Room: the marking, checked. Run: node subjects/ielts-test/test/score.js
// Every test's own answer key must score 40/40 in Listening and Reading, wrong and over-limit answers must not score,
// each band 8 model answer must be estimated well above a weak answer, and what to study must point at real lessons.
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const SH = require('../../ielts/js/shared.js'); globalThis.IELTSShared = SH;
const SC = require('../js/score.js');
const dir = path.join(__dirname, '..', 'data'), ctx = { window: {} }; vm.createContext(ctx);
for (const f of fs.readdirSync(dir).filter(f => /\.js$/.test(f)).sort()) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8').replace(/typeof window !== 'undefined' \? window : globalThis/, 'window'), ctx);
const tree = JSON.parse(fs.readFileSync(path.join(__dirname, '../../ielts/data/tree.json'), 'utf8')), lessons = new Set(tree.stages.flatMap(s => s.topics.flatMap(t => t.lectures.map(l => l.id))));
let n = 0; const ok = (c, m) => { n++; assert.ok(c, m); };

// bands and rounding
ok(SH.band('L', 40) === 9 && SH.band('L', 30) === 7 && SH.band('L', 23) === 6 && SH.band('R', 30) === 7 && SH.band('R', 29) === 6.5 && SH.band('R', 0) === 0, 'band tables');
ok(SH.overall([6.5, 6.5, 5, 7]) === 6.5 && SH.overall([6.5, 6.5, 5.5, 6]) === 6 && SH.overall([6, 6.5, 6.5, 6.5]) === 6.5 && SH.overall([7, 7, 6.5, 6.5]) === 7, 'overall rounding (.25 up to .5, .75 up to the next band)');
ok(SH.need('L', 7) === 30 && SH.need('R', 6.5) === 27, 'answers needed for a band');

// one answer against the key
const c = (g, a, lim) => SC.checkText(g, a, lim || { words: 1, number: true });
ok(c('Whitlock', ['Whitlock']).ok && c(' whitlock. ', ['Whitlock']).ok && c('WHITLOCK', ['Whitlock']).ok, 'case and stray punctuation do not matter');
ok(c('Whitlok', ['Whitlock']).why === 'spelling' && c('Smith', ['Whitlock']).why === 'wrong' && c('', ['Whitlock']).why === 'blank', 'spelling, wrong, blank');
ok(c('the bicycle', ['bicycle']).why === 'limit' && c('a red bicycle', ['bicycle']).why === 'limit', 'extra words break the limit');
ok(c('£45', ['£45']).ok && c('45', ['£45']).ok && c('14th March', ['14 March'], { words: 1, number: true }).ok && c('1,200', ['1200']).ok, 'money, ordinals and thousands');
ok(c('forty-five', ['45']).ok && c('twenty four', ['24']).ok && c('nine', ['9']).ok && !c('fifty-four', ['45']).ok, 'numbers written as words');
ok(c('part-time', ['part-time'], { words: 1 }).ok, 'a hyphenated word is one word');
ok(c('car park', ['car park'], { words: 2 }).ok && c('car-park', ['car park'], { words: 2 }).ok && !c('car park', ['park'], { words: 1 }).ok, 'two-word answers');

for (const T of ctx.window.IELTS_TESTS) {
  for (const sk of ['L', 'R']) {
    const Q = SC.questions(T, sk), key = {}, wrong = {};
    Q.forEach(q => { const g = q.g;
      if (g.type === 'completion') { key[q.n] = q.it.a[0]; wrong[q.n] = 'zzz'; }
      else if (g.type === 'mcq') { key[q.n] = q.it.a; wrong[q.n] = (q.it.a + 1) % q.it.o.length; }
      else if (g.type === 'multi') { if (q.i === 0) { key[q.n] = g.a.slice().reverse(); wrong[q.n] = [0, 1, 2, 3, 4].filter(x => !g.a.includes(x)).slice(0, 2); } }
      else { key[q.n] = q.it.a; wrong[q.n] = 'none'; } });
    ok(Q.length === 40, T.id + ' ' + sk + ' has 40 questions');
    const full = SC.markSection(T, sk, key), zero = SC.markSection(T, sk, wrong), none = SC.markSection(T, sk, {});
    ok(full.raw === 40 && full.band === 9, `${T.id} ${sk}: the key scores 40 (got ${full.raw}: ${full.rows.filter(r => !r.ok).map(r => r.n + ' ' + r.given + '≠' + r.right).join('; ')})`);
    ok(zero.raw === 0 && none.raw === 0 && none.blank === 40, `${T.id} ${sk}: wrong and blank answers score 0`);
    // every accepted spelling scores
    Q.filter(q => q.g.type === 'completion').forEach(q => q.it.a.forEach(a => ok(SC.checkText(a, q.it.a, q.g.limit).ok, `${T.id} ${sk} Q${q.n}: accepted answer "${a}" is refused`)));
    // half right: the weak question types become lessons to study
    const some = Object.assign({}, key); Q.filter(q => q.g.type === 'tfng' || q.g.type === 'completion').forEach(q => { some[q.n] = q.g.type === 'tfng' ? 'none' : 'zzz'; });
    const st = SC.study({ [sk]: SC.markSection(T, sk, some) });
    ok(st.length >= 1 && st.every(s => lessons.has(s.id) && s.why), `${T.id} ${sk}: study list names real lessons`);
  }
  // writing: the model answers against a weak answer
  const W = T.writing, weak1 = 'The chart show the numbers. Car is big. Bus is small. It go up and down. ' + 'People use car and bus. '.repeat(6), weak2 = 'I think it is good. Many people think so. It is good for people and it is bad for people. ' + 'People like it because it is good. '.repeat(10);
  const m1 = SC.measure(W.task1.model, 'w1', { kind: W.task1.chart.type, prompt: W.task1.prompt, labels: W.task1.chart.x.concat(W.task1.chart.series.map(x => x.name)) }), m2 = SC.measure(W.task2.model, 'w2', { prompt: W.task2.prompt });
  const k1 = SC.measure(weak1, 'w1', { kind: W.task1.chart.type, prompt: W.task1.prompt }), k2 = SC.measure(weak2, 'w2', { prompt: W.task2.prompt });
  const b = M => SC.taskBand(SC.blend(M, null));
  ok(b(m1) >= 6.5 && b(m2) >= 6.5, `${T.id}: model answers are estimated at 6.5 or above (task 1 ${b(m1)}, task 2 ${b(m2)})`);
  ok(b(k1) <= 5 && b(k2) <= 5 && b(m1) - b(k1) >= 1.5 && b(m2) - b(k2) >= 1.5, `${T.id}: weak answers are estimated at 5 or below (task 1 ${b(k1)}, task 2 ${b(k2)})`);
  ok(!m1.tips.some(t => /overview/.test(t.t)) && k1.tips.some(t => /overview/.test(t.t)), T.id + ': the missing overview is noticed');
  ok(SC.taskBand(SC.blend(SC.measure('', 'w2', {}), null)) === 0, 'an empty answer is band 0');
  ok(b(SC.measure(W.task2.prompt, 'w2', { prompt: W.task2.prompt })) <= 3.5, 'copying the question does not score');
  // the AI cannot lift a very short answer, and is read safely
  const short = SC.measure('Cars are popular. Buses are not.', 'w1', { prompt: W.task1.prompt });
  ok(SC.taskBand(SC.blend(short, { bands: { ta: 9, cc: 9, lr: 9, gra: 9 } })) <= 2, 'the AI cannot lift a six-word answer');
  ok(SC.taskBand(SC.blend(m2, { bands: { ta: 8, cc: 8, lr: 8, gra: 8 } })) >= b(m2), 'the AI can raise a good answer');
  const p = SC.aiPrompt('w1', { prompt: W.task1.prompt, features: W.task1.features, text: W.task1.model });
  ok(p.messages.length === 2 && p.json.required.includes('ta') && p.messages[1].content.includes(W.task1.features[0]), 'the AI prompt carries the task and its features');
}
ok(SC.aiRead('w2', 'Sure: {"ta":6,"cc":7,"lr":6,"gra":5,"strengths":["Clear position in the introduction."],"improve":["Develop the second idea with an example.","Check subject and verb agreement."]}').bands.cc === 7, 'reads a JSON reply');
ok(SC.aiRead('w2', 'band 7') === null && SC.aiRead('w2', '{"ta":12,"cc":7,"lr":6,"gra":5}') === null, 'refuses a reply it cannot trust');
// speaking
const good = [{ part: 1, q: 'q', text: 'I live in a small flat near the river, which I really like because it is quiet and close to my school. For example, I can walk there in ten minutes, although the road gets busy in the morning.' }, { part: 2, q: 'card', text: 'The teacher who influenced me most was my chemistry teacher, who taught me for two years. Although she was strict, she explained difficult ideas patiently, and as a result I became far more confident. For instance, when I struggled with moles she stayed after class until I understood. What I admired most was the way she connected the subject to everyday life, so a lesson on acids might begin with a lemon or a bottle of vinegar. She also expected us to think for ourselves, which was uncomfortable at first because we were used to copying notes. However, by the end of the year I realised that I could work through an unfamiliar problem without panicking. Looking back, I would say she changed how I study rather than simply what I know, and that is the reason I am now considering a science degree at university.' }, { part: 3, q: 'q', text: 'I think teachers matter more than technology, because a good teacher notices when a student is confused, whereas a screen cannot. However, technology is useful if it is used carefully.' }];
const bad = [{ part: 1, q: 'q', text: 'Yes.' }, { part: 2, q: 'card', text: 'My teacher good. She nice.' }, { part: 3, q: 'q', text: '' }];
const sg = SC.measure(good.map(a => a.text).join('\n'), 's', { answers: good }), sb = SC.measure(bad.map(a => a.text).join('\n'), 's', { answers: bad });
ok(SC.taskBand(SC.blend(sg, null)) >= 6 && SC.taskBand(SC.blend(sb, null)) <= 4, 'speaking: full answers beat one-word answers');
ok(SC.study({ S: { bands: SC.blend(sb, null), M: sb } }).every(s => lessons.has(s.id)), 'speaking study list names real lessons');
console.log(n + ' checks passed');
