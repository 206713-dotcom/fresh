// The Language Studio's shared bar, search and cards name every lesson and task (subjects/english/site.js).
// This checks those names against the lessons and the Practice Desk, so a new one is not left out.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import vm from 'node:vm';
import { TASKS, PARTS, texts } from '../subjects/english/desk-bank.mjs';

const dir = new URL('../subjects/english/', import.meta.url), read = (f) => readFileSync(new URL(f, dir), 'utf8');
const window = { EnglishArt: { pic: () => '' } };
vm.runInNewContext(read('site.js'), { window, localStorage: { getItem: () => null } });
const S = window.Studio;

test('every Exam technique lesson is in the course, once, under its own title', () => {
  const lessons = readdirSync(new URL('technique/', dir)).filter((f) => f.endsWith('.json')).flatMap((f) => { const j = JSON.parse(read('technique/' + f)); return Array.isArray(j) ? j : j.lessons ?? (j.id ? [j] : []); });
  assert.ok(lessons.length >= 20);
  assert.deepEqual([...S.ORDER].sort(), lessons.map((l) => l.id).sort());
  for (const l of lessons) assert.equal(S.LESSONS[l.id][0], l.title, l.id);
});

test('every Practice Desk task is in search, under its question part and its own title', () => {
  // the same title as desk.js gives it
  const title = (t) => t.title || (t.text ? texts[t.text].title : t.texts ? `${texts[t.texts[0]].title.replace(/:.*$/, '')} · ${texts[t.texts[1]].title}` : t.prompt.replace(/\s*\[\d+\]\s*$/, ''));
  for (const p of PARTS) {
    assert.ok(S.topic(p.id), p.id);
    assert.deepEqual(JSON.parse(JSON.stringify(S.TASKS[p.id])), Object.fromEntries(TASKS.filter((t) => t.part === p.id).map((t) => [t.id, title(t)])), p.id);
  }
});

test('the files the four pages load all exist', () => {
  for (const page of ['../english-language.html', '../english-competitions.html', 'technique.html', 'desk.html']) {
    const base = new URL(page, dir);
    for (const [, src] of read(page).matchAll(/(?:src|<link[^>]*href)="([^"#:]+)"/g)) assert.ok(existsSync(new URL(src.split('?')[0], base)), page + ' ' + src);
  }
});
