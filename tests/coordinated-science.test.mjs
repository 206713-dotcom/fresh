// Fresh Coordinated Science (Cambridge IGCSE 0654): content files must follow the schema the app renders.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const DIR = new URL('../subjects/coordinated-science/', import.meta.url);
const STRANDS = [['content-bio.js', 'BIO', 'B'], ['content-chem.js', 'CHEM', 'C'], ['content-phys.js', 'PHYS', 'P']];
const str = v => typeof v === 'string' && v.trim().length > 0;

for (const [file, name, letter] of STRANDS) {
  test(`${file} follows the Coordinated Science schema`, async t => {
    if (!fs.existsSync(new URL(file, DIR))) { t.skip(`${file} not written yet`); return; }
    const mod = await import(new URL(file, DIR).href + '?t=' + Date.now());
    const topics = mod[name];
    assert.ok(Array.isArray(topics) && topics.length >= 5, `${name} must be an array of topics`);
    const ids = new Set();
    const keys = [0, 0, 0, 0];
    for (const tp of topics) {
      const at = `${file} ${tp.id}`;
      assert.match(tp.id, new RegExp(`^${letter}\\d{1,2}$`), `${at}: topic id like ${letter}1`);
      assert.ok(!ids.has(tp.id), `${at}: duplicate id`); ids.add(tp.id);
      for (const k of ['title', 'subtitle', 'summary']) assert.ok(str(tp[k]), `${at}: needs ${k}`);
      assert.ok(Array.isArray(tp.subtopics) && tp.subtopics.length >= 1, `${at}: needs subtopics`);
      const subIds = new Set();
      for (const s of tp.subtopics) {
        const sa = `${at} / ${s.id}`;
        assert.match(String(s.id), new RegExp(`^${tp.id}\\.\\d{1,2}$`), `${sa}: subtopic id like ${tp.id}.1`);
        subIds.add(s.id);
        assert.ok(str(s.title), `${sa}: title`);
        assert.ok(Array.isArray(s.objectives) && s.objectives.length >= 1 && s.objectives.every(str), `${sa}: core objectives`);
        if (s.supplement != null) assert.ok(Array.isArray(s.supplement) && s.supplement.every(str), `${sa}: supplement is a list of strings`);
        assert.ok(Array.isArray(s.notes) && s.notes.length >= 2, `${sa}: at least 2 notes`);
        for (const n of s.notes) {
          assert.ok(str(n.h) && str(n.body), `${sa}: every note has h and body`);
          if (n.table) assert.ok(Array.isArray(n.table.head) && Array.isArray(n.table.rows) && n.table.rows.every(r => r.length === n.table.head.length), `${sa}: table rows match head (${n.h})`);
        }
        assert.ok(Array.isArray(s.keyTerms) && s.keyTerms.length >= 2 && s.keyTerms.every(p => Array.isArray(p) && p.length === 2 && p.every(str)), `${sa}: keyTerms as [term, definition]`);
        for (const w of s.worked || []) assert.ok(str(w.q) && Array.isArray(w.steps) && w.steps.length >= 2 && w.steps.every(str) && str(w.answer), `${sa}: worked example shape`);
        for (const k of ['mistakes', 'examTips']) if (s[k] != null) assert.ok(Array.isArray(s[k]) && s[k].every(str), `${sa}: ${k}`);
      }
      assert.ok(Array.isArray(tp.questions) && tp.questions.length >= 8, `${at}: at least 8 multiple-choice questions`);
      for (const [i, q] of tp.questions.entries()) {
        const qa = `${at} question ${i + 1}`;
        assert.ok(subIds.has(q.sub), `${qa}: sub must be one of this topic's subtopic ids`);
        assert.ok(str(q.q) && str(q.why) && str(q.hint), `${qa}: q, why and hint`);
        assert.ok(Array.isArray(q.options) && q.options.length === 4 && q.options.every(str), `${qa}: four options`);
        assert.equal(new Set(q.options.map(o => o.trim().toLowerCase())).size, 4, `${qa}: options must differ`);
        assert.ok(Number.isInteger(q.correct) && q.correct >= 0 && q.correct <= 3, `${qa}: correct is 0–3`);
        keys[q.correct]++;
      }
      assert.ok(Array.isArray(tp.written) && tp.written.length >= 2, `${at}: at least 2 written questions`);
      for (const [i, w] of tp.written.entries()) {
        const wa = `${at} written ${i + 1}`;
        assert.ok(subIds.has(w.sub), `${wa}: sub must be one of this topic's subtopic ids`);
        assert.ok(str(w.q) && Number.isInteger(w.marks) && w.marks >= 1 && w.marks <= 8, `${wa}: q and marks 1–8`);
        assert.ok(Array.isArray(w.markScheme) && w.markScheme.length >= w.marks && w.markScheme.every(str), `${wa}: at least as many mark points as marks`);
      }
    }
    const total = keys.reduce((a, b) => a + b, 0);
    for (const [k, n] of keys.entries()) assert.ok(n >= total * 0.15, `answer ${'ABCD'[k]} is correct in only ${n} of ${total} questions: spread the keys over A–D`);
  });
}

