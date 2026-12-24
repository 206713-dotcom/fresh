// Business 0264 "Study formulas" data contract. Run: node --test tests/business-mock-formulas.test.mjs
//
// The Study formulas tab (learn/site/mock-formulas.js) is built from three shipped
// files, and this test pins the merged, de-duplicated list so the UI cannot drift:
//   learn/site/formulas.js      the official 17 "Formulas and ratios" (the spine)
//   data/glossary.json          terms that carry a `formula` (+ worked examples)
//   data/one-page-sheets.json   visuals of kind "formula" and "metrics"
// If a source changes, update the tab and this test together.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const require = createRequire(import.meta.url);
const root = fileURLToPath(new URL('../', import.meta.url));
const read = (f) => readFileSync(root + f, 'utf8');
const glossary = require('../subjects/business/data/glossary.json');
const sheets = require('../subjects/business/data/one-page-sheets.json');

// --- the official list, read out of the file the Formulas page ships ---
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(read('subjects/business/learn/site/formulas.js'), sandbox);
const official = sandbox.window.BizFormulas.FORMULAS;

// --- independent merge (deliberately not shared with the app code) ---
const ALIAS = new Map([
  ['added value', 'adding value'],
  ['contribution', 'contribution per unit'],
  ['acid test', 'acid test ratio'],
]);

const canon = (name) => {
  const base = String(name)
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\bformula\b/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/s$/, '');
  return ALIAS.get(base) || base;
};

const tokenText = (tokens) => tokens.map((t) => (t.kind === 'operator' ? t.value : t.label)).join(' ');

const sheetEntries = () => {
  const out = [];
  for (const sheet of sheets) {
    for (const block of sheet.blocks) {
      for (const v of block.visuals || []) {
        if (v.kind === 'formula') {
          out.push({
            name: String(v.title || '').replace(/\s*formula$/i, ''),
            formula: tokenText(v.tokens),
            unit: `Unit ${sheet.code}: ${sheet.title}`,
            note: v.note || '',
          });
        } else if (v.kind === 'metrics') {
          for (const item of v.items) out.push({ name: item.label, formula: item.formula, unit: `Unit ${sheet.code}: ${sheet.title}`, note: item.note || '' });
        }
      }
    }
  }
  return out;
};

const glossaryFormulas = glossary.filter((t) => typeof t.formula === 'string' && t.formula.trim() !== '');
const rawSheet = sheetEntries();
// Block 3.4 "Price" mixes a real formula with a decision rule; the rule is not a calculation.
const sheetCalculations = rawSheet.filter((e) => !/^choose by$/i.test(e.name.trim()));

const merged = new Map();
for (const f of official) {
  merged.set(canon(f.name), { name: f.name, formula: f.expr, unit: f.unit, source: 'official' });
  merged.set(canon(String(f.id).replace(/-/g, ' ')), merged.get(canon(f.name)));
}
const extras = [];
for (const t of glossaryFormulas) {
  const k = canon(t.term);
  if (merged.has(k)) { merged.get(k).example = t.exampleContext || ''; continue; }
  const item = { name: t.term, formula: t.formula, unit: t.unit || '', source: 'glossary', example: t.exampleContext || '' };
  merged.set(k, item); extras.push(item);
}
for (const e of sheetCalculations) {
  const k = canon(e.name);
  if (merged.has(k)) continue;
  const item = { name: e.name, formula: e.formula, unit: e.unit || '', source: 'sheets', note: e.note || '' };
  merged.set(k, item); extras.push(item);
}
const items = [...new Set(merged.values())];
const byName = new Map(items.map((m) => [canon(m.name), m]));
// "ROCE" and "Acid test" are how a student says the official entries by name.
for (const f of official) byName.set(canon(String(f.id).replace(/-/g, ' ')), byName.get(canon(f.name)));
const pick = (name) => {
  const hit = byName.get(canon(name));
  assert.ok(hit, `no merged item for "${name}"`);
  return hit;
};
const officialBy = (name) => {
  const hit = official.find((f) => canon(f.name) === canon(name) || canon(String(f.id).replace(/-/g, ' ')) === canon(name));
  assert.ok(hit, `no official formula for "${name}"`);
  return hit;
};

// --- the contract ---

test('the official Cambridge 0264 list still has 17 formulas', () => {
  assert.equal(official.length, 17, 'site/formulas.js changed: the Study formulas tab and this test must follow');
  assert.equal(official.map((f) => f.n).join(','), Array.from({ length: 17 }, (_, i) => i + 1).join(','));
});

test('glossary keeps exactly 20 formula terms', () => {
  assert.equal(
    glossaryFormulas.length,
    20,
    `glossary.json now has ${glossaryFormulas.length} terms with a formula, not 20. ` +
      'Add or remove the matching card in the Study formulas tab, then update the merged count in this test.',
  );
});

