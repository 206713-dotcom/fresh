/* Strictness harness gate: runs subjects/business/tools/test-marker-strict.js
 * so the points-required caps and level guardrails are checked by the normal
 * `node --test subjects/business/tests/*.test.mjs` run, not only by hand. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const tool = fileURLToPath(new URL('../tools/test-marker-strict.js', import.meta.url));

test('marker strictness harness passes every case', () => {
  const out = execFileSync(process.execPath, [tool], { encoding: 'utf8', maxBuffer: 8 << 20 });
  assert.match(out, /^PASS /m, 'harness printed PASS lines');
  assert.ok(!/^FAIL /m.test(out), 'no FAIL lines');
  const done = /(\d+)\/(\d+) passed, 0 failed\./.exec(out);
  assert.ok(done, 'harness summary says 0 failed');
  assert.equal(done[1], done[2], 'all cases passed');
});
