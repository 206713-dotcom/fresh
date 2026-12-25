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
  assert.equal(fetches.length, 1, 'one fetch, inside getOwn(): only Freshly’s own files');
  assert.match(src, /function getOwn\(path\) \{ const u = new URL\(path, BASE\); if \(u\.origin !== location\.origin\) return Promise\.reject/);
  for (const m of src.matchAll(/getOwn\('([^']+)'/g)) assert.match(m[1], /^(index\.json\?v=|packs\/)/, 'getOwn only fetches the index and the packs');
  assert.match(src, /new URL\('index\.json\?v=' \+ VERSION, BASE\)/);
  // the Chemistry pack's exact tools are a script from this same site, at a checked path
  assert.ok(src.includes(String.raw`/^subjects\/[a-z0-9-]+\/js\/[a-z0-9-]+\.js$/.test(path)`), 'the tools path is checked');
  assert.ok(src.includes("s.src = new URL(path + '?v=' + VERSION, ROOT).href"), 'and loaded from this site');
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
  assert.match(src, /if \(BRAIN && !BRAIN\.allowed\(url\) && !LIB\.allowed\(url\) && !TUTOR_OK\.has\(url\)\) return null;/);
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
  assert.match(src, /textBlock\(out\.text \+ keep\)/);
  // the model only ever links to the index's or the installed packs' own links
  assert.match(src, /\(BRAIN\.allowed\(u\) \|\| LIB\.allowed\(u\) \|\| TUTOR_OK\.has\(u\)\)/);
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
  assert.ok(eng.MODEL.url.includes('/' + eng.MODEL.revision + '/'), 'the revision is the one in the address');
  for (const n of [0, 3, 55, 56, 64, 65, 4097, 100003]) {
    const data = randomBytes(n), s = new eng.Sha256();
    for (let i = 0; i < n; i += 997) s.update(data.subarray(i, i + 997));
    assert.equal(s.hex(), createHash('sha256').update(data).digest('hex'), 'SHA-256 of ' + n + ' bytes');
  }
});
test('no subject page CSP was loosened for Freshly', () => {
  // Freshly works inside each page's existing policy: script-src and connect-src 'self' are enough for instant mode
  // (Chemistry is left out: its own local tutor, js/local-tutor.js, widens its CSP for its own model download;
  // Biology too: its own AI marker, own-ai/own-ai.js, downloads its model)
  for (const p of ['subjects/sociology/index.html', 'subjects/design-and-technology/index.html']) {
    const csp = /Content-Security-Policy" content="([^"]+)"/.exec(read(p))[1];
    assert.doesNotMatch(csp, /huggingface|hf\.co/, p);
    assert.match(csp, /script-src 'self'/, p);
  }
});

/* ---------- one model for the whole site ---------- */
test('Freshly uses the one shared Site AI model: Qwen3 0.6B, the same file and cache as Quilio Chemistry', async () => {
  const eng = await import(pathToFileURL(path.join(root, 'freshly/engine.js')).href);
  assert.equal(eng.MODEL.url, 'https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/resolve/' + eng.MODEL.revision + '/Qwen3-0.6B-Q4_K_M.gguf');
  assert.match(eng.MODEL.revision, /^[0-9a-f]{40}$/);
  assert.equal(eng.CACHE, 'fresh-ai-models-v1');
  assert.deepEqual(eng.LEGACY.map(l => l.cache), ['quilio-local-tutor-v3']);
  assert.ok(eng.LEGACY[0].urls.includes('https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/resolve/main/Qwen3-0.6B-Q4_K_M.gguf'), 'the old Tutor saved the unpinned address');
  assert.equal(eng.OLD_CACHE, 'freshly-model-v1', 'Freshly’s old model is only offered for removal');
  // the shared definition (subjects/chemistry/js/fresh-ai-model.js) must agree, once it exists
  const shared = path.join(root, 'subjects/chemistry/js/fresh-ai-model.js');
  if (existsSync(shared)) {
    const ctx = { window: {} }; vm.runInContext(readFileSync(shared, 'utf8'), vm.createContext(ctx));
    const M = ctx.window.FreshAIModel;
    assert.equal(M.url, eng.MODEL.url); assert.equal(M.sha256, eng.MODEL.sha256); assert.equal(M.size, eng.MODEL.size); assert.equal(M.cache, eng.CACHE);
    for (const c of M.legacyCaches) assert.ok(eng.LEGACY.some(l => l.cache === c), 'legacy cache ' + c);
  }
  // thinking off: the prompt ends with Qwen3's empty think block (its template for enable_thinking=false)
  assert.equal(eng.chatPrompt([{ role: 'system', content: 'S' }, { role: 'user', content: 'Q' }]), '<|im_start|>system\nS<|im_end|>\n<|im_start|>user\nQ<|im_end|>\n<|im_start|>assistant\n<think>\n\n</think>\n\n');
  const src = read('freshly/freshly.js'), e = read('freshly/engine.js');
  assert.ok(src.includes("'<|im_start|>assistant\\n<think>\\n\\n</think>\\n\\n'"), 'the shared-engine path uses the same no-think prompt');
  assert.match(e, /createCompletion\(\{ prompt: chatPrompt\(messages\)/);
  // saved as one entry keyed by the pinned address, only after the size, the GGUF header and the SHA-256 all match
  assert.match(e, /got !== MODEL\.size \|\| magic !== 'GGUF' \|\| sha\.hex\(\) !== MODEL\.sha256/);
  assert.match(e, /put\(MODEL\.url, modelResponse\(new Blob\(pieces\)\)\)/);
  assert.match(e, /'x-fresh-sha256': MODEL\.sha256/);
  assert.match(read('freshly/engine.html'), /engine\.js\?v=2/);
});
test('Freshly knows the other subject AIs by their own caches, and only links to them', () => {
  const src = read('freshly/freshly.js');
  const econ = /modelCacheName = '([^']+)'/.exec(read('subjects/economics/marking-model-cache.js'))[1];
  const biz = /GGUF_CACHE = "([^"]+)"/.exec(read('subjects/business/js/views/ai-marker.js'))[1];
  assert.ok(src.includes(`cache: '${econ}'`), 'Economics marker cache ' + econ);
  assert.ok(src.includes(`cache: '${biz}'`), 'Business marker cache ' + biz);
  assert.equal((read('subjects/economics/marking-model-cache.js').match(/^\s+'[0-9a-f]{64}'/gm) || []).length, 11, 'Economics saves 11 parts');
  for (const u of ['subjects/economics/index.html#practice', 'subjects/business/learn/index.html#tool/marker']) { assert.ok(src.includes(`url: '${u}'`)); assert.ok(brain.allowed(u), u); }
  assert.match(src, /const PACK_CACHE = 'freshly-packs-v1';/);
  assert.equal(/const VERSION = '(\d+)'/.exec(src)[1], /freshly\/freshly\.js\?v=(\d+)/.exec(read('gis-points.js'))[1], 'gis-points.js loads this version');
});

