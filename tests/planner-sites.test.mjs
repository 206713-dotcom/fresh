// Does the Planner still match the subject sites? Run after changing a subject: node --test tests/planner*.test.mjs
// 1. every lesson the Planner links to is still on its site          (a lesson was renamed or removed)
// 2. every lesson on a site is linked from the Planner               (a lesson was added)
// 3. the saved progress the Planner reads is still saved by the site (a localStorage key was renamed)
// The fix is in planner-links.js (the links) and revision-data.js (the topic lists). See "The Planner" in AGENTS.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const text = (f) => readFileSync(ROOT + f, 'utf8');
const json = (f) => JSON.parse(text(f));
const uniq = (a) => [...new Set(a)];
const find = (s, re) => uniq([...s.matchAll(re)].map((m) => m[1]));
const files = (d) => readdirSync(ROOT + d, { withFileTypes: true }).flatMap((e) => (e.isDirectory()
  ? (/^(audio|vendor|node_modules|test|tests|_archive)$/.test(e.name) ? [] : files(`${d}/${e.name}`))
  : /\.(m?js|json|html)$/.test(e.name) ? [`${d}/${e.name}`] : []));
const lectures = (f, stage) => json(f).stages.filter((s) => !stage || s.id === stage).flatMap((s) => s.topics.flatMap((t) => t.lectures.map((l) => l.id)));

// the Planner's links, and the saved progress it asks the browser for
let asked = [];
const window = {};
vm.runInNewContext(text('planner-links.js'), { window, localStorage: { getItem: (k) => { asked.push(k); return null; } } });
const LINKS = window.FRESH_PLANNER_LINKS;
const pages = (sid) => Object.values(LINKS[sid].topics).flat();
const hashes = (sid) => uniq(pages(sid).flatMap((p) => [p.notes, p.quiz, p.cards, p.video]).filter(Boolean).map((u) => u.split('#')[1] || ''));
const linked = (sid, re) => uniq(hashes(sid).flatMap((h) => find(h, re)));

/* One entry per Planner subject.
     on       the lessons on the site, read from the site's own list
     linked   the lessons the Planner links to, written the same way
     spare    lessons that are on the site but left out of the Planner on purpose
     src      where the site's code is (for the saved progress)
     saves    how to tell that the site's code saves a key it puts together from pieces
     some     the site has no single list: only check that what the Planner links to is there */
