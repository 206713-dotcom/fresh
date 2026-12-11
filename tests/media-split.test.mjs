// MP3s live in the fresh-media repo (Junyi-chai/fresh-media) so Fresh stays under the GitHub Pages 1 GB limit.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

test('no MP3 is committed to Fresh: they go in the fresh-media repo at the same path', () => {
  const mp3 = execFileSync('git', ['ls-files', '*.mp3'], { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean);
  assert.deepEqual(mp3, [], 'move these to github.com/Junyi-chai/fresh-media and load them from https://junyi-chai.github.io/fresh-media/<path>');
});
