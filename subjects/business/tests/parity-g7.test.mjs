/* P1 parity test — G7: bookmark + flag-issue UI for practice/quiz.
 *
 * Contract for OWNER-G7 (learn/site/flag-bookmark.js, new):
 *   window.BizFlagBookmark = {
 *     toggleBookmark(id) -> boolean,   // true when the id is now bookmarked
 *     isBookmarked(id)   -> boolean,
 *     bookmarks()        -> string[],  // flat, CSV-compatible list of ids
 *     filter(ids)        -> string[],  // the bookmarked subset of ids
 *     saveFlag(id, { reason, confidence, note }) -> record,
 *     flags()            -> record[],
 *     mount(host, opts)  -> cleanup    // renders ☆/★ buttons + flag dialog
 *   };
 * Storage (EC.store prefixes with "ecbiz_"):
 *   ecbiz_bookmarked_questions : JSON array of question ids (flat strings)
 *   ecbiz_question_flags       : JSON array of
 *     { questionId, reason, confidence, note, timestamp }
 * Method names are discovered with aliases so an owner may pick a natural
 * spelling; the storage keys and data shapes are non-negotiable.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const site = new URL('../learn/site/', import.meta.url);
const MODULE = new URL('flag-bookmark.js', site);
const READY = existsSync(MODULE);
const skip = READY ? false : 'NOT READY: learn/site/flag-bookmark.js (OWNER-G7) is missing';
const source = READY ? readFileSync(MODULE, 'utf8') : '';

const plain = (v) => JSON.parse(JSON.stringify(v));
const pick = (api, names) => names.map(n => api[n]).find(f => typeof f === 'function') || null;

/* ----------------------------- tiny fake DOM ----------------------------- */
function matchesSelector(node, selector) {
  if (!node || node.nodeType !== 1) return false;
  return String(selector).split(',').map(s => s.trim()).filter(Boolean)
    .some(group => group.split(/(?=[.#[])/).filter(Boolean).every((part) => {
    if (part === '*') return true;
    if (part[0] === '[') {
      const m = /^\[([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\]]+)))?\]$/.exec(part);
      if (!m || !node.hasAttribute(m[1])) return false;
      if (m[2] == null && m[3] == null && m[4] == null) return true;
      const want = m[2] != null ? m[2] : (m[3] != null ? m[3] : m[4]);
      return node.getAttribute(m[1]) === want;
    }
    if (part[0] === '.') return node.classList.contains(part.slice(1));
    if (part[0] === '#') return node.getAttribute('id') === part.slice(1);
    return node.tagName === part.toUpperCase();
    }));
}
const VOID = new Set(['input', 'br', 'img', 'meta', 'link', 'hr']);
function parseNodes(html) {
  const roots = [], stack = [];
  const re = /<!--[\s\S]*?-->|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<\/([\w-]+)\s*>|<([\w-]+)([\s\S]*?)(\/?)>|([^<]+)/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    if (m[1]) { if (stack.length) stack.pop(); continue; }
    if (m[2]) {
      const tag = m[2].toLowerCase();
      if (tag === '!doctype') continue;
      const attrs = Object.create(null);
      const are = /([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
      let a;
      while ((a = are.exec(m[3] || '')) !== null) attrs[a[1]] = a[2] != null ? a[2] : (a[3] != null ? a[3] : (a[4] != null ? a[4] : ''));
      const el = new El(tag, attrs);
      if (stack.length) stack[stack.length - 1].appendChild(el); else roots.push(el);
      if (!m[4] && !VOID.has(tag)) stack.push(el);
    } else if (m[5] && stack.length) {
      stack[stack.length - 1].children.push({ nodeType: 3, text: m[5], children: [] });
    }
  }
  return roots;
}
function serialise(node) {
  if (node.nodeType === 3) return node.text;
  const tag = node.tagName.toLowerCase();
  const attrs = Object.keys(node.attrs).map(k => node.attrs[k] === '' ? ` ${k}` : ` ${k}="${node.attrs[k]}"`).join('');
  return `<${tag}${attrs}>${node.children.map(serialise).join('')}</${tag}>`;
}
class El {
  constructor(tag = 'div', attrs = {}) {
    this.tagName = String(tag).toUpperCase();
    this.nodeType = 1;
    this.children = [];
    this.parentNode = null;
    this.attrs = Object.assign(Object.create(null), attrs);
    this.style = {};
    this.value = '';
    this.listeners = Object.create(null);
    const names = String(this.attrs.class || '').split(/\s+/).filter(Boolean);
    Object.defineProperty(this, 'className', {
      configurable: true,
      get: () => this.getAttribute('class') || '',
      set: (v) => this.setAttribute('class', String(v)),
    });
    this.classList = {
      contains: (n) => names.includes(n),
      add: (n) => { if (!names.includes(n)) { names.push(n); this.attrs.class = names.join(' '); } },
      remove: (n) => { const i = names.indexOf(n); if (i > -1) { names.splice(i, 1); this.attrs.class = names.join(' '); } },
      toggle: (n, f) => { const on = f === undefined ? !names.includes(n) : !!f; if (on) this.classList.add(n); else this.classList.remove(n); return on; },
    };
  }
  get innerHTML() { return this.children.length ? this.children.map(serialise).join('') : ''; }
  set innerHTML(html) { this.children = parseNodes(String(html == null ? '' : html)); this.children.forEach(c => { c.parentNode = this; }); }
  get textContent() { return this.children.map(c => (c.nodeType === 3 ? c.text : c.textContent)).join(''); }
  set textContent(v) { this.children = [{ nodeType: 3, text: String(v == null ? '' : v), children: [] }]; this.children[0].parentNode = this; }
  get childNodes() { return this.children; }
  get firstChild() { return this.children[0] || null; }
  get firstElementChild() { return this.children.find(c => c.nodeType === 1) || null; }
  get id() { return this.getAttribute('id') || ''; }
  set id(v) { this.setAttribute('id', String(v)); }
  get href() { return this.getAttribute('href') || ''; }
  set href(v) { this.setAttribute('href', String(v)); }
  get target() { return this.getAttribute('target') || ''; }
  set target(v) { this.setAttribute('target', String(v)); }
  get rel() { return this.getAttribute('rel') || ''; }
  set rel(v) { this.setAttribute('rel', String(v)); }
  get title() { return this.getAttribute('title') || ''; }
  set title(v) { this.setAttribute('title', String(v)); }
  getAttribute(n) { return Object.prototype.hasOwnProperty.call(this.attrs, n) ? String(this.attrs[n]) : null; }
  setAttribute(n, v) { this.attrs[n] = String(v); }
  hasAttribute(n) { return Object.prototype.hasOwnProperty.call(this.attrs, n); }
  removeAttribute(n) { delete this.attrs[n]; }
  get hidden() { return this.hasAttribute('hidden'); }
  set hidden(v) { if (v) this.setAttribute('hidden', ''); else this.removeAttribute('hidden'); }
  appendChild(c) { c.parentNode = this; this.children.push(c); return c; }
  insertBefore(c, ref) { const i = ref ? this.children.indexOf(ref) : -1; if (i < 0) return this.appendChild(c); c.parentNode = this; this.children.splice(i, 0, c); return c; }
  insertAdjacentHTML(pos, html) { const nodes = parseNodes(String(html == null ? '' : html)); if (pos === 'afterbegin') nodes.reverse().forEach(n => this.insertBefore(n, this.children[0])); else nodes.forEach(n => this.appendChild(n)); }
  removeChild(c) { const i = this.children.indexOf(c); if (i > -1) this.children.splice(i, 1); c.parentNode = null; return c; }
  remove() { if (this.parentNode) this.parentNode.removeChild(this); }
  _all() { const out = []; const walk = (n) => n.children.forEach(c => { out.push(c); walk(c); }); walk(this); return out; }
  querySelector(s) { return this.querySelectorAll(s)[0] || null; }
  querySelectorAll(s) {
    const groups = String(s).split(',').map(x => x.trim()).filter(Boolean);
    return this._all().filter(n => n.nodeType === 1).filter(n => groups.some(group => {
      const parts = group.split(/\s+/);
      if (!matchesSelector(n, parts[parts.length - 1])) return false;
      for (let i = parts.length - 2; i >= 0; i -= 1) {
        let found = false;
        for (let at = n.parentNode; at; at = at.parentNode) if (matchesSelector(at, parts[i])) { found = true; break; }
        if (!found) return false;
      }
      return true;
    }));
  }
  addEventListener(t, fn) { (this.listeners[t] || (this.listeners[t] = [])).push(fn); }
  removeEventListener(t, fn) { const l = this.listeners[t] || []; const i = l.indexOf(fn); if (i > -1) l.splice(i, 1); }
  dispatch(type, extra = {}) {
    const e = Object.assign({ type, target: this, preventDefault() {}, stopPropagation() {} }, extra);
    for (let at = this; at; at = at.parentNode) if (at.nodeType === 1) (at.listeners[type] || []).slice().forEach(fn => fn(e));
    return e;
  }
  click() { return this.dispatch('click'); }
  closest(s) { for (let at = this; at && at.nodeType === 1; at = at.parentNode) if (matchesSelector(at, s)) return at; return null; }
  contains(n) { for (let at = n; at; at = at.parentNode) if (at === this) return true; return false; }
  focus() {}
}
const findByText = (root, re) => root.querySelectorAll('*').find(el => re.test(el.textContent || '')) || null;

/* ------------------------------- harness -------------------------------- */
function harness(seed = {}) {
  const mem = new Map();
  for (const [k, v] of Object.entries(seed)) mem.set(k, typeof v === 'string' ? v : JSON.stringify(v));
  const localStorage = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => { mem.set(k, String(v)); },
    removeItem: (k) => { mem.delete(k); },
    key: (i) => Array.from(mem.keys())[i] ?? null,
    clear: () => mem.clear(),
    get length() { return mem.size; },
  };
  const body = new El('body');
  const document = {
    body, head: new El('head'),
    createElement: (tag) => new El(tag),
    getElementById: () => null,
    querySelector: (s) => body.querySelector(s),
    querySelectorAll: (s) => body.querySelectorAll(s),
    addEventListener() {}, removeEventListener() {},
  };
  const window = {
    document, localStorage, console,
    setTimeout, clearTimeout, setInterval, clearInterval,
    addEventListener() {}, removeEventListener() {},
    matchMedia: () => ({ matches: false }),
    Date, Math, JSON, String, Number, Boolean, Array, Object,
  };
  window.window = window;
  const sandbox = { window, document, localStorage, console, Date, Math, JSON, String, Number, Boolean, Array, Object, setTimeout, clearTimeout };
  vm.createContext(sandbox);
  if (READY) vm.runInContext(source, sandbox, { filename: 'flag-bookmark.js' });
  const api = window.BizFlagBookmark || null;
  return {
    window, body, mem, api,
    stored: (key) => (mem.has(key) ? JSON.parse(mem.get(key)) : null),
  };
}
const apiOf = (h) => {
  assert.ok(h.api, 'flag-bookmark.js must expose window.BizFlagBookmark');
  return h.api;
};

