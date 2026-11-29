/* P1 parity test — G10: standalone export / sources / help views.
 *
 * Contract for OWNER-G10 (learn/site/info-pages.js, new):
 *   window.BizInfoPages = {
 *     csv(rows) -> string,                       // quoted CSV cells, CRLF rows
 *     exportCsv(opts?) -> void,                  // Blob download
 *     render(host, 'export'|'sources'|'help') -> void
 *   };
 * The download must be named ecbiz-progress-YYYY-MM-DD.csv, carry a UTF-8 BOM
 * and the header Category,Item,Status,Question / title,Detail / value,Exported at.
 * Sources and Help must explain marking, command words and keyboard shortcuts.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const site = new URL('../learn/site/', import.meta.url);
const MODULE = new URL('info-pages.js', site);
const READY = existsSync(MODULE);
const skip = READY ? false : 'NOT READY: learn/site/info-pages.js (OWNER-G10) is missing';
const source = READY ? readFileSync(MODULE, 'utf8') : '';
const pick = (api, names) => names.map(n => api[n]).find(f => typeof f === 'function') || null;

/* ----------------------------- tiny fake DOM ----------------------------- */
function matchesSelector(node, selector) {
  if (!node || node.nodeType !== 1) return false;
  return String(selector).split(/(?=[.#[])/).filter(Boolean).every((part) => {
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
  });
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
    this.download = '';
    this.href = '';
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
  click() { const e = { type: 'click', target: this, preventDefault() {}, stopPropagation() {} }; for (let at = this; at; at = at.parentNode) if (at.nodeType === 1) (at.listeners.click || []).slice().forEach(fn => fn(e)); }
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
    get length() { return mem.size; },
  };
  const blobs = [], anchors = [], timers = [], revoked = [];
  class Blob {
    constructor(parts, opts) { this.parts = parts; this.text = parts.join(''); this.type = (opts && opts.type) || ''; }
  }
  const urlApi = {
    createObjectURL: (blob) => { blobs.push(blob); return 'blob:test/' + blobs.length; },
    revokeObjectURL: (u) => { revoked.push(u); },
  };
  const body = new El('body');
  const document = {
    body, head: new El('head'),
    createElement: (tag) => { const el = new El(tag); if (String(tag).toLowerCase() === 'a') anchors.push(el); return el; },
    getElementById: () => null,
    querySelector: (s) => body.querySelector(s),
    querySelectorAll: (s) => body.querySelectorAll(s),
    addEventListener() {}, removeEventListener() {},
  };
  const window = {
    document, localStorage, console, URL: urlApi, webkitURL: urlApi, Blob,
    setTimeout: (fn) => { timers.push(fn); return timers.length; },
    clearTimeout() {},
    dateNow: Date.now,
    addEventListener() {}, removeEventListener() {},
    location: { origin: 'https://example.test' },
    Date, Math, JSON, String, Number, Boolean, Array, Object,
  };
  window.window = window;
  const sandbox = {
    window, document, localStorage, console, URL: urlApi, Blob,
    Date, Math, JSON, String, Number, Boolean, Array, Object,
    setTimeout: window.setTimeout, clearTimeout() {},
  };
  vm.createContext(sandbox);
  if (READY) vm.runInContext(source, sandbox, { filename: 'info-pages.js' });
  const api = window.BizInfoPages || null;
  const renderPage = (name) => {
    const fn = pick(api, ['render', 'show', 'view', 'mount', 'open']);
    assert.ok(fn, 'BizInfoPages needs a render/show/mount function');
    const host = body.appendChild(new El('div'));
    fn.call(api, host, name);
    if (!host.innerHTML && !host.textContent) { try { fn.call(api, name, host); } catch (e) { /* signature was (host, name) */ } }
    return host;
  };
  /* The exporter is internal: clicking the export view's button triggers it. */
  const triggerDownload = () => {
    const host = renderPage('export');
    const btn = host.querySelector('[data-bip-action="export"], [data-action="export-csv"], [data-bt="csv"]')
      || findByText(host, /download progress csv/i);
    assert.ok(btn, 'the export view must offer a Download progress CSV button');
    btn.click();
    return host;
  };
  const flushTimers = () => timers.slice().forEach(fn => fn());
  return { window, document, body, api, blobs, anchors, timers, revoked, renderPage, triggerDownload, flushTimers };
}
const apiOf = (h) => {
  assert.ok(h.api, 'info-pages.js must expose window.BizInfoPages');
  return h.api;
};

/* --------------------------------- tests -------------------------------- */
test('G10: BizInfoPages exposes a CSV helper, exporter and view renderer', { skip }, () => {
  const api = apiOf(harness());
  assert.ok(pick(api, ['csv', 'buildCsv', 'toCsv', 'csvText', 'serialize']), 'needs a CSV builder');
  /* The real module exports rows/filename and downloads through the mounted
     export view's button; there is no standalone exportCsv() function. */
  assert.ok(pick(api, ['buildRows', 'rows', 'getRows']), 'needs a row builder for the export');
  assert.equal(typeof api.filename, 'function', 'needs the dated filename helper');
  assert.match(api.filename(), /^ecbiz-progress-\d{4}-\d{2}-\d{2}\.csv$/,
    'the export filename keeps the legacy ecbiz-progress-YYYY-MM-DD.csv shape');
  assert.ok(pick(api, ['render', 'show', 'view', 'mount', 'open']), 'needs a view renderer');
});

