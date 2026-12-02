/* Achievements header test — the dialog header must be a fixed navy band,
 * matching the checklist header (js/views/checklist.js VS.header), and every
 * text/coin colour on it must clear WCAG AA (>= 4.5:1).
 *
 * Verifies that:
 * 1. site.css .ms-ach-header background equals the checklist header background
 * 2. Contrast of header text/subtitle/coins clears 4.5:1
 * 3. misc.js no longer relies on theme-dependent utilities for the header
 * 4. There is no .dark-scoped override — the header is theme-independent
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../site.css', import.meta.url), 'utf8');
const miscSrc = readFileSync(new URL('../js/views/misc.js', import.meta.url), 'utf8');
const checklistSrc = readFileSync(new URL('../js/views/checklist.js', import.meta.url), 'utf8');

/* ---------- helpers ---------- */
function hexToRgb(hex) {
  const h = hex.replace('#', '').trim();
  const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function srgbToLinear(c) {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

function relativeLuminance(rgb) {
  const [r, g, b] = rgb.map(srgbToLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(fgRgb, bgRgb) {
  const l1 = relativeLuminance(fgRgb);
  const l2 = relativeLuminance(bgRgb);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

/* Composite an rgba() foreground/background over an opaque base colour. */
function compositeOver(rgba, baseRgb) {
  const m = rgba.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)/);
  assert.ok(m, `could not parse colour: ${rgba}`);
  const [r, g, b] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const a = m[4] === undefined ? 1 : Number(m[4]);
  return [
    Math.round(r * a + baseRgb[0] * (1 - a)),
    Math.round(g * a + baseRgb[1] * (1 - a)),
    Math.round(b * a + baseRgb[2] * (1 - a)),
  ];
}

/* Pull the body of the first `.ms-ach-header{...}` rule. */
function achHeaderRule() {
  const m = css.match(/\.ms-ach-header\s*\{([^}]*)\}/);
  assert.ok(m, '.ms-ach-header rule exists in site.css');
  return m[1];
}

/* ---------- Test: backgrounds match the checklist header ---------- */
test('Achievements header background matches the checklist header (#0F2042)', () => {
  const headerRule = achHeaderRule();
  const bgMatch = headerRule.match(/background\s*:\s*(#[0-9a-fA-F]{3,6})/);
  assert.ok(bgMatch, '.ms-ach-header declares a hex background');
  const achBg = bgMatch[1].toLowerCase();

  const vsHeader = checklistSrc.match(/header\s*:\s*"([^"]*)"/);
  assert.ok(vsHeader, 'checklist.js exposes VS.header');
  const clBgMatch = vsHeader[1].match(/background\s*:\s*(#[0-9a-fA-F]{3,6})/);
  assert.ok(clBgMatch, 'VS.header declares a hex background');

  assert.equal(achBg, clBgMatch[1].toLowerCase(), 'header backgrounds are identical');
  assert.equal(achBg, '#0f2042', 'header background is the navy #0F2042');
});

/* ---------- Test: WCAG contrast of header colours ---------- */
test('Header text, subtitle and coin colours clear WCAG AA (4.5:1)', () => {
  const headerRule = achHeaderRule();
  const bgHex = headerRule.match(/background\s*:\s*(#[0-9a-fA-F]{3,6})/)[1];
  const base = hexToRgb(bgHex);

  const colorMatch = headerRule.match(/color\s*:\s*(#[0-9a-fA-F]{3,6})/);
  assert.ok(colorMatch, '.ms-ach-header declares a hex text colour');
  const textContrast = contrast(hexToRgb(colorMatch[1]), base);
  assert.ok(textContrast >= 4.5, `#fff on ${bgHex} contrast ${textContrast.toFixed(2)} >= 4.5`);

  const subMatch = css.match(/\.ms-ach-header\s+\.ms-ach-sub\s*\{([^}]*)\}/);
  assert.ok(subMatch, '.ms-ach-sub rule exists');
  const subColor = subMatch[1].match(/color\s*:\s*(rgba?\([^)]*\))/);
  assert.ok(subColor, '.ms-ach-sub declares a colour');
  const subContrast = contrast(compositeOver(subColor[1], base), base);
  assert.ok(subContrast >= 4.5, `subtitle contrast ${subContrast.toFixed(2)} >= 4.5`);

  const coinsMatch = css.match(/\.ms-ach-header\s+\.ms-ach-coins\s*\{([^}]*)\}/);
  assert.ok(coinsMatch, '.ms-ach-coins rule exists');
  const coinColor = coinsMatch[1].match(/color\s*:\s*(#[0-9a-fA-F]{3,6})/);
  const coinBg = coinsMatch[1].match(/background\s*:\s*(rgba?\([^)]*\))/);
  assert.ok(coinColor && coinBg, '.ms-ach-coins declares colour and background');
  const coinBgComposite = compositeOver(coinBg[1], base);
  const coinContrast = contrast(hexToRgb(coinColor[1]), coinBgComposite);
  assert.ok(coinContrast >= 4.5, `coin contrast ${coinContrast.toFixed(2)} >= 4.5`);
});

/* ---------- Test: misc.js no longer uses theme utilities on the header ---------- */
test('misc.js achHeader uses the semantic hook, not theme-dependent utilities', () => {
  const m = miscSrc.match(/achHeader\s*:\s*"([^"]*)"/);
  assert.ok(m, 'misc.js defines CLS.achHeader');
  const cls = m[1];
  assert.match(cls, /\bms-ach-header\b/, 'achHeader carries ms-ach-header');
  assert.doesNotMatch(cls, /\bbg-white\b/, 'achHeader drops bg-white');
  assert.doesNotMatch(cls, /dark:bg-neutral-900/, 'achHeader drops dark:bg-neutral-900');

  assert.match(miscSrc, /\bms-ach-sub\b/, 'subtitle uses ms-ach-sub');
  assert.match(miscSrc, /\bms-ach-coins\b/, 'coin pill uses ms-ach-coins');
  assert.match(miscSrc, /\bms-ach-points-label\b/, 'GIS Points label uses ms-ach-points-label');
});

/* ---------- Test: header is theme-independent ---------- */
test('site.css has no .dark-scoped override for the achievements header', () => {
  const darkOverride = /\.dark[^{]*\.ms-ach-header[^{]*\{[^}]*background/;
  assert.doesNotMatch(css, darkOverride, 'no .dark .ms-ach-header background override');
  assert.doesNotMatch(css, /\.ms-ach-header[^{]*\.dark\b/, 'no .dark variant of .ms-ach-header');
});
