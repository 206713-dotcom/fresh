import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const has = (p) => existsSync(new URL(p, root));
const plain = (value) => JSON.parse(JSON.stringify(value));

const MODULE_SRC = 'learn/site/checklist-video.js';
const ready = () => has(MODULE_SRC);
const skip = { skip: ready() ? false : `NOT READY: ${MODULE_SRC} not written yet` };

const syllabus = JSON.parse(read('data/syllabus_videos.json'));
const flush = async () => { for (let i = 0; i < 8; i += 1) await new Promise((r) => setImmediate(r)); };
const hasClass = (node, cls) => new RegExp('(^|\\s)' + cls + '(\\s|$)').test(node.className || '');

/* The module is a plain ES5 IIFE that talks to window.BizVideo, a host element
 * and fetch(). A small DOM stub is enough to exercise the real chip -> button
 * conversion, the inline mount and the Escape/close path. */
function harness() {
  const listeners = { document: {} };
  const calls = { mounts: [], cleanup: 0, prevented: 0, stopped: 0 };
  const location = { hash: '' };

  function find(node, test) {
    if (!node) return null;
    if (test(node)) return node;
    for (const child of node.children || []) {
      const hit = find(child, test);
      if (hit) return hit;
    }
    return null;
  }

  function el(tag) {
    const attrs = {};
    const node = {
      tagName: String(tag).toUpperCase(), id: '', className: '', innerHTML: '', textContent: '',
      type: '', title: '', href: '', isConnected: false, parentNode: null, children: [],
      attrs, listeners: {}, selectors: {}, closestMap: {}, style: {},
      setAttribute(k, v) { attrs[k] = String(v); },
      getAttribute(k) { return Object.prototype.hasOwnProperty.call(attrs, k) ? attrs[k] : null; },
      removeAttribute(k) { delete attrs[k]; },
      addEventListener(type, fn, capture) {
        (this.listeners[type] || (this.listeners[type] = [])).push({ fn, capture });
      },
      removeEventListener(type, fn) {
        const list = this.listeners[type] || [];
        const at = list.findIndex((x) => x.fn === fn);
        if (at >= 0) list.splice(at, 1);
      },
      appendChild(child) {
        this.children.push(child);
        child.parentNode = this;
        child.isConnected = true;
        return child;
      },
      replaceChild(next, old) {
        const at = this.children.indexOf(old);
        if (at < 0) return old;
        this.children[at] = next;
        next.parentNode = this;
        next.isConnected = true;
        old.parentNode = null;
        old.isConnected = false;
        return old;
      },
      removeChild(child) {
        const at = this.children.indexOf(child);
        if (at >= 0) this.children.splice(at, 1);
        child.parentNode = null;
        child.isConnected = false;
        return child;
      },
      querySelector(sel) {
        if (Object.prototype.hasOwnProperty.call(this.selectors, sel)) return this.selectors[sel];
        if (sel === 'h4 > span' || sel === 'h4 span') return this.selectors.span || null;
        if (sel === 'h4') return this.selectors.h4 || null;
        if (sel.includes('.bt-vid')) return find(this, (n) => hasClass(n, 'bt-vid'));
        return null;
      },
      querySelectorAll(sel) { return this.selectors[sel] || []; },
      closest(sel) {
        if (this.closestMap[sel]) return this.closestMap[sel];
        let node = this;
        while (node) {
          if (sel === '.bt-vid' && hasClass(node, 'bt-vid')) return node;
          if (sel === '.bt-cl-sub' && hasClass(node, 'bt-cl-sub')) return node;
          node = node.parentNode;
        }
        return null;
      },
      contains() { return true; },
      focus() {},
      scrollIntoView() {}
    };
    return node;
  }

  const document = {
    head: el('head'), documentElement: el('html'), body: el('body'),
    createElement: (tag) => el(tag),
    getElementById: () => null,
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener: (type, fn) => { (listeners.document[type] || (listeners.document[type] = [])).push(fn); },
    removeEventListener: (type, fn) => {
      const list = listeners.document[type] || [];
      const at = list.indexOf(fn);
      if (at >= 0) list.splice(at, 1);
    }
  };
  const window = {
    document, location, console,
    BizVideo: {
      mount(host, id, opts) {
        calls.mounts.push({ host, id, opts });
        return function stop() { calls.cleanup += 1; };
      }
    },
    addEventListener() {}, removeEventListener() {}
  };
  window.window = window;
  const sandbox = {
    window, document, location, console,
    fetch: () => new Promise(() => {}),
    setTimeout, clearTimeout,
    MutationObserver: undefined
  };
  vm.createContext(sandbox);
  vm.runInContext(read(MODULE_SRC), sandbox, { filename: MODULE_SRC });

  /* One syllabus subtopic row with the old #films anchor chip. */
  const host = el('div');
  const sub = el('div');
  sub.className = 'bt-cl-sub';
  const h4 = el('h4');
  const span = el('span');
  span.textContent = syllabus.videos[0].chapter_code;
  h4.appendChild(span);
  const chip = el('a');
  chip.className = 'bt-vid';
  chip.setAttribute('href', '#films');
  chip.textContent = '▶ Video';
  h4.appendChild(chip);
  sub.appendChild(h4);
  host.selectors['.bt-cl-sub'] = [sub];
  sub.selectors.span = span;
  sub.selectors.h4 = h4;
  sub.selectors['h4 .bt-vid'] = chip;
  chip.closestMap = { '.bt-vid': chip, '.bt-cl-sub': sub };
  chip.parentNode = h4;

  return {
    api: window.BizChecklistVideo, host, sub, h4, chip, calls, listeners, document, location,
    click(target) {
      const handlers = host.listeners.click || [];
      const event = {
        target,
        preventDefault() { calls.prevented += 1; },
        stopPropagation() { calls.stopped += 1; }
      };
      handlers.forEach((h) => h.fn(event));
      return event;
    },
    esc() {
      const event = { key: 'Escape', keyCode: 27, preventDefault() {} };
      (listeners.document.keydown || []).forEach((fn) => fn(event));
      return event;
    },
    buttons() { return find(sub, (n) => n.tagName === 'BUTTON' && hasClass(n, 'bcv-chip')); },
    panel() { return find(sub, (n) => hasClass(n, 'bcv-panel')); }
  };
}

