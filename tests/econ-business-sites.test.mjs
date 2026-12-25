import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = f => readFileSync(path.join(root, f), 'utf8');
const json = f => JSON.parse(read(f));

// MP3s live in the fresh-media repo at the same paths. Checked when it is cloned next to this one (or FRESH_MEDIA points at it).
const media = process.env.FRESH_MEDIA || path.join(root, '..', 'fresh-media');
const hasMp3 = f => !existsSync(media) || existsSync(path.join(media, f));

// every local script and stylesheet a page asks for must exist
function assetsExist(page) {
  const html = read(page), dir = path.dirname(path.join(root, page));
  const refs = [...html.matchAll(/(?:src|href)="([^"#?]+)(?:\?[^"]*)?"/g)].map(m => m[1]).filter(u => !/^(https?:|mailto:|data:)/.test(u) && /\.(js|css|svg)$/.test(u));
  assert.ok(refs.length > 5, `${page} references its assets`);
  for (const r of refs) assert.ok(existsSync(path.join(dir, r)), `${page}: ${r} exists`);
}

test('the Economics and Business study pages load only files that exist', () => {
  assetsExist('subjects/economics/index.html');
  assetsExist('subjects/business/learn/index.html');
});

test('every voiced Economics film has one clip per scene', () => {
  const src = read('subjects/economics/site/films.js');
  const voiced = vm.runInNewContext('(' + /const VOICED = (\{.*?\}), VOICE_V/s.exec(src)[1] + ')');
  assert.deepEqual(Object.keys(voiced).sort(), ['inflation', 'price', 'problem', 'trade']);
  for (const [name, v] of Object.entries(voiced)) {
    v.d.forEach((sec, i) => {
      assert.ok(sec > 2 && sec < 20, `${name} clip ${i + 1} has a sensible length`);
      assert.ok(hasMp3(`subjects/economics/audio/${name}/${i + 1}.${v.ext}`), `${name} clip ${i + 1} exists`);
    });
  }
});

test('every Business lesson finds its sheets, terms, videos and questions', () => {
  // Since the move to 0264 labels (December 2026) every record carries its 0264 code, and a lesson owns the records
  // whose code is one of its syllabusCodes, or else the longest of its codes that is a parent of it (codeOwner in app.js).
  const src = read('subjects/business/learn/site/app.js');
  assert.match(src, /const codeOwner = code =>/, 'app.js decides ownership with codeOwner');
  assert.match(src, /L\.mcqCodes = l\.syllabusCodes;/, 'a lesson’s questions are those with its own codes');
  const lessons = Object.values(json('subjects/business/data/lessons.json')).flatMap(s => s.lessons);
  const owner = code => {
    const s = String(code || ''), exact = lessons.find(l => l.syllabusCodes.includes(s));
    if (exact) return exact.id;
    let best = null;
    for (const l of lessons) for (const c of l.syllabusCodes) if (s.startsWith(c + '.') && (!best || c.length > best.c.length)) best = { id: l.id, c };
    return best && best.id;
  };
  const videos = [...json('subjects/business/data/videos_manifest.json').videos, ...json('subjects/business/data/syllabus_videos.json').videos];
  const sheets = json('subjects/business/data/one-page-sheets.json').flatMap(s => s.blocks.map(b => b.code));
  const glossary = json('subjects/business/data/glossary.json'), GL = new Map();
  glossary.forEach(g => { const k = g.term.toLowerCase(); GL.set(k, g); GL.set(k.replace(/\s*\(.*\)$/, ''), g); });
  const findTerm = t => { const k = t.toLowerCase(); return GL.get(k) || GL.get(k.replace(/s$/, '')) || GL.get(k.replace(/ies$/, 'y')) || GL.get(k + 's') || null; };
  assert.equal(lessons.length, 24);
  for (const c of sheets) assert.ok(owner(c), `sheet ${c} belongs to a lesson`);
  for (const v of videos) assert.ok(owner(v.chapter_code), `video ${v.video_id} (${v.chapter_code}) belongs to a lesson`);
  for (const l of lessons) {
    const sec = l.id.split('.')[0], bank = json(`subjects/business/data/mcq-section${sec}.json`);
    // 6.3 (Business and the environment) has the fewest: old 6.2's items were not split (see a40d4dbb)
    assert.ok(bank.filter(q => q.options && q.correctOption && l.syllabusCodes.includes(String(q.chapter).split(' ')[0])).length >= 150, `${l.id} has its multiple-choice questions`);
    assert.ok(sheets.some(c => owner(c) === l.id), `${l.id} has a one-page sheet`);
    assert.ok(videos.some(v => owner(v.chapter_code) === l.id && String(v.unit_number || String(v.video_id).replace(/^VID_U(\d).*/, '$1')) === sec), `${l.id} has a video`);
    const own = glossary.filter(g => owner(String(g.syllabusRef || '').split(' ')[0]) === l.id);
    const linked = l.concepts.flatMap(c => [...String(c.text).matchAll(/\[\[(.+?)\]\]/g)].map(m => findTerm(m[1]))).filter(Boolean);
    assert.ok(own.length + linked.length, `${l.id} has glossary terms`);
    assert.ok(l.practice && Number.isInteger(l.practice.correctIndex), `${l.id} has its practice question`);
  }
});

test('Business live models point at real lessons', () => {
  const src = read('subjects/business/learn/site/models.js');
  const MAP = vm.runInNewContext('(' + /const MAP = (\{.*?\});/.exec(src)[1] + ')');
  const ids = new Set(Object.values(json('subjects/business/data/lessons.json')).flatMap(s => s.lessons.map(l => 'l' + l.id.replace('.', '-'))));
  for (const [lid, models] of Object.entries(MAP)) {
    assert.ok(ids.has(lid), `${lid} is a lesson`);
    for (const m of models) assert.match(src, new RegExp(`M\\.${m} = function`), `${m} is defined`);
  }
});

test('Fresh links open the new study sites, and the local AI marker is untouched', () => {
  const home = read('index.html');
  assert.match(home, /href="subjects\/economics\/index\.html#enter"/);
  assert.match(home, /href="subjects\/business\/learn\/index\.html#enter"/);
  const subjects = json('subjects.json');
  for (const id of ['economics', 'business-studies']) assert.ok(subjects.find(s => s[0] === id).at(-1).url, `${id} has a study-site link`);
  assert.match(read('subjects/business/Business.html'), /href="learn\/index\.html#business"/);
  // the old Economics page is now only a link into the rebuilt site, with a redirect for old bookmarks
  assert.match(read('subjects/economics.html'), /href="economics\/index\.html#(?:start|enter|economics)"/);
  // the new pages link to the marker, they do not reimplement or load it
  for (const f of ['subjects/business/learn/site/app.js', 'subjects/economics/site/app.js']) assert.doesNotMatch(read(f), /autoMark|ai-marker\.js|local-marker|trained-marker/);
});

test('Practice runs the workspaces’ own markers, loaded from their original files', () => {
  const biz = read('subjects/business/learn/site/practice.js'), econ = read('subjects/economics/site/practice.js');
  assert.match(biz, /'\.\.\/js\/views\/ai-marker\.js/, 'Business loads the workspace marker');
  // the marker files are owned by the Economics workspace: Practice loads them as they are, whatever their version
  assert.match(econ, /'economics-written-marker\.mjs\?v=[\w-]+'/, 'Economics loads the workspace marker');
  assert.match(econ, /'marking-model-cache\.js\?v=\d+'/, 'Economics checks the shared model cache');
  assert.ok(existsSync(path.join(root, 'subjects/economics/economics-written-marker.mjs')) && existsSync(path.join(root, 'subjects/economics/marking-model-cache.js')), 'the marker files stay in the workspace');
  for (const page of ['subjects/business/learn/index.html', 'subjects/economics/index.html']) {
    const html = read(page);
    // Practice is a main entry in the top bar, not tucked away in a menu
    const bar = html.replace(/<details[\s\S]*?<\/details>/g, '');
    assert.match(bar, /<a class="tool[^"]*" href="#practice"/, `${page}: Practice is a main tab`);
    assert.match(html, /cdn\.jsdelivr\.net/, `${page}: the page allows the model runtime`);
  }
});

test('every lesson-practice case is an unchanged copy of a Paper 1 case, from the bank or written for Fresh', () => {
  const picks = json('subjects/business/learn/data/lesson-practice.json');
  const bank = new Map([...json('subjects/business/data/paper1.json'), ...json('subjects/business/data/new-cases-p1.json').cases].map(s => [s.scenario_id, s]));
  assert.equal(Object.keys(picks).length, 24);
  for (const [id, sets] of Object.entries(picks)) {
    assert.ok(sets.length >= 3, `${id} has cases`);
    for (const s of sets) {
      assert.deepEqual(s, bank.get(s.scenario_id), `${id}: ${s.scenario_id} matches the bank`);
      assert.ok(s.unit.startsWith('Unit ' + id.split('.')[0] + ':'), `${id}: ${s.scenario_id} is from the right section`);
    }
  }
});

test('the old workspaces only open inside the new sites', () => {
  for (const [page, site] of [['subjects/business/Business.html', 'business'], ['subjects/business/index.html', 'business'], ['subjects/business/legacy.html', 'business']]) {
    const html = read(page), head = html.slice(html.indexOf('<head'), html.indexOf('<head') + 200);
    assert.ok(head.includes('fresh-embed.js?v=') && head.includes(`data-site="${site}"`), `${page} loads the embed guard first`);
  }
  const guard = read('subjects/fresh-embed.js');
  assert.match(guard, /location\)?\.replace\(target\(\)\)/, 'opened directly, an old page goes to the new site');
  // the old Economics pages are now redirect pages: they never show the old workspace, only send you into the site
  for (const [page, hash] of [['subjects/economics.html', 'start'], ['subjects/economics-games.html', 'tool/games']]) {
    const html = read(page);
    assert.match(html, /<script src="economics\/site\/routes\.js\?v=[^"]+"><\/script>\s*<script src="economics\/site\/redirect\.js\?v=[^"]+"/, `${page} redirects with the site's own routes`);
    assert.ok(html.includes(`href="economics/index.html#${hash}"`), `${page} links into the new site`);
    assert.doesNotMatch(html, /<link rel="stylesheet"|<iframe|fresh-embed\.js|study\.js|style\.css/, `${page} has none of the old workspace`);
  }
  const redirect = read('subjects/economics/site/redirect.js');
  assert.match(redirect, /new URL\('index\.html'/, 'the redirect goes to the rebuilt site');
  assert.match(redirect, /EcBizRoutes\.canonical\(/, 'old routes are mapped to the current ones');
  assert.match(redirect, /location\.replace\(/, 'the old page is replaced, so Back does not return to it');
  for (const f of ['subjects/economics/site/app.js', 'subjects/business/learn/site/app.js']) {
    const src = read(f);
    assert.doesNotMatch(src, /\$\{APP\}|APP \+ '/, `${f} has no links out to the old workspace`);
    assert.match(src, /function vTool\(/, `${f} shows old tools inside the site`);
  }
});

test('flashcards use the Fresh Biology spacing rules', async () => {
  const src = read('subjects/fresh-cards.js'), bio = read('subjects/biology/src/state.js');
  const ctx = { window: {}, localStorage: { getItem: () => null, setItem() {} } }; ctx.window = ctx; vm.createContext(ctx); vm.runInContext(src, ctx);
  const ours = ctx.FreshCards.schedule;
  const { schedule: theirs } = await import(new URL('../subjects/biology/src/state.js', import.meta.url));
  let a, b; const now = 1e12;
  for (const r of ['Good', 'Easy', 'Hard', 'Again', 'Good', 'Easy']) { a = ours(a, r, now); b = theirs(b, r, now); assert.equal(a.days, b.days, r); assert.equal(a.due, b.due, r); }
  assert.ok(bio.includes('export function schedule'));
  for (const f of ['subjects/economics/index.html', 'subjects/business/learn/index.html']) assert.match(read(f), /fresh-cards\.js\?v=\d+/, `${f} loads the flashcards`);
});

test('the new Biology site reads Biology content and replaces the old page', async () => {
  assetsExist('subjects/biology/index.html');
  const app = read('subjects/biology/site/app.js');
  for (const m of ["'../src/content.js'", "'../src/state.js'", "'../src/curriculum/lesson-visuals.js'"]) assert.ok(app.includes(m), `imports ${m}`);
  const { topics, lessons } = await import(new URL('../subjects/biology/src/content.js', import.meta.url));
  const OFFICIAL = vm.runInNewContext('(' + /const OFFICIAL = (\[.*?\]);/s.exec(app)[1] + ')');
  assert.equal(OFFICIAL.length, topics.length, 'one official Cambridge 0610 name for each of the 21 topics');
  assert.equal(OFFICIAL[0], 'Characteristics and classification of living organisms');
  assert.equal(OFFICIAL[20], 'Biotechnology and genetic modification');
  assert.ok(lessons.length > 150);
  const old = read('subjects/biology.html');
  assert.ok(old.slice(old.indexOf('<head'), old.indexOf('<head') + 200).includes('data-site="biology"'), 'the old page loads the guard first');
  assert.match(read('index.html'), /href="subjects\/biology\/index\.html#enter"/);
  assert.match(read('subjects/biology/integration.js'), /localNavigation:!framed/);
});

test('the extra Biology notes, questions and films pass the format checks', async () => {
  const { execFileSync } = await import('node:child_process');
  const out = execFileSync(process.execPath, [path.join(root, 'scripts/check-biology-extra.mjs')], { encoding: 'utf8' });
  assert.match(out, /No problems\./);
  assert.doesNotMatch(out, /not written yet/);
});

test('the Biology syllabus audit, tables, diagrams, key words and lesson films pass their checks', async () => {
  const { execFileSync } = await import('node:child_process');
  const out = execFileSync(process.execPath, [path.join(root, 'scripts/check-biology-extra2.mjs')], { encoding: 'utf8' });
  assert.match(out, /No problems\./);
  assert.doesNotMatch(out, /not written yet/);
  const syl = JSON.parse(read('subjects/biology/site/extra/syllabus.json'));
  assert.ok(syl.objectives.length > 380, 'the syllabus objectives are all there');
});

test('Biology opens with its own entrance film, which can be skipped and respects reduced motion', () => {
  const html = read('subjects/biology/index.html');
  assert.match(html, /<div id="intro"/);
  assert.match(html, /prefers-reduced-motion/);
  assert.match(html, /site\/intro\.js/);
  const js = read('subjects/biology/site/intro.js');
  assert.match(js, /fresh-science-ready/);
  assert.match(js, /finish\(true\), \d{4,5}\)/, 'a slow device never leaves the film in the way');
  assert.match(js, /pointerdown/); assert.match(js, /keydown/);
});

test('every Biology subtopic has quick revision notes that cover its objectives', async () => {
  const { execFileSync } = await import('node:child_process');
  const out = execFileSync(process.execPath, [path.join(root, 'scripts/check-biology-quick.mjs')], { encoding: 'utf8' });
  assert.match(out, /No problems\./);
  assert.doesNotMatch(out, /not written yet/);
  assert.match(read('subjects/biology/site/app.js'), /id="quick"/);
});

test('EcBiz Business builds every tool and video itself: nothing from the old workspace is framed or linked', () => {
  const files = ['subjects/business/learn/index.html', 'subjects/business/learn/site/app.js', 'subjects/business/learn/site/practice.js'];
  for (const f of files) {
    const s = read(f);
    assert.doesNotMatch(s, /<iframe/i, `${f} has no iframe`);
    assert.doesNotMatch(s, /Business\.html|video\.html|legacy\.html|#tool\/open=/, `${f} does not point at the old workspace`);
  }
  const html = read('subjects/business/learn/index.html');
  assert.match(html, /site\/tools\.js/);
  assert.doesNotMatch(html, /site\/vplayer\.js/, 'index.html does not load the video player eagerly');
  const appJs = read('subjects/business/learn/site/app.js');
  assert.match(appJs, /site\/vplayer\.js/, 'app.js loads the video player');
  assert.match(appJs, /h\.startsWith\('video\/'\)\)\s*jobs\.push\(loadVPlayer\(\)/, 'app.js loads the video player for the video route');
  assert.match(read('subjects/business/learn/site/tools.js'), /window\.BizTools = /);
  assert.match(read('subjects/business/learn/site/vplayer.js'), /window\.BizVideo = /);
});

test('the Biology subtopic videos teach every objective of their subtopics', async () => {
  const { execFileSync } = await import('node:child_process');
  const out = execFileSync(process.execPath, [path.join(root, 'scripts/check-biology-films2.mjs')], { encoding: 'utf8' });
  assert.match(out, /No problems\./);
  const ix = JSON.parse(read('subjects/biology/site/films2/index.json'));
  for (const t of ix.topics) assert.ok(read(`subjects/biology/site/films2/${t}.json`).length > 1000, `${t} is listed and present`);
});
