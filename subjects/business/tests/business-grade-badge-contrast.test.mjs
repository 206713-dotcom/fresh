/* My progress grade badges (A*, A, B, C, D, U) must clear WCAG AA 4.5:1 in
 * every theme. The badge ink colours live in theme-shop.js LIVE_VARS as
 * --grade-good / --grade-mid / --grade-warn / --grade-bad, and the My progress
 * CSS in learn/site/views/progress.js uses them. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8');

function liveVars() {
  const src = read('learn/site/theme-shop.js');
  const start = src.indexOf('var LIVE_VARS = ');
  const end = src.indexOf('var THEME_KNOWN', start);
  assert.ok(start >= 0 && end > start, 'LIVE_VARS block found');
  const literal = src.slice(start + 'var LIVE_VARS = '.length, end).trim().replace(/;\s*$/, '');
  return new Function('return (' + literal + ')')();
}
function lum(hex) {
  const h = String(hex).replace('#', '');
  const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
  const v = [0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16) / 255)
    .map(c => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
}
function contrast(a, b) {
  const la = lum(a), lb = lum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
function rootVar(name) {
  const css = read('learn/site/app.css');
  const m = new RegExp('--' + name + ':\\s*(#[0-9a-fA-F]{3,6})').exec(css);
  assert.ok(m, 'app.css defines --' + name);
  return m[1];
}

test('every My progress grade badge clears 4.5:1 in every theme', () => {
  const vars = liveVars();
  const progress = read('learn/site/views/progress.js');
  for (const cls of ['good', 'mid', 'warn', 'bad']) {
    assert.ok(progress.includes('.lp-grade.' + cls + '{') && progress.includes('var(--grade-' + cls),
      'progress badge ' + cls + ' uses its --grade-' + cls + ' token');
  }
  const badTint = rootVar('bad-tint');
  for (const theme of ['daylight', 'midnight', 'sepia', 'blueprint', 'sakura']) {
    const t = vars[theme];
    assert.ok(t, theme + ' theme exists');
    const pairs = [
      ['good', t['--grade-good'], t['--good-tint']],
      ['mid', t['--grade-mid'], t['--tint']],
      ['warn', t['--grade-warn'], t['--sun-tint']],
      ['bad', t['--grade-bad'], badTint]
    ];
    for (const [kind, fg, bg] of pairs) {
      assert.ok(/^#[0-9a-fA-F]{6}$/.test(fg || ''), theme + ' has a hex --grade-' + kind);
      const c = contrast(fg, bg);
      assert.ok(c >= 4.5, `${theme} ${kind} badge ${fg} on ${bg} is ${c.toFixed(2)}:1, needs 4.5:1`);
    }
  }
});
