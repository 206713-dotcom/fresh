/* Formulas tool — the Cambridge 0264 "Formulas and ratios" page.
 *
 * Guards four things that must not regress:
 * 1. The syllabus list: exactly 17 formulas, in syllabus order, in 4 groups
 *    (1 marketing / 7 production / 7 finance / 2 liquidity). A different
 *    count or order is a content bug, not a styling tweak.
 * 2. The two Cambridge corrections: Total variable cost is
 *    "variable cost per unit × number of units" (not a divide) and Margin of
 *    safety is a subtraction (not a divide). Break-even carries the
 *    contribution-per-unit note; the liquidity cards carry the ratio note.
 * 3. Live search: name-or-group matching, count line, empty state.
 * 4. Wiring: the Explore Formulas tile is learn-only (#tool/formulas) and never
 *    sends the workspace to chapter sheets, and the page is registered in
 *    tools.js / app.js.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { newSandbox } from './fixtures/tools-dom.mjs';

const site = new URL('../learn/site/', import.meta.url);
const FORMULAS = new URL('formulas.js', site);
const TOOLS = new URL('tools.js', site);
const APP = new URL('app.js', site);
const INDEX = new URL('../learn/index.html', import.meta.url);
const FEATURES = new URL('../explore/features.js', import.meta.url);

const skip = !existsSync(FORMULAS) ? 'formulas.js missing' : false;

const NAMES = [
  'Market share',
  'Labour productivity',
  'Total variable cost',
  'Variable cost per unit',
  'Total cost',
  'Average cost',
  'Break-even output',
  'Margin of safety',
  'Revenue',
  'Gross profit',
  'Profit',
  'Working capital',
  'Profit margin',
  'Gross profit margin',
  'Return on capital employed (ROCE)',
  'Current ratio',
  'Acid test ratio',
];
const GROUPS = [
  ['marketing', 'Marketing', 1],
  ['production', 'Production', 7],
  ['finance', 'Business finance', 7],
  ['liquidity', 'Liquidity ratios', 2],
];

function mountPage() {
  const h = newSandbox();
  h.run(FORMULAS);
  const host = h.document.body.appendChild(h.document.createElement('div'));
  const stop = h.window.BizFormulas.mount(host);
  return { h, host, stop };
}

/* The fixture has no dispatchEvent; fire whatever input listener is wired. */
function type(host, value) {
  const input = host.querySelector('[data-bf-q]');
  assert.ok(input, 'search input is rendered');
  input.value = value;
  const ev = { type: 'input', target: input };
  let fired = 0;
  for (const t of [input, host.querySelector('.bf'), host]) {
    const fns = t && t.listeners && t.listeners.input;
    if (fns && fns.length) { fns.slice().forEach(fn => fn(ev)); fired += 1; }
  }
  assert.ok(fired > 0, 'mount wires an input listener');
}

const cards = host => host.querySelectorAll('[data-bf-card]');
const visible = host => cards(host).filter(c => !c.hidden);
const names = host => host.querySelectorAll('.bf-name').map(e => e.textContent);
const count = host => host.querySelector('[data-bf-count]').textContent;

function cardByName(host, name) {
  const card = cards(host).find(c => c.getAttribute('data-name') === name.toLowerCase());
  assert.ok(card, `card "${name}" is rendered`);
  return card;
}

/* ---------- 1. Every formula, in order, in its group ---------- */
test('renders exactly the 17 syllabus formulas in order, in 4 groups', { skip }, () => {
  const { host } = mountPage();
  assert.equal(cards(host).length, 17, 'exactly 17 formula cards');
  assert.deepEqual(names(host), NAMES, 'card names follow the syllabus order');
  assert.deepEqual(cards(host).map(c => Number(c.getAttribute('data-n'))),
    Array.from({ length: 17 }, (_, i) => i + 1), 'data-n runs 1..17');

  const sections = host.querySelectorAll('[data-bf-section]');
  assert.equal(sections.length, 4, 'four group sections');
  assert.deepEqual(sections.map(s => s.getAttribute('data-bf-section')),
    GROUPS.map(g => g[0]), 'group sections in syllabus order');
  sections.forEach((section, i) => {
    const [id, title, size] = GROUPS[i];
    assert.equal(section.querySelectorAll('[data-bf-card]').length, size, `${id} has ${size} cards`);
    assert.ok(section.querySelector('.bf-group-head').textContent.startsWith(title), `${id} heading reads ${title}`);
  });
});

