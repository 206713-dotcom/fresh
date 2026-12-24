// The syllabus behind the Planner's topic lists and the GIS mock list (planner-syllabus.js). Run: node --test tests/planner-syllabus.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const Y = createRequire(import.meta.url)('../planner-syllabus.js');
const win = {}; vm.runInNewContext(readFileSync(new URL('../revision-data.js', import.meta.url), 'utf8'), { window: win });
const SUBJ = win.FRESH_REVISION_SUBJECTS, BY = Object.fromEntries(SUBJ.map((s) => [s.id, s]));
const names = (sid) => Y.off(sid).filter((id) => !id.includes('.')).map((id) => BY[sid].topics[+id.split(':')[1]].split(' | ')[0]);

test('every subject is well formed, and the syllabus matches the topic lists', () => {
  assert.equal(new Set(SUBJ.map((s) => s.id)).size, SUBJ.length);
  for (const s of SUBJ) {
    assert.ok(/^[a-z0-9]+$/.test(s.id) && s.name && /^\d{4}$/.test(s.code) && /^#[0-9a-f]{6}$/.test(s.hue), `${s.id}: id, name, code and colour`);
    assert.ok(s.topics.length >= 7 && s.papers.length >= 1, `${s.id}: topics and at least one paper`);   // the schedule needs a paper to be ticked
    assert.equal(new Set(s.topics).size, s.topics.length, `${s.id}: no topic twice`);
  }
  for (const [sid, d] of Object.entries(Y.data)) {
    const s = BY[sid]; assert.ok(s, `${sid} is a Planner subject`);
    const starts = (d.groups || []).map((g) => g[0]);
    assert.deepEqual(starts, [...starts].sort((a, b) => a - b), `${sid}: sections in order`);
    for (const [i, name] of d.groups || []) assert.ok(i >= 0 && i < s.topics.length && name, `${sid}: section ${name}`);
    for (const [i, parts] of Object.entries(d.subs || {})) { assert.ok(+i < s.topics.length, `${sid}:${i} is a topic`); assert.ok(parts.length && new Set(parts).size === parts.length && parts.every((x) => x && typeof x === 'string'), `${sid}:${i} parts`); }
    for (const x of d.off || []) { const [i, j] = String(x).split('.'); assert.ok(+i < s.topics.length && (j === undefined || +j < Y.subs(sid, i).length), `${sid}: ${x} exists`); }
    for (const i of d.papersOff || []) assert.ok(i < s.papers.length, `${sid}: paper ${i}`);
    assert.ok(Y.off(sid).filter((id) => !id.includes('.')).length < s.topics.length, `${sid}: something is in the mocks`);
  }
});

test('the GIS Year 11 mock list', () => {
  for (const sid of ['maths', 'english', 'pe', 'cs', 'history', 'dt', 'music', 'french', 'coordsci']) assert.deepEqual(Y.off(sid), [], `${sid}: everything`);
  // Sociology: Media is an extension topic, not examined at IGCSE
  assert.deepEqual(Y.off('sociology'), ['sociology:6']);
  // Co-ordinated Sciences follows its Fresh site: B1 to B19, C1 to C12, P1 to P6, then the practical work
  assert.equal(BY.coordsci.topics.length, 38); assert.ok(BY.coordsci.topics[19].startsWith('C1 ') && BY.coordsci.topics[31].startsWith('P1 ') && BY.coordsci.url);
  assert.deepEqual(names('addmaths'), ['Permutations and combinations', 'Vectors', 'Kinematics']);
  // Physics: sections 1, 3 and 4 (and the practical work)
  assert.deepEqual(Y.off('physics').filter((id) => !id.includes('.')).map((id) => +id.split(':')[1]), [7, 8, 9, 19, 20, 21, 22]);
  // Biology: all but human reproduction, inheritance, and variation and selection
  assert.deepEqual(names('biology'), ['Inheritance', 'Variation and selection']);
  assert.deepEqual(Y.off('biology').filter((id) => id.startsWith('biology:15.')), ['biology:15.2', 'biology:15.3', 'biology:15.4']);
  assert.ok(Y.off('biology').includes('biology:16.0') && !Y.off('biology').includes('biology:15'));   // a whole topic takes its parts; some parts leave the topic in
  // Chemistry: all but the Haber and Contact processes, redox part 2, the environment, fuels, rust protection and the blast furnace
  assert.deepEqual(names('chemistry'), ['Chemistry of the environment']);
  assert.deepEqual(Y.off('chemistry').filter((id) => /\.\d+$/.test(id) && !id.startsWith('chemistry:13.')), ['chemistry:7.2', 'chemistry:7.3', 'chemistry:7.5', 'chemistry:11.4', 'chemistry:12.1', 'chemistry:14.2']);
  assert.deepEqual(names('literature'), ['Drama text: characters and themes', 'Drama text: key scenes and staging', 'Unseen poetry or prose']);
  assert.deepEqual(Y.data.literature.papersOff, [1]); assert.equal(BY.literature.papers[1], 'Drama paper');
  assert.deepEqual(names('business'), ['Economic issues and government policy', 'Environmental and ethical issues', 'International business and exchange rates']);   // sections 1 to 5
  assert.deepEqual(names('economics'), ['Living standards, poverty and population', 'Exchange rates and the current account']);
  assert.deepEqual(names('geography'), ['Weather', 'Climate and natural vegetation', 'Food production', 'Industry', 'Tourism', 'Energy', 'Water', 'Environmental risks of economic development', 'Changing ecosystems', 'Changing economies', 'Resource provision: food and energy']);
});

test('the parts a student left out of a topic', () => {
  assert.deepEqual(Y.left({ 'chemistry:7.2': 4, 'chemistry:7.3': 4, 'chemistry:7': 1, 'chemistry:8.0': 4 }, 'chemistry:7'), ['The Haber process', 'The Contact process']);
  assert.deepEqual(Y.left(undefined, 'chemistry:7'), []); assert.deepEqual(Y.left({}, 'maths:3'), []);
  assert.equal(Y.subs('pe', 7).length, 3); assert.deepEqual(Y.subs('nope', 0), []);
});
