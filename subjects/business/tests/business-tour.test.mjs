import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const read = f => readFileSync(path.join(root, 'subjects/business', f), 'utf8');
const tour = read('learn/site/tour.js');
const css = read('learn/site/tour.css');
const tools = read('learn/site/tools.js');
const html = read('learn/index.html');

test('the tour defines four short steps that point at real page controls', () => {
  const start = tour.indexOf('var STEPS = [');
  assert.ok(start > -1, 'tour.js declares its steps');
  const block = tour.slice(start, tour.indexOf('\n  ];', start) + 4);

  const titles = [...block.matchAll(/title: '([^']+)'/g)].map(m => m[1]);
  assert.equal(titles.length, 4, 'four steps, within the 3–5 range');
  assert.deepEqual(titles, [
    'Search and explore',
    'Lessons, videos, practice',
    'Marked by the local AI',
    'Tools, all in one place'
  ]);

  // each step names a real control, with a home-screen fallback
  assert.match(block, /'#q'/, 'the header search box');
  assert.match(block, /'#tabs'/, 'the section tabs');
  assert.match(block, /\.start-top \.tool\.on-sky/, 'the home Lessons / Videos / Practice links');
  assert.match(block, /'#stagePick'/, 'the home section picker on phones');
  assert.match(block, /href="#practice"/, 'a Practice entry point');
  assert.match(block, /a\[data-tool="tools"\]/, 'the Tools link');
  assert.match(block, /#homeMore \.toolrow a\[href="#tool\/progress"\]/, 'the home progress card');

  assert.match(tour, /function liveSteps\(\)/, 'steps are filtered to the ones visible on this page');
});

test('the tour is remembered under a versioned localStorage key', () => {
  assert.match(tour, /var KEY = 'biz\.tour\.v1';/, 'versioned key');
  assert.match(tour, /localStorage\.getItem\(KEY\)/, 'reads the key');
  assert.match(tour, /localStorage\.setItem\(KEY, SEEN\)/, 'writes the key on finish or skip');
  assert.match(tour, /var SEEN = 'seen';/, 'a single done marker');
  assert.match(tour, /if \(seen\(\)\) \{ state\.autoDone = true; return; \}/, 'never auto-shows once seen');
});

test('the tour is skippable at any time: a Skip button and Esc', () => {
  assert.match(tour, /data-tour-skip>Skip<\/button>/, 'a real Skip button');
  assert.match(tour, /closest\('\[data-tour-skip\]'\)/, 'the Skip button is wired');
  assert.match(tour, /e\.key === 'Escape' \|\| e\.key === 'Esc'/, 'Esc closes the tour');
  assert.match(tour, /function finish\(\)/, 'one close path for Done, Skip and Esc');
  assert.match(tour, /remember\(\);/, 'closing always remembers the visit');
});

test('the tour is a non-modal dialog that never traps focus or blocks the page', () => {
  assert.match(tour, /setAttribute\('role', 'dialog'\)/);
  assert.match(tour, /setAttribute\('aria-modal', 'false'\)/, 'aria-modal is false');
  assert.match(tour, /setAttribute\('aria-labelledby', 'biz-tour-title'\)/);
  assert.match(tour, /setAttribute\('aria-describedby', 'biz-tour-body'\)/);
  assert.match(tour, /<button type="button"/, 'controls are real buttons');

  assert.doesNotMatch(tour, /tabindex="0"|tabIndex = 0/, 'no positive/forced tab stops');
  assert.doesNotMatch(tour, /document\.body\.style\.overflow/, 'never locks page scrolling');
  assert.doesNotMatch(tour, /preventDefault\(\)[\s\S]{0,80}Tab/, 'does not swallow Tab');

  assert.match(css, /pointer-events: none/, 'the overlay does not capture the pointer');
  assert.match(css, /\.biz-tour-card[\s\S]*?pointer-events: auto/, 'only the card is interactive');
});

test('the tour waits for the entrance film and the boot, and only starts on home routes', () => {
  assert.match(tour, /classList\.contains\('eb-intro'\)/, 'does not start over the intro film');
  assert.match(tour, /'ecbiz-intro-done'/, 'starts after the film finishes');
  assert.match(tour, /'fresh-science-ready'/, 'waits for the site to boot');
  assert.match(tour, /var HOME = \{ '': 1, start: 1, business: 1, enter: 1 \};/, 'home routes only');
  assert.match(tour, /if \(!homeRoute\(\)\) return;/, 'a deep link is not interrupted');
  assert.match(tour, /function interactive\(\)/, 'the header or home screen must be visible');
});

test('window.BizTour and [data-tour-start] replay the tour', () => {
  assert.match(tour, /window\.BizTour = \{[\s\S]*?start: start/, 'start() is exposed');
  assert.match(tour, /stop: function \(\) \{ finish\(\); \}/, 'stop() is exposed');
  assert.match(tour, /isOpen: function \(\) \{ return state\.open; \}/, 'isOpen() is exposed');
  assert.match(tour, /closest\('\[data-tour-start\]'\)/, 'data-tour-start is bound');
  assert.match(tour, /e\.preventDefault\(\);\s*start\(\);/, 'the click starts the tour instead of routing');
  assert.match(tour, /a\.setAttribute\('data-tour-start', ''\)/, 'the Tools card is a tour start point');
});

test('the tour has no dependencies, no fetch and no module syntax', () => {
  assert.match(tour, /^\/\*[\s\S]*?\*\/\s*\(function \(\) \{/, 'classic IIFE');
  assert.match(tour, /\}\)\(\);\s*$/, 'closed IIFE');
  assert.doesNotMatch(tour, /\bfetch\s*\(/, 'no fetch');
  assert.doesNotMatch(tour, /^\s*import\s/m, 'no ES imports');
  assert.doesNotMatch(tour, /^\s*export\s/m, 'no ES exports');
  assert.doesNotMatch(tour, /\brequire\s*\(/, 'no CommonJS');
  assert.doesNotMatch(tour, /\bXMLHttpRequest\b/, 'no XHR');
});

test('tour.css is scoped under .biz-tour and reuses the site palette', () => {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const bad = [];
  clean.split('\n').forEach(line => {
    if (line.indexOf('{') === -1) return;
    const sel = line.split('{')[0].trim();
    if (!sel || sel.charAt(0) === '@' || sel === 'from' || sel === 'to') return;
    sel.split(',').forEach(part => {
      if (part.trim().indexOf('.biz-tour') !== 0) bad.push(part.trim());
    });
  });
  assert.deepEqual(bad, [], 'every selector is scoped to .biz-tour');

  assert.match(css, /var\(--ink,/, 'uses the site ink colour');
  assert.match(css, /var\(--line,/, 'uses the site line colour');
  assert.match(css, /var\(--fresh,/, 'uses the site accent');
  assert.match(css, /var\(--lime,/, 'uses the site lime');
  assert.match(css, /var\(--display\)/, 'uses the site display font');
  assert.match(css, /var\(--body,/, 'uses the site body font');
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/, 'reduced motion turns the animation off');
  assert.match(css, /\.biz-tour-card \{ animation: none; \}|\.biz-tour-card, \.biz-tour-ring \{ transition: none; \}/,
    'reduced motion has a real rule');
});

test('the Tools page has a Take the tour entry that starts the tour instead of routing', () => {
  assert.match(tools, /const TOUR = \{ name: 'tour', title: 'Take the tour', description: 'A quick, skippable look at where everything lives\.' \};/,
    'tools.js owns the entry copy');
  assert.match(tools, /window\.BizTools = \{ list, render, nav: \{ crumbs, jump, navHtml \}, tour: TOUR \};/,
    'the entry is exported for the Tools page');
  assert.doesNotMatch(tools, /\['tour', 'Take the tour'/, 'the pinned tools list is untouched');

  assert.match(tour, /function mountToolsEntry\(\)/, 'tour.js appends the card to the Tools page');
  assert.match(tour, /a\.className = 'toolcard panel'/, 'the card uses the existing tool card style');
  assert.match(tour, /view\.querySelectorAll\('\.tool-group \.toolrow'\)/, 'it joins the Tools page rows');
  assert.match(tour, /a\.href = '#tools'/, 'a middle-click just reopens Tools, never a 404');
  assert.match(tour, /a\.setAttribute\('data-tour-start', ''\)/, 'the card is a tour start point');
});

test('index.html loads the tour with the agreed filenames', () => {
  assert.match(html, /<link rel="stylesheet" href="site\/tour\.css\?v=\d+">/);
  /* The cache-busting number moves whenever tour.js changes; the filenames must not. */
  assert.match(html, /<script defer src="site\/tour\.js\?v=\d+"><\/script>/);
});