/* ---------- 2. Typeset pieces + the Cambridge corrections ---------- */
test('cards show their formula, unit and the Cambridge notes', { skip }, () => {
  const { host } = mountPage();

  const share = cardByName(host, 'Market share');
  assert.equal(share.querySelector('.bf-num').textContent, 'Sales revenue of the business');
  assert.equal(share.querySelector('.bf-den').textContent, 'Total sales revenue for the whole market');
  assert.equal(share.querySelector('.bf-tail').textContent, '× 100');
  assert.equal(share.querySelector('.bf-result').textContent, '%');

  const tvc = cardByName(host, 'Total variable cost');
  assert.match(tvc.querySelector('.bf-inline').textContent, /Variable cost per unit × number of units/);
  assert.doesNotMatch(tvc.querySelector('.bf-inline').textContent, /\/|÷/, 'not the old divide version');

  const mos = cardByName(host, 'Margin of safety');
  assert.equal(mos.querySelector('.bf-inline').textContent,
    'Actual number of sales − break-even number of sales', 'a subtraction, not a divide');

  const be = cardByName(host, 'Break-even output');
  assert.match(be.querySelector('.bf-note').textContent, /Contribution per unit/);

  for (const name of ['Current ratio', 'Acid test ratio']) {
    const card = cardByName(host, name);
    assert.match(card.querySelector('.bf-note').textContent, /ratio \(: 1\) or as a number/);
    assert.equal(card.querySelector('.bf-result').textContent, 'ratio');
  }
});

/* ---------- 3. Live search filtering ---------- */
test('search filters cards, groups and the count line without timers', { skip }, () => {
  const { host } = mountPage();

  type(host, 'margin');
  assert.deepEqual(visible(host).map(c => c.querySelector('.bf-name').textContent),
    ['Margin of safety', 'Profit margin', 'Gross profit margin'], 'margin shows the three margin formulas');
  assert.equal(cardByName(host, 'Revenue').hidden, true, 'unrelated Revenue card is hidden');
  assert.equal(cardByName(host, 'Total cost').hidden, true, 'unrelated Total cost card is hidden');
  assert.equal(count(host), '3 of 17 formulas');

  /* Groups follow their cards: "margin" leaves Marketing (market share) and
     Liquidity empty, and keeps Production (margin of safety) and Business
     finance (profit margin, gross profit margin) visible. */
  const sections = host.querySelectorAll('[data-bf-section]');
  const sectionById = id => sections.find(s => s.getAttribute('data-bf-section') === id);
  for (const id of ['marketing', 'liquidity']) {
    assert.equal(sectionById(id).hidden, true, `${id} group is hidden when nothing matches`);
  }
  for (const id of ['production', 'finance']) {
    assert.equal(sectionById(id).hidden, false, `${id} group stays visible while it has matches`);
  }
  /* The badge counts what is on screen, not the whole group. */
  assert.equal(sectionById('production').querySelector('.bf-group-n').textContent, '1',
    'Production badge counts the one matching card');
  assert.equal(sectionById('finance').querySelector('.bf-group-n').textContent, '2',
    'Business finance badge counts its two margin cards');

  type(host, 'production');
  assert.equal(visible(host).length, 7, 'group title "Production" matches its 7 formulas');

  type(host, 'liquidity');
  assert.equal(visible(host).length, 2, 'group title "Liquidity ratios" matches its 2 formulas');

  type(host, '');
  assert.equal(visible(host).length, 17, 'clearing the query restores all 17');
  assert.equal(count(host), '17 formulas');
  assert.deepEqual(host.querySelectorAll('.bf-group-n').map(e => e.textContent), ['1', '7', '7', '2'],
    'clearing the query restores the full group badges');

  type(host, 'zzzz');
  assert.equal(visible(host).length, 0, 'no cards for a nonsense query');
  assert.equal(host.querySelector('[data-bf-empty]').hidden, false, 'empty state is shown');
});

/* ---------- 4. Pure search() agrees with the DOM ---------- */
test('search() is the same pure filter the DOM uses', { skip }, () => {
  const { h } = mountPage();
  const api = h.window.BizFormulas;

  /* Array.from keeps the result in this realm: values returned from the vm
     carry that realm's Array prototype, which deepStrictEqual rejects. */
  assert.deepEqual(Array.from(api.search('margin'), f => f.name),
    ['Margin of safety', 'Profit margin', 'Gross profit margin']);
  assert.equal(api.search('').length, 17, 'empty query returns all 17');
  assert.equal(api.search('   ').length, 17, 'whitespace query returns all 17');
  assert.deepEqual(Array.from(api.search('  Revenue  '), f => f.name), ['Revenue'], 'query is trimmed');
  assert.equal(api.search('zzzz').length, 0);
});