/* ---------------------------------------------------- 61-code mapping */

test('videoForCode maps every one of the 61 syllabus chapter codes to its id', skip, () => {
  const h = harness();
  h.api.mount(h.host, { videos: syllabus });
  assert.equal(syllabus.videos.length, 61, 'fixture must hold the 61 point videos');
  for (const video of syllabus.videos) {
    const mapped = h.api.videoForCode(video.chapter_code);
    assert.ok(mapped, `no video mapped for chapter_code ${video.chapter_code}`);
    assert.equal(mapped.video_id, video.video_id, `${video.chapter_code} -> wrong id`);
  }
  assert.equal(typeof h.api.verify, 'function');
  const report = plain(h.api.verify());
  assert.equal(report.total, 61);
  assert.equal(report.resolved, 61);
  assert.deepEqual(report.unmapped, []);
});

test('videoForCode ignores whitespace and returns null for an unknown code', skip, () => {
  const h = harness();
  h.api.mount(h.host, { videos: syllabus });
  const first = syllabus.videos[0];
  assert.equal(h.api.videoForCode('  ' + first.chapter_code + ' ').video_id, first.video_id);
  assert.equal(h.api.videoForCode(''), null);
  assert.equal(h.api.videoForCode('99.99.99'), null);
});

/* ------------------------------------------------- chip -> button/mount */

test('mount turns the #films chip into a button and opens the inline player', skip, async () => {
  const h = harness();
  h.api.mount(h.host, { videos: syllabus });
  await flush();

  const btn = h.buttons();
  assert.ok(btn, 'the chip must be converted into a button');
  assert.equal(btn.tagName, 'BUTTON');
  assert.equal(btn.getAttribute('data-bcv'), '1');
  assert.equal(btn.getAttribute('data-bcv-code'), syllabus.videos[0].chapter_code);
  assert.equal(btn.getAttribute('href'), null, 'the converted chip must not navigate');
  assert.equal(h.chip.parentNode, null, 'the old anchor is replaced, not kept');

  h.click(btn);
  await flush();

  assert.equal(h.calls.prevented, 1, 'the click must be prevented (no hash navigation)');
  assert.equal(h.calls.stopped, 1, 'the click must not reach the tools.js handler');
  assert.equal(h.calls.mounts.length, 1, 'BizVideo.mount must be called once');
  assert.equal(h.calls.mounts[0].id, syllabus.videos[0].video_id);
  assert.ok(h.panel(), 'an inline .bcv-panel is inserted into the subtopic row');
  assert.equal(btn.getAttribute('aria-expanded'), 'true');
  assert.equal(h.location.hash, '', 'no external navigation occurred');
});

test('clicking an open chip again closes the inline player', skip, async () => {
  const h = harness();
  h.api.mount(h.host, { videos: syllabus });
  await flush();
  const btn = h.buttons();
  h.click(btn);
  await flush();
  assert.ok(h.panel());
  h.click(btn);
  await flush();
  assert.equal(h.panel(), null, 'the panel is removed when the chip is toggled closed');
  assert.equal(btn.getAttribute('aria-expanded'), 'false');
  assert.equal(h.calls.cleanup, 1, 'the player cleanup is called on close');
});

/* ------------------------------------------------------------ Esc close */

test('Escape closes the inline panel and tears the player down', skip, async () => {
  const h = harness();
  const closed = [];
  h.api.mount(h.host, { videos: syllabus, onClose: (v) => closed.push(v) });
  await flush();
  h.click(h.buttons());
  await flush();
  assert.ok(h.panel());

  h.esc();
  assert.equal(h.panel(), null, 'Escape must remove the panel');
  assert.equal(h.calls.cleanup, 1);
  assert.equal(closed.length, 1, 'onClose fires once');
  assert.equal(plain(closed[0]).video_id, syllabus.videos[0].video_id);
  assert.equal(h.buttons().getAttribute('aria-expanded'), 'false');
});

/* ------------------------------------------------- no external navigation */

test('the inline player never navigates away from the checklist', skip, () => {
  const raw = read(MODULE_SRC);
  /* Strip comments: the module header quotes the old #films chip as documentation. */
  const src = raw.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\r\n]*/g, '');
  assert.doesNotMatch(src, /location\.(?:href|hash)\s*=/, 'no location assignment');
  assert.doesNotMatch(src, /\bwindow\.open\s*\(/, 'no popup navigation');
  assert.doesNotMatch(src, /href\s*=\s*["']#films/, 'the chip is not rendered as a #films link');
  assert.match(src, /BV\.mount\(vhost, video\.video_id/, 'playback is mounted inline');
});
