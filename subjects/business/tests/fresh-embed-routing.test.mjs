import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

// Load the real guard. An old page opened without a same-origin parent must call
// location.replace(target()); capture that URL so the mapping can be tested.
const guard = readFileSync(new URL('../../fresh-embed.js', import.meta.url), 'utf8');

function redirect(oldUrl, site = 'business') {
  const u = new URL(oldUrl, 'https://fresh.example/subjects/business/Business.html');
  let destination = null;
  const script = {
    src: 'https://fresh.example/subjects/fresh-embed.js',
    getAttribute: (name) => (name === 'data-site' ? site : null),
  };
  const location = {
    search: u.search, hash: u.hash, href: u.href, origin: u.origin, pathname: u.pathname,
    replace: (url) => { destination = url; },
  };
  const window = { parent: { location: { origin: u.origin } }, postMessage() {} };
  window.top = window;
  runInNewContext(guard, {
    document: { currentScript: script }, location, window,
    URL, URLSearchParams, decodeURIComponent, encodeURIComponent,
    RegExp, Object, JSON, Date, Math, String, Number, Array, console,
    addEventListener() {}, setInterval() {}, clearInterval() {},
  });
  assert.ok(destination, `${oldUrl} redirects`);
  return new URL(destination);
}

const hashOf = (oldUrl, site) => redirect(oldUrl, site).hash.slice(1);

// Old URL -> destination hash on business/learn/index.html.
const ROUTES = [
  // existing ?open= mappings (and their legacy tool fallback) keep working
  ['', 'start'],
  ['?open=overview', 'start'],
  ['?open=progress', 'tool/open=progress'],
  ['?open=practice', 'practice'],
  ['?open=paper1', 'practice'],
  ['?open=paper2', 'practice/p2'],
  ['?open=videos', 'films'],
  ['?open=glossary', 'terms'],
  ['?open=lessons', 'business'],
  ['?open=lessons&lesson=1.2', 'l1-2'],
  ['?open=checklist&section=3', 'tool/open=checklist&section=3'],
  // M2: new Business mappings
  ['?tab=checklist&section=2', 'tool/checklist/2'],
  ['?view=practice', 'practice'],
  ['#checklist', 'tool/checklist'],
  ['#checklist/2', 'tool/checklist/2'],
  ['#practice', 'practice'],
  ['#mocks', 'tool/mocks'],
  ['#films', 'films'],
  ['#progress', 'tool/progress'],
  // other obvious hash-only equivalents from the old views / chrome.js map
  ['#sections', 'business'],
  ['#lessons', 'business'],
  ['#glossary', 'terms'],
  ['#videos', 'films'],
  ['#flashcards', 'flashcards'],
  ['#quiz', 'quiz'],
  ['#tools', 'tools'],
  ['#review', 'tool/review'],
  ['#marker', 'tool/marker'],
  ['#papers', 'tool/papers'],
  ['#pastpapers', 'pastpapers'],
  ['#boss', 'tool/boss'],
  ['#focus', 'tool/focus'],
  ['#models', 'models'],
  ['#record', 'record'],
  ['#home', 'start'],
  // unknown old links land on the start screen
  ['#nonsense', 'start'],
  ['?view=unknown', 'start'],
  ['?tab=unknown', 'start'],
];

test('old Business links open the matching route in the new study site', () => {
  for (const [oldUrl, expected] of ROUTES) {
    assert.equal(hashOf(oldUrl), expected, oldUrl || '(no query or hash)');
  }
});

test('the guard still targets the right new site for the other subjects', () => {
  assert.equal(redirect('', 'economics').hash, '#start');
  assert.equal(redirect('#practice', 'economics').hash, '#practice');
  assert.equal(redirect('', 'games').hash, '#tool/games');
  assert.equal(redirect('', 'biology').hash, '#start');
  assert.equal(redirect('#/practice', 'biology').hash, '#practice');
});
