// The preload blocks on the slow subject pages (scripts/preload-links.mjs). Run: node --test tests/preload-links.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { PAGES, apply } from '../scripts/preload-links.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

test('every preload block is up to date and points at real files', () => {
  for (const page of Object.keys(PAGES)) {
    const r = apply(page), html = readFileSync(join(ROOT, page), 'utf8');
    assert.equal(r.out, r.html, `${page}: a script tag or an import changed. Run: node scripts/preload-links.mjs`);
    assert.ok(r.lines > 0, `${page} has scripts to preload`);
    const block = html.slice(html.indexOf('<!-- fresh-preload'), html.indexOf('<!-- /fresh-preload -->'));
    assert.ok(html.indexOf('Content-Security-Policy') < html.indexOf('<!-- fresh-preload'), `${page}: the block comes after the policy`);
    const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map((m) => m[1]);
    for (const m of block.matchAll(/<link rel="(preload|modulepreload)"[^>]*href="([^"]+)">/g)) {
      assert.ok(existsSync(join(ROOT, dirname(page), m[2].split('?')[0])), `${page}: ${m[2]} exists`);
      // a plain script is preloaded under exactly the address its tag uses, or the browser would fetch it twice
      if (m[1] === 'preload') assert.ok(scripts.includes(m[2]), `${page}: ${m[2]} matches a script tag`);
    }
  }
});