/* ---------- 5. Explore tile points the learn site at the new page ---------- */
test('Explore Formulas tile sends learn to #tool/formulas, and is learn-only', () => {
  const h = newSandbox();
  h.run(FEATURES);
  const groups = h.window.BizExploreFeatures.groups;
  const tiles = groups.flatMap(g => g.items).filter(i => i.name === 'Formulas');

  assert.equal(tiles.length, 1, 'exactly one tile named Formulas');
  const tile = tiles[0];
  assert.equal(tile.hrefs.learn, '#tool/formulas', 'learn site opens the Formulas tool');
  /* Array.from keeps the result in this realm: vm arrays carry that realm's
     Array prototype, which deepStrictEqual rejects. */
  assert.deepEqual(Array.from(tile.sites), ['learn'], 'the tile is learn-only');
  assert.ok(!tile.sites.includes('workspace'), 'the tile is not offered on the workspace');
  /* The workspace has no Formulas view, so it must not fall back to sheets. */
  assert.notEqual(tile.hrefs.workspace, '?open=chapter-sheets', 'workspace is never sent to chapter sheets');
  assert.match(tile.desc, /17/, 'desc mentions the 17 formulas');
  assert.match(tile.desc, /search/i, 'desc mentions search');
});

test('the Formulas tile never sends the workspace to chapter sheets', () => {
  const h = newSandbox();
  h.run(FEATURES);
  const items = h.window.BizExploreFeatures.groups.flatMap(g => g.items);
  const tiles = items.filter(i => i.name === 'Formulas');

  assert.equal(tiles.length, 1, 'exactly one tile named Formulas across all groups');
  const tile = tiles[0];
  assert.notEqual(tile.hrefs.workspace, '?open=chapter-sheets', 'the workspace is never sent to chapter sheets');
  assert.ok(!tile.sites.includes('workspace'), 'the workspace does not offer the Formulas tile');

  const sheets = items.filter(i => i.name === 'One-page sheets');
  assert.equal(sheets.length, 1, 'exactly one One-page sheets tile');
  assert.equal(sheets[0].hrefs.workspace, '?open=chapter-sheets', 'the sheets route still works on the workspace');
});

/* ---------- 6. Wiring: index.html + tools.js + app.js ---------- */
test('learn/index.html loads formulas.js/css and a fresh features.js', () => {
  const html = readFileSync(INDEX, 'utf8');
  const app = readFileSync(APP, 'utf8');
  assert.match(html, /site\/formulas\.js\?v=5/, 'formulas.js is loaded, versioned');
  assert.match(html, /site\/formulas\.css\?v=\d+/, 'formulas.css is loaded, versioned');
  assert.doesNotMatch(html, /site\/formula-exercise\.js/, 'formula-exercise.js is not in the eager script list');
  assert.match(app, /site\/formula-exercise\.js\?v=4/, 'formula-exercise.js is loaded on first use, versioned');
  assert.match(html, /site\/formula-exercise\.css\?v=\d+/, 'formula-exercise.css is loaded, versioned');
  assert.doesNotMatch(html, /features\.js\?v=biz-explore1/, 'features.js is version-bumped');
  assert.match(html, /features\.js\?v=[\w.-]+/, 'features.js still has a version tag');
});

test('tools.js registers the formulas page and delegates to BizFormulas.mount', () => {
  const src = readFileSync(TOOLS, 'utf8');
  assert.match(src, /\['formulas', 'Formulas'/, 'the tool list has a formulas entry');
  assert.match(src, /PAGES\.formulas\s*=/, 'PAGES.formulas is defined');
  assert.match(src, /window\.BizFormulas\.mount/, 'the page delegates to BizFormulas.mount');
});

test('app.js lists formulas in TOOL_NAMES', () => {
  const src = readFileSync(APP, 'utf8');
  const list = /TOOL_NAMES\s*=\s*\[([^\]]*)\]/.exec(src);
  assert.ok(list, 'TOOL_NAMES array is present');
  assert.match(list[1], /'formulas'/, 'formulas is a recognised tool route');
});
