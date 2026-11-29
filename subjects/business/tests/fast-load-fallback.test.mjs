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

test('non-gzip fallback requests real files for every section bank', async () => {
  for (const paper of [1, 2]) {
    for (let n = 1; n <= 6; n += 1) {
      const name = `paper${paper}.sections/paper${paper}-section-${n}`;
      const { EC, requested } = makeHarness(); // no DecompressionStream -> fallback
      await EC.load(name);
      assert.equal(requested.length, 1, `${name}: expected one plain fetch`);
      const url = requested[0];
      assert.match(url, /^\.\/data\/paper[12]\.sections\/section-\d+\.json$/,
        `${name}: fallback URL ${url} does not mirror the plain JSON layout`);
      assert.ok(existsSync(onDisk(url)), `${name}: ${url} -> ${onDisk(url)} does not exist`);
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
  const { EC, requested } = makeHarness({ gzip: true });
  await EC.load('paper1.sections/paper1-section-1');
  assert.deepEqual(requested, ['./data/gz/paper1.sections/paper1-section-1.json.gz']);
});
