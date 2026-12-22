import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const read = f => readFileSync(path.join(root, 'subjects/business', f), 'utf8');
const sheets = read('learn/site/sheets.js');
const org = sheets.slice(sheets.indexOf('function orgSvg()'), sheets.indexOf('const stagesHtml'));
const banners = read('learn/site/home-banners.js');

test('org chart: supervisor boxes have a clear gap and the span label is below them', () => {
  const boxW = 124, gap = 16;
  const dims = /const W = (\d+), H = (\d+)/.exec(org);
  assert.ok(dims, 'orgSvg declares its viewBox size');
  assert.equal(Number(dims[2]), 256, 'the taller viewBox keeps the span label in view');

  const sup = /L3 = \[\[(\d+), (\d+), 'Supervisor'\], \[(\d+), (\d+), 'Supervisor'\], \[(\d+), (\d+), 'Supervisor'\]\]/.exec(org);
  assert.ok(sup, 'three supervisors are drawn under Operations');
  const centres = [1, 3, 5].map(i => Number(sup[i]));
  const xs = centres.map(c => c - boxW / 2);
  assert.deepEqual(xs, [78, 218, 358], 'supervisor rects start at 78, 218 and 358');
  for (let i = 1; i < xs.length; i++) {
    assert.ok(xs[i] - xs[i - 1] >= boxW + gap,
      `supervisor ${i} is at least ${boxW + gap}px from its neighbour (got ${xs[i] - xs[i - 1]})`);
  }

  const y = Number(sup[2]);
  const boxBottom = y - 17 + 34;
  const label = /class="org-cap" x="280" y="(\d+)" text-anchor="middle">Span of control: 3/.exec(org);
  assert.ok(label, 'the span label is centred below the chart');
  assert.ok(Number(label[1]) > boxBottom + 10,
    `span label y ${label[1]} is below the box bottom ${boxBottom} + 10`);

  assert.match(org, /H\$\{x2\}V\$\{y2 - 17\}/, 'connectors end on the supervisor centre line');
  assert.match(org, /link\(280, 112, b\[0\], b\[1\]\)/, 'all three connectors come from Operations');
  assert.match(org, /class="org-span" d="M140 226H420"/, 'the bracket spans the first and last supervisor');
  assert.match(org, /x="530" y="112" transform="rotate\(90 530 112\)"/, 'chain-of-command label is unchanged');

  // the longest label ("Managing director") must stay inside its box at the phone font size
  const css = read('learn/site/biz.css');
  assert.match(org, /width="124"/, 'node boxes are 124px wide');
  assert.match(css, /\.sh-svg g\.org text \{ font-size: 14\.5px; \}/,
    'the phone label size fits inside the 124px box instead of bleeding over its edge');
});

