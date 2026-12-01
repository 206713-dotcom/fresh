import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const read = f => readFileSync(path.join(root, 'subjects/business', f), 'utf8');
const app = read('learn/site/app.js');
const css = read('learn/site/biz.css');
const html = read('learn/index.html');
const popover = app.slice(app.indexOf('function showTerm('), app.indexOf('/* ---------- start screen'));

test('key-term popover opens on desktop hover as well as click/tap', () => {
  /* Click/tap is unchanged: the delegated handler still creates the popover. */
  assert.match(popover, /addEventListener\('click'[^\n]*\[data-gl\][^\n]*showTerm\(b\)/);
  /* Hover is gated to real mouse pointers so touch devices keep tap-only behaviour. */
  assert.match(popover, /matchMedia\('\(hover: hover\) and \(pointer: fine\)'\)/);
  assert.match(popover, /e\.pointerType !== 'mouse'/);
  assert.match(popover, /addEventListener\('pointerover'[\s\S]*?\[data-gl\][\s\S]*?hoverIn\(b\)/);
  assert.match(popover, /addEventListener\('pointerout'[\s\S]*?\[data-gl\][\s\S]*?hoverOut\(b, e\.relatedTarget\)/);
  /* Hovering must not steal focus; a click still focuses the close button. */
  assert.match(popover, /showTerm\(btn, false\)/);
  assert.match(popover, /if \(focusClose !== false\) pop\.querySelector\('\.kt-x'\)\.focus/);
  /* Hover can dwell and leave cleanly, and the popover itself keeps the pointer alive. */
  assert.ok(popover.includes('}, 140);'), 'hover has a short dwell before opening');
  assert.ok(popover.includes('}, 220);'), 'leaving a term has a grace period');
  assert.match(popover, /closest\('\.kt-pop'\)/);
});

test('highlight styling does not disable the popover', () => {
  assert.match(css, /\.kt:hover, \.kt:focus-visible \{ background: rgba\(207, 224, 138, \.75\); outline: none; \}/);
  assert.match(css, /\.kt \{[^}]*cursor: help/);
  assert.doesNotMatch(css, /\.kt[^{}]*\{[^}]*pointer-events:\s*none/);
  assert.match(css, /\.kt-pop \{[^}]*z-index: 60/);
  assert.doesNotMatch(css, /\.kt-pop[^{}]*\{[^}]*(pointer-events:\s*none|overflow:\s*hidden)/);
  assert.match(html, /site\/app\.js\?v=biz-T5/);
});
