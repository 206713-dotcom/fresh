// Freshly, the Fresh site helper (freshly/): the knowledge index, its links, the answer engine, the gis-points.js hook
// and the safety rules. Run: node --test tests/freshly.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash, randomBytes } from 'node:crypto';
import path from 'node:path';
import vm from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = f => readFileSync(path.join(root, f), 'utf8');
const IX = JSON.parse(read('freshly/index.json'));

// the answer engine, loaded the way tests load it: freshly.js hands it over when there is no page
let api = null;
vm.runInContext(read('freshly/freshly.js'), vm.createContext({ __freshlyTest: x => { api = x; } }));
const brain = api.createBrain(JSON.parse(read('freshly/index.json')));

test('the index builds from the repo and matches freshly/index.json', () => {
  const r = spawnSync(process.execPath, ['scripts/build-freshly-index.mjs', '--check'], { cwd: root, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  const hash = /hash ([0-9a-f]{12})/.exec(r.stdout);
  assert.ok(hash, r.stdout);
  assert.equal(hash[1], IX.hash, 'freshly/index.json is stale: run node scripts/build-freshly-index.mjs');
});

test('the index is compact and covers every subject', () => {
  assert.ok(statSync(path.join(root, 'freshly/index.json')).size < 1.5e6, 'index.json must stay under 1.5 MB');
  assert.equal(IX.subjects.length, (read('index.html').match(/<li class="card /g) || []).length, 'one entry per subject card on the homepage');
  for (const id of ['biology', 'chemistry', 'economics', 'business', 'sociology', 'design-and-technology']) {
    const i = IX.subjects.findIndex(s => s.id === id);
    assert.ok(IX.features.filter(f => f.s === id).length >= 8, id + ' has its features');
    assert.ok(IX.items.filter(x => x[1] === i && x[0] === 'L').length >= 15, id + ' has searchable lessons');
    assert.ok(IX.items.filter(x => x[1] === i && x[0] === 'T').length >= 50, id + ' has searchable key terms');
  }
  for (const f of ['points', 'saving', 'ai', 'tier', 'privacy']) assert.ok(IX.faqs.some(x => x.id === f), 'FAQ ' + f);
});

/* ---------- every link resolves to a real file and a real route ---------- */
const allLinks = () => {
  const out = new Set();
  IX.subjects.forEach(s => out.add(s.url));
  IX.features.forEach(f => out.add(f.url));
  IX.pages.forEach(p => out.add(p.url));
  IX.faqs.forEach(f => (f.links || []).forEach(l => out.add(l[1])));
  IX.items.forEach(x => out.add(x[4]));
  return [...out];
};
const filesUnder = (dir, exts) => {
  const out = [];
  const walk = d => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) { if (!/node_modules|audio|fonts|videos|films2/.test(e.name)) walk(p); } else if (exts.test(e.name) && statSync(p).size < 3e6) out.push(p); } };
  walk(path.join(root, dir)); return out;
};
// each site's own code and content: a route is real when its router or content names it
const SITES = {
  'subjects/biology/index.html': ['subjects/biology/src', 'subjects/biology/site'],
  'subjects/chemistry/index.html': ['subjects/chemistry/js', 'subjects/chemistry/data'],
  'subjects/economics/index.html': ['subjects/economics/site'],
  'subjects/business/learn/index.html': ['subjects/business/learn/site'],
  'subjects/sociology/index.html': ['subjects/sociology/js', 'subjects/sociology/data'],
  'subjects/design-and-technology/index.html': ['subjects/design-and-technology/site'],
  'subjects/physics/index.html': ['subjects/physics/js'],
};
const siteText = {};
const textOf = page => siteText[page] ??= [read(page), ...SITES[page].flatMap(d => filesUnder(d, /\.(js|json)$/)).map(f => readFileSync(f, 'utf8'))].join('\n');
const econCatalog = read('subjects/economics/catalog.js'), bizLessons = JSON.parse(read('subjects/business/data/lessons.json'));
const stageTree = p => JSON.parse(read(p)).stages;
function routeOk(page, hash) {
  if (!SITES[page]) return true;   // pages without hash routing
  const src = textOf(page), first = hash.split('/')[0];
  if (page.includes('economics')) {
    if (/^l\d+$/.test(hash)) return econCatalog.includes(`"id":${hash.slice(1)},`);
    if (/^c\d$/.test(hash)) return +hash.slice(1) <= (econCatalog.match(/"groups":/g) || []).length;
  }
  if (page.includes('business')) {
    if (/^l\d-\d$/.test(hash)) return Object.values(bizLessons).some(s => s.lessons.some(l => 'l' + l.id.replace('.', '-') === hash));
    if (/^s\d$/.test(hash)) return Object.values(bizLessons).some(s => 's' + s.code === hash);
  }
  if (page.includes('chemistry') || page.includes('sociology')) {
    const m = /^([a-z0-9-]+)-t(\d+)$/.exec(hash);
    if (m) return stageTree(page.replace('index.html', 'data/tree.json')).some(s => s.hash === m[1] && s.topics.some(t => String(t.n) === m[2]));
    if (first === 'dictionary') { const [, stage] = hash.split('/'); return src.includes("'dictionary'") || src.includes('#dictionary') ? stageTree('subjects/chemistry/data/tree.json').some(s => s.id === stage) || !stage : false; }
  }
  return [`'${first}'`, `"${first}"`, `#${first}`, `'${first}/`, `"${hash}"`, `'${hash}'`, `id: '${hash.split('/').pop()}'`, `"id":"${hash}"`].some(t => src.includes(t));
}
test('every link in the index points to a real file and a real route', () => {
  const bad = [];
  for (const url of allLinks()) {
    assert.ok(!/^[a-z]+:|^\/\//i.test(url), 'links are relative to the site root: ' + url);
    const [p, hash] = url.split('#');
    const file = p.endsWith('/') ? p + 'index.html' : p;
    if (!existsSync(path.join(root, file))) { bad.push('no file: ' + url); continue; }
    if (hash !== undefined && hash !== '' && !routeOk(file, decodeURIComponent(hash))) bad.push('no route: ' + url);
  }
  assert.deepEqual(bad.slice(0, 20), [], `${bad.length} broken links`);
});

/* ---------- the answer engine ---------- */
const HOME = { path: 'index.html', hash: '' };
const at = (p, hash = '') => ({ path: p, hash });
const BIO = at('subjects/biology/index.html', 'flashcards'), DT = at('subjects/design-and-technology/index.html', 'learn');
const CASES = [
  ['where are the flashcards in biology', HOME, 'feature', /biology\/index\.html#flashcards$/],
  ['how do I get GIS points', HOME, 'faq', /points\.html#ways-to-earn/],
  ['is there a mock exam for DT', HOME, 'feature', /design-and-technology\/index\.html#practise\/mock$/],
  ['what does Business have', HOME, 'subject', /business\/learn\/index\.html/],
  ['find osmosis', HOME, 'search', /biology\/index\.html#/],
  ['what is osmosis', BIO, 'search', /biology/],
  ['where are the flashcards?', BIO, 'feature', /biology\/index\.html#flashcards$/],
  ["what's on this page?", BIO, 'here', /biology/],
  ['is my progress saved', HOME, 'faq', /privacy\.html/],
  ['how do I switch to extended?', BIO, 'faq', /biology\/index\.html#settings/],
  ['where do I change the exam year in DT', HOME, 'faq', /design-and-technology/],
  ['what subjects are there', HOME, 'faq', /business\/learn/],
  ['is there a mock exam for sociology', HOME, 'missing', /sociology/],
  ['flashcrads in chemestry', HOME, 'feature', /chemistry\/index\.html#flashcards$/],
  ['how does the local AI marking work', HOME, 'faq', /economics\/index\.html#practice/],
  ['where is the periodic table', HOME, 'feature', /chemistry\/index\.html#periodic-table$/],
  ['find interpretivism', HOME, 'search', /sociology/],
  ['find tannic acid', DT, 'search', /design-and-technology/],
  ['what is break even', HOME, 'search', /business\/learn/],
  ['where are past papers for economics', HOME, 'feature', /economics\/index\.html#tool\/revision-papers$/],
  ['videos in biology', HOME, 'feature', /biology\/index\.html#films$/],
  ['where are key studies', HOME, 'feature', /sociology\/index\.html#studies$/],
  ['is there a lab in chemistry', HOME, 'feature', /chemistry\/lab\/index\.html/],
  ['can I use it offline', HOME, 'faq', /privacy/],
  ['how do I reset my progress', HOME, 'faq', /settings|privacy/],
  ['who made fresh', HOME, 'faq', /contacts\.html/],
  ['Durkheim suicide', HOME, 'search', /sociology/],
  ['what is the capital of france', HOME, 'fallback', /.*/],
];
for (const [q, ctx, kind, link] of CASES) {
  test(`Freshly answers "${q}"`, () => {
    const a = brain.answer(q, ctx);
    assert.equal(a.kind, kind, `${q}: ${a.text}`);
    assert.ok(a.text.length > 20 && a.text.length < 1400, 'a short answer');
    assert.ok(a.links.some(([, u]) => link.test(u)), `${q}: links ${JSON.stringify(a.links)}`);
    for (const [, u] of a.links) assert.ok(brain.allowed(u), 'only index links: ' + u);
  });
}
test('follow-ups reuse the last question', () => {
  const first = brain.answer('is there a mock exam for sociology', { ...HOME, prev: null });
  const next = brain.answer('and chemistry?', { ...HOME, prev: first.follow });
  assert.match(next.text, /Chemistry/);
  assert.ok(next.links.some(([, u]) => /chemistry/.test(u)));
});
test('"on this page" knows the page', () => {
  assert.match(brain.answer('what is on this page', at('subjects/design-and-technology/index.html', 'practise/mock')).text, /Mock exams/);
  assert.match(brain.answer('where am I', at('subjects/biology/index.html', 'lesson-osmosis')).text, /osmosis/i);
  assert.match(brain.answer('what is on this page', HOME).text, /homepage/);
  assert.equal(brain.where(at('subjects/pyquest/')).s.id, 'python');
  assert.equal(brain.where(at('subjects/igcse-cs/')).s.id, 'computer-science');
});
test('answers are quick', () => {
  const t = performance.now();
  for (const [q, ctx] of CASES) brain.answer(q, ctx);
  assert.ok((performance.now() - t) / CASES.length < 40, 'under 40 ms per answer');
});

/* ---------- where it runs ---------- */
test('gis-points.js adds Freshly, relative to its own address and never inside frames', () => {
  const gp = read('gis-points.js');
  assert.match(gp, /helper\.src = new URL\("freshly\/freshly\.js\?v=\d+", home\)\.href/);
  assert.match(gp, /const home = new URL\("\.\/", script\.src\)/);
  assert.match(gp, /window\.top === window && !document\.getElementById\("freshly-boot"\)/);
  // and the pages that load gis-points.js still do
  const pages = ['index.html', 'points.html', 'subjects/biology/index.html', 'subjects/chemistry/index.html', 'subjects/economics/index.html', 'subjects/business/learn/index.html', 'subjects/sociology/index.html', 'subjects/design-and-technology/index.html'];
  for (const p of pages) assert.match(read(p), /gis-points\.js/, p);
});

/* ---------- instant mode never touches the network ---------- */
test('instant mode only fetches its own index from this site', () => {
  const src = read('freshly/freshly.js');
  assert.doesNotMatch(src, /https?:\/\//, 'no external addresses in freshly.js');
  const fetches = src.match(/\bfetch\(/g) || [];
  assert.equal(fetches.length, 1, 'one fetch: the index');
  assert.match(src, /new URL\('index\.json\?v=' \+ VERSION, BASE\)/);
  assert.doesNotMatch(src, /XMLHttpRequest|sendBeacon|WebSocket|EventSource|importScripts|import\(/);
  // the engine frame is created only by the AI code, never at start-up
  const frameAt = src.indexOf("h('iframe'"), ensureAt = src.indexOf('function ensure()');
  assert.ok(frameAt > ensureAt && frameAt - ensureAt < 600, 'the iframe is made inside AI.ensure()');
  assert.doesNotMatch(src.slice(src.indexOf('function mount()'), src.indexOf('/* ---------- placement')), /ensure\(|AI\.warm|AI\.open/, 'mounting Freshly does not start the AI');
});

/* ---------- safety ---------- */
test('Freshly escapes everything and checks every message', () => {
  const src = read('freshly/freshly.js'), eng = read('freshly/engine.js');
  for (const s of [src, eng]) assert.doesNotMatch(s, /\beval\(|new Function|document\.write|insertAdjacentHTML|outerHTML\s*=/);
  // innerHTML only ever receives the built-in icon markup
  assert.equal((src.match(/innerHTML/g) || []).length, 1);
  assert.match(src, /s\.innerHTML = markup;/);
  for (const m of src.matchAll(/svg\(([^,)]+)/g)) assert.match(m[1].trim(), /^(MASCOT|ICON\.\w+|markup)$/, 'svg() only takes static icons');
  // links: only the index's own, and only on this origin
  assert.match(src, /if \(BRAIN && !BRAIN\.allowed\(url\)\) return null;/);
  assert.match(src, /u\.origin === location\.origin \? u\.href : null/);
  // postMessage: both sides check the sender and the origin, and post only to this origin
  assert.match(src, /e\.source !== frame\.contentWindow \|\| e\.origin !== location\.origin/);
  assert.match(src, /postMessage\(\{ freshly: 1, \.\.\.msg \}, location\.origin\)/);
  assert.match(eng, /e\.source !== window\.parent \|\| e\.origin !== ORIGIN/);
  assert.match(eng, /window\.parent\.postMessage\(\{ freshly: 1, \.\.\.msg \}, ORIGIN\)/);
});
test('the model reply is cleaned to plain text', () => {
  const src = read('freshly/freshly.js');
  assert.match(src, /https\?:\\\/\\\/\\S\+\|www\\\.\\S\+/, 'addresses are stripped from model text');
  assert.match(src, /textBlock\(out\.text\)/);
});

/* ---------- the engine ---------- */
test('the engine page has its own CSP for the runtime and the model download', () => {
  const html = read('freshly/engine.html');
  const csp = /Content-Security-Policy" content="([^"]+)"/.exec(html)[1];
  assert.match(csp, /default-src 'none'/);
  assert.match(csp, /script-src 'self' 'wasm-unsafe-eval' https:\/\/cdn\.jsdelivr\.net blob:/);
  assert.match(csp, /worker-src 'self' blob:/);
  for (const h of ['https://huggingface.co', 'https://*.hf.co', 'https://cdn.jsdelivr.net']) assert.ok(csp.includes(h), h);
  assert.doesNotMatch(csp, /(^|\s)'unsafe-eval'|unsafe-inline/, 'no eval and no inline script');
});
test('the engine pins the model and checks it with SHA-256', async () => {
  const eng = await import(pathToFileURL(path.join(root, 'freshly/engine.js')).href);
  assert.match(eng.MODEL.url, /^https:\/\/huggingface\.co\/[^/]+\/[^/]+\/resolve\/[0-9a-f]{40}\/[^/]+\.gguf$/, 'a pinned revision');
  assert.match(eng.MODEL.sha256, /^[0-9a-f]{64}$/);
  assert.ok(eng.MODEL.size > 2e8 && eng.MODEL.size < 5e8, 'a small model (200–500 MB)');
  for (const n of [0, 3, 55, 56, 64, 65, 4097, 100003]) {
    const data = randomBytes(n), s = new eng.Sha256();
    for (let i = 0; i < n; i += 997) s.update(data.subarray(i, i + 997));
    assert.equal(s.hex(), createHash('sha256').update(data).digest('hex'), 'SHA-256 of ' + n + ' bytes');
  }
});
test('no subject page CSP was loosened for Freshly', () => {
  // Freshly works inside each page's existing policy: script-src and connect-src 'self' are enough for instant mode
  // (Chemistry is left out: its own local tutor, js/local-tutor.js, widens its CSP for its own model download)
  for (const p of ['subjects/biology/index.html', 'subjects/sociology/index.html', 'subjects/design-and-technology/index.html']) {
    const csp = /Content-Security-Policy" content="([^"]+)"/.exec(read(p))[1];
    assert.doesNotMatch(csp, /huggingface|hf\.co/, p);
    assert.match(csp, /script-src 'self'/, p);
  }
});
