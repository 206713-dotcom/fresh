// Build with AI (build-with-ai/): the bench finds code in an AI's reply, reads and moves its settings, and every quest is complete.
// In a browser, with Playwright: node build-with-ai/play.mjs runs and plays every finished build.
import test from 'node:test'; import assert from 'node:assert/strict'; import vm from 'node:vm'; import { existsSync, readFileSync } from 'node:fs';
const dir = new URL('../build-with-ai/', import.meta.url), g = vm.createContext({ console, URL });
for (const f of ['blocks.js', 'builds/builds.js', 'quests.js', 'bench.js']) vm.runInContext(readFileSync(new URL(f, dir), 'utf8'), g);
const { BLOCKS, BUILDS: B, QUESTS, BENCH } = g, all = [...QUESTS.list, QUESTS.free], plain = (x) => JSON.parse(JSON.stringify(x));
const choices = (q) => [q.say, ...q.steps.map((s) => s.say)].filter(Array.isArray).flat().filter(Array.isArray);
const HTML = '<!doctype html>\n<html><head><title>A</title></head><body><script>\nconst SPEED = 5; // how fast, from 1 to 9\n</script></body></html>';

test('code is found in the ways an AI replies', () => {
  assert.equal(BENCH.take('Sure! Here it is:\n\n```html\n' + HTML + '\n```\nHave fun.').code, HTML);
  assert.equal(BENCH.take('Here you go\n' + HTML + '\nTell me if it breaks').code, HTML); assert.equal(BENCH.take(HTML).cut, false);
  assert.equal(BENCH.take('```css\nbody { }\n```\n```html\n' + HTML + '\n```').code, HTML);
  assert.equal(BENCH.take('```html\n' + HTML.slice(0, 70)).cut, true, 'a reply that stopped early');
  assert.equal(BENCH.take('').why, 'empty'); assert.equal(BENCH.take('Great idea! What colour?').why, 'words'); assert.equal(BENCH.take('function a() { const b = 1; }').why, 'part'); assert.equal(BENCH.take('local lava = script.Parent').why, 'lua');
});
test('settings are read and moved', () => {
  const c = 'const FALL_SPEED = 220; // how fast things fall, from 80 to 700\nconst ON = true;\n  const SKY = "#abc"; // the sky\nconst NAME = "It\\"s <b>"; // words\nconst small = 3;\nlet LIVES = 3;', d = plain(BENCH.dials(c));
  assert.deepEqual(d.map((x) => [x.name, x.kind, x.value]), [['FALL_SPEED', 'number', 220], ['ON', 'switch', true], ['SKY', 'colour', '#aabbcc'], ['NAME', 'text', 'It"s <b>'], ['LIVES', 'number', 3]]);
  assert.deepEqual([d[0].min, d[0].max, d[0].note, d[0].label], [80, 700, 'how fast things fall', 'Fall speed']);
  let n = BENCH.turn(c, 'FALL_SPEED', 300); assert.match(n, /FALL_SPEED = 300; \/\/ how fast/); n = BENCH.turn(n, 'ON', false); assert.match(n, /ON = false;/);
  n = BENCH.turn(n, 'NAME', '</script> $& "x"'); assert.ok(!n.includes('</script>')); assert.equal(plain(BENCH.dials(n))[3].value.includes('$&'), true);
});
test('the watcher goes in without moving a line', () => { assert.equal(BENCH.wrap(HTML).split('\n').length, HTML.split('\n').length); });
test('every quest is complete', () => {
  assert.equal(new Set(all.map((q) => q.id)).size, all.length);
  for (const q of all) {
    assert.ok(existsSync(new URL(`img/${q.pic}.webp`, dir)), q.pic); assert.ok(BLOCKS.THINGS[q.pic], q.pic); assert.ok(q.name && q.line && q.learn, q.id); assert.equal(q.steps.at(-1).k, 'keep', q.id);
    for (const s of q.steps) { assert.ok(s.t && s.h && s.p, `${q.id} ${s.t}`); if (s.k === 'go' && !s.first) assert.ok(s.prompt || s.say, `${q.id} ${s.t}`); if (s.k === 'fix') assert.ok(s.say.includes(', I expected') && s.opts[s.right]); if (s.k === 'lua' && s.prompt) assert.ok(s.code && s.where && s.tree); }
  }
});
test('every choice gives a finished build that parses, with settings to move', () => {
  const ok = (html, what) => { for (const m of html.matchAll(/<script>\n([\s\S]*?)<\/script>/g)) assert.doesNotThrow(() => new vm.Script(m[1]), what); assert.ok(BENCH.dials(html).length >= 2, what); assert.ok(!/undefined|NaN|\[object/.test(html), what); assert.ok(!/https?:/.test(html), what); };
  for (const q of all.filter((x) => x.copy)) for (const s of [null, ...choices(q)]) for (const v of s ? s.slice(1) : ['']) q.steps.forEach((_, i) => ok(q.copy(s ? { [s[0]]: v } : {}, i, {}), `${q.id} ${v} ${i}`));
  for (const s of choices(QUESTS.list[2])) for (const v of s.slice(1)) assert.notEqual(B.catch({}, v), B.catch({}), `the twist "${v}" does something`);
  ok(B.flat(), 'flat'); for (const b of [0, 1, 2]) { ok(B.broken([b]), 'fix ' + b); assert.notEqual(B.broken([b]), B.broken()); } assert.ok(!B.broken([0, 1, 2]).includes('startAgain'));
});
