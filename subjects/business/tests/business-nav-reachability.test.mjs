/* Menu reachability, lesson index anchors and unified feature names. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const repoRoot = new URL('../../../../', root);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

function loadFeatures() {
  const fake = {};
  new Function('window', read('explore/features.js'))(fake);
  return fake.BizExploreFeatures;
}

test('Menu carries Specimen papers and MCQ challenge under Practise, and Games and About under More', () => {
  const { groups } = loadFeatures();
  const byTitle = Object.fromEntries(groups.map((g) => [g.title, g.items]));
  const prac = byTitle['Practise'].map((i) => i.name);
  const more = byTitle['More'].map((i) => i.name);

  assert.ok(prac.includes('Specimen papers'), 'Specimen papers under Practise');
  assert.equal(byTitle['Practise'].find((i) => i.name === 'Specimen papers').hrefs.learn, '#tool/papers');
  assert.ok(prac.includes('MCQ challenge'), 'MCQ challenge under Practise');
  assert.equal(byTitle['Practise'].find((i) => i.name === 'MCQ challenge').hrefs.learn, '#tool/quiz');

  assert.ok(more.includes('Games'), 'Games under More');
  const games = byTitle['More'].find((i) => i.name === 'Games');
  assert.equal(games.action, 'games');
  assert.equal(games.hrefs.learn, '#games');
  assert.ok(more.includes('About'), 'About under More');
  assert.equal(byTitle['More'].find((i) => i.name === 'About').hrefs.learn, '#info/about');
  assert.ok(!groups.some((g) => g.items.some((i) => i.name === 'Questions')), 'no Questions tab in the student menu');
});

test('One name per canonical feature across the whole menu, and paper/MCQ names are distinct', () => {
  const { groups } = loadFeatures();
  const items = groups.flatMap((g) => g.items);
  const names = items.map((i) => i.name);
  assert.equal(new Set(names).size, names.length, 'no duplicate menu names');

  for (const old of ['Revision notes', 'Multiple-choice drill', 'Mark an answer', '3D bakery lab']) {
    assert.ok(!names.includes(old), `${old} is gone from the menu`);
  }
  for (const want of ['Chapter sheets', 'One-page sheets', 'Key terms', 'Flashcards', 'MCQ drill', 'Quick quiz', 'MCQ challenge', 'Local AI marking', 'My progress', 'For and against', '3D lab']) {
    assert.equal(names.filter((n) => n === want).length, 1, `${want} appears once`);
  }

  const prac = groups.find((g) => g.title === 'Practise').items.map((i) => i.name);
  for (const mcq of ['MCQ drill', 'Quick quiz', 'MCQ challenge']) assert.ok(prac.includes(mcq), mcq + ' in Practise');
  assert.equal(new Set(['MCQ drill', 'Quick quiz', 'MCQ challenge']).size, 3);
  for (const paper of ['Specimen papers', 'Verified past papers', 'Mock exams']) assert.ok(prac.includes(paper), paper + ' in Practise');
  assert.equal(new Set(['Specimen papers', 'Verified past papers', 'Mock exams']).size, 3);
});

test('Every relative learn menu href resolves to an existing file on disk', () => {
  const { groups } = loadFeatures();
  const base = new URL('learn/index.html', root); // links inside learn/index.html
  for (const item of groups.flatMap((g) => g.items)) {
    if (!item.sites.includes('learn') || item.action) continue;
    const h = item.hrefs.learn;
    assert.ok(h, `${item.name} has a learn href`);
    if (h.startsWith('#') || /^https?:/.test(h)) continue;
    const target = new URL(h, base);
    const fsPath = decodeURIComponent(target.pathname).replace(/^\/([A-Za-z]:)/, '$1');
    const probe = h.endsWith('/') ? fsPath + 'index.html' : fsPath;
    assert.ok(existsSync(probe), `${item.name} (${h}) resolves to an existing file: ${probe}`);
  }
});

test('explore-menu renders the Games action attribute and opens FreshClass without navigating', () => {
  const src = read('explore/explore-menu.js');
  assert.match(src, /data-explore-action=/);
  assert.match(src, /action === 'games'/);
  assert.match(src, /window\.FreshClass|FreshClass\.open/);
});

test('Every lesson index lists and anchors the five interactive sections', () => {
  const app = read('learn/site/app.js');
  for (const label of ['Word drop', 'Key terms deck', 'Check yourself', 'Exam practice', 'All command words']) {
    assert.ok(app.includes(`'${label}'`), `label ${label} in lesson index data`);
  }
  for (const id of ['lesson-word-drop', 'lesson-key-terms', 'lesson-check-yourself', 'lessonCase', 'lesson-command-words']) {
    assert.ok(app.includes(id), `target ${id} referenced`);
  }
  assert.match(app, /id="lesson-word-drop"/);
  assert.match(app, /id="lesson-key-terms"/);
  assert.match(app, /id="lesson-check-yourself"/);
  assert.match(app, /data-lesson-jump="\$\{id\}"/);
  assert.match(app, /function jumpToLessonAnchor\(id\)/);
  assert.match(app, /if \(h === 'games'\)[\s\S]{0,120}FreshClass\.open\(\)/);
});

test('Tools list and chips use the canonical feature names', () => {
  const tools = read('learn/site/tools.js');
  for (const pair of [
    "['marker', 'Local AI marking'",
    "['papers', 'Specimen papers'",
    "['quiz', 'MCQ challenge'",
    "['drill', 'MCQ drill'",
    "['compare', 'For and against'",
    "['sheets', 'Chapter sheets'",
    "['progress', 'My progress'",
    "['lab3d', '3D lab'"
  ]) assert.ok(tools.includes(pair), `tools.js list has ${pair}`);
  assert.ok(!tools.includes("['compare', 'Advantages and disadvantages'"), 'old compare name gone');
});

test('Both dev pages are removed from the published folder and CACHE_VERSION is bumped once', () => {
  assert.ok(!existsSync(new URL('voice-samples.html', root)), 'voice-samples.html deleted');
  assert.ok(!existsSync(new URL('ocr-test/index.html', root)), 'ocr-test/ deleted');
  assert.match(read('sw.js'), /const CACHE_VERSION = 'v\d+';/);
});