/* --------------------------------- tests -------------------------------- */
test('G7: BizFlagBookmark exposes toggle/list/filter/saveFlag API', { skip }, () => {
  const api = apiOf(harness());
  assert.ok(pick(api, ['toggleBookmark', 'toggle', 'bookmark']), 'needs a bookmark toggle');
  assert.ok(pick(api, ['bookmarks', 'getBookmarks', 'list', 'all']), 'needs a bookmark list');
  assert.ok(pick(api, ['filter', 'filterBookmarked', 'filterBookmarks', 'bookmarkedOnly']), 'needs a bookmark filter');
  assert.ok(pick(api, ['saveFlag', 'flag', 'addFlag', 'report']), 'needs a flag writer');
  assert.equal(typeof api.mount, 'function', 'mount(host, opts) must render the controls');
  assert.equal(typeof api.KEY_BOOKMARKS, 'string');
  assert.equal(api.KEY_BOOKMARKS, 'ecbiz_bookmarked_questions');
  assert.equal(api.KEY_FLAGS, 'ecbiz_question_flags');
});

test('G7: toggle writes a flat ecbiz_bookmarked_questions array and filter/list agree', { skip }, () => {
  const h = harness();
  const api = apiOf(h);
  const toggle = pick(api, ['toggleBookmark', 'toggle', 'bookmark']);
  const list = pick(api, ['bookmarks', 'getBookmarks', 'list', 'all']);
  const filter = pick(api, ['filter', 'filterBookmarked', 'filterBookmarks', 'bookmarkedOnly']);
  const is = pick(api, ['isBookmarked', 'hasBookmark']);

  assert.equal(toggle.call(api, 'Q1'), true, 'first toggle bookmarks the question');
  const raw = h.mem.get('ecbiz_bookmarked_questions');
  assert.ok(raw, 'toggle must write ecbiz_bookmarked_questions');
  const ids = JSON.parse(raw);
  assert.ok(Array.isArray(ids), 'bookmarks store must be a JSON array');
  assert.ok(ids.every(id => typeof id === 'string'), 'bookmarks must be CSV-compatible flat strings');
  assert.ok(ids.includes('Q1'));
  if (is) assert.equal(is.call(api, 'Q1'), true);
  assert.ok(list.call(api).includes('Q1'), 'bookmarks()/list() must report Q1');
  assert.deepEqual(plain(filter.call(api, ['Q1', 'Q2', 'Q3'])), ['Q1'], 'filter returns only bookmarked ids');

  assert.equal(toggle.call(api, 'Q1'), false, 'second toggle removes the bookmark');
  assert.ok(!JSON.parse(h.mem.get('ecbiz_bookmarked_questions')).includes('Q1'));
  assert.deepEqual(plain(filter.call(api, ['Q1', 'Q2'])), [], 'filter is empty again');
});

