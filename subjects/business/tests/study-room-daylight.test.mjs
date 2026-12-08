/* Daylight Study space repair — guards the part 5 block at the end of luxe.css.
 *
 * The whole point of that block is that it can only ever apply in Daylight
 * (html.lx-on, which luxe.js removes whenever html.dark is set) and only inside
 * the Study space room (.bt-room, which exists solely on #tool/focus). If a
 * future edit drops the guard, or lets a selector escape the room, Midnight and
 * every other page change silently. These checks are text-only: no browser.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

const MARKER = 'part 5: the Study space room';

function block() {
  const css = read('learn/site/luxe.css');
  const at = css.indexOf(MARKER);
  assert.ok(at > 0, 'luxe.css has a "part 5" Daylight block');
  // part 5 is no longer the last block: part 6 (the boss arena, .bt-arena) is
  // appended after it, so stop at that banner or its rules get attributed here.
  const next = css.indexOf('part 6:', at);
  const end = next > at ? css.lastIndexOf('/*', next) : css.length;
  // include the comment that opens the block
  return css.slice(css.lastIndexOf('/*', at), end);
}

function rules(src) {
  const stripped = src.replace(/\/\*[\s\S]*?\*\//g, '');
  return [...stripped.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .map((m) => ({ sel: m[1].trim(), decl: m[2].trim() }))
    .filter((r) => r.sel);
}

test('Daylight Study space block cannot reach Midnight, another page, or another room', (t) => {
  const src = block();
  const list = rules(src);
  assert.ok(list.length >= 4, `expected the part 5 rules, found ${list.length}`);

  for (const r of list) {
    for (const part of r.sel.split(',')) {
      const sel = part.trim();
      // 1. Daylight only: lx-on is removed by luxe.js whenever html.dark is set.
      assert.ok(sel.startsWith('html.lx-on:root body'), `not Daylight-scoped: ${sel}`);
      // 2. Room only: .bt-room exists solely on #tool/focus.
      assert.ok(sel.includes('.bt-room'), `not scoped to the Study space room: ${sel}`);
      // 3. Never touch Midnight directly from this block.
      assert.ok(!sel.includes('html.dark'), `part 5 must not target Midnight: ${sel}`);
    }
    // 4. Specificity is enough here; !important would be a smell.
    assert.ok(!/!important/.test(r.decl), `!important in part 5: ${r.sel}`);
  }

  // 5. The chips get the see-through tint with cream text that tools.css intends.
  const base = list.find((r) => r.sel === 'html.lx-on:root body .bt-room .chip');
  assert.ok(base, 'the chip base rule exists');
  assert.match(base.decl, /rgba\(255,\s*255,\s*255,\s*\.12\)/, 'chip background is the .12 white tint');
  assert.match(base.decl, /#f6efd8/, 'chip text is cream');

  // 6. Selected chips (.is-on and aria-pressed) are lime with dark ink, as tools.css intends.
  const on = list.find((r) => r.sel.includes('aria-pressed'));
  assert.ok(on, 'the selected-chip rule exists');
  assert.match(on.sel, /\.is-on/, 'selected rule covers .is-on');
  assert.match(on.decl, /#e4eeb2/, 'selected background is lime');
  assert.match(on.decl, /#132c27/, 'selected text is dark ink');

  // 7. The room-card status line is lightened towards white, not repainted flat.
  const span = list.find((r) => r.sel.includes('.bt-rooms'));
  assert.ok(span, 'the room status line rule exists');
  assert.match(span.decl, /color-mix\(in srgb, var\(--a\) 45%, #fff\)/, 'status line keeps the per-room hue');
});
