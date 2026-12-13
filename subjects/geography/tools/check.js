/* Fresh Geography: checks the content before it is pushed.
     node subjects/geography/tools/check.js           every file that exists (a missing one is listed, not an error)
     node subjects/geography/tools/check.js --final   every topic and case study must exist and be fact-checked

   THE FORMAT

   data/topics/t<n>.js
     GEO.notes[n] = { sections: [ { ref: '1.1',
       points: [ { ref: '1.1.1', h: 'Heading', body: ['<p>…</p>' or plain sentences], terms: [['Term', 'What it means']] } ],
       qs: [ { q: 'Question', a: 'Answer' } ] } ] };
     One section for each section of the topic in data/index.js, in order. One point for each syllabus point of the
     section (the refs in SYLLABUS below), except the detailed specific examples, which are the case studies.
     Two to five quick questions per section.

   data/cases/<id>.js
     GEO.cases['<id>'] = {
       facts:  [ { k: 'Magnitude', v: '7.8', s: [0] } ],             at least 5; s lists the sources (indexes into sources)
       parts:  [ { h: <the dse need, word for word>, items: [ { t: 'A sentence or two.', s: [0, 2] } ] } ],
                                                                     one part per need of its example, in order; 3+ items each
       recall: [ { q: 'How many …?', a: 'About …', s: [1] } ],        at least 5
       exam:   { q: 'For a named example …', m: 7, levels: [['Level 3 (6–7 marks)', '…'], …], model: '…' },
       sources:[ { t: 'Title of the page', org: 'Who published it', url: 'https://…', date: '2023-03' } ],   at least 4
       checked: ''                                                   the fact-checker's note, e.g. 'Checked 2026-12-13: …'
     };

   Text may use <b> <i> <em> <strong> <sub> <sup> <br> <p> and nothing else. Never ${. */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const final = process.argv.includes('--final');

const SYLLABUS = ('1.1.1 1.1.2 1.1.3 1.1.4 1.1.5 1.2.1 1.3.1 1.3.2 1.3.3 1.3.4 1.3.5 1.3.6 1.3.7 1.3.8 1.3.9 2.1.1 2.1.2 2.2.1 2.2.2 2.3.1 2.3.2 2.3.3 2.3.4 2.3.5 2.3.6 2.3.7 2.3.8 ' +
  '3.1.1 3.1.2 3.1.3 3.1.4 3.2.1 3.2.2 3.2.3 3.3.1 3.3.2 3.3.3 3.3.4 3.4.1 3.4.2 3.4.3 3.4.4 4.1.1 4.1.2 4.1.3 4.2.1 4.2.2 4.2.3 4.2.4 4.2.5 4.2.6 4.3.1 4.3.2 4.3.3 4.3.4 4.4.1 4.4.2 4.4.3 4.4.4 ' +
  '5.1.1 5.1.2 5.1.3 5.2.1 5.3.1 5.3.2 5.3.3 6.1.1 6.1.2 6.1.3 6.1.4 6.2.1 6.2.2 6.2.3 6.3.1 6.3.2 6.3.3 6.3.4 6.3.5 7.1.1 7.1.2 7.2.1 7.2.2 7.2.3 7.3.1 7.3.2 ' +
  '8.1.1 8.1.2 8.1.3 8.2.1 8.2.2 8.3.1 8.3.2 8.3.3 8.3.4 9.1.1 9.1.2 9.1.3 9.2.1 9.2.2 9.2.3 9.2.4 9.2.5 9.2.6 9.3.1 9.3.2 9.3.3 9.3.4 9.3.5 ' +
  '10.1.1 10.1.2 10.2.1 10.2.2 10.2.3 10.2.4 10.2.5 10.3.1 10.3.2 10.3.3 10.3.4 10.3.5 10.3.6 10.4.1 10.5.1 10.5.2 10.5.3 10.6.1 10.6.2 10.6.3 10.6.4').split(' ');

const window = {};
const load = (f) => { new Function('window', 'GEO', fs.readFileSync(f, 'utf8'))(window, window.GEO); };
load(path.join(ROOT, 'data/index.js'));
const G = window.GEO;
const DSE = new Set(G.dse.map((d) => d.ref));
const errors = [], missing = [];
let checked = 0, cases = 0, topics = 0;
const err = (where, msg) => errors.push(`${where}: ${msg}`);

const TAG = /<\/?([a-z0-9]+)[^>]*>/gi, OK = new Set(['b', 'i', 'em', 'strong', 'sub', 'sup', 'br', 'p']);
function text(where, s, need = true) {
  if (typeof s !== 'string' || (need && !s.trim())) return err(where, 'empty or not text');
  if (s.includes('${')) err(where, 'contains ${');
  for (const m of s.matchAll(TAG)) if (!OK.has(m[1].toLowerCase())) err(where, `tag <${m[1]}> is not allowed`);
}

