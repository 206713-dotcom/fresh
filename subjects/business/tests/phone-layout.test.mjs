/* Static layout regression tests for the learn-site phone/desktop header audit.
 * Offline and deterministic: these read the shipped CSS/HTML only, no browser
 * and no network. They guard the rules that keep lesson cards visible, the
 * Explore pill inside the header, inline links at 44px, and the sticky bar
 * from overflowing just above its breakpoint.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const appCss = read('learn/site/app.css');
const deviceCss = read('learn/site/devices.css');
const calmCss = read('learn/site/calm.css');
const indexHtml = read('learn/index.html');

/* Drop comments so descriptive prose cannot satisfy an assertion. */
const code = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');

/** Every @media block, with its condition and brace-matched body. */
function mediaBlocks(css) {
  const out = [];
  const re = /@media\s+([^{]+)\{/g;
  let m;
  while ((m = re.exec(css)) !== null) {
    const start = re.lastIndex;
    let i = start, depth = 1;
    while (i < css.length && depth > 0) {
      if (css[i] === '{') depth++;
      else if (css[i] === '}') depth--;
      i++;
    }
    out.push({ condition: m[1].trim(), body: css.slice(start, i - 1) });
    re.lastIndex = i;
  }
  return out;
}
const findMedia = (css, pred) => mediaBlocks(code(css)).find(
  (b) => pred(b.condition, b.body));

/** Top-level rules inside a (comment-free) CSS fragment. */
function rules(css) {
  const out = [];
  const re = /([^{}]+)\{([^{}]*)\}/g;
  let m;
  while ((m = re.exec(css)) !== null) {
    out.push({ selector: m[1].trim().replace(/\s+/g, ' '), body: m[2].trim() });
  }
  return out;
}
const ruleWith = (css, ...parts) => rules(css).find((r) => {
  const s = r.selector + ' ' + r.body;
  return parts.every((p) => s.includes(p));
});

test('phone section overviews use one non-overflowing lesson-card column', () => {
  const phone = findMedia(appCss, (c) => /max-width:\s*620px/.test(c));
  assert.ok(phone, 'app.css has a 620px phone media block');

  const cards = ruleWith(phone.body, '.cards', 'grid-template-columns');
  assert.ok(cards, 'the phone block sets .cards grid-template-columns');
  assert.match(cards.body, /grid-template-columns:\s*minmax\(\s*0\s*,\s*1fr\s*\)\s*;/,
    'a single minmax(0, 1fr) column lets cards shrink inside their container');

  const topic = ruleWith(phone.body, '.topic', 'grid-template-columns');
  assert.ok(topic);
  assert.match(topic.body, /grid-template-columns:\s*62px\s+minmax\(\s*0\s*,\s*1fr\s*\)/,
    'the topic-main track may not force its min-content width');
  assert.match(topic.body, /overflow:\s*visible/,
    '.topic must not clip a card badge or title');

  const lcard = ruleWith(phone.body, '.lcard', 'min-width');
  assert.ok(lcard, 'cards may shrink below their content width');

  const meta = ruleWith(phone.body, '.topic-main h2 small', 'white-space');
  assert.ok(meta && /white-space:\s*normal/.test(meta.body),
    'the nowrap lesson-count label may not push the page sideways');
});

test('phones have five places along the bottom, and the Menu opens above them', () => {
  const phone = findMedia(calmCss, (c, b) => /max-width:\s*620px/.test(c) && b.includes('.bnav'));
  assert.ok(phone, 'calm.css has the phone block');
  assert.match(ruleWith(phone.body, '.bnav', 'position').body, /repeat\(5, minmax\(0, 1fr\)\)[\s\S]*position: fixed/);
  const nav = indexHtml.slice(indexHtml.indexOf('id="bnav"'), indexHtml.indexOf('</nav>', indexHtml.indexOf('id="bnav"')));
  assert.equal((nav.match(/<a /g) || []).length + (nav.match(/<div class="biz-explore"/g) || []).length, 5, 'four links and the Menu');
  assert.match(ruleWith(phone.body, '.bnav > a', 'min-height').body, /min-height: 52px/);
  assert.match(ruleWith(phone.body, '.bnav .biz-explore-panel', 'position').body, /position: fixed[\s\S]*bottom: calc\(var\(--bnav-h\)/);
  assert.match(phone.body, /\.gisp-floating \{ bottom: calc\(var\(--bnav-h\)/, 'GIS Points sits above the bottom bar');
});

test('inline notes/footer links get 44px touch targets on coarse pointers and tablets', () => {
  const touch = findMedia(deviceCss,
    (c) => /pointer:\s*coarse/.test(c) && /max-width:\s*1180px/.test(c));
  assert.ok(touch, 'the shared touch-target media block still exists');

  const inline = ruleWith(touch.body, '.hm-note a',
    '.biz-chrome-footer p > a', 'min-height');
  assert.ok(inline, 'the block covers the small inline links found in the audit');
  assert.match(inline.body, /display:\s*inline-flex/);
  assert.match(inline.body, /align-items:\s*center/);
  assert.match(inline.body, /min-height:\s*44px/);
});
