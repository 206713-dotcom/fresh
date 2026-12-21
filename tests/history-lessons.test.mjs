// History lessons (subjects/history-lessons/*.json): one per section of every topic, well formed (FORMAT.md there)
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('every History section has its lesson, in the right shape', () => {
  const out = execFileSync('node', [fileURLToPath(new URL('../subjects/history-lessons/check.mjs', import.meta.url))], { encoding: 'utf8' });
  assert.match(out, /^68 sections checked\.$/m, out);
});