test('G7: bookmark list survives a second id and a corrupt stored value is ignored', { skip }, () => {
  const h = harness({ ecbiz_bookmarked_questions: 'not-json' });
  const api = apiOf(h);
  const toggle = pick(api, ['toggleBookmark', 'toggle', 'bookmark']);
  const list = pick(api, ['bookmarks', 'getBookmarks', 'list', 'all']);
  assert.doesNotThrow(() => list.call(api), 'a corrupt store must not throw');
  assert.deepEqual(plain(list.call(api)), [], 'corrupt store reads as an empty list');
  assert.doesNotThrow(() => toggle.call(api, 'Q9'));
  assert.deepEqual(plain(JSON.parse(h.mem.get('ecbiz_bookmarked_questions'))), ['Q9']);
  toggle.call(api, 'Q10');
  assert.deepEqual(plain(JSON.parse(h.mem.get('ecbiz_bookmarked_questions'))).sort(), ['Q10', 'Q9']);
});

test('G7: saveFlag writes ecbiz_question_flags with reason, trimmed note and dedupes by question', { skip }, () => {
  const h = harness();
  const api = apiOf(h);
  const save = pick(api, ['saveFlag', 'flag', 'addFlag', 'report']);
  const flags = pick(api, ['flags', 'getFlags', 'listFlags']);

  save.call(api, 'Q1', { reason: 'Mark scheme issue', confidence: 'Very confident', note: '  option B disagrees  ' });
  const raw = h.mem.get('ecbiz_question_flags');
  assert.ok(raw, 'saveFlag must write ecbiz_question_flags');
  const records = JSON.parse(raw);
  assert.ok(Array.isArray(records), 'flags store must be a JSON array');
  const rec = records.find(r => r && r.questionId === 'Q1');
  assert.ok(rec, 'a flag record for Q1 must exist');
  assert.equal(rec.reason, 'Mark scheme issue', 'the reason is stored verbatim');
  assert.equal(rec.note, 'option B disagrees', 'the note is trimmed');
  assert.ok(typeof rec.timestamp === 'string' && rec.timestamp.length > 0, 'a timestamp is recorded');
  if (flags) assert.ok(flags.call(api).some(r => r.questionId === 'Q1'));

  /* Re-flagging the same question updates it instead of appending a duplicate. */
  save.call(api, 'Q1', { reason: 'Typo in question', note: 'typo in part b' });
  const again = JSON.parse(h.mem.get('ecbiz_question_flags'));
  assert.equal(again.length, 1, 'one record per question');
  assert.equal(again[0].reason, 'Typo in question');
  assert.equal(again[0].note, 'typo in part b');
});

