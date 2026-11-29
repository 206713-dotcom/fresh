/* P1 parity test — G11: in-app deep links and legacy sign-in aliases.
 *
 * Real module: learn/site/deep-links.js exposes window.BizDeepLinks with
 *   parse(search?), resolve(input), redirectIfNeeded(), dismissNote(), reset(),
 *   ALIAS, NOTE.
 * It deliberately owns only the residue fresh-embed.js does not handle:
 *   signin/sign-in/signup/sign-up -> #start (+ a "no account" toast)
 *   dashboard                    -> #tool/progress
 *   quick-quiz/challenge         -> #quiz
 *   ?id=VID...                   -> #video/VID...
 * General ?open= names, ?open=checklist&section=3 and drill are owned by
 * fresh-embed.js; resolve() must leave them alone rather than invent a route.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const moduleUrl = new URL('../learn/site/deep-links.js', import.meta.url);
const READY = existsSync(moduleUrl);
const skip = READY ? false : 'NOT READY: learn/site/deep-links.js is missing';
const source = READY ? readFileSync(moduleUrl, 'utf8') : '';

/* ----------------------------- tiny fake DOM ----------------------------- */
function makeEl(tag = 'div') {
  return {
    tagName: String(tag).toUpperCase(), nodeType: 1,
    style: {}, children: [], parentNode: null, listeners: Object.create(null),
    attrs: Object.create(null), _text: '',
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; },
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    removeChild(c) { const i = this.children.indexOf(c); if (i > -1) this.children.splice(i, 1); c.parentNode = null; return c; },
    addEventListener(t, fn) { (this.listeners[t] || (this.listeners[t] = [])).push(fn); },
    get textContent() { return this._text + this.children.map(c => c.textContent || '').join(''); },
    set textContent(v) { this._text = String(v == null ? '' : v); },
    querySelector() { return null; },
  };
}