test('one-page-sheets supply 23 formula/metric entries, one of them a decision rule', () => {
  assert.equal(rawSheet.length, 23);
  assert.equal(rawSheet.filter((e) => /^choose by$/i.test(e.name.trim())).length, 1);
  assert.equal(sheetCalculations.length, 22);
});

test('merged de-duplicated list is 28 formulas', () => {
  assert.equal(items.length, 28);
  // 17 official + 9 glossary-only + 2 sheet-only (cost-plus price, the accounting equation)
  assert.equal(items.filter((m) => m.source === 'official').length, 17);
  assert.equal(items.filter((m) => m.source === 'glossary').length, 9);
  assert.equal(items.filter((m) => m.source === 'sheets').length, 2);
  assert.equal(extras.length, 11);
  assert.equal(17 + extras.length, items.length);
});

test('the extras are exactly the formulas the official list leaves out', () => {
  assert.deepEqual(
    extras.map((m) => m.name).sort(),
    [
      'Adding Value', 'Capital Employed', 'Closing Balance', 'Contribution Per Unit', 'Cost of Sales',
      'Cost-plus price', 'Net Cash Flow', 'Productivity', 'The accounting equation',
      'Total Assets', 'Total Liabilities',
    ].sort(),
  );
});

test('every merged item has a name, a formula and a unit group', () => {
  for (const m of items) {
    assert.ok(m.name && m.name.trim(), 'merged item with an empty name');
    assert.ok(m.formula && m.formula.trim(), `${m.name} has an empty formula`);
    assert.ok(m.unit && m.unit.trim(), `${m.name} has no unit label`);
  }
});

test('no two merged items share a normalised name', () => {
  const seen = new Map();
  for (const m of items) {
    const k = canon(m.name);
    assert.ok(!seen.has(k), `"${m.name}" duplicates "${seen.get(k)}" after normalisation`);
    seen.set(k, m.name);
  }
  assert.equal(seen.size, 28);
});

test('spot checks match the verbatim source text', () => {
  // the official list's own wording, units included
  const officialCases = [
    ['Break-even output', 'Break-even output = fixed costs / contribution per unit = units', 'units'],
    ['ROCE', 'Return on capital employed (ROCE) = profit / capital employed × 100 = %', '%'],
    ['Current ratio', 'Current ratio = current assets : current liabilities', 'ratio'],
    ['Margin of safety', 'Margin of safety = actual number of sales − break-even number of sales = units', 'units'],
    ['Gross profit margin', 'Gross profit margin = gross profit / revenue × 100 = %', '%'],
    ['Acid test ratio', 'Acid test ratio = (current assets − inventory) : current liabilities', 'ratio'],
  ];
  for (const [name, expr, unit] of officialCases) {
    const src = officialBy(name);
    assert.equal(src.expr, expr, `source text for ${name} changed`);
    assert.equal(src.unit, unit, `unit for ${name} changed`);
    const m = pick(name);
    assert.equal(m.formula, expr, `merged formula for ${name} is not the official wording`);
  }
  // the glossary-only ones keep the glossary wording
  assert.equal(pick('Capital employed').formula, 'Capital Employed = Non-current Assets + Current Assets - Current Liabilities');
  assert.equal(pick('Total Assets').formula, 'Total Assets = Non-current Assets + Current Assets');
  // the sheet-only ones keep the sheet wording
  assert.equal(pick('The accounting equation').formula, 'Assets = Liabilities + Equity');
  assert.equal(pick('Cost-plus price').formula, 'unit cost + markup');
});

test('the official list wins where a source words the same formula differently', () => {
  // the glossary says "Fixed Costs / (Price - Variable Cost Per Unit)" and
  // "Total Costs = Total Fixed Costs + Total Variable Costs": the official
  // wording is what the tab shows, so a student never sees two versions.
  assert.equal(pick('Break-even output').formula, officialBy('Break-even output').expr);
  assert.equal(pick('Total cost').formula, officialBy('Total cost').expr);
  assert.equal(pick('Market share').formula, officialBy('Market share').expr);
  // and gross profit (a cash amount) never merges with gross profit margin (a ratio)
  assert.notEqual(pick('Gross profit').formula, pick('Gross profit margin').formula);
});

test('the tab and its countdown are wired into the live mock screen', () => {
  const html = read('subjects/business/learn/index.html');
  const tools = read('subjects/business/learn/site/tools.js');
  assert.match(html, /site\/mock-formulas\.js\?v=/, 'learn/index.html does not load the formulas tab');
  assert.match(html, /mock-date\.js\?v=/, 'learn/index.html does not load the shared mock date');
  assert.match(tools, /data-mf-tab="\$\{id\}"/, 'the chooser lost its tab strip');
  assert.match(tools, /BizMockFormulas\.mount/, 'the chooser no longer mounts the formulas tab');
  // the countdown must come from the shared module, never a second copy of the date
  assert.match(tools, /FreshMockDate/);
  assert.doesNotMatch(tools, /2027-01-11/, 'the mock date is hardcoded in the mock screen');
});
