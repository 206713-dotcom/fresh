import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createContext, runInContext } from 'node:vm';

const desk = new URL('../english-study-desk/', import.meta.url);
const publicDomain = new Set(['Aphra Behn', 'William Blake', 'Katherine Philips', 'Alexander Pope', 'William Shakespeare',
  'Thomas Love Peacock', 'John Clare', 'William Wordsworth', 'Lady Mary Chudleigh', 'Elizabeth Barrett Browning']);
const words = text => String(text).trim().split(/\s+/).filter(Boolean).length;

async function loadPoems() {
  const source = await readFile(new URL('revision.js', desk), 'utf8');
  const sets = runInContext('(' + source.slice(source.indexOf('{'), source.indexOf('const poemFocus')).trim().replace(/;$/, '') + ')', createContext({}));
  const readerSource = await readFile(new URL('poem-reader.js', desk), 'utf8');
  const context = createContext({localStorage: {getItem: () => null}});
  runInContext(readerSource + '\nthis.anthologyTexts = anthologyTexts;', context);
  return {sets, siteTexts: context.anthologyTexts};
}

test('every Songs of Ourselves poem has complete, well-formed line-by-line notes', async () => {
  const {sets, siteTexts} = await loadPoems();
  let total = 0;
  for (const [volume, set] of Object.entries(sets)) {
    for (const [index, [poet, title]] of set.poems.entries()) {
      const key = volume + '/' + index;
      const data = JSON.parse(await readFile(new URL('poem-notes/' + key.replace('/', '-') + '.json', desk), 'utf8'));
      const label = key + ' ' + title;
      assert.equal(data.key, key, label);
      assert.equal(data.poet, poet, label);
      for (const field of ['summary', 'context', 'form', 'examFocus']) assert.ok(data[field]?.length > 20, label + ' ' + field);
      assert.ok(data.themes.length >= 2, label + ' themes');
      let next = 1;
      for (const note of data.notes) {
        const [start, end] = note.lines;
        assert.equal(start, next, label + ' notes must run on without gaps');
        assert.ok(end >= start && end - start < 6, label + ' line group size');
        assert.ok(note.meaning && note.links, label + ' note fields at ' + start);
        assert.ok(note.methods.length >= 1 && note.methods.every(method => method.name && method.effect), label + ' methods at ' + start);
        next = end + 1;
      }
      assert.equal(next - 1, data.lineCount, label + ' notes cover every line');
      const text = siteTexts[key]?.text || data.text;
      if (publicDomain.has(poet)) {
        assert.ok(text, label + ' public-domain text');
        assert.equal(text.split('\n').filter(line => line.trim()).length, data.lineCount, label + ' line count matches the text');
      } else {
        assert.equal(data.text, undefined, label + ' in copyright: no full text');
        for (const note of data.notes) {
          assert.equal(note.cue, undefined, label + ' in copyright: no cue words copied from the poem at line ' + note.lines[0]);
          for (const method of note.methods) assert.ok(!method.quote || words(method.quote) <= 6, label + ' short quotations at line ' + note.lines[0]);
        }
      }
      total++;
    }
  }
  assert.equal(total, 45);
});

test('the poem view escapes note text', async () => {
  const source = await readFile(new URL('poem-lines.js', desk), 'utf8');
  const escPoem = runInContext(source.match(/const escPoem = ([^\n]+);/)[1], createContext({}));
  assert.equal(escPoem('<img src=x onerror="a">&\''), '&lt;img src=x onerror=&quot;a&quot;&gt;&amp;&#39;');
});

test('every poem has a full question bank', async () => {
  const {sets} = await loadPoems();
  let total = 0;
  for (const [volume, set] of Object.entries(sets)) {
    for (const [index, [, title]] of set.poems.entries()) {
      const key = volume + '/' + index;
      const label = key + ' ' + title;
      const quiz = JSON.parse(await readFile(new URL('poem-quiz/' + key.replace('/', '-') + '.json', desk), 'utf8'));
      assert.equal(quiz.key, key, label);
      assert.ok(quiz.mcq.length >= 12, label + ' multiple-choice questions');
      for (const item of quiz.mcq) {
        assert.ok(item.q && item.why, label + ' question and explanation');
        assert.equal(item.options.length, 4, label + ' four options: ' + item.q);
        assert.ok(Number.isInteger(item.answer) && item.answer >= 0 && item.answer < 4, label + ' valid answer: ' + item.q);
        assert.equal(new Set(item.options).size, 4, label + ' distinct options: ' + item.q);
      }
      assert.ok(quiz.short.length >= 5 && quiz.short.every(item => item.q && item.a), label + ' short questions');
      assert.ok(quiz.exam.length >= 2 && quiz.exam.every(item => item.q && item.points.length >= 4), label + ' exam questions');
      total++;
    }
  }
  assert.equal(total, 45);
});
