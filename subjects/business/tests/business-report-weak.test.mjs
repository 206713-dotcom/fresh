/* Item 10 + 11: contextual "Report a problem" dialog and the ranked
 * weakest-topics list on My progress. Static assertions over the real source.
 *
 * Item 10 lives in learn/site/feedback-link.js (dialog + copy + fallback) and
 * learn/site/tools.css (dialog styles). Item 11 lives in
 * learn/site/views/progress.js (ranking) and tools.css (list styles).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const read = f => readFileSync(path.join(root, 'subjects/business', f), 'utf8');

const feedback = read('learn/site/feedback-link.js');
const progress = read('learn/site/views/progress.js');
const toolsJs = read('learn/site/tools.js');
const toolsCss = read('learn/site/tools.css');
const chrome = read('learn/site/chrome.js');
const indexHtml = read('learn/index.html');
const boss = read('learn/site/views/boss.js');
const jetpack = read('learn/site/boss-canvas.js');

const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw/viewform';

/* ------------------------------- item 10 -------------------------------- */

test('report: the footer link still carries the real form href and target', () => {
  assert.match(chrome, /data-biz-report>Report a problem<\/a>/,
    'chrome.js still renders the plain "Report a problem" anchor');
  assert.match(chrome, /href="' \+ esc\(fb\) \+ '" target="_blank" rel="noopener noreferrer"/,
    'the plain link keeps href + target + noopener as the no-JS fallback');
});

test('report: clicks on [data-biz-report] and the module links are intercepted', () => {
  assert.match(feedback, /document\.addEventListener\('click', onClick, false\)/,
    'one document-level click listener handles every report link');
  assert.match(feedback, /node\.closest\('\[data-biz-report\], \[' \+ ATTR \+ '\], \.biz-feedback'\)/,
    'the listener matches the footer link and the injected links');
  assert.match(feedback, /if \(opened && event\.preventDefault\) event\.preventDefault\(\)/,
    'navigation is cancelled only after the dialog actually opens');
  assert.match(feedback, /a\.href = URL;[\s\S]*?a\.target = '_blank';[\s\S]*?a\.rel = 'noopener noreferrer';/,
    'the generated anchors keep the real href (plain-link fallback)');
});

test('report: the dialog composes a location line with the page name and full URL', () => {
  assert.match(feedback, /'Where: ' \+ info\.name \+ ' · ' \+ info\.url/,
    'the report starts with "Where: <page name> · <url>"');
  assert.match(feedback, /'What happened: ' \+ \(note \|\| '—'\)/,
    'the report carries the "What happened:" line');
  assert.match(feedback, /url = String\(\(window\.location && window\.location\.href\) \|\| ''\)/,
    'the full URL including the hash is read from location.href');
});