test('G7: flag notes are capped at 240 chars and the flags store is capped at 500', { skip }, () => {
  const h = harness();
  const api = apiOf(h);
  const save = pick(api, ['saveFlag', 'flag', 'addFlag', 'report']);
  save.call(api, 'LONG', { reason: 'Other', note: 'x'.repeat(500) });
  const one = JSON.parse(h.mem.get('ecbiz_question_flags')).find(r => r.questionId === 'LONG');
  assert.equal(one.note.length, 240, 'notes are truncated to 240 characters');

  const seeded = Array.from({ length: 500 }, (_, i) => ({ questionId: 'OLD' + i, reason: 'Other', note: '' }));
  const capped = harness({ ecbiz_question_flags: seeded });
  const save2 = pick(apiOf(capped), ['saveFlag', 'flag', 'addFlag', 'report']);
  save2.call(capped.api, 'NEW', { reason: 'Other', note: 'new' });
  assert.ok(JSON.parse(capped.mem.get('ecbiz_question_flags')).length <= 500, 'flag history is capped at 500');
});

test('G7: mounted UI decorates a question card with a working Bookmark button', { skip }, () => {
  const h = harness();
  const api = apiOf(h);
  const host = h.body.appendChild(new El('div'));
  host.innerHTML = '<div class="question" data-wq="Q7">Question seven</div>';
  const stop = api.mount(host, {});
  assert.ok(typeof stop === 'function', 'mount returns a cleanup function');

  const bm = host.querySelector('[data-bfb-bookmark]') || findByText(host, /\bbookmark(ed)?\b/i);
  assert.ok(bm, 'a ☆ Bookmark / ★ Bookmarked control must be rendered');
  bm.click();
  const ids = JSON.parse(h.mem.get('ecbiz_bookmarked_questions') || '[]');
  assert.ok(ids.includes('Q7'), 'clicking Bookmark writes ecbiz_bookmarked_questions');
  assert.match(host.textContent, /bookmarked/i, 'the button label/state changes to Bookmarked');

  /* The Bookmarked-only filter and the saved list are part of the bookmark UI. */
  const only = host.querySelector('[data-bfb-only]');
  assert.ok(only, 'a Bookmarked-only filter control is rendered');
  only.click();
  const card = host.querySelector('[data-bfb-id="Q7"]');
  assert.ok(card, 'the question card is tagged for filtering');
  assert.equal(card.hidden, false, 'a bookmarked card survives the Bookmarked-only filter');
  stop();
});

