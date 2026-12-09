/* Daylight boss-arena repair — guards the part 6 block at the end of luxe.css.
 *
 * The arena chips ("Leave", "Back to the lobby") were cream #f6efd8 text on a
 * near-white pill (rgb(251,253,249), 1.12:1) because the Daylight .chip rule
 * (luxe.css:131, --lx-card #fbfdf9, (0,3,2)) outranked tools.css .bt-chip-dark
 * (0,1,0) on background only. Part 6 repaints them with a dark scrim.
 *
 * Two things must stay true, and both are checked by arithmetic on the declared
 * colours, not by eyeballing:
 *
 *   1. the pill stays dark enough for the cream text, on the WORST backdrop the
 *      arena can put behind it (the gold boss wash), and
 *   2. the block can only ever match in Daylight inside .bt-arena. luxe.js
 *      removes html.lx-on whenever html.dark is set, so a selector without that
 *      guard would silently repaint Midnight.
 *
 * The contrast checks composite the declared translucent fill over the measured
 * worst-case backdrop, so replacing the scrim with a white tint fails here
 * (it lands at 3.76:1 on that backdrop) rather than only in a browser.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

const MARKER = 'part 6: the boss arena';

/* The brightest backdrop any boss colour puts behind the "Leave" chip: the raw
 * gradient under the pill, with the pill itself removed. Derived from the plate
 * capture on the gold boss (#eab308): a rgba(255,255,255,.12) pill painted
 * rgb(136,121,54) there, and 136 = .12*255 + .88*bg gives bg = rgb(120,103,27).
 * Six boss colours were measured; this is the worst, so it is the case the
 * declared fill has to survive. */
const WORST_BACKDROP = [120, 103, 27];

function block() {
  const css = read('learn/site/luxe.css');
  const at = css.indexOf(MARKER);
  assert.ok(at > 0, 'luxe.css has a "part 6" Daylight block for the arena');
  // Part 6 is no longer the last block: part 7 (the arena kicker) follows it, so
  // stop at that banner instead of running to EOF.
  const next = css.indexOf('part 7: the boss arena');
  const stop = next > at ? css.lastIndexOf('/*', next) : css.length;
  // include the comment that opens the block
  return css.slice(css.lastIndexOf('/*', at), stop);
}

