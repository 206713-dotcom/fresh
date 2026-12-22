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
const exploreCss = read('explore/explore-menu.css');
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

test('Explore pill is icon-only with an accessible name at 400px and below', () => {
  const small = findMedia(exploreCss, (c) => /max-width:\s*400px/.test(c));
  assert.ok(small, 'explore-menu.css has a <=400px media block');

  const btn = ruleWith(small.body, '.bar > .biz-explore .biz-explore-btn', 'width');
  assert.ok(btn, 'the pill is shrunk on narrow phones');
  assert.match(btn.body, /width:\s*44px/);
  assert.match(btn.body, /(height|min-height):\s*44px/);

  const label = ruleWith(small.body, '.biz-explore-label', 'clip-path');
  assert.ok(label, 'the label is visually hidden, not removed');
  assert.match(label.body, /position:\s*absolute/);
  assert.match(label.body, /clip-path:\s*inset\(50%\)/);
  assert.match(indexHtml, /class="biz-explore-label"[^>]*>\s*Explore\s*</,
    'the button keeps its visible-in-the-DOM label as its accessible name');

  const icon = ruleWith(small.body, '.biz-explore-btn::before', 'content');
  assert.ok(icon, 'a CSS-only icon replaces the hidden text');

  const phone = findMedia(deviceCss,
    (c, b) => /max-width:\s*620px/.test(c) && b.includes('.bar > .biz-explore'));
  assert.ok(phone, 'the phone header media block exists');
  const pill = ruleWith(phone.body, '.bar > .biz-explore', 'grid-row');
  assert.ok(pill, 'the phone header places the pill explicitly');
  assert.match(pill.body, /grid-row:\s*1/);
  assert.match(pill.body, /grid-column:\s*6\s*\/\s*-1/,
    'the pill shares the search row instead of taking a third row');
  const search = ruleWith(phone.body, '.bar .search', 'grid-column');
  assert.ok(search, 'the phone header sizes the search box');
  assert.match(search.body, /grid-column:\s*1\s*\/\s*span\s*6/,
    'search fills row 1 up to the Explore pill so the gap matches the 8px row gap');
  assert.match(search.body, /grid-row:\s*1/, 'search is pinned to row 1 beside the Explore pill');
});

test('old-workspace Explore panel is viewport-anchored, not pill-anchored', () => {
  const panel = ruleWith(exploreCss, '.fresh-subject-bar > .biz-explore .biz-explore-panel', 'position');
  assert.ok(panel, 'the workspace header panel has its own positioning rule');
  assert.match(panel.body, /position:\s*fixed/, 'it is centred in the viewport, not anchored to the mid-header pill');
  assert.match(panel.body, /left:\s*50%/);
  assert.match(panel.body, /translate:\s*-50%/);
  assert.doesNotMatch(panel.body, /right:\s*0/, 'the old right:0 anchor put 5 tiles off-screen at 1280px');
  assert.match(panel.body, /width:\s*min\(980px,\s*calc\(100vw - 24px\)\)/, 'it also fits a 390px phone');
});

test('inline notes/footer links get 44px touch targets on coarse pointers and tablets', () => {
  const touch = findMedia(deviceCss,
    (c) => /pointer:\s*coarse/.test(c) && /max-width:\s*1180px/.test(c));
  assert.ok(touch, 'the shared touch-target media block still exists');

  const inline = ruleWith(touch.body, '.hm-note a', '.vid-in a',
    '.biz-chrome-footer p > a', 'min-height');
  assert.ok(inline, 'the block covers the small inline links found in the audit');
  assert.match(inline.body, /display:\s*inline-flex/);
  assert.match(inline.body, /align-items:\s*center/);
  assert.match(inline.body, /min-height:\s*44px/);
});

test('the sticky header stays inside the viewport above 1180px and 1320px', () => {
  const sticky = findMedia(deviceCss,
    (c, b) => /min-width:\s*1181px/.test(c) && /\.bar\s*\{/.test(b));
  assert.ok(sticky, 'a rule tightens .bar from the sticky breakpoint upwards');
  assert.match(sticky.body, /\.bar\s*\{[^}]*flex-wrap:\s*wrap/,
    'the single-line flex row may wrap rather than overflow');
  assert.match(sticky.body, /\.bar\s*\{[^}]*min-height:\s*var\(--bar\)/);
  assert.match(sticky.body, /\.bar\s*>\s*\*\s*\{[^}]*min-width:\s*0/);

  const wide = findMedia(deviceCss,
    (c, b) => /min-width:\s*1321px/.test(c) && /\.bar\s*\{/.test(b));
  assert.ok(wide, 'a media rule covers widths above 1320px for .bar');
  assert.match(wide.body, /\.bar\s*\{[^}]*gap:/,
    'the old 1320px cutoff no longer restores a full-width gap');
});