test('G7: the flag dialog writes reason and note into ecbiz_question_flags', { skip }, () => {
  const h = harness();
  const api = apiOf(h);
  /* Mount on document.body: that is the host the delegated click listener owns,
     and it is the same root the dialog is appended to. */
  const host = h.body.appendChild(new El('div'));
  host.innerHTML = '<div class="question" data-wq="Q8">Question eight</div>';
  api.mount(h.body, {});

  const flagBtn = host.querySelector('[data-bfb-flag]') || findByText(host, /flag issue/i);
  assert.ok(flagBtn, 'a Flag issue control must be rendered');
  flagBtn.click();

  const dialog = h.body.querySelector('[role="dialog"]') || findByText(h.body, /flag question locally/i);
  assert.ok(dialog, 'clicking Flag must open the flag dialog');
  assert.match(h.body.innerHTML, /docs\.google\.com\/forms\/d\/e\/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw\/viewform/,
    'the dialog keeps the canonical feedback form link');
  const noteEl = h.body.querySelector('[data-bfb-note], textarea');
  assert.ok(noteEl, 'the dialog must have a note field');
  noteEl.value = '  mark scheme says B  ';
  noteEl.dispatch('input');

  const reason = h.body.querySelector('[data-bfb-reason]');
  if (reason && reason.parentNode && h.body.contains(reason)) reason.click();
  const saveBtn = h.body.querySelector('[data-bfb-save]') || findByText(h.body, /save on this device/i);
  assert.ok(saveBtn, 'the dialog must have a Save on this device control');
  saveBtn.click();

  const rec = (JSON.parse(h.mem.get('ecbiz_question_flags') || '[]') || []).find(r => r.questionId === 'Q8');
  assert.ok(rec, 'saving the dialog must write a flag record for Q8');
  assert.equal(rec.note, 'mark scheme says B', 'the note from the form is persisted');
  assert.ok(rec.reason, 'a reason is persisted');
});

test('G7: filterBookmarked handles ids and objects, including the exclude mode', { skip }, () => {
  const api = apiOf(harness());
  const filter = pick(api, ['filter', 'filterBookmarked', 'filterBookmarks', 'bookmarkedOnly']);
  api.toggle('Q1'); api.toggle('Q2');
  assert.deepEqual(plain(filter.call(api, ['Q1', 'Q2', 'Q3'])), ['Q1', 'Q2']);
  assert.deepEqual(plain(filter.call(api, [{ id: 'Q1' }, { questionId: 'Q3' }])), [{ id: 'Q1' }],
    'question objects are accepted as well as bare ids');
  assert.deepEqual(plain(filter.call(api, ['Q1', 'Q3'], { exclude: true })), ['Q3']);
});
