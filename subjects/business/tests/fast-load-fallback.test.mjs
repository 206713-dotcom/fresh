import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const dataRoot = new URL('data/', root);
const source = readFileSync(new URL('js/fast-load.js', root), 'utf8');

/* Mirrors core.js load(): a name becomes ./data/<name>.json. The URL actually
 * requested is recorded so the test can check it against the files on disk. */
function makeHarness({ gzip = false } = {}) {
  const requested = [];
  const fetchStub = (url) => {
    requested.push(url);
    return Promise.resolve({
      ok: true,
      body: { pipeThrough: () => ({}) },
      json: () => Promise.resolve([]),
      text: () => Promise.resolve('[]'),
    });
  };
  const EC = {
    load(name) {
      return fetchStub('./data/' + name + '.json').then((r) => {
        if (!r.ok) throw new Error('Cannot load ' + name);
        return r.json();
      });
    },
  };
  const context = {
    window: { EC },
    fetch: fetchStub,
    navigator: {},
    document: { addEventListener() {} },
    setTimeout() { return 0; }, // idle warming is irrelevant here
  };
  if (gzip) {
    context.DecompressionStream = class DecompressionStream {};
    context.ReadableStream = class ReadableStream {};
    context.Response = class Response {
      constructor(body) { this.body = body; }
      text() { return Promise.resolve('[]'); }
    };
  }
  runInNewContext(source, context);
  return { EC, requested };
}

const onDisk = (url) => {
  const relative = url.replace(/^\.\/data\//, '');
  return fileURLToPath(new URL(relative, dataRoot));
};

const readJSON = (p) => JSON.parse(readFileSync(fileURLToPath(new URL(p, root)), 'utf8'));
const p1Index = readJSON('data/paper1-index.json');
const p2Index = readJSON('data/paper2-index.json');

test('non-gzip fallback requests real files for every chunk', async () => {
  for (const [paper, index] of [[1, p1Index], [2, p2Index]]) {
    for (const sec of index.sections) {
      const n = sec.n;
      const name = `paper${paper}.sections/paper${paper}-section-${n}`;
      const { EC, requested } = makeHarness(); // no DecompressionStream -> fallback
      await EC.load(name);
      assert.equal(requested.length, 1, `${name}: expected one plain fetch`);
      const url = requested[0];
      assert.match(url, /^\.\/data\/paper[12]\.sections\/section-\d+\.json$/,
        `${name}: fallback URL ${url} does not mirror the plain JSON layout`);
      assert.ok(existsSync(onDisk(url)), `${name}: ${url} -> ${onDisk(url)} does not exist`);
      /* The canonical raw name from the index must exist too (Paper 1's
         primary chunk name; Paper 2's name alias). */
      const rawName = sec.gz.replace(/\.gz$/, '');
      assert.ok(existsSync(onDisk(`./data/${rawName}`)), `${name}: ${rawName} must exist`);
      assert.ok(existsSync(onDisk(`./data/gz/${sec.gz}`)), `${name}: gz ${sec.gz} must exist`);
    }
  }
});

test('non-gzip fallback keeps ordinary names unchanged', async () => {
  const { EC, requested } = makeHarness();
  await EC.load('glossary');
  assert.deepEqual(requested, ['./data/glossary.json']);
  assert.ok(existsSync(onDisk(requested[0])));
});

test('gzip path still uses the compressed bank name', async () => {
  for (const index of [p1Index, p2Index]) {
    const sec = index.sections[index.sections.length - 1];
    const name = sec.loadName;
    const { EC, requested } = makeHarness({ gzip: true });
    await EC.load(name);
    assert.deepEqual(requested, [`./data/gz/${sec.gz}`]);
    assert.ok(existsSync(fileURLToPath(new URL(`data/gz/${sec.gz}`, root))));
  }
});