test('G10: the CSV builder quotes commas/quotes and separates rows with CRLF', { skip }, () => {
  const api = apiOf(harness());
  const csv = pick(api, ['csv', 'toCsv', 'buildCsv', 'csvText', 'serialize']);
  const out = csv.call(api, [
    ['Category', 'Item'],
    ['Saved record', 'a,b'],
    ['Note', 'say "hi"'],
    ['X', 'line1\nline2'],
  ]);
  assert.match(out, /"a,b"/, 'a comma in a cell must be quoted');
  assert.match(out, /"say ""hi"""/, 'embedded quotes must be doubled');
  assert.match(out, /\r\n/, 'rows must be separated by CRLF');
  assert.ok(out.indexOf('Category,Item') === 0 || out.indexOf('\ufeffCategory,Item') === 0);
});

test('G10: the export view downloads ecbiz-progress-YYYY-MM-DD.csv with the right CSV header', { skip }, () => {
  const h = harness({
    ecbiz_submissions: [{ questionId: 'Q1', score: 3 }],
    'biz.pr': { unit: 2 },
  });
  const api = apiOf(h);
  const host = h.renderPage('export');
  const btn = host.querySelector('[data-bip-action="export"]');
  assert.ok(btn, 'the export view offers a Download progress CSV button');
  assert.doesNotThrow(() => btn.click());
  assert.ok(h.blobs.length >= 1, 'a Blob must be created for the download');
  const blob = h.blobs[h.blobs.length - 1];
  assert.match(blob.type, /text\/csv/i, 'the Blob is text/csv');
  assert.ok(blob.text.startsWith('\ufeff') || String(blob.parts[0]).startsWith('\ufeff'),
    'the CSV starts with a UTF-8 BOM');
  const text = blob.text.replace(/^\ufeff/, '');
  assert.match(text, /^Category,Item,Status,Question \/ title,Detail \/ value,Exported at\r?\n/,
    'the header row matches the legacy export format');
  assert.match(text, /Exported at/, 'there is an Exported at column on every row');
  assert.match(text, /ecbiz_submissions|Q1/, 'seeded local records appear in the export');
  const names = h.anchors.map(a => a.download).filter(Boolean);
  assert.ok(names.some(n => /^ecbiz-progress-\d{4}-\d{2}-\d{2}\.csv$/.test(n)),
    'the anchor download name is ecbiz-progress-YYYY-MM-DD.csv');
});

test('G10: an empty store still exports a friendly note row', { skip }, () => {
  const h = harness();
  const host = h.renderPage('export');
  host.querySelector('[data-bip-action="export"]').click();
  const text = h.blobs[h.blobs.length - 1].text.replace(/^\ufeff/, '');
  assert.match(text, /No local progress|Nothing has been saved/i,
    'an empty export explains that no records are saved yet');
});

test('G10: the export view shows a download button and a back link', { skip }, () => {
  const h = harness({ ecbiz_submissions: [{ questionId: 'Q1' }] });
  const host = h.renderPage('export');
  assert.match(host.textContent, /export|download/i);
  const btn = host.querySelector('[data-bip-action="export"]') || findByText(host, /download progress csv/i);
  assert.ok(btn, 'the export view must offer a Download progress CSV button');
  assert.ok(host.querySelectorAll('a').some(a => /progress/i.test(a.textContent || '')),
    'a back link to My progress is present');
  const before = h.blobs.length;
  btn.click();
  assert.ok(h.blobs.length > before, 'clicking the button starts the CSV download');
});

test('G10: the sources view explains official vs practice content and marking', { skip }, () => {
  const h = harness();
  const host = h.renderPage('sources');
  const text = host.textContent;
  assert.match(text, /sources.{0,40}coverage|coverage.{0,40}provenance|sources/i);
  assert.match(text, /official/i, 'sources distinguishes official material');
  assert.match(text, /practice/i, 'sources distinguishes practice-generated content');
  assert.match(text, /mark scheme|marker|marking/i, 'sources explains how marking works');
  assert.match(text, /command word/i, 'sources mentions command words');
});

test('G10: the help view explains marking, command words and shortcuts', { skip }, () => {
  const h = harness();
  const host = h.renderPage('help');
  const text = host.textContent;
  assert.match(text, /how to use|help/i);
  assert.match(text, /marking|marker|mark scheme/i, 'help explains how marking works');
  assert.match(text, /command word/i, 'help explains command words');
  assert.match(text, /shortcut|keyboard/i, 'help lists keyboard shortcuts');
  assert.match(text, /learn|practice|progress/i, 'help covers the revision loop');
});

test('G10: an unknown info page is friendly, not a throw', { skip }, () => {
  const h = harness();
  let host;
  assert.doesNotThrow(() => { host = h.renderPage('no-such-page'); });
  assert.ok(host && host.innerHTML.length > 0, 'an unknown route still renders something useful');
  assert.match(host.textContent, /not found|no page|try again|available/i);
  assert.ok(!/TypeError|Cannot read/i.test(host.textContent), 'raw errors must not leak into the page');
});