async function allSubIds() {
  const ids = new Set();
  for (const [file, name] of STRANDS) {
    const mod = await import(new URL(file, DIR).href);
    for (const tp of mod[name]) for (const s of tp.subtopics) ids.add(s.id);
  }
  return ids;
}

test('calculators: Mr from a formula, and lesson links point at real lessons', async () => {
  const {mr, TRY, TOOLS} = await import(new URL('tools.js', DIR).href);
  assert.equal(mr('CaCO3').total, 100);
  assert.equal(mr('Ca(OH)2').total, 74);
  assert.equal(mr('(NH4)2SO4').total, 132);
  assert.equal(mr('H2O').total, 18);
  assert.throws(() => mr('Xy2'));
  assert.throws(() => mr('Ca(OH2'));
  const ids = await allSubIds();
  for (const [sub, tools] of Object.entries(TRY)) {
    assert.ok(ids.has(sub), `TRY links to missing lesson ${sub}`);
    for (const id of tools) assert.ok(TOOLS.some(x => x.id === id), `unknown tool ${id}`);
  }
});

test('practicals follow the schema and link to real lessons', async t => {
  if (!fs.existsSync(new URL('practicals.js', DIR))) { t.skip('practicals.js not written yet'); return; }
  const {PAPERS, SKILLS, PRACTICALS} = await import(new URL('practicals.js', DIR).href);
  const ids = await allSubIds(), seen = new Set();
  assert.ok(PAPERS.length === 6, 'six papers');
  for (const p of PAPERS) assert.ok(str(p.code) && str(p.name), 'paper needs code and name');
  for (const s of SKILLS) assert.ok(str(s.h) && s.points.every(str), 'skill group needs a heading and points');
  assert.ok(PRACTICALS.length >= 12, 'at least 12 practicals');
  for (const p of PRACTICALS) {
    const at = `practical ${p.id}`;
    assert.match(p.id, /^[a-z0-9-]+$/, `${at}: id`);
    assert.ok(!seen.has(p.id), `${at}: duplicate id`); seen.add(p.id);
    assert.ok(['bio', 'chem', 'phys'].includes(p.strand), `${at}: strand`);
    assert.ok(ids.has(p.sub), `${at}: lesson ${p.sub} does not exist`);
    assert.ok(str(p.title) && str(p.aim), `${at}: title and aim`);
    assert.ok(p.method.length >= 3 && p.method.every(str), `${at}: method steps`);
    if (p.variables) assert.ok(str(p.variables.ind) && str(p.variables.dep), `${at}: variables`);
    assert.ok(p.exam.length >= 1 && p.exam.every(x => str(x.q) && str(x.a)), `${at}: exam questions`);
  }
});

test('every lesson has enough practice, and every topic has questions for Core', async () => {
  for (const [file, name] of STRANDS) for (const tp of (await import(new URL(file, DIR).href))[name]) {
    for (const s of tp.subtopics) {
      assert.ok(tp.questions.filter(q => q.sub === s.id).length >= 6, `${s.id}: at least 6 multiple-choice questions`);
      assert.ok(tp.written.filter(w => w.sub === s.id).length >= 2, `${s.id}: at least 2 written questions`);
    }
    // the Planner asks Core students for 4 right answers in a topic
    assert.ok(tp.questions.filter(q => !q.sup).length >= 8 && tp.written.some(w => !w.sup), `${tp.id}: enough Core questions`);
  }
});

test('the key-word marker gives every model answer full marks, and nothing for the question copied out', async () => {
  const ctx = vm.createContext({setTimeout, clearTimeout, AbortController, console, Promise});
  for (const f of ['../subjects/chemistry/js/ai-marker.js', '../subjects/local-marker.js']) vm.runInContext(fs.readFileSync(new URL(f, import.meta.url), 'utf8'), ctx);
  const topics = [];
  for (const [file, name] of STRANDS) topics.push(...(await import(new URL(file, DIR).href))[name]);
  const L = ctx.LocalMarker, subject = L.subjectOf(topics);
  for (const w of topics.flatMap(t => t.written).filter(w => w.model)) {
    const r = L.instant(w, w.model, {subject});
    assert.equal(r.score, w.marks, `${w.sub} "${w.q.slice(0, 60)}": missed ${w.markScheme.filter((p, i) => !r.hits[i]).join(' | ')}`);
    assert.equal(L.instant(w, w.q, {subject}).score, 0, `${w.sub} "${w.q.slice(0, 60)}": the question itself must not score`);
  }
});