/* ---------- subject AI packs ---------- */
const PACKS = JSON.parse(read('freshly/packs/index.json'));
const packOf = id => JSON.parse(read('freshly/packs/' + id + '.json'));
test('the packs build from the repo and match freshly/packs/', () => {
  const r = spawnSync(process.execPath, ['scripts/build-freshly-packs.mjs', '--check'], { cwd: root, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  const hash = /hash ([0-9a-f]{12})/.exec(r.stdout);
  assert.ok(hash, r.stdout);
  assert.equal(hash[1], PACKS.hash, 'freshly/packs is stale: run node scripts/build-freshly-packs.mjs');
});
test('every pack is compact, plain text, and links to real pages and routes', () => {
  const ids = PACKS.packs.map(p => p.id);
  for (const id of ['chemistry', 'biology', 'economics', 'business', 'design-and-technology', 'physics', 'sociology', 'sat', 'since-1958', 'beyond-calc1', 'beyond-calc2', 'beyond-calc3', 'beyond-linalg', 'beyond-prob', 'beyond-de', 'beyond-rq', 'beyond-cx', 'beyond-ofm', 'beyond-oly-proof', 'beyond-oly-ps']) assert.ok(ids.includes(id), 'a pack for ' + id);
  assert.equal(PACKS.packs[0].id, 'chemistry', 'Chemistry comes first');
  const bad = [];
  for (const e of PACKS.packs) {
    const file = path.join(root, 'freshly/packs', e.file);
    // the size as committed (LF), whatever line endings this checkout uses
    assert.equal(Buffer.byteLength(readFileSync(file, 'utf8').replace(/\r\n/g, '\n')), e.bytes, e.id + ': size in the list');
    assert.ok(e.bytes < 1.5e6, e.id + ' stays under 1.5 MB');
    const p = packOf(e.id);
    assert.equal(p.v, 1); assert.equal(p.id, e.id); assert.equal(p.hash, e.hash); assert.equal(p.n, p.p.length); assert.ok(p.n >= 20);
    for (const [k, t, x, ui] of p.p) {
      assert.ok(['def', 'ms', 'qa', 'note', 'point', 'study', 'q'].includes(k), e.id + ' kind ' + k);
      assert.ok(t.length > 0 && t.length <= 120 && x.length > 0 && x.length <= 700, `${e.id}: ${t}`);
      // ("[[Cu(H2O)6]2+]", the concentration of a complex ion, is chemistry, not markup)
      if (/<\/?[a-z][a-z0-9]*[\s>]|\*\*|\[\[(?![A-Z][a-z]?[(\d])|&nbsp;|&amp;/i.test(t + ' ' + x)) bad.push(`${e.id} markup: ${t}`);
      assert.ok(Number.isInteger(ui) && p.urls[ui], e.id + ' link');
    }
    for (const url of p.urls) {
      if (/^[a-z]+:|^\/\//i.test(url)) { bad.push('not relative: ' + url); continue; }
      const [pp, hash] = url.split('#'); const f = pp.endsWith('/') ? pp + 'index.html' : pp;
      if (!existsSync(path.join(root, f))) bad.push(`${e.id} no file: ${url}`);
      else if (hash && !routeOk(f, decodeURIComponent(hash))) bad.push(`${e.id} no route: ${url}`);
    }
  }
  assert.deepEqual(bad.slice(0, 20), [], `${bad.length} problems`);
  const chem = PACKS.packs.find(p => p.id === 'chemistry');
  assert.equal(chem.tools, 'subjects/chemistry/js/chem-tools.js', 'the Chemistry pack turns on the exact tools');
  for (const s of PACKS.skipped) assert.ok(s.id && s.reason, 'each skipped subject says why');
});
test('the Chemistry pack is Quilio’s own lecture text, parsed with the Tutor’s rules', () => {
  const p = packOf('chemistry'), kinds = p.p.reduce((a, r) => (a[r[0]] = (a[r[0]] || 0) + 1, a), {});
  assert.ok(kinds.ms > 800 && kinds.qa > 200 && kinds.note > 800, JSON.stringify(kinds));
  const src = read('subjects/chemistry/src/c1.txt'), m = /^M: ([^\n]+?) :: ([^\n]+)$/m.exec(src);
  assert.ok(p.p.some(r => r[0] === 'ms' && r[1] === m[1].replace(/\*\*/g, '')), 'a mark-scheme line from c1.txt: ' + m[1]);
  const tree = JSON.parse(read('subjects/chemistry/data/tree.json')), lect = new Set(tree.stages.flatMap(s => s.topics.flatMap(t => t.lectures.map(l => l.id))));
  for (const u of p.urls) assert.ok(lect.has(u.split('#')[1]), 'links to a lecture: ' + u);
});

/* ---------- retrieval: the right passages for real questions ---------- */
const lib = api.createLibrary();
for (const e of PACKS.packs) lib.add(packOf(e.id));
const QC = (() => { const m = { exports: {} }; vm.runInContext(read('subjects/chemistry/js/chem-tools.js'), vm.createContext({ module: m, window: {} })); return m.exports; })();
const RETRIEVE = [
  ['what is an ionic bond', /chemistry\/index\.html#ci-2-4$/, /electrostatic attraction between oppositely charged ions/i],
  ['explain enthalpy change of neutralisation', /chemistry\/index\.html#ca-5-1$/, /one mole of water/i],
  ['why do ionic compounds have high melting points', /chemistry\/index\.html#ci-2-4$/, /a lot of energy/i],
  ['what is opportunity cost', /(economics\/index\.html#l2870|business\/learn\/index\.html#l1-1)$/, /alternative/i],
  ['what is osmosis', /biology\/index\.html#/, /partially permeable membrane/i],
  ['Durkheim suicide', /sociology\/index\.html#/, /Durkheim/],
  ['what is break-even', /business\/learn\/index\.html#l4-/, /total revenue equals total cost/i],
];
for (const [q, link, text] of RETRIEVE) {
  test(`the packs answer "${q}" from Fresh's own material`, () => {
    const a = api.answerWith(brain, lib, q, HOME, null);
    assert.equal(a.kind, 'pack', `${q}: ${a.text}`);
    assert.match(a.text, text);
    assert.ok(a.links.some(([, u]) => link.test(u)), `${q}: ${JSON.stringify(a.links)}`);
    assert.ok(a.notes.length >= 1 && a.notes.length <= 4, 'a few passages for the model');
    for (const [, u] of a.links) assert.ok(brain.allowed(u) || lib.allowed(u), 'only own links: ' + u);
  });
}
test('"where is" questions still get the site answer, packs or not', () => {
  const a = api.answerWith(brain, lib, 'how do I find the business marker', HOME, QC);
  assert.equal(a.kind, 'feature', a.text);
  assert.ok(a.links.some(([, u]) => /business\/learn\/index\.html#tool\/marker$/.test(u)));
  // every site question (not a content search) keeps its instant answer with all packs added
  for (const [q, ctx, kind] of CASES) if (kind !== 'search' && kind !== 'fallback') assert.equal(api.answerWith(brain, lib, q, ctx, QC).kind, kind, q);
  // and with no packs, Freshly answers exactly as before
  const none = api.createLibrary();
  for (const [q, ctx] of CASES) assert.deepEqual(api.answerWith(brain, none, q, ctx, null), brain.answer(q, ctx), q);
});
test('retrieval over every pack is quick', () => {
  const t = performance.now();
  for (const [q] of RETRIEVE) lib.search(q, { limit: 5 });
  assert.ok((performance.now() - t) / RETRIEVE.length < 60, 'under 60 ms per search');
  lib.remove('chemistry'); assert.ok(!lib.has('chemistry')); assert.ok(!lib.search('enthalpy change of neutralisation').some(r => r.pack.id === 'chemistry'));
  lib.add(packOf('chemistry')); assert.ok(lib.has('chemistry'));
});

/* ---------- exact chemistry, without the model ---------- */
test('with the Chemistry pack, Mr and equations are worked out exactly by chem-tools.js', () => {
  const mr = api.answerWith(brain, lib, 'Mr of CaCO3', HOME, QC);
  assert.equal(mr.kind, 'exact'); assert.match(mr.text, /Mr of CaCO3 = 40 \+ 12 \+ \(3 × 16\) = 100/);
  const eq = api.answerWith(brain, lib, 'balance H2 + O2 -> H2O', HOME, QC);
  assert.equal(eq.kind, 'exact'); assert.match(eq.text, /2 H2 \+ O2 → 2 H2O/);
  for (const [, u] of [...mr.links, ...eq.links]) assert.ok(brain.allowed(u), u);
  // a mock QuilioChem: Freshly only uses the API's answers
  const mock = { findMr: q => /Mr/.test(q) ? [{ formula: 'X2', mr: 7, working: '3.5 × 2 = 7' }] : [], findEquation: () => null };
  assert.match(api.answerWith(brain, lib, 'Mr of X2', HOME, mock).text, /Mr of X2 = 3\.5 × 2 = 7/);
  // a broken or missing tool never breaks the answer
  assert.notEqual(api.answerWith(brain, lib, 'Mr of CaCO3', HOME, { findMr() { throw new Error('x'); } }).kind, 'exact');
  assert.notEqual(api.answerWith(brain, lib, 'Mr of CaCO3', HOME, null).kind, 'exact');
  assert.equal(api.chemAnswer('what is an ionic bond', QC), null);
});

/* ---------- Quilio's Chemistry Tutor inside Freshly ---------- */
const fakeTutor = (found = true, lock = { off: false }) => ({
  lockState: () => lock, currentLecture: () => 'ci-2-4', keywords: ms => ms.length ? ['electrostatic attraction', 'oppositely charged ions'] : [],
  answerFromQuilio: () => found ? {
    found: true,
    ms: [{ d: { id: 'ci-2-4', key: 'Ionic bond', body: 'a strong **electrostatic attraction** between oppositely charged ions' } }],
    qa: [{ d: { id: 'ci-2-4', key: 'Explain what is meant by an ionic bond.', body: 'An ionic bond is a strong electrostatic attraction between oppositely charged ions.' } }],
    sentences: ['Metals lose electrons to form positive ions.'], lectures: [{ id: 'ci-2-4', label: 'IGCSE 2.4 Ions and ionic bonds' }],
  } : { found: false, ms: [], qa: [], sentences: [], lectures: [] },
});
test('the Tutor inside Freshly answers from Quilio, gives only key words in hints mode, and links only to real lectures', () => {
  const a = api.tutorAnswer('what is an ionic bond', fakeTutor(), false);
  assert.equal(a.kind, 'pack'); assert.ok(a.tutor);
  assert.match(a.text, /What examiners want: Ionic bond: a strong electrostatic attraction/);
  assert.doesNotMatch(a.text, /\*\*/, 'mark-scheme bold markers are removed');
  assert.match(a.text, /Model answer:/); assert.match(a.text, /From Quilio’s Chemistry Tutor\./);
  assert.equal(a.links.map(l => l[1]).join(), 'subjects/chemistry/index.html#ci-2-4');
  assert.ok(api.TUTOR_OK.has('subjects/chemistry/index.html#ci-2-4'), 'its lecture links are allowed');
  const hint = api.tutorAnswer('what is an ionic bond', fakeTutor(), true);
  assert.equal(hint.kind, 'hint');
  assert.match(hint.text, /key words: electrostatic attraction, oppositely charged ions/);
  assert.doesNotMatch(hint.text, /Model answer|between oppositely charged ions\./, 'hints mode never gives the answer');
  assert.equal(api.tutorAnswer('football scores', fakeTutor(false), false), null, 'nothing found: Freshly answers as usual');
  // a lecture id that is not a plain id is never turned into a link
  const odd = fakeTutor(); const base = odd.answerFromQuilio; odd.answerFromQuilio = () => ({ ...base(), lectures: [{ id: 'x"><script>', label: 'bad' }] });
  assert.equal(api.tutorAnswer('ionic bond', odd, false).links.length, 0);
});
test('the Tutor rules carry over: off during the Level Test and homework, hints for exact questions', () => {
  const L = api.tutorLock(fakeTutor(true, { off: true, why: 'The Tutor is off during the Level Test.' }));
  assert.equal(L.off, true); assert.equal(L.why, 'The Tutor is off during the Level Test.');
  assert.equal(api.tutorLock({ lockState() { throw new Error('x'); } }).off, false);
  assert.equal(api.tutorLock(null).off, false);
  const QC = { findEquation: q => /->/.test(q) ? { text: 'x' } : null, findMr: q => /Mr/.test(q) ? [{}] : [] };
  assert.match(api.tutorHintExact('balance H2 + O2 -> H2O', QC), /count the atoms/);
  assert.match(api.tutorHintExact('Mr of CaCO3', QC), /relative atomic masses/);
  assert.equal(api.tutorHintExact('what is an ion', QC), '');
  const src = read('freshly/freshly.js');
  assert.match(src, /else if \(QT && !siteQ && lock\.off\) ans = \{ kind: 'locked'/, 'a locked page gets no chemistry answers');
  assert.match(src, /!\/\^\(greet\|thanks\|exact\|locked\|hint\|here\)\$\/\.test\(ans\.kind\)/, 'locked and hint answers are never rewritten by the AI');
  assert.match(read('subjects/chemistry/js/local-tutor.js'), /el\.fab\.style\.display = "none";/, 'the floating Ask Tutor button is not shown');
});