function harness({ search = '', hash = '' } = {}) {
  const body = makeEl('body');
  const document = {
    body,
    createElement: (tag) => makeEl(tag),
    getElementById: () => null,
    querySelector: () => null,
    addEventListener() {}, removeEventListener() {},
  };
  const location = {
    origin: 'https://example.test',
    pathname: '/business/learn/index.html',
    search, hash,
    href: 'https://example.test/business/learn/index.html' + search + hash,
  };
  const history = {
    replaceState(a, b, url) {
      replaced.push(String(url));
      if (url && /#/.test(url)) location.hash = '#' + String(url).split('#')[1];
    },
  };
  const replaced = [], dispatched = [], timers = [];
  const window = {
    document, console, location, history,
    URL, URLSearchParams,
    setTimeout: (fn) => { timers.push(fn); return timers.length; },
    clearTimeout() {},
    addEventListener() {}, removeEventListener() {},
  };
  window.window = window;
  const sandbox = {
    window, document, console, location, history, URL, URLSearchParams,
    Event: function Event(type) { this.type = type; },
    dispatchEvent: (e) => { dispatched.push(e && e.type); return true; },
    setTimeout: window.setTimeout, clearTimeout() {},
    Object, Array, Promise, JSON, Date, Math, String, Number, Boolean, RegExp, Error,
  };
  sandbox.globalThis = sandbox;
  if (READY) runInNewContext(source, sandbox, { filename: 'deep-links.js' });
  const api = window.BizDeepLinks || null;
  return { window, document, body, location, replaced, dispatched, timers, api };
}

const apiOf = (h) => {
  assert.ok(h.api, 'deep-links.js must expose window.BizDeepLinks');
  return h.api;
};
const hashOf = (r) => r && r.hash || null;

/* --------------------------------- tests -------------------------------- */
test('G11: BizDeepLinks exposes resolve/parse/redirectIfNeeded and the alias table', { skip }, () => {
  const api = apiOf(harness());
  assert.equal(typeof api.resolve, 'function', 'needs resolve()');
  assert.equal(typeof api.parse, 'function', 'needs parse()');
  assert.equal(typeof api.redirectIfNeeded, 'function', 'needs redirectIfNeeded()');
  assert.equal(typeof api.dismissNote, 'function', 'needs dismissNote()');
  assert.equal(api.ALIAS.dashboard.hash, '#tool/progress');
  assert.equal(api.ALIAS.challenge.hash, '#quiz');
  assert.equal(api.ALIAS.signin.note, true);
  assert.match(api.NOTE, /no longer|on this device|overview/i, 'the legacy note explains accounts were removed');
});

test('G11: ?open=dashboard maps to the local progress tool', { skip }, () => {
  const api = apiOf(harness());
  assert.equal(hashOf(api.resolve('?open=dashboard')), '#tool/progress');
  assert.equal(hashOf(api.resolve('?tab=dashboard')), '#tool/progress',
    'the old tab spelling maps identically');
  assert.equal(hashOf(api.resolve('?open=dashboard&tab=1')), '#tool/progress');
});

test('G11: legacy sign-in/sign-up aliases map to the overview with a no-account note', { skip }, () => {
  const h = harness();
  const api = apiOf(h);
  for (const alias of ['signin', 'sign-up', 'signup', 'sign-in']) {
    const r = api.resolve('?open=' + alias);
    assert.ok(r, `${alias} must resolve`);
    assert.equal(hashOf(r), '#start', `${alias} must land on the overview/start`);
    assert.equal(r.note, true, `${alias} must request the explanatory note`);
    assert.match(api.NOTE, /accounts?|device|overview/i,
      `${alias} must explain that work is local / there is no account`);
  }
});

test('G11: ?id=VID... maps to the #video/ deep link', { skip }, () => {
  const api = apiOf(harness());
  assert.equal(hashOf(api.resolve('?id=VID_U1_0101')), '#video/VID_U1_0101');
  assert.equal(hashOf(api.resolve('?id=VID_U3_0101&x=1')), '#video/VID_U3_0101');
  assert.equal(api.resolve('?id=VID_U1_0101').note, false);
});

test('G11: info-page names are left to the info-pages module, not remapped', { skip }, () => {
  const h = harness({ search: '?open=export' });
  const api = apiOf(h);
  for (const page of ['export', 'sources', 'help']) {
    assert.equal(api.resolve('?open=' + page), null,
      `?open=${page} belongs to BizInfoPages, not BizDeepLinks`);
  }
  assert.equal(api.redirectIfNeeded(), false, 'the module must not hijack those query links');
  assert.equal(h.location.hash, '', 'a foreign ?open= name leaves the hash untouched');
});

test('G11: quiz aliases map to quiz; drill is left to fresh-embed', { skip }, () => {
  const api = apiOf(harness());
  assert.equal(hashOf(api.resolve('?open=quick-quiz')), '#quiz');
  assert.equal(hashOf(api.resolve('?open=challenge')), '#quiz');
  assert.equal(api.resolve('?open=drill'), null,
    'drill is a fresh-embed alias, so this residual mapper must not claim it');
});

test('G11: M2 regression — checklist section is not rewritten by the residual mapper', { skip }, () => {
  const h = harness({ search: '?open=checklist&section=3' });
  const api = apiOf(h);
  assert.equal(api.resolve(), null, 'the checklist section route belongs to fresh-embed');
  assert.equal(api.redirectIfNeeded(), false);
  assert.equal(h.location.search, '?open=checklist&section=3',
    'the section parameter must survive untouched');
  assert.equal(h.location.hash, '');
});

test('G11: an unrelated query string produces no deep link', { skip }, () => {
  const api = apiOf(harness());
  assert.equal(api.resolve('?foo=bar'), null, 'unknown query keys must not fabricate a route');
  assert.equal(api.resolve('?open=unknown-page'), null);
});

test('G11: redirectIfNeeded writes the mapped hash once and shows the note once', { skip }, () => {
  const h = harness({ search: '?id=VID_U1_0101' });
  const api = apiOf(h);
  assert.equal(api.redirectIfNeeded(), true, 'a recognised link triggers one redirect');
  assert.equal(h.location.hash, '#video/VID_U1_0101', 'apply writes the mapped hash to location');
  assert.ok(h.dispatched.includes('hashchange'), 'an already-attached router is notified');
  assert.equal(api.redirectIfNeeded(), false, 'the one-shot guard prevents a second rewrite');

  const h2 = harness({ search: '?open=signup' });
  const api2 = apiOf(h2);
  assert.equal(api2.redirectIfNeeded(), true);
  assert.equal(h2.location.hash, '#start');
  assert.match(h2.body.textContent, /accounts?|device|overview/i,
    'redirect surfaces the explanatory note in the page');
  api2.dismissNote();
  assert.equal(h2.body.textContent, '', 'dismissNote() removes the toast');
});