function rules(src) {
  const stripped = src.replace(/\/\*[\s\S]*?\*\//g, '');
  return [...stripped.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .map((m) => ({ sel: m[1].trim(), decl: m[2].trim() }))
    .filter((r) => r.sel);
}

/* ---------- WCAG arithmetic ---------- */
function colour(value) {
  const v = String(value).trim();
  let m = v.match(/^#([0-9a-f]{6})$/i);
  if (m) {
    const n = parseInt(m[1], 16);
    return { rgb: [(n >> 16) & 255, (n >> 8) & 255, n & 255], a: 1 };
  }
  m = v.match(/^#([0-9a-f])([0-9a-f])([0-9a-f])$/i);
  if (m) return { rgb: [1, 2, 3].map((i) => parseInt(m[i] + m[i], 16)), a: 1 };
  m = v.match(/^rgba?\(([^)]+)\)$/);
  if (m) {
    const p = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
    return { rgb: p.slice(0, 3), a: p.length > 3 ? p[3] : 1 };
  }
  return null;
}
function lin(v) {
  v /= 255;
  return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}
function lum(rgb) {
  return 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
}
function over(fg, bg) {
  return fg.rgb.map((c, i) => c * fg.a + bg[i] * (1 - fg.a));
}
function ratio(a, b) {
  const la = lum(a), lb = lum(b);
  const hi = Math.max(la, lb), lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}
function declaration(rule, prop) {
  const m = rule.decl.match(new RegExp('(?:^|;)\\s*' + prop + '\\s*:\\s*([^;]+)'));
  return m ? m[1].trim() : null;
}

test('Daylight arena block cannot reach Midnight, another page, or another room', (t) => {
  const list = rules(block());
  assert.ok(list.length >= 4, `expected the part 6 rules, found ${list.length}`);

  for (const r of list) {
    for (const part of r.sel.split(',')) {
      const sel = part.trim();
      // 1. Daylight only: lx-on is removed by luxe.js whenever html.dark is set.
      assert.ok(sel.startsWith('html.lx-on:root body'), `not Daylight-scoped: ${sel}`);
      // 2. Arena only: .bt-arena exists solely on the boss battle page.
      assert.ok(sel.includes('.bt-arena'), `not scoped to the boss arena: ${sel}`);
      // 3. Never touch Midnight directly from this block.
      assert.ok(!sel.includes('html.dark'), `part 6 must not target Midnight: ${sel}`);
      // 4. And it must only reach the dark pills tools.css defines, never a plain chip.
      assert.ok(sel.includes('.bt-chip-dark'), `not scoped to .bt-chip-dark: ${sel}`);
    }
    // 5. Specificity is enough here; !important would be a smell.
    assert.ok(!/!important/.test(r.decl), `!important in part 6: ${r.sel}`);
  }
});

test('the arena chips stay dark under cream text in Daylight', (t) => {
  const list = rules(block());
  const sel = (r) => r.sel.replace(/\s+/g, ' ').trim();
  const base = list.find((r) => sel(r) === 'html.lx-on:root body .bt-arena .chip.bt-chip-dark');
  assert.ok(base, 'the arena chip base rule exists');

  const fill = colour(declaration(base, 'background'));
  const text = colour(declaration(base, 'color'));
  assert.ok(fill, 'base rule declares a background');
  assert.ok(text, 'base rule declares a colour');

  // The pill must be a dark scrim, not the near-white tint that caused the bug.
  // Deliberately loose: the contrast check below is the real gate, so a mid-tone
  // fill has to fail there rather than being rejected by this structural guard.
  assert.ok(lum(fill.rgb) < 0.5, `the fill is not a near-white tint (luminance ${lum(fill.rgb).toFixed(3)})`);
  assert.deepEqual(text.rgb, [246, 239, 216], 'text is the cream #f6efd8');

  // 4.5:1 on the brightest backdrop the arena can paint behind it.
  const painted = over(fill, WORST_BACKDROP);
  const got = ratio(text.rgb, painted);
  assert.ok(got >= 4.5, `cream on the pill over the worst boss wash is ${got.toFixed(2)}:1, needs 4.5`);
});

test('the hover pill and the keyboard ring keep the same guarantees', (t) => {
  const list = rules(block());
  const hover = list.find((r) => r.sel.endsWith(':hover'));
  assert.ok(hover, 'the arena chip hover rule exists');
  const fill = colour(declaration(hover, 'background'));
  const text = colour(declaration(hover, 'color'));
  assert.ok(fill && text, 'hover declares a background and a colour');
  const got = ratio(text.rgb, over(fill, WORST_BACKDROP));
  assert.ok(got >= 4.5, `hover text is ${got.toFixed(2)}:1 over the worst boss wash, needs 4.5`);

  const focus = list.find((r) => r.sel.endsWith(':focus-visible'));
  assert.ok(focus, 'the arena chip focus rule exists');
  assert.match(focus.decl, /outline:\s*3px solid #d9bf7a/, 'focus ring is the 3px brass ring');
  assert.match(focus.decl, /outline-offset:\s*2px/, 'focus ring is offset by 2px');
});

test('the selected-chip rule stays lime with dark ink, as tools.css intends', (t) => {
  const on = rules(block()).find((r) => r.sel.includes('aria-pressed'));
  assert.ok(on, 'the selected-chip rule exists');
  assert.match(on.sel, /\.is-on/, 'selected rule covers .is-on');
  assert.match(on.decl, /#e4eeb2/, 'selected background is lime');
  assert.match(on.decl, /#132c27/, 'selected text is dark ink');
});

test('the part 5 comment no longer reports the arena as broken', (t) => {
  const css = read('learn/site/luxe.css');
  assert.ok(!css.includes('Known and deliberately NOT fixed here: the boss arena'),
    'the part 5 comment must not still describe the arena as unfixed');
  const at = css.indexOf(MARKER);
  const part5 = css.slice(css.indexOf('part 5: the Study space room'), at);
  assert.match(part5, /Now FIXED/, 'part 5 points at part 6 for the arena');
  assert.ok(part5.includes('.bt-room'), 'part 5 is still the .bt-room block');
});
