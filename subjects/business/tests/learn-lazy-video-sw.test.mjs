import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(dir, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const json = f => JSON.parse(read('data/' + f));
const app = read('learn/site/app.js');
const html = read('learn/index.html');
const sw = read('sw.js');

test('boot and the homepage never fetch the video catalogues', () => {
  const boot = app.slice(app.indexOf('const BOOT_NAMES'), app.indexOf('const bootData'));
  assert.doesNotMatch(boot, /videos_manifest|syllabus_videos/);
  /* The home screen no longer paints video counts (which used to force a load). */
  const home = app.slice(app.indexOf('function homeMore()'), app.indexOf('function homeProgress()'));
  assert.doesNotMatch(home, /paintVideoCounts|loadVideos/);
  /* Tools shows the count from the tiny counts file, not a catalogue. */
  const tools = app.slice(app.indexOf('function vTools()'), app.indexOf('const toolName'));
  assert.doesNotMatch(tools, /paintVideoCounts/);
  assert.match(tools, /loadVideoCounts\(\)/);
});

test('a lesson loads only its own committed video slice', () => {
  assert.match(app, /function loadLessonVideos\(L\)[^{]*\{[\s\S]*?video-slices\/\' \+ L\.id/);
  const lesson = app.slice(app.indexOf('function vLesson('), app.indexOf('const videoCard'));
  assert.doesNotMatch(lesson, /loadVideos\(\)/);
  assert.match(lesson, /loadLessonVideos\(L\)/);

  const expr = label => {
    const i = app.indexOf('const ' + label + ' = ');
    assert.ok(i > -1, label + ' is defined in app.js');
    return app.slice(app.indexOf('=', i) + 1, app.indexOf(';', i)).trim();
  };
  const ownerStart = app.indexOf('const codeOwner = ');
  assert.ok(ownerStart > -1, 'codeOwner is defined in app.js');
  const ownerEnd = app.indexOf('\n  };', ownerStart);
  assert.ok(ownerEnd > ownerStart, 'codeOwner ends with a closing brace');
  const ownerExpr = app.slice(app.indexOf('=', ownerStart) + 1, ownerEnd + '\n  };'.length).replace(/;\s*$/, '');
  const lessonsJson = json('lessons.json');
  const lessonList = Object.values(lessonsJson).flatMap(sec => sec.lessons.map(l => ({
    id: 'l' + l.id.replace('.', '-'), num: l.id, codes: l.syllabusCodes
  })));
  const codeOwner = new Function('LESSONS', 'return (' + ownerExpr + ')')(lessonList);
  const toVideo = new Function('return ' + expr('toVideo'))();
  const lessonVideos = new Function('codeOwner', 'return ' + expr('lessonVideos'))(codeOwner);
  const manifest = json('videos_manifest.json'), syllabus = json('syllabus_videos.json');
  const V = [...manifest.videos.map(v => toVideo(v, false)), ...syllabus.videos.map(v => toVideo(v, true))];
  let lessons = 0;
  for (const sec of Object.values(lessonsJson)) {
    for (const l of sec.lessons) {
      const id = 'l' + l.id.replace('.', '-');
      const L = { id, num: l.id, codes: l.syllabusCodes, sec: { n: sec.code } };
      const expected = lessonVideos(V, L);
      const slice = json('video-slices/' + id + '.json');
      assert.equal(slice.lesson, l.id);
      assert.equal(slice.count, expected.length);
      assert.deepEqual(slice.videos, expected);
      lessons++;
    }
  }
  assert.equal(lessons, 24);
  const counts = json('video-counts.json');
  assert.equal(counts.total, V.length);
  assert.equal(counts.topic, manifest.videos.length);
  assert.equal(counts.syllabus, syllabus.videos.length);
});

test('service worker takes over immediately and never serves a stale HTML shell', () => {
  assert.match(sw, /const CACHE_VERSION = '/);
  assert.match(sw, /self\.skipWaiting\(\)/);
  assert.match(sw, /self\.clients\.claim\(\)/);
  assert.match(sw, /caches\.delete\(k\)/);
  assert.match(sw, /request\.mode === 'navigate'.*return/);
  /* cache-first for tagged js/css, stale-while-revalidate for data/*.json */
  assert.ok(sw.includes('/\\?v=/.test(url.search)') && sw.includes('/\\.(?:js|css)$/i.test(path)'));
  assert.match(sw, /fresh = fetch\(request\)/);
  assert.match(sw, /if \(hit\) return hit/);
  /* registration is a best-effort, versioned tag; read the CURRENT biz-SW tag
     from the repo so cache bumps (biz-SW8 -> biz-SW9 -> ...) do not break it */
  const registerJs = read('learn/site/sw-register.js');
  const htmlTag = html.match(/<script defer src="site\/sw-register\.js\?v=(biz-SW[\w-]+)"/);
  const jsTag = registerJs.match(/register\('\.\.\/sw\.js\?v=(biz-SW[\w-]+)', \{ scope: '\.\.\/' \}\)\.catch/);
  assert.ok(htmlTag, 'learn/index.html must tag sw-register.js with a biz-SW version');
  assert.ok(jsTag, 'sw-register.js must register ../sw.js with a biz-SW version');
  assert.equal(jsTag[1], htmlTag[1], 'the biz-SW tag in sw-register.js must match learn/index.html');
  assert.match(html, /<script defer src="site\/app\.js\?v=mint-6"/);
  assert.ok(html.includes('site/sw-register.js?v=' + htmlTag[1]), 'html uses the current biz-SW tag');
  assert.ok(registerJs.includes('../sw.js?v=' + jsTag[1]), 'sw-register.js uses the current biz-SW tag');
});

test('the lesson-practice URL fetched by the site exists at the runtime data path', () => {
  /* Both scripts live in learn/site/ and fetch data/lesson-practice.json, so the
     copy must sit under learn/site/data/ too — the worker's data rule alone
     cannot conjure a file that isn't there. */
  assert.match(app, /fetch\('data\/lesson-practice\.json'\)/);
  assert.match(read('learn/site/tools.js'), /fetch\('data\/lesson-practice\.json'\)/);
  assert.ok(fs.existsSync(path.join(root, 'learn/site/data/lesson-practice.json')),
    'learn/site/data/lesson-practice.json must exist at the URL the scripts fetch');
  assert.ok(sw.includes('/\\/data\\/.*\\.json$/i'), 'that URL is handled by the SW data rule');
});

test('every tagged script and stylesheet in the learn page is cached under the SW scope', () => {
  const assets = [...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))\?v=[^"]+"/g)].map(m => m[1]);
  assert.ok(assets.length > 40, 'all ~48 tagged assets are eligible for cache-first');
  for (const a of assets) {
    assert.ok(!/^https?:/.test(a), a + ' must be same-origin');
  }
});
