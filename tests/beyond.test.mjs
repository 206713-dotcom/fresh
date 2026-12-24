// Fresh Beyond (beyond/): the university and olympiad site. Run: node --test tests/beyond.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url)), B = path.join(root, 'beyond');
const read = f => readFileSync(path.join(B, f), 'utf8');
const require = createRequire(import.meta.url);
const M = require(path.join(B, 'js/mathexpr.js')), Guide = require(path.join(B, 'js/parse.js'));
const courses = JSON.parse(read('data/courses.json'));
const written = courses.courses.filter(c => !c.soon).flatMap(c => c.parts).filter(p => existsSync(path.join(B, `data/tree-${p}.json`)));

test('the content checker passes once content exists', { skip: !written.length && 'no content parts written yet' }, () => {
  const r = spawnSync(process.execPath, ['scripts/check-beyond.mjs'], { cwd: root, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /No problems/);
});

test('no external requests: the CSP allows only the media and visit-counter hosts, and nothing else is loaded from another host', () => {
  const html = read('index.html');
  // two outside hosts only: the fresh-media site for MP3 narration and GoatCounter for anonymous visit counts
  const OK = new Set(["'self'", "'unsafe-inline'", "'none'", 'data:', 'blob:', 'https://junyi-chai.github.io', 'https://gisfresh.goatcounter.com', 'https://gc.zgo.at']);
  const csp = (html.match(/Content-Security-Policy" content="([^"]*)"/) || [])[1] || '';
  assert.match(csp, /default-src 'self'/);
  for (const d of csp.split(';').map(x => x.trim()).filter(Boolean)) for (const v of d.split(/\s+/).slice(1)) assert.ok(OK.has(v), `CSP ${d.split(' ')[0]} allows only known sources, not ${v}`);
  assert.match(csp, /media-src 'self' blob: https:\/\/junyi-chai\.github\.io/, 'narration audio may come from fresh-media');
  assert.doesNotMatch(html, /(?:src|href)="https?:/, 'no external src or href');
  for (const f of readdirSync(path.join(B, 'js')).filter(f => f.endsWith('.js') && f !== 'katex.min.js')) {
    const s = read('js/' + f);
    assert.doesNotMatch(s, /fetch\(\s*['"`]https?:/, `${f} fetches only local files`);
    assert.doesNotMatch(s, /\beval\s*\(|new Function\s*\(/, `${f} never evaluates code`);
  }
  for (const f of ['app.css', 'fonts.css', 'katex-core.css']) assert.doesNotMatch(read(f), /url\(\s*['"]?https?:/, `${f} loads no remote fonts or images`);
  // every local script and stylesheet the page names exists
  const refs = [...html.matchAll(/(?:src|href)="([^"#?]+)(?:\?[^"]*)?"/g)].map(m => m[1]).filter(u => /\.(js|css|svg)$/.test(u));
  for (const r of refs) assert.ok(existsSync(path.join(B, r)), `${r} exists`);
  for (const need of ['../gis-points.js', 'js/katex.min.js', 'js/mathexpr.js', 'js/parse.js', 'js/films.js', 'js/labs.js', 'js/app.js', 'js/intro.js']) assert.ok(refs.includes(need), `index.html loads ${need}`);
});

test('hub links: every course, tool and page the hub links to has a route', () => {
  const app = read('js/app.js');
  for (const h of ['films', 'practice-sets', 'flashcards', 'record', 'about']) { assert.match(app, new RegExp(`href="#${h}"|'#${h}'`), `the hub links to #${h}`); }
  assert.match(app, /h === 'about'/); assert.match(app, /h === 'films' \|\| h\.startsWith\('films\/'\)/); assert.match(app, /h\.startsWith\('practice-sets'\)/); assert.match(app, /h\.startsWith\('flashcards'\)/); assert.match(app, /h === 'record'/); assert.match(app, /h === 'mock' \|\| h\.startsWith\('mock\/'\)/);
  assert.match(app, /href="\$\{FRESH_HOME\}"/, 'a link back to Fresh'); assert.ok(existsSync(path.join(root, 'fresh-bright.svg')));
  // courses: each live course opens its own map (#<id>); the tracks are University and Olympiad
  assert.deepEqual(courses.tracks.map(t => t.id), ['discover', 'university', 'olympiad']);
  for (const c of courses.courses) { assert.ok(c.id && c.title && c.track, 'course fields'); if (!c.soon) assert.ok(Array.isArray(c.parts) && c.parts.length, `${c.id} lists its parts`); }
  // both tracks have live courses, and a course that is not written yet shows a coming-soon card
  for (const t of courses.tracks) assert.ok(courses.courses.some(c => !c.soon && c.track === t.id), `a live course on the ${t.id} track`);
  assert.match(app, /Coming soon/);
});

test('expression answers: equivalent forms count, wrong ones do not, +C is up to a constant', () => {
  const eq = (s, a, o) => M.equivalent(s, a, o).ok;
  assert.ok(eq('x^2(3sin x + x cos x)', '3*x^2*sin(x) + x^3*cos(x)'));
  assert.ok(eq('sin^2(x)', 'sin(x)^2')); assert.ok(eq('sin^-1 x', 'asin(x)')); assert.ok(eq('x^(1/3)', 'cbrt(x)'));
  assert.ok(eq('ln|x| + C', 'log(abs(x))', { plusC: true })); assert.ok(eq('ln|2x|', 'ln(abs(x))', { plusC: true }));
  assert.equal(M.equivalent('ln(x)', 'ln(abs(x))', { plusC: true }).why, 'domain');
  assert.ok(!eq('x^2', 'x^3')); assert.ok(!eq('e^2x', 'e^(2x)')); assert.equal(M.equivalent('x^2+', 'x^2').why, 'syntax');
  assert.ok(eq('2t cos(t^2)', '2*t*cos(t^2)', { vars: ['t'] }));
  assert.ok(eq('2xy + y cos(xy)', '2*x*y + y*cos(x*y)', { vars: ['x', 'y'] })); assert.ok(!eq('2xy', '2*x*y + y*cos(x*y)', { vars: ['x', 'y'] }));
  assert.ok(eq('2 pi sqrt(L/g)', '2*pi*sqrt(L/g)', { vars: ['m', 'g', 'L'] }));
});

test('numbers: exact values and scientific notation are read, in answers and in what a student types', () => {
  const near = (a, b) => Math.abs(a - b) <= Math.abs(b) * 1e-9;
  for (const [s, v] of [['6.63e-34', 6.63e-34], ['6.63×10^-34', 6.63e-34], ['6.63*10^-34', 6.63e-34], ['6.63 x 10^-34', 6.63e-34], ['6.63×10⁻³⁴', 6.63e-34], ['3.00e8', 3e8], ['pi/4', Math.PI / 4], ['sqrt(2)/2', Math.SQRT1_2], ['-3/4', -0.75], ['1,000', 1000], ['12.5 m s^-1', 12.5]]) assert.ok(near(M.number(s), v), s);
  assert.ok(isNaN(M.number('abc')));
});

test('the lecture format: N with = value ~ tolerance, X with (in …) and (+C), C with four or five options, questions kept in order', () => {
  const G = {}, warn = [];
  Guide.parseGuides(['== t-1', 'S: First look.', '<<<', '## One', 'Text with $x^2$.', '### Worked example 1', 'A.', '### Proof', 'B.', '>>>', 'F: $x^2$ :: square', 'W: a', 'W: b',
    'C: [1] Pick | a | *b | c | d | Because b.', 'C: [1] Five | a | b | c | d | *e', 'N: [2] Find $a = 3$ when it is = 2.718 ~ 0.005', 'X: [2] Integrate. (+C) = ln(abs(x))', 'X: [2] Partial. (in x,y) = 2*x*y', 'Q: [2] Prove it.', '+ point :: key', 'A: Model.'].join('\n'), G, warn);
  assert.deepEqual(warn, []); const r = G['t-1'];
  assert.deepEqual(r.o.map(x => x[0]), ['c', 'c', 'n', 'x', 'x', 'q']);
  assert.equal(r.c[0].o.length, 4); assert.equal(r.c[0].y, 'Because b.'); assert.equal(r.c[1].o.length, 5); assert.equal(r.c[1].a, 4);
  assert.equal(r.n[0].a, '2.718'); assert.equal(r.n[0].tol, '0.005'); assert.equal(r.n[0].q, 'Find $a = 3$ when it is');
  assert.equal(r.x[0].c, true); assert.equal(r.x[0].q, 'Integrate.'); assert.deepEqual(r.x[1].vs, ['x', 'y']);
});

test('the opening plays once per session, only at the front door, never for reduced motion', () => {
  const html = read('index.html'), intro = read('js/intro.js');
  assert.match(html, /sessionStorage\.getItem\('bx\.intro'\)/); assert.match(html, /prefers-reduced-motion: reduce/); assert.match(html, /!h \|\| h === 'start' \|\| h === 'enter'/);
  assert.match(intro, /sessionStorage\.setItem\('bx\.intro', '1'\)/); assert.match(intro, /setTimeout\(\(\) => finish\(false\), 7000\)/); assert.match(intro, /intro-skip/);
  assert.match(intro, /Math\.min\(window\.devicePixelRatio \|\| 1, 2\)/);
});

test('films: the engine knows every scene kind in FORMAT.md, and frames are capped at 30 a second', () => {
  const films = read('js/films.js');
  for (const k of ['title', 'list', 'steps', 'compare', 'equation', 'graph', 'series', 'param', 'polar', 'surface', 'contour', 'field', 'space', 'region']) assert.match(films, new RegExp(`'${k}'`), k);
  const player = read('js/video-lessons.js'); assert.match(films, /BVL\._player/); assert.match(player, /FRAME = 1000 \/ 30/); assert.match(player, /visibilitychange/); assert.match(read('js/narration.js'), /speechSynthesis/);
});