const EL = 'subjects/elements/js/el-curriculum.js', CS = 'subjects/igcse-cs', MA = 'subjects/mandarin/data/tree.json';
const chinese = { src: ['subjects/mandarin'], on: () => lectures(MA), linked: () => uniq(['mandarin', 'chinese2', 'chinese1'].flatMap((s) => pages(s).flatMap((p) => p.ids || []))) };
const SITES = {
  maths: { src: ['subjects/elements'], on: () => find(text(EL), /'(ig-[\w-]+)'/g), linked: () => linked('maths', /^t\/([\w-]+)/g) },
  addmaths: { src: ['subjects/elements'], on: () => find(text(EL), /'(am-[\w-]+)'/g), linked: () => linked('addmaths', /^t\/([\w-]+)/g) },
  biology: { src: ['subjects/biology'], on: () => find(text('subjects/biology/src/content.js'), /"id":"(t\d\d)","n"/g), linked: () => linked('biology', /^(t\d\d)$/g) },
  chemistry: { src: ['subjects/chemistry'], on: () => lectures('subjects/chemistry/data/tree.json', 'igcse'), linked: () => uniq(pages('chemistry').flatMap((p) => p.lecs.map((id) => `ci-${id}`))) },
  physics: { src: ['subjects/physics'], on: () => find(text('subjects/physics/js/tw-cambridge.js'), /\['(gcse-[\w-]+)', '\d/g), linked: () => uniq(pages('physics').map((p) => p.id)) },
  cs: { src: [CS], on: () => uniq(['content-p1.js', 'content-p2.js'].flatMap((f) => find(text(`${CS}/${f}`), /["']?\bid["']?: ?["'](\d+\.\d+[a-z]?)["']/g))),
    // a link to the whole topic ("practice/all") covers all its sections
    linked: (on) => { const all = linked('cs', /^\/topic\/(\d+)\/practice\/all$/g); return uniq([...linked('cs', /\/(\d+\.\d+[a-z]?)$/g), ...on.filter((id) => all.includes(id.split('.')[0]))]); } },
  dt: { src: ['subjects/design-and-technology'], on: () => uniq(files('subjects/design-and-technology/site/content').flatMap((f) => find(text(f), /"id": ?"((?:des|mat|mak)-[a-z-]+)"/g))), linked: () => linked('dt', /^((?:des|mat|mak)-[a-z-]+)$/g) },
  geography: { src: ['subjects/geography/js'], on: () => find(text('subjects/geography/data/index.js'), /\{ ref: '(\d+\.\d+)', title/g), linked: () => linked('geography', /^s(\d+-\d+)$/g).map((x) => x.replace('-', '.')) },
  business: { src: ['subjects/business/learn'], on: () => Object.values(json('subjects/business/data/lessons.json')).flatMap((s) => s.lessons.map((l) => l.id)), linked: () => linked('business', /^l(\d-\d)$/g).map((x) => x.replace('-', '.')) },
  sociology: { src: ['subjects/sociology'], on: () => json('subjects/sociology/data/tree.json').stages.find((s) => s.id === 'igcse').topics.map((t) => `igcse-t${t.n}`), linked: () => linked('sociology', /^(igcse-t\d+)$/g) },
  pe: { src: ['subjects/physical-education'], on: () => Object.keys(json('subjects/physical-education/data/index.json').topics), linked: () => linked('pe', /^\/t\/([\w-]+)/g) },
  coordsci: { src: ['subjects/coordinated-science'], on: () => uniq(files('subjects/coordinated-science').filter((f) => /\/content[^/]*\.js$/.test(f)).flatMap((f) => find(text(f), /\bid: ?'([BCP]\d+)'/g))), linked: () => linked('coordsci', /^\/topic\/([BCP]\d+)\//g) },
  music: { src: ['subjects/music'], on: () => find(text('subjects/music/lessons.js'), /\bchapter\('([\w-]+)'/g), linked: () => linked('music', /^quiz\.([\w-]+)$/g) },
  drama: { src: ['subjects/drama/js'], on: () => uniq(json('subjects/drama/data/tree.json').stages.flatMap((s) => s.topics.flatMap((t) => t.lectures.map((l) => l.id)))), linked: () => linked('drama', /^([a-z]\d-\d)$/g) },
  ...Object.fromEntries(['french', 'spanish', 'malay', 'esl', 'art', 'photography'].map((s) => [s, { src: ['subjects/course-kit', `subjects/${s}/site.mjs`], on: () => uniq(json(`subjects/${s}/data/tree.json`).stages.flatMap((x) => x.topics.flatMap((p) => p.lectures.map((l) => l.id)))), linked: () => linked(s, /^([a-z]\d-\d+)$/g),
    saves: (k, code) => code.includes("NS + '.q'") && code.includes(`ns: '${k.replace(/\.q$/, '')}'`) }])),
  mandarin: chinese, chinese2: chinese, chinese1: chinese,   // one site, three courses
  economics: { src: ['subjects/economics'], some: true, on: () => find(text('subjects/economics/catalog.js'), /"id":(\d{4}),"title"/g), linked: () => linked('economics', /^l(\d{4})/g) },
  history: { src: ['subjects/history.js', 'subjects/history-content.js'], some: true, on: () => find(text('subjects/history.js'), /^ {2}'?([\w-]+)'?: \[/gm), linked: () => linked('history', /^history-quiz\/([\w-]+)/g) },
  english: { src: ['subjects/english-language.html', 'subjects/english'], some: true, on: () => find(files('subjects/english').map(text).join('\n') + text('subjects/english-language.html'), /["']([a-z][\w-]*)["']/g),
    linked: () => uniq([...pages('english').map((p) => p.task).filter(Boolean), ...pages('english').flatMap((p) => find(p.notes, /skill=([\w-]+)/g)), ...hashes('english').map((h) => h.replace(/^l\//, ''))]) },
  literature: { src: ['english-study-desk'], some: true, on: () => find(files('english-study-desk').map(text).join('\n'), /["']?\b([a-z][\w-]*)\b["']?(?=["':,])/g), linked: () => linked('literature', /\/([\w-]+)$/g) },
};
const name = { mandarin: 'the Xinyu site', chinese2: 'the Xinyu site', chinese1: 'the Xinyu site' };

test('every Planner subject with links is checked here', () => {
  assert.deepEqual(Object.keys(LINKS).filter((s) => !SITES[s]), [], 'a new subject in planner-links.js needs an entry in SITES (tests/planner-sites.test.mjs)');
});

for (const [sid, S] of Object.entries(SITES)) {
  test(`${sid}: the Planner and the site have the same lessons`, () => {
    const on = S.on(), got = S.linked(on), where = name[sid] || `the ${sid} site`;
    assert.ok(on.length && got.length, `${where}: its lesson list was not found. If the site's files moved, update SITES in tests/planner-sites.test.mjs`);
    const gone = got.filter((id) => !on.includes(id));
    assert.deepEqual(gone, [], `the Planner links to lessons that are not on ${where} any more: ${gone.join(', ')}. Update planner-links.js`);
    if (S.some) return;
    const fresh = on.filter((id) => !got.includes(id) && !(S.spare || []).includes(id));
    assert.deepEqual(fresh, [], `${where} has lessons the Planner does not link to: ${fresh.join(', ')}. Add them to planner-links.js (and a new topic at the END of its list in revision-data.js, if no topic fits)`);
  });

  test(`${sid}: the site still saves the progress the Planner reads`, () => {
    asked = [];
    const L = LINKS[sid];
    for (const ps of Object.values(L.topics)) {
      if (L.count) L.count(ps, 0);
      for (const p of ps) for (const set of [p.nset, p.qset, p.cset]) if (set) asked.push(set[0]);
    }
    const code = S.src.flatMap((f) => (/\.\w+$/.test(f) ? [f] : files(f))).map(text).join('\n');
    // some sites write the key in two pieces: 'fresh:pe:aqa:' + 'quiz'
    const saved = (k) => S.saves ? S.saves(k, code) : code.includes(k) || /^.+:/.test(k) && [...k.matchAll(/:/g)].some((m) => { const a = k.slice(0, m.index + 1), b = k.slice(m.index + 1).split(':')[0]; return code.includes(`'${a}'`) && (!b || new RegExp(`['"\`]${b}\\b`).test(code)); });
    const lost = uniq(asked).filter((k) => !saved(k));
    assert.deepEqual(lost, [], `the Planner reads ${lost.join(', ')} to tick sessions, but the site does not save it any more. Update count in planner-links.js`);
  });
}

// a Design & Technology session ticks when every one of these questions is answered, so a missing one would leave it unticked for good
test('dt: the questions the Planner waits for are still on the site', () => {
  const code = files('subjects/design-and-technology/site/content').map(text).join('\n');
  const gone = uniq(pages('dt').flatMap((p) => p.ids)).filter((id) => !code.includes(`"${id}"`));
  assert.deepEqual(gone, [], `questions that are not on the dt site any more: ${gone.join(', ')}. Update DTQ in planner-links.js`);
});
