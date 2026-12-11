/* Business share preview tags + About page.
 *
 * Static contract for the two items owned by meta-about:
 *   - Open Graph / Twitter / canonical / theme-color tags in learn/index.html,
 *     all with absolute https://gisfresh.me/ URLs, and a real 1200x630 PNG.
 *   - An `about` page in learn/site/info-pages.js at route #info/about, with
 *     honest copy, the verbatim site disclaimer and a report link, plus a
 *     footer link in learn/site/chrome.js.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const read = (f) => readFileSync(path.join(root, 'subjects/business', f), 'utf8');
const file = (f) => path.join(root, 'subjects/business', f);

const html = read('learn/index.html');
const infoPages = read('learn/site/info-pages.js');
const chrome = read('learn/site/chrome.js');

/* One meta/link value by attribute pair, e.g. meta(html, 'property', 'og:type'). */
function metaContent(source, attr, name) {
  const re = new RegExp('<meta[^>]*\\b' + attr + '="' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '"[^>]*>', 'i');
  const tag = re.exec(source);
  if (!tag) return null;
  const content = /content="([^"]*)"/i.exec(tag[0]);
  return content ? content[1] : '';
}
function linkHref(source, rel) {
  const re = new RegExp('<link[^>]*\\brel="' + rel + '"[^>]*>', 'i');
  const tag = re.exec(source);
  if (!tag) return null;
  const href = /href="([^"]*)"/i.exec(tag[0]);
  return href ? href[1] : '';
}

/* ---------------------------- share tags -------------------------------- */
test('share: Open Graph, Twitter and canonical tags use absolute gisfresh.me URLs', () => {
  const base = 'https://gisfresh.me/subjects/business/learn/';
  assert.equal(metaContent(html, 'property', 'og:type'), 'website');
  assert.equal(metaContent(html, 'property', 'og:site_name'), 'Fresh');
  assert.equal(metaContent(html, 'property', 'og:url'), base);
  assert.equal(linkHref(html, 'canonical'), base);

  const image = metaContent(html, 'property', 'og:image');
  assert.equal(image, base + 'assets/share-card.png', 'og:image is the real card PNG');
  assert.equal(metaContent(html, 'property', 'og:image:width'), '1200');
  assert.equal(metaContent(html, 'property', 'og:image:height'), '630');
  assert.ok(metaContent(html, 'property', 'og:image:alt'), 'og:image:alt is present');

  assert.equal(metaContent(html, 'name', 'twitter:card'), 'summary_large_image');
  assert.equal(metaContent(html, 'name', 'twitter:image'), image);

  for (const key of ['og:title', 'og:description', 'twitter:title', 'twitter:description']) {
    const attr = key.startsWith('og:') ? 'property' : 'name';
    const value = metaContent(html, attr, key);
    assert.ok(value && value.trim(), key + ' is present and not empty');
  }

  /* Existing head text is kept, and the CSP meta is not removed. */
  assert.match(html, /<title>EcBiz Business<\/title>/);
  assert.match(html, /<meta name="description" content="EcBiz Business:/);
  assert.match(html, /http-equiv="Content-Security-Policy"/);
});

test('share: theme-color matches the real page background and apple tag is skipped', () => {
  /* Default (Boardroom) theme body background: --lx-paper #f3f2ef, measured in
     the browser as rgb(243, 242, 239). */
  assert.equal(metaContent(html, 'name', 'theme-color'), '#f3f2ef');
  /* The repo has no apple-mobile-web-app tags anywhere, so none was invented. */
  assert.doesNotMatch(html, /apple-mobile-web-app/);
});

test('share: the card is a real 1200x630 raster PNG with a kept HTML source', () => {
  const png = file('learn/assets/share-card.png');
  assert.ok(existsSync(png), 'learn/assets/share-card.png exists');
  const bytes = readFileSync(png);
  assert.equal(bytes.slice(0, 8).toString('hex'), '89504e470d0a1a0a', 'PNG signature');
  assert.equal(bytes.readUInt32BE(16), 1200, 'PNG width');
  assert.equal(bytes.readUInt32BE(20), 630, 'PNG height');

  const src = read('learn/assets/share-card.html');
  assert.match(src, /width:\s*1200px;\s*height:\s*630px/, 'source page is exactly 1200x630');
  assert.match(src, /EcBiz Business/);
  assert.match(src, /6,000 Paper 1 cases/);
  assert.match(src, /3,000 Paper 2 case studies/);
});

/* ---------------------------- About page -------------------------------- */
function infoApi() {
  const window = {};
  const sandbox = { window, console, Object, String, Number, Array, Date, JSON };
  vm.createContext(sandbox);
  vm.runInContext(infoPages, sandbox, { filename: 'info-pages.js' });
  return window.BizInfoPages;
}

test('about: registered at #info/about like the existing info pages', () => {
  const api = infoApi();
  assert.ok(api, 'window.BizInfoPages is exposed');
  assert.ok(api.pages.includes('about'), 'pages includes about');
  assert.ok(api.isPage('about'));
  assert.equal(api.route('about'), '#info/about');
  assert.equal(api.title('about'), 'About');
  const entry = api.meta('about');
  assert.ok(entry.hint && entry.hint.length > 10, 'the registry entry has a hint');
});

test('about: honest copy, attribution and the verbatim disclaimer', () => {
  assert.match(infoPages, /renderAbout/);
  assert.match(infoPages, /name === 'about'/, 'mount() routes the about page');
  assert.match(infoPages, /Made by Jayden Tan\./);

  /* The disclaimer is the exact wording already used on Sources & coverage.
     Join adjacent string literals first so a line-wrapped literal still
     compares as one verbatim sentence. */
  const joined = infoPages.replace(/'\s*\+\s*'/g, '');
  const disclaimer = 'EcBiz is an independent, student-built revision platform. It is not affiliated with, endorsed by, ' +
    'or connected to Cambridge International. It is a revision aid, not an official qualification ' +
    'resource. Always check the official syllabus and mark scheme.';
  assert.ok(joined.includes(disclaimer), 'the disclaimer is kept verbatim');

  /* Plain-language claims from the brief. */
  assert.match(infoPages, /25 topic videos and 61 syllabus-point videos/);
  assert.match(infoPages, /12,000 multiple-choice questions/);
  assert.match(infoPages, /Qwen 3 0\.6B, about 650 MB/);
  assert.match(infoPages, /Marks are guidance, not official Cambridge marking/);
  assert.match(infoPages, /Nothing you write is uploaded/);
});

test('about: the report link opens the existing feedback form in a new tab', () => {
  const form = 'https://docs.google.com/forms/d/e/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw/viewform';
  assert.ok(infoPages.includes('window.BizFeedbackLink'), 'uses the shared feedback URL');
  assert.match(infoPages, /target="_blank" rel="noopener noreferrer" data-biz-report/);
  assert.ok(read('learn/site/feedback-link.js').includes(form), 'the form URL still matches feedback-link.js');
});

test('about: the footer links to it without dropping the existing links', () => {
  assert.match(chrome, /<a href="#info\/about">About<\/a>/);
  assert.match(chrome, /href="#tool\/progress"/);
  assert.match(chrome, /href="\.\.\/\.\.\/\.\.\/privacy\.html"/);
  assert.match(chrome, /data-biz-report/);
});
