/* Data integrity guards for the Business 0264 site.
 *
 * 1. The site reads data/gz/*.json.gz first. A plain JSON edit without a
 *    matching gzip mirror ships the old content to students with no error, so
 *    every mirror must decompress to the exact parsed value of its source.
 * 2. Generated content banks must stay in English: no CJK, Cyrillic, Arabic or
 *    replacement characters anywhere in the subject's text files, and no emoji
 *    in the question/lesson banks. Intentional UI icon glyphs and the four
 *    avatar-design palettes are excluded from the emoji check only.
 * 3. 0264 does not include public corporations, debt factoring or co-operatives.
 *    None of those may appear in the served banks, glossary, video scripts or
 *    checklist views.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DATA = join(ROOT, 'data');
const GZ = join(DATA, 'gz');

const walk = (dir, out = []) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const st = statSync(path);
    if (st.isDirectory()) {
      if (name === 'node_modules' || name === '.git') continue;
      walk(path, out);
    } else if (st.isFile()) out.push(path);
  }
  return out;
};

test('every .json.gz mirror matches its plain .json source', () => {
  const mirrors = readdirSync(GZ).filter(f => f.endsWith('.json.gz'));
  assert.ok(mirrors.length > 0, 'found gzip mirrors');
  for (const file of mirrors) {
    const source = join(DATA, file.slice(0, -3));
    assert.ok(statSync(source).isFile(), `plain source exists for ${file}`);
    const gzValue = JSON.parse(gunzipSync(readFileSync(join(GZ, file))).toString('utf8'));
    const rawValue = JSON.parse(readFileSync(source, 'utf8'));
    assert.deepEqual(gzValue, rawValue, `${file} is stale; run node tools/compress-data.mjs`);
  }
  /* The 31 MB paper1.json is only read by tests and build scripts. */
  const plain = readdirSync(DATA).filter(f => f.endsWith('.json') && f !== 'paper1.json');
  const missing = plain.filter(f => !mirrors.includes(f + '.gz'));
  assert.deepEqual(missing, [], 'every served plain JSON has a gzip mirror');
});

/* CJK (incl. Hangul, Kana), Cyrillic, Arabic, unicode replacement character. */
const FOREIGN_SCRIPT = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uac00-\ud7af\u3000-\u303f\u0400-\u04ff\u0600-\u06ff\ufffd]/;
const EMOJI = /[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/u;
const TEXT_EXT = new Set(['.json', '.js', '.mjs', '.cjs', '.vtt', '.html', '.md',
  '.css', '.svg', '.py', '.txt', '.csv', '.tsv', '.ipynb', '.jinja', '']);

test('no foreign scripts or replacement characters anywhere in subjects/business', () => {
  const hits = [];
  for (const path of walk(ROOT)) {
    if (!TEXT_EXT.has(extname(path).toLowerCase())) continue;
    const text = readFileSync(path, 'utf8');
    if (FOREIGN_SCRIPT.test(text)) hits.push(path);
  }
  assert.deepEqual(hits, [], `foreign script / replacement characters in: ${hits.join(', ')}`);
});

test('no injected emoji in the content data banks', () => {
  /* Avatar-design palettes intentionally use emoji swatches; UI code uses
   * dingbats and arrows as icons. Content banks must stay plain English. */
  const AVATAR_PALETTES = new Set(['bottom-designs.json', 'hair-designs.json',
    'shoe-designs.json', 'top-designs.json', 'skin-tones.json']);
  const hits = [];
  for (const path of walk(DATA)) {
    const name = path.split(/[\\/]/).pop();
    if (extname(name) !== '.json' || AVATAR_PALETTES.has(name)) continue;
    const text = readFileSync(path, 'utf8');
    if (EMOJI.test(text)) hits.push(path);
  }
  assert.deepEqual(hits, [], `emoji in content data: ${hits.join(', ')}`);
});

test('no 0264 out-of-syllabus terms in served content', () => {
  const BANNED = /public corporation|debt factoring|co operative|co-operative/i;
  const served = [
    ...walk(DATA).filter(p => extname(p) === '.json' || extname(p) === '.vtt'),
    ...walk(join(ROOT, 'assets', 'videos', 'captions')),
    ...walk(join(ROOT, 'assets', 'videos', 'render')),
    join(ROOT, 'js', 'views', 'checklist.js'),
    join(ROOT, 'js', 'views', 'videos.js'),
    join(ROOT, 'learn', 'site', 'views', 'checklist.js'),
    join(ROOT, 'learn', 'site', 'views', 'videos.js'),
    join(ROOT, 'learn', 'site', 'vplayer.js')
  ];
  const hits = served
    .filter(p => BANNED.test(readFileSync(p, 'utf8')))
    .map(p => p.replace(ROOT, ''));
  assert.deepEqual(hits, [], `out-of-syllabus terms in: ${hits.join(', ')}`);
});