test('study utilities chips show the real counts with a visible gap', () => {
  assert.match(banners, /<b>24<\/b> Lessons/, '24 lessons');
  assert.match(banners, /<b>4,000\+<\/b> Paper 1 cases/, 'the Paper 1 cases on offer (the bank check leaves some of the 6,000 out)');
  assert.match(banners, /<b>3,000<\/b> Paper 2 case studies/, '3,000 Paper 2 case studies');
  assert.match(banners, /<b>12,000<\/b> MCQs/, '12,000 MCQs');
  assert.doesNotMatch(banners, /Sets 1.{0,3}100/, 'the stale Sets 1-100 label is gone');
  assert.match(banners, /\.bhb-counts \.chip\{display:inline-flex;align-items:baseline;gap:6px\}/,
    'number and label are separated by a real flex gap');
  assert.match(banners, /<b data-bhb-review-count hidden>0<\/b> Review/, 'review badge stays hidden until counted');
  assert.match(banners, /ROUTES\.practice \+ '"><b>4,000\+<\/b> Paper 1 cases/, 'Paper 1 chip links to #practice');
  assert.match(banners, /ROUTES\.paper2 \+ '"><b>3,000<\/b> Paper 2 case studies/, 'Paper 2 chip links to ROUTES.paper2');
});

test('revision pack buttons are equal-height with a small fixed arrow', () => {
  assert.match(banners, /\.bhb-pack-grid\{[^}]*align-items:stretch\}/, 'cards stretch to one height');
  assert.match(banners, /\.bhb-pack-card\{[^}]*display:flex;flex-direction:column;[^}]*height:100%\}/,
    'cards are flex columns of equal height');
  assert.match(banners, /\.bhb-pack-card \.chip\{[^}]*margin-top:auto/, 'buttons are pushed to the bottom');
  assert.match(banners, /\.bhb-pack-card \.chip\{[^}]*min-height:44px/, 'buttons are at least 44px tall');
  assert.match(banners, /\.bhb-pack-card \.chip svg\{width:16px;height:16px;flex:none;stroke:currentColor\}/,
    'the arrow is a fixed 16px icon, not a full-width svg');
  assert.match(banners, /\.bhb-pack-card \.chip:focus-visible\{outline:2px solid var\(--fresh,#203e32\);outline-offset:2px\}/,
    'the button has a visible focus ring');
  assert.match(banners, /\.bhb-pack-card \.chip\[aria-disabled="true"\]/, 'the coming-soon state is styled');
  assert.match(banners, /'@media\(max-width:760px\)\{\.bhb-pack-grid\{grid-template-columns:1fr\}\}'/,
    'cards stack on phones');
});

test('phone-width model canvases keep their labels apart', () => {
  const models = read('learn/site/models.js');
  assert.match(models, /i % 2 \? 40 : 10/, 'cash-flow balances stagger on narrow canvases');
  assert.match(models, /'Cost of\\nsales', 'Gross\\nprofit'/, 'income statement steps wrap to two lines on phones');
  assert.match(models, /\['Intro', 'Growth', 'Maturity', 'Decline'\]/, 'life-cycle stages shorten on phones');
});

test('page content and footer clear the fixed floating widgets', () => {
  const css = read('learn/site/biz.css');
  assert.match(css, /:root \{ --float-clearance: calc\(120px \+ env\(safe-area-inset-bottom, 0px\)\); \}/,
    'one clearance variable drives the desktop spacing (120px clears the Game pill, measured 104px above the bottom edge at 1440x900)');
  assert.match(css, /\.start, #homeMore, #view \{ padding-bottom: var\(--float-clearance\); \}/,
    'every Business scroll container reserves space below the last card');
  assert.match(css, /#biz-chrome-footer \{ padding-bottom: var\(--float-clearance\); \}/,
    'the footer lifts its links clear of the fixed buttons at every width, not only on phones');
  assert.match(css, /@media \(max-width: 600px\) \{[\s\S]*?:root \{ --float-clearance: calc\(132px \+ env\(safe-area-inset-bottom, 0px\)\); \}/,
    'phones raise the clearance for the Game pill stacked above the GIS pill (top 94px above the bottom edge at 390x844, 110px at its un-anchored default)');
});

test('lesson sheet cards contain wide SVGs without page-level horizontal scroll', () => {
  const css = read('learn/site/biz.css');
  // sh-visuals should NOT have overflow-x: auto (defaults to visible)
  assert.doesNotMatch(css, /\.sh-visuals \{[^}]*overflow-x: auto/, 'sh-visuals does NOT have overflow-x: auto');
  assert.match(css, /\.sh-visuals \{[^}]*min-width: 0/, 'sh-visuals has min-width: 0');
  assert.match(css, /\.sheet-block \{[^}]*min-width: 0[^}]*overflow-x: auto/, 'sheet-block contains overflow');
  assert.match(css, /\.sheet-v \{[^}]*width: 100%; max-width: 100%/, 'sheet-v fills container');
  assert.match(css, /@media \(max-width: 600px\) \{[\s\S]*?\.sheet-v\.wide \{[\s\S]*?min-width: 0[\s\S]*?width: 100%[\s\S]*?max-width: 100%[\s\S]*?overflow-x: auto/, 'wide figure scrolls inside card on phones');
  assert.match(css, /\.sheet-v\.wide \.org-chart \{ min-width: 560px; \}/, 'org chart SVG has min-width');
  assert.match(css, /\.sheet-v\.wide \.maslow-chart \{ min-width: 520px; \}/, 'Maslow chart SVG has min-width');
  assert.match(css, /\.sh-swipe-hint \{[^}]*display: none;/, 'swipe hint hidden by default');
  assert.match(css, /@media \(max-width: 600px\) \{[\s\S]*?\.sheet-v\.wide \.sh-swipe-hint \{ display: block; \}/, 'swipe hint shows on phones');
});
