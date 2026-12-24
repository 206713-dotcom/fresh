// The Literature Desk's menu (english-study-desk/lit-menu.js): every address in it opens a page, every page has a group,
// the first page is the course page, and it counts its lessons from the course instead of typing a number.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const desk = new URL('../english-study-desk/', import.meta.url);
const text = (file) => readFileSync(new URL(file, desk), 'utf8');
const course = text('course.js'), app = text('app.js');
const documentStub = { getElementById: () => ({}), querySelector: () => null, querySelectorAll: () => [], addEventListener() {} };
const box = { window: {}, document: documentStub, location: { hash: '' }, addEventListener() {} };
vm.runInNewContext(text('lit-menu.js'), box);
const { GROUPS, groupOf } = box.window.LitMenu;
const titles = new Set([...app.match(/const titles = \{(.+?)\};/)[1].matchAll(/(\w+):"/g)].map((m) => m[1]));

test('the menu stays short, and nothing is listed twice inside a group', () => {
  assert.ok(GROUPS.length <= 6);
  for (const g of GROUPS) assert.equal(new Set(g.items.map((i) => i[2])).size, g.items.length, g.name);
});

test('every address in the menu is a page of the desk', () => {
  const topics = new Set([...course.matchAll(/^ {4}(\w+): \{ name:/gm)].map((m) => m[1]));
  const own = new Set([...titles, 'course', 't', 'l', 'cards', 'poems', 'novel', 'history-settings', 'a-level']);
  for (const [name, , href] of GROUPS.flatMap((g) => g.items)) {
    if (href[0] !== '#') continue;
    const [page, sub] = href.slice(1).split('/');
    assert.ok(own.has(page), `${name}: ${href}`);
    if (page === 't' || page === 'cards' && sub) assert.ok(topics.has(sub), `${name}: ${href}`);
  }
});

test('no tool was dropped: every page the old bar and home page had is in the menu', () => {
  const all = new Set(GROUPS.flatMap((g) => g.items).map((i) => i[2]));
  for (const h of ['#course', '#videos', '#timed', '#anthology', '#reference', '#cards', '#progress', '#mistakes', '#mcq', '#quotes', '#texts', '#syllabus', '#strategies', '#resources', '#practice', '#writing', '#about', '#poems', '#novel', '#history-settings']) assert.ok(all.has(h), h);
});

test('pages light the group a student would look in', () => {
  for (const [hash, group] of [['#poem/volume-1/3', 'poems'], ['#poems/v1-7', 'poems'], ['#video/hullabaloo/2', 'novel'], ['#texts/midsummer', 'play'], ['#course/skills', 'essays'], ['#quotes/hullabaloo', 'practise'], ['#progress', 'more']]) assert.equal(groupOf(hash), group, hash);
  for (const t of titles) if (!['home', 'skills', 'lessons'].includes(t)) assert.ok(groupOf('#' + t), t);
});

test('the first page is the course page, and takes its numbers from the course', () => {
  assert.doesNotMatch(text('index.html'), /\d+ lessons/);
  assert.match(course, /if \(!raw \|\| raw === "home"\) raw = "course"/);
  const page = course.slice(course.indexOf('function courseHtml('), course.indexOf('function lcards('));
  assert.match(page, /lessons done/);
  assert.doesNotMatch(page, /\d+ lessons/);
});

test("a lesson's listeners on #page leave with the lesson", () => {
  const wire = course.slice(course.indexOf('function wireLesson('), course.indexOf('function filmOf('));
  assert.equal(wire.match(/root\.addEventListener\(/g).length, wire.match(/\}, \{ signal \}\);/g).length);
});