// ---------- topics ----------
for (const t of G.topics) {
  const f = path.join(ROOT, `data/topics/t${t.n}.js`), W = `topics/t${t.n}.js`;
  if (!fs.existsSync(f)) { missing.push(W); continue; }
  try { load(f); } catch (e) { err(W, 'does not run: ' + e.message); continue; }
  const N = G.notes[t.n];
  if (!N || !Array.isArray(N.sections)) { err(W, `does not set GEO.notes[${t.n}].sections`); continue; }
  topics++;
  const want = t.sections.map((s) => s.ref), got = N.sections.map((s) => s.ref);
  if (want.join() !== got.join()) err(W, `sections are ${got.join(', ')}; expected ${want.join(', ')}`);
  N.sections.forEach((s) => {
    const w = `${W} ${s.ref}`;
    const needPts = SYLLABUS.filter((r) => r.startsWith(s.ref + '.') && !DSE.has(r));
    const pts = (s.points || []).map((p) => p.ref);
    const lost = needPts.filter((r) => !pts.includes(r)); if (lost.length) err(w, `no notes for ${lost.join(', ')}`);
    const extra = pts.filter((r) => !needPts.includes(r)); if (extra.length) err(w, `points not in the syllabus section: ${extra.join(', ')}`);
    (s.points || []).forEach((p) => {
      text(`${w} ${p.ref} h`, p.h);
      if (!Array.isArray(p.body) || !p.body.length) err(`${w} ${p.ref}`, 'body is empty');
      else p.body.forEach((b, i) => text(`${w} ${p.ref} body[${i}]`, b));
      (p.terms || []).forEach((x, i) => { if (!Array.isArray(x) || x.length !== 2) err(`${w} ${p.ref} terms[${i}]`, 'should be [term, meaning]'); else { text(`${w} ${p.ref} term`, x[0]); text(`${w} ${p.ref} meaning`, x[1]); } });
    });
    const qs = s.qs || [];
    if (qs.length < 2 || qs.length > 5) err(w, `has ${qs.length} quick questions; 2 to 5 wanted`);
    qs.forEach((q, i) => { text(`${w} q${i + 1}`, q.q); text(`${w} a${i + 1}`, q.a); });
  });
}

// ---------- case studies ----------
for (const [id, m] of Object.entries(G.meta)) {
  const f = path.join(ROOT, `data/cases/${id}.js`), W = `cases/${id}.js`;
  if (!fs.existsSync(f)) { missing.push(W); continue; }
  try { load(f); } catch (e) { err(W, 'does not run: ' + e.message); continue; }
  const C = G.cases[id];
  if (!C) { err(W, `does not set GEO.cases['${id}']`); continue; }
  cases++;
  const d = G.dse.find((x) => x.ref === m.dse);
  const S = Array.isArray(C.sources) ? C.sources : [];
  if (S.length < 4) err(W, `has ${S.length} sources; at least 4 wanted`);
  S.forEach((s, i) => {
    if (!s || !/^https:\/\/[^\s/]+\.[^\s]+$/.test(s.url || '')) err(`${W} sources[${i}]`, 'needs an https url');
    text(`${W} sources[${i}].t`, s && s.t); text(`${W} sources[${i}].org`, s && s.org);
  });
  const cites = (where, s) => {
    if (!Array.isArray(s) || !s.length) return err(where, 'cites no source');
    s.forEach((i) => { if (!Number.isInteger(i) || i < 0 || i >= S.length) err(where, `cites source ${i}, which does not exist`); });
  };
  const facts = C.facts || [];
  if (facts.length < 5) err(W, `has ${facts.length} facts; at least 5 wanted`);
  facts.forEach((x, i) => { text(`${W} facts[${i}].k`, x.k); text(`${W} facts[${i}].v`, x.v); cites(`${W} facts[${i}]`, x.s); });
  const parts = C.parts || [];
  if (parts.length !== d.need.length) err(W, `has ${parts.length} parts; its example (${d.ref}) needs ${d.need.length}`);
  parts.forEach((p, i) => {
    if (d.need[i] && p.h !== d.need[i]) err(`${W} parts[${i}]`, `heading should be "${d.need[i]}"`);
    const items = p.items || [];
    if (items.length < 3) err(`${W} parts[${i}]`, `has ${items.length} items; at least 3 wanted`);
    items.forEach((x, j) => { text(`${W} parts[${i}].items[${j}]`, x.t); cites(`${W} parts[${i}].items[${j}]`, x.s); });
  });
  const rc = C.recall || [];
  if (rc.length < 5) err(W, `has ${rc.length} recall questions; at least 5 wanted`);
  rc.forEach((x, i) => { text(`${W} recall[${i}].q`, x.q); text(`${W} recall[${i}].a`, x.a); cites(`${W} recall[${i}]`, x.s); });
  const e = C.exam || {};
  text(`${W} exam.q`, e.q); text(`${W} exam.model`, e.model);
  if (!(e.m >= 6 && e.m <= 9)) err(`${W} exam`, 'marks (m) should be 6 to 9');
  if (!Array.isArray(e.levels) || e.levels.length < 3) err(`${W} exam`, 'needs at least 3 levels');
  else e.levels.forEach((l, i) => { text(`${W} exam.levels[${i}][0]`, l && l[0]); text(`${W} exam.levels[${i}][1]`, l && l[1]); });
  if (typeof C.checked === 'string' && C.checked.trim()) checked++;
  else if (final) err(W, 'has not been fact-checked (checked is empty)');
}

if (final) missing.forEach((m) => err(m, 'missing'));
console.log(`Topics: ${topics}/${G.topics.length}. Case studies: ${cases}/${Object.keys(G.meta).length}, fact-checked ${checked}.`);
if (missing.length && !final) console.log(`Not written yet: ${missing.join(', ')}`);
if (errors.length) { console.log(`\n${errors.length} problem${errors.length > 1 ? 's' : ''}:\n` + errors.map((e) => '  ' + e).join('\n')); process.exit(1); }
console.log('All good.');
