// Fresh IELTS Test Room: checks every test in data/. Run: node subjects/ielts-test/test/validate.js
// A test file is plain JavaScript that adds one object to IELTS_TESTS:
//
//   (function (r) { (r.IELTS_TESTS = r.IELTS_TESTS || []).push({
//     id: 't1', title: 'Practice Test 1',
//     listening: { parts: [ PART × 4 ] },          // 10 questions each, 40 in all
//     reading:   { passages: [ PASSAGE × 3 ] },    // 13 + 13 + 14, 40 in all
//     writing:   { task1: {…}, task2: {…} },
//     speaking:  { part1: [{ topic, qs: [..] }, …], part2: { card, points: [..], follow: [..] }, part3: [..] }
//   }); })(typeof window !== 'undefined' ? window : globalThis);
//
//   PART    { context: 'You will hear …', voices: { A: { name: 'Receptionist', v: 'f' }, B: { name: 'Caller', v: 'm' } },
//             script: [{ s: 'A', t: 'what A says' }, …], groups: [GROUP, …] }
//   PASSAGE { title, intro (optional), paras: [{ k: 'A', t: '…' }, …], groups: [GROUP, …] }
//
//   A voice may have acc: 'AU' | 'US' | 'IE' … : the accent it is read in, on a device that has a voice with it.
//
//   GROUP, one of:
//   { type: 'completion', variant: 'form' | 'note' | 'flow' | 'table' | 'sentence' | 'summary' | 'short', instr, limit: { words: 2, number: true },
//     title (optional), items: [{ text: 'Surname: ____', a: ['Whitlock'], why }] }      // ____ is the gap; a: every accepted spelling
//       'table' may have head: [column names] and rows: [[cell, …], …], where a cell is text or the index of an item (drawn as a real table).
//       'short' items are questions with no gap. Each answer must be in the script or passage, word for word, within the limit.
//   { type: 'mcq', instr, items: [{ q, o: ['…', '…', '…'], a: 1, why }] }              // a: index of the right option (listening 3 options, reading 4)
//   { type: 'multi', instr, q, o: [5 options], a: [0, 3], why }                         // choose TWO: counts as two questions
//   { type: 'match', variant: 'headings' | 'info' | 'features' | 'match' | 'map' | 'wordlist' | 'endings', instr, options: [{ k: 'i', t: '…' }, …], reuse: false,
//     items: [{ q: 'Paragraph B', a: 'iv', why }] }                                    // 'info': options are the paragraph letters (leave options out)
//       'map' has a plan (../ielts/js/draw.js) whose spots are the letters; 'wordlist' items are sentences of a summary with ____ where the letter goes
//   { type: 'tfng', variant: 'tfng' | 'ynng', instr, items: [{ q, a: 'T' | 'F' | 'NG', why }] }   // ynng: 'Y' | 'N' | 'NG'
//   Every item has why: one or two sentences saying where the answer is and why the tempting wrong answer is wrong.
//
//   task1 { prompt, chart: { type: 'bar' | 'line' | 'table' | 'pie', title, unit, x: [labels], series: [{ name, data: [numbers] }] },
//             or chart: { type: 'process', title, x: [], series: [], steps: [{ i: icon, t, n (detail), out: [..] }] }   (icons in ../ielts/js/draw.js)
//           features: [the 4 to 6 main features a good answer reports], model }       // model: 170 to 200 words, band 8
//   task2 { type: 'opinion' | 'discussion' | 'problem' | 'advantages' | 'two-part', prompt, ideas: [4 to 6 ideas a good answer could use], model }   // 270 to 320 words
const fs = require('fs'), path = require('path'), vm = require('vm'), Draw = require('../../ielts/js/draw.js');
const dir = path.join(__dirname, '..', 'data');
const ctx = { window: {} }; ctx.globalThis = ctx.window; vm.createContext(ctx);
for (const f of fs.readdirSync(dir).filter(f => /\.js$/.test(f)).sort()) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8').replace(/typeof window !== 'undefined' \? window : globalThis/, 'window'), ctx, { filename: f });
const tests = ctx.window.IELTS_TESTS || [];
const bad = [], say = (t, m) => bad.push(t + ': ' + m);
const norm = s => ' ' + String(s).toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9'.:/£$%-]+/g, ' ').trim() + ' ';
const wc = s => String(s).trim().split(/\s+/).filter(Boolean).length;
const count = g => g.type === 'multi' ? g.a.length : g.items.length;
const LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function group(t, where, g, text, opts) {
  const w = `${where} ${g.type}${g.variant ? '/' + g.variant : ''}`;
  if (!g.instr) say(t, w + ': no instr');
  if (g.type === 'completion') {
    if (!['form', 'note', 'flow', 'table', 'sentence', 'summary', 'short'].includes(g.variant)) say(t, w + ': bad variant');
    if (!g.limit || !g.limit.words) say(t, w + ': no limit');
    if (g.rows) {
      if (g.rows.flat().filter(c => typeof c === 'number').join() !== g.items.map((_, i) => i).join()) say(t, w + ': the table must hold every item once, in order');
      if (g.rows.some(r => r.length !== g.head.length)) say(t, w + ': a row has the wrong number of cells');
    }
    g.items.forEach((it, i) => {
      if (g.variant !== 'short' && (it.text.match(/____/g) || []).length !== 1) say(t, `${w} item ${i + 1}: needs exactly one ____`);
      if (!it.a || !it.a.length) return say(t, `${w} item ${i + 1}: no answer`);
      if (!it.why) say(t, `${w} item ${i + 1}: no why`);
      const first = it.a[0];
      if (!norm(text).includes(norm(first).trim())) say(t, `${w} item ${i + 1}: "${first}" is not in the text word for word`);
      it.a.forEach(a => { const words = a.split(/\s+/).filter(x => !/^[£$]?\d[\d,.:/%]*(st|nd|rd|th|am|pm)?$/i.test(x)).length, nums = a.split(/\s+/).length - words;
        if (words > g.limit.words || (nums && !g.limit.number) || nums > 1) say(t, `${w} item ${i + 1}: "${a}" is over the limit`); });
    });
  } else if (g.type === 'mcq') {
    g.items.forEach((it, i) => { if (it.o.length !== opts.mcq) say(t, `${w} item ${i + 1}: needs ${opts.mcq} options`); if (!(it.a >= 0 && it.a < it.o.length)) say(t, `${w} item ${i + 1}: bad answer`); if (!it.why) say(t, `${w} item ${i + 1}: no why`); });
  } else if (g.type === 'multi') {
    if (g.o.length !== 5 || g.a.length !== 2 || g.a.some(a => !(a >= 0 && a < 5)) || g.a[0] === g.a[1]) say(t, w + ': needs 5 options and 2 different answers'); if (!g.why) say(t, w + ': no why');
  } else if (g.type === 'match') {
    if (!['headings', 'info', 'features', 'match', 'map', 'wordlist', 'endings'].includes(g.variant)) say(t, w + ': bad variant');
    const keys = g.variant === 'info' && !g.options ? opts.paras : (g.options || []).map(o => o.k);
    if (!keys.length) say(t, w + ': no options');
    if (g.variant === 'map' && (!g.plan || g.plan.spots.map(s => s[0]).join() !== keys.join())) say(t, w + ': the letters on the plan are not the options');
    if (g.variant === 'wordlist') g.items.forEach((it, i) => { if ((it.q.match(/____/g) || []).length !== 1) say(t, `${w} item ${i + 1}: needs exactly one ____`); });
    if (g.variant !== 'info' && keys.length <= g.items.length && !g.reuse) say(t, w + ': needs more options than questions (or reuse: true)');
    const used = new Set();
    g.items.forEach((it, i) => { if (!keys.includes(it.a)) say(t, `${w} item ${i + 1}: answer "${it.a}" is not an option`); if (!it.why) say(t, `${w} item ${i + 1}: no why`); if (used.has(it.a) && !g.reuse && g.variant !== 'info') say(t, `${w} item ${i + 1}: "${it.a}" used twice without reuse`); used.add(it.a); });
  } else if (g.type === 'tfng') {
    const ok = g.variant === 'ynng' ? ['Y', 'N', 'NG'] : ['T', 'F', 'NG'];
    g.items.forEach((it, i) => { if (!ok.includes(it.a)) say(t, `${w} item ${i + 1}: bad answer`); if (!it.why) say(t, `${w} item ${i + 1}: no why`); });
    const seen = new Set(g.items.map(i => i.a)); if (g.items.length >= 5 && seen.size < 3) say(t, w + ': use all three answers at least once');
  } else say(t, w + ': unknown type');
  // words in double quotation marks in a "why" are quoted from the text or the question, so they must be there (a single word may only be talked about)
  const flat = x => ' ' + String(x).toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' ', from = flat(text), asked = flat(JSON.stringify([g.items, g.options, g.o, g.q]));
  (g.items || [g]).forEach((it, i) => (String(it.why || '').match(/"[^"]+"/g) || []).flatMap(q => q.split('...')).forEach(q => { const f = ' ' + flat(q).trim() + ' '; if (f.trim().split(' ').length > 2 && !from.includes(f) && asked.split(f).length < 3) say(t, `${w} item ${i + 1}: ${q} is not in the text`); }));
  return count(g);
}

for (const T of tests) {
  const t = T.id;
  if (JSON.stringify(T).includes('—')) say(t, 'has a long dash; use a comma, colon or brackets');
  // listening
  const L = T.listening && T.listening.parts || [];
  if (L.length !== 4) say(t, 'listening needs 4 parts');
  let nL = 0;
  L.forEach((P, i) => {
    const text = P.script.map(x => x.t).join(' '), where = 'Listening Part ' + (i + 1);
    if (!P.context) say(t, where + ': no context');
    P.script.forEach(x => { if (!P.voices[x.s]) say(t, where + ': speaker ' + x.s + ' has no voice'); });
    const w = wc(text); if (w < 420 || w > 900) say(t, `${where}: script is ${w} words (420 to 900)`);
    const n = P.groups.reduce((a, g) => a + group(t, where, g, text, { mcq: 3, paras: [] }), 0);
    if (n !== 10) say(t, `${where}: ${n} questions (needs 10)`); nL += n;
    // answers come in the order they are heard
    let at = -1; P.groups.filter(g => g.type === 'completion').forEach(g => g.items.forEach((it, k) => { const p = norm(text).indexOf(norm(it.a[0]).trim(), 0); if (p >= 0 && p < at - 400) say(t, `${where}: completion item "${it.a[0]}" is heard well before the one before it`); if (p >= 0) at = Math.max(at, p); }));
  });
  if (nL !== 40) say(t, `listening has ${nL} questions`);
  // reading
  const R = T.reading && T.reading.passages || [];
  if (R.length !== 3) say(t, 'reading needs 3 passages');
  let nR = 0;
  R.forEach((P, i) => {
    const text = P.paras.map(x => x.t).join(' '), where = 'Reading Passage ' + (i + 1);
    const w = wc(text); if (w < 650 || w > 950) say(t, `${where}: passage is ${w} words (650 to 950)`);
    P.paras.forEach((p, k) => { if (p.k !== LET[k]) say(t, `${where}: paragraph ${k + 1} should be ${LET[k]}`); });
    nR += P.groups.reduce((a, g) => a + group(t, where, g, text, { mcq: 4, paras: P.paras.map(p => p.k) }), 0);
  });
  if (nR !== 40) say(t, `reading has ${nR} questions`);
  // writing
  const W = T.writing || {};
  if (!W.task1 || !W.task2) say(t, 'writing needs task1 and task2');
  else {
    const c = W.task1.chart;
    if (!c || !['bar', 'line', 'table', 'pie', 'process'].includes(c.type)) say(t, 'task1: bad chart');
    else if (c.type === 'process') { if ((c.steps || []).length < 5) say(t, 'task1: a process needs at least 5 steps'); c.steps.forEach(s => { if (!Draw.ICONS[s.i]) say(t, `task1: no icon "${s.i}"`); }); }
    else if (c.type === 'pie' && c.series.some(s => s.data.reduce((a, b) => a + b, 0) !== 100 || Math.min(...s.data) < 7)) say(t, 'task1: each pie must add up to 100, with no slice under 7 (its number would not be shown)');
    else c.series.forEach(s => { if (s.data.length !== c.x.length) say(t, `task1: series "${s.name}" has ${s.data.length} values for ${c.x.length} labels`); });
    const m1 = wc(W.task1.model || ''), m2 = wc(W.task2.model || '');
    if (m1 < 160 || m1 > 210) say(t, `task1 model is ${m1} words (160 to 210)`);
    if (m2 < 260 || m2 > 330) say(t, `task2 model is ${m2} words (260 to 330)`);
    if (!(W.task1.features || []).length) say(t, 'task1: no features'); if (!(W.task2.ideas || []).length) say(t, 'task2: no ideas');
    if (!['opinion', 'discussion', 'problem', 'advantages', 'two-part'].includes(W.task2.type)) say(t, 'task2: bad type');
  }
  // speaking
  const S = T.speaking || {};
  if (!(S.part1 || []).length || S.part1.reduce((a, x) => a + x.qs.length, 0) < 8) say(t, 'speaking part 1 needs at least 8 questions');
  if (!S.part2 || !S.part2.card || (S.part2.points || []).length < 3) say(t, 'speaking part 2 needs a card and at least 3 points');
  if ((S.part3 || []).length < 5) say(t, 'speaking part 3 needs at least 5 questions');
  if (S.part2 && S.part2.model) { const w = wc(S.part2.model); if (w < 200 || w > 300) say(t, `speaking part 2 model is ${w} words (200 to 300)`); }
  console.log(`${t}: listening ${nL}, reading ${nR}`);
}
if (!tests.length) { console.log('no tests found'); process.exitCode = 1; }
if (bad.length) { console.log(bad.join('\n')); process.exitCode = 1; } else if (tests.length) console.log('all tests pass the checks');
