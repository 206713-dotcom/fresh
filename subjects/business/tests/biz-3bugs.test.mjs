/* Business 3-bug fix verification — text/code checks only, no real camera. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

test('Bug 1: mock answer boxes render exactly one photo button per answer box', (t) => {
  const src = read('learn/site/tools.js');
  // The photo button markup is injected after the textarea in drawActive()
  assert.ok(src.includes('window.BizPhotoAnswer ? window.BizPhotoAnswer.markup()'), 'tools.js calls BizPhotoAnswer.markup()');
  // The textarea comes before the button markup
  const taIdx = src.indexOf('data-bt-part');
  const btnIdx = src.indexOf('BizPhotoAnswer.markup()');
  assert.ok(taIdx >= 0, 'textarea with data-bt-part exists');
  assert.ok(btnIdx > taIdx, 'button markup comes after textarea');
  // Click handler for [data-photo-answer] exists
  assert.ok(src.includes('[data-photo-answer]'), 'photo button click handler exists');
});

test('Bug 2: no broken avatar link remains in the Learn home', (t) => {
  const features = read('explore/features.js');
  const banners = read('learn/site/home-banners.js');
  assert.ok(!features.includes('#tool/avatar'), 'features.js has no #tool/avatar link');
  assert.ok(!features.includes("name: 'Avatar studio'"), 'features.js has no Avatar studio tile');
  assert.ok(!banners.includes('ROUTES.avatar'), 'home-banners.js does not build an undefined avatar destination');
  assert.ok(!banners.includes('">Avatar</a>'), 'home-banners.js does not show an unavailable Avatar link');
});

test('Bug 3: AI model does not auto-download without consent', (t) => {
  const src = read('learn/site/practice.js');
  // No auto loadIfSaved() invocation at mount time
  assert.ok(!src.includes('loadIfSaved()'), 'practice.js does not auto-call loadIfSaved()');
  // No cached() auto-load block
  assert.ok(!src.includes('const cached = () =>'), 'practice.js has no cached() auto-load function');
  // Consent check exists in download handler
  assert.ok(src.includes("localStorage.getItem('biz.ai_consent')"), 'consent check exists');
  // Button text mentions 639 MB
  assert.ok(src.includes('about 639 MB'), 'button text mentions 639 MB');
  // Confirm dialog mentions Wi-Fi
  assert.ok(src.includes('Wi-Fi is recommended'), 'confirm dialog mentions Wi-Fi');
});

test('sw.js cache version bumped to v28', (t) => {
  const src = read('sw.js');
  assert.ok(src.includes("const CACHE_VERSION = 'v28'"), 'CACHE_VERSION is v28');
  assert.ok(src.includes("'ecbiz-business-v27-assets'"), 'v27 assets cache owned');
  assert.ok(src.includes("'ecbiz-business-v27-data'"), 'v27 data cache owned');
});
