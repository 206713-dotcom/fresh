// Blueprint · Fresh Design & Technology (subjects/design-and-technology): the new study site.
// Run: node --test tests/dt-site.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import path from 'node:path';
import vm from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const DT = path.join(root, 'subjects/design-and-technology');
const read = f => readFileSync(path.join(root, f), 'utf8');
const UNITS = ['design', 'systems', 'materials', 'making'];
const contentReady = UNITS.every(u => existsSync(path.join(DT, 'site/content', u + '.json')));

test('the content checker passes once every unit is written', { skip: !contentReady && 'content files not written yet' }, () => {
  const r = spawnSync(process.execPath, ['scripts/check-dt-content.mjs'], { cwd: root, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /No problems/);
});

test('the new site never frames or links to the old RM Revise page', () => {
  const files = ['subjects/design-and-technology/index.html', ...readdirSync(path.join(DT, 'site')).filter(f => /\.(js|css|html)$/.test(f)).map(f => 'subjects/design-and-technology/site/' + f)];
  assert.ok(files.length >= 10);
  for (const f of files) {
    const s = read(f);
    assert.doesNotMatch(s, /<iframe/i, `${f} has no iframe`);
    assert.doesNotMatch(s, /legacy\.html/, `${f} does not link to legacy.html`);
  }
});

test('the Blueprint page loads only files that exist and keeps the Fresh CSP', () => {
  const html = read('subjects/design-and-technology/index.html');
  assert.match(html, /script-src 'self' 'unsafe-inline'/);
  assert.doesNotMatch(html, /(?:src|href)="https?:/, 'no external requests');
  const refs = [...html.matchAll(/(?:src|href)="([^"#?]+)(?:\?[^"]*)?"/g)].map(m => m[1]).filter(u => /\.(js|css|svg)$/.test(u));
  for (const r of refs) assert.ok(existsSync(path.join(DT, r)), `${r} exists`);
  for (const need of ['site/app.js', 'site/films.js', 'site/marker.js', 'site/hero.js', 'site/intro.js', 'site/labs.css', '../fresh-cards.js', '../../gis-points.js']) assert.ok(refs.includes(need), `index.html loads ${need}`);
  assert.ok(refs.indexOf('config.js') >= 0 && refs.indexOf('config.js') < refs.indexOf('site/app.js'), 'config.js loads before the site (and so before the workshop)');
});

test('the first load is light: the workshop, three.js, figures and papers load only when needed', () => {
  const html = read('subjects/design-and-technology/index.html'), app = read('subjects/design-and-technology/site/app.js');
  for (const heavy of ['labs.js', 'three.min.js', 'figures.js', 'papers.json']) assert.doesNotMatch(html, new RegExp(heavy.replace('.', '\\.')), `index.html does not load ${heavy} up front`);
  assert.match(app, /loadScript\('site\/labs\.js\?v=\d+'\)/, 'app.js loads the workshop on demand');
  assert.match(app, /loadScript\('three\.min\.js'\)/, 'app.js loads three.js on demand');
  assert.match(app, /whenNear\(host,/, 'the 3D lamp waits until it is near the screen');
  assert.match(read('subjects/design-and-technology/site/ui.js'), /site\/figures\.js\?v=\d+[\s\S]*|site\/data\/figure-map\.json/);
  assert.match(read('subjects/design-and-technology/site/mock.js'), /fetch\('site\/content\/papers\.json'/);
  for (const f of ['site/marker.js', 'site/films.js', 'site/hero.js', '../fresh-cards.js', 'config.js']) assert.match(html, new RegExp(`<script defer src="${f.replace(/[.\/]/g, '\\$&')}`), `${f} does not block the page`);
  // every module imports the others at one version, so a browser never mixes an old file with a new one
  const vers = new Set();
  for (const f of readdirSync(path.join(DT, 'site')).filter(f => /\.js$/.test(f))) for (const m of read('subjects/design-and-technology/site/' + f).matchAll(/from '\.\/([a-z]+)\.js(\?v=\d+)?'/g)) { assert.ok(m[2], `${f} imports ${m[1]}.js with a version`); vers.add(m[2]); assert.ok(existsSync(path.join(DT, 'site', m[1] + '.js')), `${m[1]}.js exists`); }
  assert.equal(vers.size, 1, 'one version for every import');
  // films and the lamp stop their frame loops when nothing moves or they are off screen
  assert.match(read('subjects/design-and-technology/site/films.js'), /const wake = \(\) =>/);
  assert.match(read('subjects/design-and-technology/site/hero.js'), /function wake\(\)/);
});

test('film equations accept "a + b" strings as well as lists', () => {
  const src = read('subjects/design-and-technology/site/films.js');
  const terms = new Function(/const terms = (v => [^\n]+);/.exec(src)[1].replace(/^/, 'return ').replace(/;$/, ''))();
  assert.deepEqual(terms('Fibres + resin'), ['Fibres', 'resin']);
  assert.deepEqual(terms(['V', 'I']), ['V', 'I']);
  assert.deepEqual(terms(undefined), []);
  assert.deepEqual(terms('force (N) x distance (m)'), ['force (N) x distance (m)']);
});

test('search puts titles first, then lessons whose text uses the word, and ignores words hidden inside others', async () => {
  const { rank } = await import(new URL('../subjects/design-and-technology/site/search.js', import.meta.url));
  const e = (k, t, b = '', kw = '', h = '') => ({ k, t, kw, h, b, hay: [t, kw, h, b].join(' ').toLowerCase() });
  const idx = [
    e('Quick questions', 'Which timber is used for oak flooring?', 'oak oak'),
    e('Lessons', 'Joining timber', 'glue and screws; oak is often dowelled; oak frames'),
    e('Lessons', 'Hardwoods', 'oak beech ash. oak is durable. oak contains tannic acid. oak again.', 'oak beech'),
    e('Key terms', 'Oak', 'a ring-porous hardwood'),
    e('Lessons', 'Electronics', 'the children like it'),
    e('Lessons', 'Sensors', 'an LDR senses light; the LDR resistance falls'),
  ];
  assert.deepEqual(rank(idx, 'oak', 4).map(x => x.t), ['Oak', 'Hardwoods', 'Joining timber', 'Which timber is used for oak flooring?']);
  assert.equal(rank(idx, 'ldr', 2)[0].t, 'Sensors', '"ldr" inside "children" comes last');
  assert.equal(rank(idx, 'sensor', 1)[0].t, 'Sensors');
  assert.equal(rank(idx, 'oaks', 1)[0].t, 'Oak', 'plural finds the singular');
  assert.deepEqual(rank(idx, '', 5), []);
  assert.deepEqual(rank(idx, 'zzz', 5), []);
});

const papersReady = existsSync(path.join(DT, 'site/content/papers.json'));
test('the mock papers pass their checker and the marker can mark them', { skip: !papersReady && 'papers.json not written yet' }, () => {
  const r = spawnSync(process.execPath, ['scripts/check-dt-papers.mjs'], { cwd: root, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  const P = JSON.parse(read('subjects/design-and-technology/site/content/papers.json')).papers;
  let models = 0, full = 0;
  for (const p of P) for (const s of p.sections || [{ questions: p.questions }]) for (const q of s.questions) for (const x of q.parts) {
    if (x.type === 'design') { assert.equal(x.checklist.reduce((a, c) => a + c[1], 0), x.marks); continue; }
    const qq = [q.stem, x.q].join(' ');
    assert.equal(M.mark(x.scheme.join('. '), x.scheme, x.marks, qq).score, x.marks, `the scheme earns full marks: ${x.id}`);
    assert.ok(M.mark('I think it is good because it is a nice product and people like it', x.scheme, x.marks, qq).score <= x.marks / 2, `waffle does not score: ${x.id}`);
    models++; if (M.mark(x.model, x.scheme, x.marks, qq).score >= x.marks) full++;
  }
  assert.ok(full / models >= 0.8, `most model answers earn full marks (${full}/${models}); the rest are ticked by the student`);
});

test('the mock paper page: routes, choices, sketches, saved attempts and points', () => {
  const m = read('subjects/design-and-technology/site/mock.js'), pr = read('subjects/design-and-technology/site/practise.js');
  assert.match(pr, /sub === 'mock'[^\n]*vMock\(view, arg\)/, '#practise/mock and #practise/mock/<id> open the mock papers');
  assert.match(pr, /href="#practise\/mock"/, 'the Practise hub links to them');
  for (const k of ["KEYS.mocks", "KEYS.mockrun", "indexedDB.open('dt-sketches'", "points(25, 'D&T mock paper completed', 'mock:'", "data-choose", "type=\"file\" accept=\"image/*\"", "touch-action"]) assert.ok(m.includes(k) || read('subjects/design-and-technology/site/app.css').includes(k), `mock.js has ${k}`);
  assert.match(read('subjects/design-and-technology/site/core.js'), /mocks: 'dt\.mocks', mockrun: 'dt\.mockrun'/);
  // what comes from storage or the paper file is escaped before it is shown
  for (const f of ['esc(x.q)', 'esc(x.model)', 'esc(x.tip)', 'esc(t)', 'esc(ans)', 'esc(p.title)', 'esc(x.title || ']) assert.ok(m.includes(f), `mock.js escapes ${f}`);
  assert.doesNotMatch(m, /innerHTML = [^;]*\$\{(?:x|q|p|S)\.(?:q|stem|model|tip|title)\}/, 'no unescaped paper text');
});

test('technical figures from figures.js are placed by figure-map.json', () => {
  const ui = read('subjects/design-and-technology/site/ui.js'), app = read('subjects/design-and-technology/site/app.js');
  assert.match(ui, /export function techFigHtml/); assert.match(ui, /<script\[\\s\\S\]\*\?<\\\/script/, 'figure SVG is stripped of scripts');
  assert.match(app, /techFigHtml\(f\.key, \{ n: \+\+fig/, 'lesson figures are numbered with the diagrams');
  assert.match(read('subjects/design-and-technology/site/revise.js'), /FIG\.quick\[n\.id\]/, 'quick notes show their figure');
  const mapF = path.join(DT, 'site/data/figure-map.json'), figF = path.join(DT, 'site/figures.js');
  if (!existsSync(mapF) || !existsSync(figF)) return;
  const win = {}; vm.runInNewContext(readFileSync(figF, 'utf8'), { window: win, document: undefined });
  const keys = typeof win.DTFig.keys === 'function' ? win.DTFig.keys() : win.DTFig.keys, map = JSON.parse(readFileSync(mapF, 'utf8'));
  const lessons = {}; for (const u of UNITS) for (const l of JSON.parse(read(`subjects/design-and-technology/site/content/${u}.json`)).lessons) lessons[l.id] = l;
  for (const [id, list] of Object.entries(map)) {
    if (id === '_quick') { for (const [s, k] of Object.entries(list)) assert.ok(keys.includes(typeof k === 'string' ? k : k.key), `quick ${s}: ${k} exists`); continue; }
    assert.ok(lessons[id], `figure map lesson ${id} exists`);
    for (const f of list) { assert.ok(keys.includes(f.key), `${id}: figure ${f.key} exists`); assert.ok(Number.isInteger(f.after) && f.after >= 0 && f.after < lessons[id].sections.length, `${id}: ${f.key} after section ${f.after}`); }
  }
});

test('Blueprint fits phones, iPads and computers and is easy to find your way around', () => {
  const html = read('subjects/design-and-technology/index.html'), css = read('subjects/design-and-technology/site/app.css'), app = read('subjects/design-and-technology/site/app.js');
  // iPhone safe areas: the page draws under the notch and home indicator, and the bars pad themselves
  assert.match(html, /name="viewport" content="[^"]*viewport-fit=cover/);
  assert.match(css, /\.rail \{[^}]*env\(safe-area-inset-bottom/, 'the tab bar clears the home indicator');
  assert.match(css, /env\(safe-area-inset-left/, 'landscape iPhones keep content clear of the notch');
  // every full-height rule has a small/dynamic viewport version after it (100vh is too tall on phones)
  for (const m of css.matchAll(/[^;{}]*100vh[^;{}]*;/g)) { const rest = css.slice(m.index + m[0].length, m.index + m[0].length + 140); assert.match(rest, /^\s*[a-z-]+: [^;]*100[sd]vh/, `"${m[0].trim()}" has an svh/dvh version`); }
  // touch screens: 44px targets and 16px inputs, in the site and in the workshop
  assert.match(css, /@media \(pointer: coarse\)[\s\S]*\.chip, \.pager a, \.unit-jump a \{ min-height: 44px; \}/);
  assert.match(css, /select, input\[type=search\], input\[type=text\], input\[type=number\] \{ font-size: 16px; \}/);
  const labsSrc = read('scripts/dt-labs/src/labs.css');
  assert.match(labsSrc, /@media \(pointer: coarse\)[\s\S]*font-size: 16px; min-height: 44px;/);
  assert.equal(read('subjects/design-and-technology/site/labs.css').replace(/\r/g, ''), labsSrc.replace(/\r/g, ''), 'site/labs.css is the built copy of scripts/dt-labs/src/labs.css');
  // navigation: Home in the rail, the way on at the end of each lesson (../nav.js), unit links into the map, a marked place in the section strips,
  // quick links on the start screen and the next tool at the foot of every workshop page
  assert.match(html, /<a href="#start" data-nav="start"[^>]*>/);
  assert.match(app, /<div data-fn-end><\/div>/); assert.match(app, /FreshNav\.lesson\(/);
  assert.match(app, /\['#learn\/' \+ u\.key, /, 'the unit crumb opens the map at that unit');
  assert.match(app, /vLearn\(b\)/);
  assert.match(app, /spy\(\$\('\.spec-index', view\), 'to'\)/);
  for (const h of ['#practise"', '#exams"', '#lab"']) assert.match(app, new RegExp(`<a href="${h}(?: class="[^"]*")?><b>`), `the start screen links to ${h}`);
  // the mock papers sit in the Exams & mocks hub the start screen opens
  assert.match(read('subjects/design-and-technology/site/exams.js'), /\['#practise\/mock', /, 'Exams & mocks links to the mock papers');
  assert.match(app, /className = 'spec-pn lab-pn'/);
  // a page opened part-way down (a question set started from the map) keeps its place: the scroll resets before drawing
  assert.ok(app.indexOf('if (fresh) window.scrollTo(0, 0);') < app.indexOf("if (!h || a === 'start')"));
});

test('the marker is fair to realistic answers, in every unit', { skip: !contentReady && 'content files not written yet' }, () => {
  const Q = {}; for (const u of UNITS) for (const l of JSON.parse(read(`subjects/design-and-technology/site/content/${u}.json`)).lessons) for (const q of l.written) Q[q.id] = q;
  const cases = [
    ['des-pb-w3', 'When you test a prototype you often find problems you did not see before so you have to go back and change it. Also the client might give feedback that changes what they want.', 2],
    ['des-sp-w2', 'So that you can test the final product and check whether it meets each point, for example measuring it with a ruler. It also stops points being vague like saying it should be strong.', 2],
    ['des-su-w3', 'The company makes more money because people have to buy a new one, but it is bad for the environment because more products end up in landfill and it wastes resources. Customers also have to spend more money.', 3],
    ['sys-mo-w3', 'Turn off the lathe first. Check the vernier reads zero when closed. Put the jaws round the bar and close them gently. Read the main scale then add the vernier reading where the lines line up.', 4],
    ['sys-jn-w2', 'Clean the metal with emery cloth. Put flux on the joint. Heat it up with a brazing torch until it is red hot. Then add the brazing rod which melts into the joint.', 4],
    ['sys-fo-w3', 'It has a wavy layer in the middle which makes it strong and stops it being crushed but it is still lightweight and cheap.', 3],
    ['mat-pr-w3', 'Beech is very tough so it will not break if a child drops it. It is easy to machine and gives a smooth finish so there are no splinters.', 4],
    ['mat-pr-w3', 'Beech is nice and looks good.', 0],
    ['mat-sw-w2', 'Pine is cheap and easy to work. But it has knots which can fall out.', 3],
    ['mat-fe-w3', 'It does not rust because it contains chromium. It is easy to clean so it is hygienic. It looks shiny and attractive.', 3],
    ['mak-mark-w3', 'Put marking blue on the end, use a centre square to draw two lines across it at right angles, then centre punch where they cross.', 3],
    ['mak-shp-w2', 'The jack plane is longer so it does not follow the dips in the wood and makes the edge straight.', 2],
    ['mak-frm-w2', 'Mark where the bend goes, heat it on a strip heater, turning it over, until it is soft. Then bend it round a jig at 90 degrees and hold it until it cools. Using the same jig makes all the bends the same.', 6],
  ];
  let off = 0;
  for (const [id, a, want] of cases) { const q = Q[id]; if (!q) continue; const got = M.mark(a, q.scheme, q.marks, q.q).score; assert.ok(Math.abs(got - want) <= 1, `${id}: ${got} for an answer worth ${want}`); if (got !== want) off++; }
  assert.ok(off <= 2, `${off} answers marked one off`);
  assert.equal(M.mark('It is stainless steel so it is not corrosion resistant', ['Corrosion resistant, so it does not rust'], 1).score, 0, 'a negated property still earns nothing');
});

test('the Fresh homepage opens Blueprint', () => {
  assert.match(read('index.html'), /href="subjects\/design-and-technology\/index\.html#enter"/);
});

// run fresh-embed.js as the old page would, and return where it sends the reader
function redirect(hash, framed = false) {
  const src = read('subjects/fresh-embed.js'); let to = null;
  const me = { src: 'http://x.test/subjects/fresh-embed.js', getAttribute: k => (k === 'data-site' ? 'dt' : null) };
  const loc = { hash, search: '', href: 'http://x.test/subjects/design-and-technology/legacy.html' + hash, origin: 'http://x.test', pathname: '/subjects/design-and-technology/legacy.html', replace: u => { to = u; } };
  const win = { location: loc };
  win.top = framed ? { location: { replace: u => { to = u; } } } : win; win.parent = framed ? { location: { origin: 'http://x.test' } } : win;
  vm.runInNewContext(src, { window: win, location: loc, URL, document: { getElementById: () => me, querySelector: () => me, currentScript: me, documentElement: { classList: { add() { } } }, createElement: () => ({}), head: { appendChild() { } }, addEventListener() { } }, setInterval() { }, addEventListener() { } });
  return to;
}
test('the old RM Revise page redirects into Blueprint', () => {
  const legacy = read('subjects/design-and-technology/legacy.html');
  const head = legacy.slice(0, legacy.indexOf('</head>'));
  assert.match(head.slice(0, 400), /<script src="\.\.\/fresh-embed\.js[^"]*" data-site="dt"/, 'legacy.html loads the redirect first');
  const base = 'http://x.test/subjects/design-and-technology/index.html#';
  const cases = { '': 'start', '#home': 'start', '#path': 'learn', '#topics': 'learn', '#materials': 'lab/materials', '#processes': 'lab/processes', '#joining': 'lab/joints', '#quiz': 'practise/mcq', '#written': 'practise/written', '#syllabus': 'me/syllabus', '#shop': 'me/shop', '#nonsense': 'start' };
  for (const [h, to] of Object.entries(cases)) assert.equal(redirect(h), base + to, `legacy.html${h}`);
  assert.equal(redirect('#sync=abc'), base + 'sync=abc', 'sync links carry over');
  assert.equal(redirect('#materials', true), base + 'lab/materials', 'it redirects even inside a frame');
});

test('RM Revise data was extracted to legacy.json', () => {
  const L = JSON.parse(read('subjects/design-and-technology/site/data/legacy.json'));
  for (const k of ['QUIZ', 'WRITTEN', 'CHALLENGE', 'GLOSS', 'MATERIALS', 'PROCESSES', 'JOINTS', 'TOOLS', 'ADHESIVES', 'METALJOIN', 'TEMPER', 'FINISHES', 'MNEMO', 'PATH', 'TOPICS', 'SYLLABUS']) assert.ok(L[k] && Object.keys(L[k]).length, `${k} is there`);
  assert.ok(L.QUIZ.length >= 60 && L.WRITTEN.length >= 20 && L.GLOSS.length >= 50);
  L.QUIZ.forEach(q => assert.ok(Array.isArray(q[2]) && q[3] >= 0 && q[3] < q[2].length, 'quiz question has its answer'));
});

const M = createRequire(import.meta.url)(path.join(DT, 'site/marker.js'));
test('the on-device marker credits the mark scheme and nothing else', () => {
  const qs = JSON.parse(read('subjects/design-and-technology/site/data/legacy.json')).WRITTEN.map(w => ({ q: w.q, scheme: w.s, marks: w.m }));
  if (contentReady) for (const u of UNITS) for (const l of JSON.parse(read(`subjects/design-and-technology/site/content/${u}.json`)).lessons) qs.push(...l.written);
  let modelFull = 0, models = 0;
  for (const q of qs) {
    assert.equal(M.mark(q.scheme.join('. '), q.scheme, q.marks).score, q.marks, `the scheme itself earns full marks: ${q.q}`);
    assert.equal(M.mark('', q.scheme, q.marks).score, 0);
    assert.ok(M.mark('I think it is good because it is a nice product and people like it', q.scheme, q.marks).score <= q.marks / 2, `waffle does not score: ${q.q}`);
    assert.ok(M.mark('I think it is good because it is a nice product and people like it', q.scheme, q.marks, q.q).score <= q.marks / 2, `waffle does not score with the question known: ${q.q}`);
    if (q.model) { models++; if (M.mark(q.model, q.scheme, q.marks, q.q).score >= q.marks) modelFull++; }
  }
  if (models) assert.ok(modelFull / models >= 0.8, `most model answers earn full marks (${modelFull}/${models})`);
});
test('the marker knows synonyms, alternatives and negation', () => {
  const s = ['Beech (accept maple / sycamore)', 'Close grained so it does not splinter / hard-wearing / takes a smooth, safe finish'];
  assert.equal(M.mark('Maple, because it is very hard wearing', s, 2).score, 2);
  assert.equal(M.mark('beech as it is durable', s, 2).score, 2);
  assert.equal(M.mark('Pine because it is cheap', s, 2).score, 0);
  const t = ['Mild steel is ferrous so it rusts', 'Paint / powder coat it to keep water out'];
  assert.equal(M.mark('It contains iron so it will corrode; powder coating stops moisture reaching it', t, 2, 'Explain why mild steel garden furniture is powder coated.').score, 2);
  assert.equal(M.mark('it is not ferrous and it will not rust', ['It rusts'], 1).score, 0);
  assert.equal(M.mark('Plywood layers have grain at right angles', ['Grain of each layer is at 90° to the next'], 1).score, 1);
});

test('a lesson opens one part at a time, keeps its place and still offers every question', () => {
  const app = read('subjects/design-and-technology/site/app.js'), core = read('subjects/design-and-technology/site/core.js');
  assert.match(core, /place: 'dt\.place'/);
  assert.match(app, /const lessonAt = h =>/, '#<lesson>, #<lesson>/<part> and #lesson/<lesson> all open the lesson');
  assert.match(app, /SHEET\.show\(les\.n\)/, 'another part of the same sheet is shown without drawing the page again');
  assert.match(app, /data-whole="1"/); assert.match(app, /data-whole="0"/);
  // Check yourself holds every multiple-choice question (the Planner ticks a session when all have been answered), and only one already right this visit is left out
  assert.match(app, /<div class="check-mcq">\$\{mcq\.map\(/);
  assert.match(app, /\.ask \.mcq\[data-done="right"\]/);
  for (const u of UNITS) for (const l of JSON.parse(read(`subjects/design-and-technology/site/content/${u}.json`)).lessons) {
    assert.ok(l.sections.filter(s => s.ask != null).length >= l.sections.length / 2, `${l.id}: at least half of its parts end with a question`);
    for (const x of [...l.tables, ...l.diagrams]) assert.ok(Number.isInteger(x.after), `${l.id}: "${x.title}" says which section it follows`);
  }
});
