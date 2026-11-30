import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const json = f => JSON.parse(readFileSync(path.join(root, f), 'utf8'));

// The Terms page loads this file; it is the source of truth for key terms.
const glossary = json('subjects/business/data/glossary.json');
const lessons = Object.values(json('subjects/business/data/lessons.json')).flatMap(s => s.lessons);

// Mirror learn/site/app.js: only spans findTerm() resolves become highlighted
// key terms, so the check uses exactly the same lookup as the live page.
const GL = new Map();
for (const g of glossary) {
  const k = g.term.toLowerCase();
  GL.set(k, g);
  GL.set(k.replace(/\s*\(.*\)$/, ''), g);
}
const findTerm = t => {
  const k = String(t).toLowerCase();
  return GL.get(k) || GL.get(k.replace(/s$/, '')) || GL.get(k.replace(/ies$/, 'y')) || GL.get(k + 's') || null;
};
const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const forms = new Set();
for (const k of GL.keys()) {
  for (const v of [k, k.replace(/s$/, ''), k.replace(/ies$/, 'y'), k + 's']) {
    if (v && v.length > 1 && findTerm(v)) forms.add(v);
  }
}
const sorted = [...forms].sort((a, b) => b.length - a.length || a.localeCompare(b));

function spans(text) {
  return [...text.matchAll(/\[\[([^\]]+)\]\]/g)].map(m => ({ start: m.index, end: m.index + m[0].length, term: m[1] }));
}

test('Business lesson sections highlight the first mention of every glossary key term', () => {
  assert.equal(lessons.length, 24);
  for (const lesson of lessons) {
    for (const concept of lesson.concepts) {
      const text = concept.text, marks = spans(text);

      // No section highlights the same term twice, and every span keeps the
      // single-line [[term]] form the live page renders.
      const ids = marks.map(m => findTerm(m.term)).filter(Boolean).map(g => g.id);
      assert.equal(new Set(ids).size, ids.length, `${concept.id}: a key term is highlighted more than once`);
      for (const m of marks) assert.ok(!m.term.includes('[['), `${concept.id}: malformed highlight`);

      // Existing marks occupy their position; for every key term not already
      // marked, its first unmarked mention must be highlighted.
      const masked = text.replace(/\[\[[^\]]+\]\]/g, m => ' '.repeat(m.length));
      const taken = new Set(ids), claimed = [];
      for (const form of sorted) {
        const re = new RegExp('(?<![A-Za-z0-9])' + escapeRe(form) + '(?![A-Za-z0-9])', 'gi');
        let m;
        while ((m = re.exec(masked)) !== null) {
          const g = findTerm(m[0]);
          if (!g || taken.has(g.id)) continue;
          if (claimed.some(c => m.index < c.end && m.index + m[0].length > c.start)) continue;
          taken.add(g.id);
          claimed.push({ start: m.index, end: m.index + m[0].length });
        }
      }
      for (const c of claimed) {
        assert.equal(text.slice(c.start - 2, c.start), '[[', `${concept.id}: first mention of a key term is not highlighted`);
        assert.equal(text.slice(c.end, c.end + 2), ']]', `${concept.id}: first mention of a key term is not highlighted`);
      }
    }
  }
});

test('key-term markup stays out of lesson headings, Remember boxes and code fields', () => {
  for (const lesson of lessons) {
    const plain = [lesson.title, lesson.objective, lesson.examTip,
      lesson.practice.scenario, lesson.practice.question, lesson.practice.modelAnswer,
      ...lesson.practice.options, ...lesson.syllabusCodes];
    for (const c of lesson.concepts) plain.push(c.lead, c.note || '');
    for (const s of plain) assert.doesNotMatch(String(s), /\[\[|\]\]/, `${lesson.id}: markup outside the explanation text`);
  }
});