test('report: hash routes map to human page names', () => {
  const pages = [
    ["'business': 'Lessons'"], ["'films': 'Videos'"], ["'terms': 'Key terms'"],
    ["'practice': 'Practice'"], ["'start': 'Home'"]
  ];
  pages.forEach(([pair]) => assert.ok(feedback.includes(pair), `page map includes ${pair}`));
  assert.match(feedback, /'progress': 'Progress', 'mocks': 'Mock exams', 'checklist': 'Checklist'/,
    'tool routes map to Progress / Mock exams / Checklist');
  assert.match(feedback, /if \(path\.indexOf\('info\/'\) === 0\) \{\s*name = pretty\(path\.slice\(5\)\) \|\| 'About';/,
    '#info/about renders as About');
  assert.match(feedback, /name = lessonTitle\(\) \|\| pretty\(path\)/,
    'a lesson route uses the lesson title read from the DOM, else the route');
});

test('report: dialog is accessible and copies the report before opening the form', () => {
  assert.match(feedback, /role="dialog" aria-modal="true"/, 'role + aria-modal');
  assert.match(feedback, /aria-labelledby="biz-report-title" aria-describedby="biz-report-desc"/,
    'the dialog is labelled and described');
  assert.match(feedback, /event\.key === 'Escape'/, 'Esc closes the dialog');
  assert.match(feedback, /if \(event\.target === overlay\) \{ close\(\); return; \}/,
    'a click on the backdrop closes it');
  assert.match(feedback, /if \(back && typeof back\.focus === 'function'\)/,
    'focus returns to the trigger on close');
  assert.match(feedback, /event\.key !== 'Tab'/, 'Tab is trapped inside the dialog');
  assert.match(feedback, /navigator[\s\S]{0,40}clipboard[\s\S]{0,80}writeText/,
    'the clipboard API is used when available');
  assert.match(feedback, /document\.execCommand\('copy'\)/,
    'execCommand("copy") is the fallback');
  assert.match(feedback, /'<button type="button" class="btn small" data-biz-report-copy>Copy &amp; open the form<\/button>'/,
    'the primary action is "Copy & open the form"');
  assert.match(feedback, /The Google Form opens in a new tab\./,
    'the copy is honest about the form opening in a new tab');
  assert.match(feedback, /cannot prefill that form/,
    'the dialog says the form cannot be prefilled instead of faking a parameter');
});

test('report: read-only page / section / address fields are prefilled', () => {
  assert.match(feedback, /'<label>Page<input type="text" readonly value="' \+ esc\(info\.name\) \+ '">/,
    'the page name is shown read-only');
  assert.match(feedback, /'<label>Section<input type="text" readonly value="' \+ esc\(info\.section\) \+ '">/,
    'the tab/section is shown read-only');
  assert.match(feedback, /class="biz-report-url">Address<input type="text" readonly value="' \+ esc\(info\.url\)/,
    'the full URL is shown read-only');
});

test('report: existing public API is intact', () => {
  assert.match(feedback, new RegExp(`var URL = '${FORM_URL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}'`),
    'the exact Google Form URL constant is unchanged');
  ['inject: inject', 'remove: remove', 'links: links'].forEach(pair =>
    assert.ok(feedback.includes(pair), `BizFeedbackLink still exposes ${pair.split(':')[0]}`));
  assert.match(feedback, /window\.BizFeedbackLink = Object\.freeze\(\{/, 'the API object is frozen');
});

/* ------------------------------- item 11 -------------------------------- */

test('weak list: the existing unit buckets are untouched', () => {
  assert.match(toolsJs, /Needs work: Unit \$\{lo\.unit\}/, 'the unit-strength summary line is unchanged');
  assert.match(toolsJs, /<div class="bt-units">/, 'the unit list markup is unchanged');
  assert.match(toolsJs, /function unitStrength\(siteRecs\)/, 'the bucket collector is unchanged');
  assert.match(toolsJs, /stat\('Written questions practised', recs\.length,/, 'the summary cards are unchanged');
});

test('weak list: exactly one implementation, on the live tools.js page', () => {
  assert.doesNotMatch(progress, /weakTopics|weakHtml|lp-weak/, 'the dormant views/progress.js keeps no copy that can drift');
  assert.doesNotMatch(toolsCss, /lp-weak/, 'no styles for the removed dormant copy');
  assert.match(toolsJs, /function weakTopics\(recs, syl, rv\)/, 'the live page owns the ranking');
});

/* -------------------- item 11 on the live page (tools.js) ----------------- */

test('weak list (live): tools.js renders the merged ranked block on #tool/progress', () => {
  assert.match(toolsJs, /const WEAK_CAP = 8;/, 'the live page caps at 8 rows');
  assert.match(toolsJs, /const WEAK_RANK = \{ hard: 0, moderate: 1 \};/,
    'hard-rated points rank before moderate-rated ones');
  assert.match(toolsJs, /\.sort\(\(a, b\) => \{\s*if \(a\.rank !== b\.rank\) return a\.rank - b\.rank;\s*if \(a\.kind === 'unit' && a\.pct !== b\.pct\) return a\.pct - b\.pct;\s*if \(a\.attempts !== b\.attempts\) return a\.attempts - b\.attempts;\s*return a\.name < b\.name \? -1 : \(a\.name > b\.name \? 1 : 0\);/,
    'hard, then moderate, then units by accuracy; ties by attempts then name');
  assert.match(toolsJs, /\$\{weakSection\(recs, weakAll, sylPoints, S\.obj\(RATINGS_KEY\)\)\}/,
    'the block is rendered from the page records plus the checklist ratings');
  assert.match(toolsJs, /else if \(a === 'weak'\) \{ weakAll = !weakAll;/, 'the Show all toggle re-draws the page');
  assert.match(toolsJs, /topics\.slice\(0, WEAK_CAP\)/, 'the list is capped');
  assert.match(toolsJs, /'Show all ' \+ topics\.length \+ ' topics'/, 'a Show all toggle exists for longer lists');
});

test('weak list (live): merges rated syllabus points with unit accuracy', () => {
  assert.match(toolsJs, /const rating = String\(\(rv \|\| \{\}\)\[p\.id\] \|\| ''\)\.toLowerCase\(\);/,
    'the rating is read from the checklist ratings map by point id');
  assert.match(toolsJs, /if \(!has\(WEAK_RANK, rating\)\) return;/,
    'only Hard and Moderate points are listed; Unrated and Easy are skipped');
  assert.match(toolsJs, /Rated \$\{esc\(t\.rating\)\} · Section \$\{esc\(t\.section \|\| '—'\)\}/,
    'the point row carries the "Rated hard/moderate" evidence tag and its section');
  assert.match(toolsJs, /'#tool\/checklist\/' \+ t\.section/,
    'a rated point opens the checklist scoped to its section');
  assert.match(toolsJs, /Unit \$\{t\.unit\} · \$\{plural\(t\.attempts, 'attempt'\)\}/,
    'a unit row carries its attempts');
  assert.match(toolsJs, /<span>\$\{t\.pct\}%<\/span>/, 'a unit row carries its accuracy');
  assert.match(toolsJs, /data-bt-unit="\$\{t\.unit\}">Practise this topic/,
    'a unit row uses the real Practice unit filter');
  assert.match(toolsJs, /Rated-hard syllabus points first, then rated-moderate points, then units by lowest accuracy\. Unrated points are not listed\./,
    'the ranking rule is stated in one line in the UI');
});

test('weak list (live): friendly empty state covers no ratings and no answers', () => {
  assert.match(toolsJs, /This list appears after you rate a few syllabus points or answer some practice questions/,
    'one short sentence explains when the list appears');
  assert.match(toolsJs, /href="#tool\/checklist">Rate syllabus points</, 'the empty state links to the checklist');
  assert.match(toolsJs, /href="#practice">Start practising</, 'the empty state links to practice');
});

/* ------------------------------ shared ---------------------------------- */

test('no fetch, no imports, and the boss jetpack is untouched', () => {
  assert.doesNotMatch(feedback, /\bfetch\s*\(/, 'feedback-link.js never fetches');
  assert.doesNotMatch(progress, /\bfetch\s*\(/, 'progress.js never fetches');
  assert.doesNotMatch(feedback, /^\s*(import|export)\s/m, 'feedback-link.js is a classic script');
  assert.doesNotMatch(progress, /^\s*(import|export)\s/m, 'progress.js is a classic script');
  assert.doesNotMatch(boss, /biz-report|lp-weak|Practise this topic/, 'views/boss.js was not touched by these items');
  assert.doesNotMatch(jetpack, /biz-report|lp-weak/, 'boss-canvas.js (jetpack) was not touched');
  assert.match(indexHtml, /site\/feedback-link\.js\?v=/, 'the page still loads feedback-link.js');
  assert.match(indexHtml, /site\/tools\.css\?v=/, 'the page still loads tools.css');
  assert.match(toolsCss, /\.biz-report-ov \{/, 'the dialog styles are in tools.css');
  assert.match(toolsCss, /\.biz-weak \.bt-hist-row \{/, 'the live weak-list row styles are in tools.css');
  assert.doesNotMatch(toolsJs, /setItem\('ecbiz_weak|'biz\.weak/, 'the live page invents no weak-topic store');
});
