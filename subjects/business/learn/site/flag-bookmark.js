/* EcBiz Business — bookmark + flag-issue controls for the native practice/quiz pages.
 * Port of the per-question UI in js/views/paper1.js and js/views/paper2.js (read-only).
 *
 * ONE new file, no dependencies, no build step. It writes the SAME localStorage
 * shapes the old workspace wrote and the new tools.js CSV/revise panel already
 * reads:
 *   ecbiz_bookmarked_questions -> flat array of question-id strings
 *                                 (tools.js:433 uses S.arr('bookmarked_questions')
 *                                  and renders each entry with esc(id); S prefixes
 *                                  every key with "ecbiz_" at tools.js:43-50)
 *   ecbiz_question_flags       -> array of
 *                                 { questionId, reason, confidence, note, timestamp }
 *                                 (old paper1.js:795-815 / paper2.js:1053-1079)
 *   ecbiz_flagged_question_ids -> flat array of flagged ids (legacy companion key,
 *                                 written by both old views; union is authoritative)
 *
 * The old flag dialog was LOCAL ONLY — it did not POST anywhere. The canonical
 * Bug/Suggestion Google Form (https://docs.google.com/forms/d/e/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw/viewform) is exposed as
 * a visible link in the dialog footer (and is overridable via opts.feedbackUrl)
 * so that route is preserved rather than silently dropped.
 *
 * window.BizFlagBookmark = {
 *   mount(host, opts), unmount(),
 *   toggle(id), flag(id, report), bookmarks(), flags(), records(), csv(),
 *   isBookmarked(id), filterBookmarked(items, opts), isFlagged(id),
 *   KEY_BOOKMARKS, KEY_FLAGS, KEY_FLAG_IDS, FEEDBACK_URL, SELFTEST
 * };
 */
(function () {
  'use strict';

  if (typeof window === 'undefined') return;

  /* ---------- constants ---------- */
  const KEY_BOOKMARKS = 'ecbiz_bookmarked_questions';
  const KEY_FLAGS = 'ecbiz_question_flags';
  const KEY_FLAG_IDS = 'ecbiz_flagged_question_ids';
  const FEEDBACK_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw/viewform';
  const REASONS = ['Typo in question', 'Mark scheme issue', 'Wrong unit / tag', 'Other'];
  const CONFIDENCES = ['Pretty sure', 'Very confident', '100% certain'];
  const NOTE_MAX = 240;
  const FLAG_CAP = 500;
  const STYLE_ID = 'biz-flag-bookmark-style';
  const CARD_SELECTOR = '[data-wq], .qz-prompt, [data-qid]';

  /* ---------- tiny helpers (all guards are intentional; no dependencies) ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  const str = v => String(v == null ? '' : v);
  const isArr = v => Object.prototype.toString.call(v) === '[object Array]';
  const isObj = v => !!v && typeof v === 'object' && !isArr(v);
  const num = (v, d) => { const n = Number(v); return isFinite(n) ? n : (d || 0); };
  const cap = (v, n) => String(v == null ? '' : v).trim().slice(0, n);

  function lsGet(key, fallback) {
    try {
      if (typeof localStorage === 'undefined') return fallback;
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch (e) { return fallback; }
  }
  function lsSet(key, value) {
    try {
      if (typeof localStorage === 'undefined') return false;
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) { return false; }
  }

  /* A flat array of strings is the canonical bookmark shape (what tools.js reads).
     Tolerate the paper2-style { key: true } map on first read, but always write
     the flat array back so the CSV/revise consumer keeps working. */
  function normaliseBookmarks(raw) {
    const out = [];
    const add = v => { const id = str(v).trim(); if (id && out.indexOf(id) < 0) out.push(id); };
    if (isArr(raw)) raw.forEach(add);
    else if (isObj(raw)) Object.keys(raw).forEach(k => { if (raw[k]) add(k); });
    return out;
  }
  function normaliseFlag(x) {
    if (!isObj(x)) return null;
    const id = str(x.questionId != null ? x.questionId : x.id).trim();
    if (!id) return null;
    return {
      questionId: id,
      reason: str(x.reason || 'Typo in question'),
      confidence: str(x.confidence || 'Pretty sure'),
      note: cap(x.note, NOTE_MAX),
      timestamp: str(x.timestamp || x.at || new Date().toISOString())
    };
  }
  function normaliseFlags(raw) {
    const list = isArr(raw) ? raw : (isObj(raw) ? Object.keys(raw).map(k => Object.assign({ questionId: k }, isObj(raw[k]) ? raw[k] : {})) : []);
    const byId = Object.create(null);
    list.forEach(x => {
      const f = normaliseFlag(x);
      if (!f) return;
      /* keep the newest report for one question, mirroring old saveFlag() */
      if (!byId[f.questionId] || String(f.timestamp) > String(byId[f.questionId].timestamp)) byId[f.questionId] = f;
    });
    return Object.keys(byId).map(k => byId[k]).slice(-FLAG_CAP);
  }

  /* ---------- public storage API ---------- */
  function bookmarks() { return normaliseBookmarks(lsGet(KEY_BOOKMARKS, [])); }
  function flags() { return normaliseFlags(lsGet(KEY_FLAGS, [])); }
  function isBookmarked(id) { const key = str(id).trim(); return !!key && bookmarks().indexOf(key) >= 0; }
  function isFlagged(id) { const key = str(id).trim(); return !!key && flags().some(f => f.questionId === key); }

  function writeBookmarks(list) {
    const out = normaliseBookmarks(list);
    lsSet(KEY_BOOKMARKS, out);
    notify('biz:bookmark-change', { ids: out });
    return out;
  }
  function toggle(id) {
    const key = str(id).trim();
    if (!key) return false;
    const list = bookmarks(), at = list.indexOf(key);
    if (at >= 0) list.splice(at, 1); else list.push(key);
    writeBookmarks(list);
    return at < 0;
  }
  function removeBookmark(id) {
    const key = str(id).trim(), list = bookmarks(), at = list.indexOf(key);
    if (at < 0) return false;
    list.splice(at, 1); writeBookmarks(list); return true;
  }

  function writeFlags(list) {
    const out = normaliseFlags(list);
    lsSet(KEY_FLAGS, out);
    /* legacy companion key: the union of both keys was the old source of truth */
    const ids = [], seen = Object.create(null);
    out.forEach(f => { if (!seen[f.questionId]) { seen[f.questionId] = 1; ids.push(f.questionId); } });
    lsSet(KEY_FLAG_IDS, ids);
    notify('biz:flag-change', { ids: ids });
    return out;
  }
  /* flag(id) opens the dialog; flag(id, {reason,confidence,note}) saves directly.
     Returns the saved record when a report is supplied, otherwise true. */
  function flag(id, report) {
    const key = str(id).trim();
    if (!key) return null;
    if (report && typeof report === 'object') {
      const rec = normaliseFlag(Object.assign({ questionId: key, timestamp: new Date().toISOString() }, report));
      if (!rec) return null;
      const others = flags().filter(f => f.questionId !== key);
      others.push(rec);
      writeFlags(others.slice(-FLAG_CAP));
      return rec;
    }
    openDialog(key);
    return true;
  }
  function removeFlag(id) {
    const key = str(id).trim();
    if (!key || !isFlagged(key)) return false;
    writeFlags(flags().filter(f => f.questionId !== key));
    return true;
  }

  /* Exportable, flattened view of both stores. Bookmarks carry no timestamp in
     the canonical array shape, so their `at` is left blank. */
  function records() {
    const out = [];
    flags().forEach(f => out.push({
      type: 'flag', questionId: f.questionId, reason: f.reason,
      confidence: f.confidence, note: f.note, at: f.timestamp
    }));
    bookmarks().forEach(id => out.push({
      type: 'bookmark', questionId: id, reason: '', confidence: '', note: '', at: ''
    }));
    return out.sort((a, b) => String(a.questionId).localeCompare(String(b.questionId)) || String(a.type).localeCompare(String(b.type)));
  }
  function csvCell(v) {
    let t = str(v);
    if (/^[\s\u0000-\u001f]*[=+@-]/.test(t)) t = "'" + t;
    return '"' + t.replace(/"/g, '""') + '"';
  }
  function csv() {
    const cols = ['type', 'questionId', 'reason', 'confidence', 'note', 'at'];
    return cols.map(csvCell).join(',') + '\n' + records().map(r => cols.map(k => csvCell(r[k])).join(',')).join('\n');
  }
  /* The bookmark filter helper: accepts ids or question objects and returns only
     the bookmarked ones (or only the unbookmarked ones with { exclude: true }). */
  function filterBookmarked(items, opts) {
    opts = opts || {};
    const list = isArr(items) ? items : (items == null ? [] : [items]);
    const exclude = !!opts.exclude;
    const idOf = it => {
      if (it == null) return '';
      if (typeof it === 'string' || typeof it === 'number') return str(it);
      if (typeof it === 'object') return str(it.questionId != null ? it.questionId : (it.id != null ? it.id : (it.qid != null ? it.qid : '')));
      return '';
    };
    return list.filter(it => {
      const id = idOf(it);
      if (!id) return false;
      const yes = isBookmarked(id);
      return exclude ? !yes : yes;
    });
  }

  function notify(name, detail) {
    try {
      if (typeof document !== 'undefined' && typeof CustomEvent === 'function' && document.dispatchEvent) {
        document.dispatchEvent(new CustomEvent(name, { detail: detail }));
      }
    } catch (e) { /* events are a convenience, never a failure */ }
  }

  /* ---------- dialog state (one dialog at a time) ---------- */
  const ui = { id: '', reason: REASONS[0], confidence: CONFIDENCES[0], note: '', feedbackUrl: FEEDBACK_URL, scrollPrev: null, layer: null, onFlag: null, returnFocus: null };
  let globalWired = false;

  function ensureStyle() {
    if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
    const st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = [
      '.bfb-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}',
      '.bfb-btn{cursor:pointer}',
      '.bfb-btn.is-on{background:var(--fresh,#203e32);border-color:var(--fresh,#203e32);color:var(--lime,#e4eeb2)}',
      '.bfb-filter{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 14px;margin-bottom:12px}',
      '.bfb-filter .kicker{margin:0}',
      '.bfb-list{padding:10px 14px;margin:0 0 12px}',
      '.bfb-list[hidden],[hidden].bfb-card{display:none!important}',
      '.bfb-dialog{position:fixed;inset:0;z-index:1200;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.55)}',
      '@media(min-width:640px){.bfb-dialog{align-items:center}}',
      '.bfb-dialog .panel{width:min(100%,30rem);max-height:90vh;overflow:auto;border-radius:16px 16px 0 0;padding:18px}',
      '@media(min-width:640px){.bfb-dialog .panel{border-radius:16px;margin:16px}}',
      '.bfb-dialog fieldset{border:0;padding:0;margin:12px 0 0}',
      '.bfb-dialog legend{font:500 12px/1.3 var(--mono,monospace);color:var(--ink-3,#587);padding:0 0 6px}',
      '.bfb-dialog .bfb-opts{display:flex;flex-wrap:wrap;gap:8px}',
      '.bfb-dialog textarea{width:100%;box-sizing:border-box;resize:vertical;min-height:64px;padding:8px 10px;border-radius:10px;border:1px solid var(--line,#ccd);background:#fff;color:var(--ink,#132c27);font:400 14px/1.4 var(--body,inherit)}',
      '.bfb-dialog .bfb-foot{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-top:14px}',
      '.bfb-dialog a{color:var(--accent,#0e6a4f);font-size:13px}'
    ].join('');
    (document.head || document.documentElement).appendChild(st);
  }

  function saveDialog() {
    const key = ui.id;
    if (!key) { closeDialog(); return; }
    const rec = flag(key, { reason: ui.reason, confidence: ui.confidence, note: ui.note });
    const onFlag = ui.onFlag;
    if (rec) {
      closeDialog();
      refreshAll();
      if (typeof onFlag === 'function') { try { onFlag(key, rec); } catch (e) { } }
    }
  }
  function closeDialog() {
    const layer = ui.layer;
    ui.id = ''; ui.note = ''; ui.reason = REASONS[0]; ui.confidence = CONFIDENCES[0];
    ui.layer = null; ui.onFlag = null;
    if (ui.scrollPrev !== null) {
      try { if (typeof document !== 'undefined' && document.body) document.body.style.overflow = ui.scrollPrev; } catch (e) { }
      ui.scrollPrev = null;
    }
    if (layer) {
      try { layer.removeEventListener('click', onLayerClick); } catch (e) { }
      if (layer.parentNode) layer.parentNode.removeChild(layer);
    }
    const back = ui.returnFocus;
    ui.returnFocus = null;
    if (back && typeof back.focus === 'function') {
      try { if (back.isConnected !== false) back.focus({ preventScroll: true }); } catch (e) { }
    }
  }
  function onLayerClick(e) {
    const layer = ui.layer;
    const t = e && e.target;
    const node = t && t.closest ? t.closest('[data-bfb-close],[data-bfb-reason],[data-bfb-confidence],[data-bfb-save]') : null;
    if (!layer || !node || !layer.contains(node)) return;
    if (node.hasAttribute('data-bfb-close')) { e.preventDefault(); closeDialog(); return; }
    const reason = node.getAttribute('data-bfb-reason');
    if (reason !== null) {
      e.preventDefault(); ui.reason = reason;
      Array.prototype.forEach.call(layer.querySelectorAll('[data-bfb-reason]'), b => {
        const on = b.getAttribute('data-bfb-reason') === reason;
        b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      return;
    }
    const conf = node.getAttribute('data-bfb-confidence');
    if (conf !== null) {
      e.preventDefault(); ui.confidence = conf;
      Array.prototype.forEach.call(layer.querySelectorAll('[data-bfb-confidence]'), b => {
        const on = b.getAttribute('data-bfb-confidence') === conf;
        b.classList.toggle('is-on', on); b.setAttribute('aria-checked', on ? 'true' : 'false');
      });
      return;
    }
    if (node.hasAttribute('data-bfb-save')) { e.preventDefault(); saveDialog(); }
  }
  function openDialog(id, onFlag) {
    if (typeof document === 'undefined' || !document.body) return;
    const key = str(id).trim();
    if (!key) return;
    closeDialog();
    ensureStyle();
    ui.id = key;
    ui.onFlag = typeof onFlag === 'function' ? onFlag : null;
    try { if (document.activeElement && document.activeElement !== document.body) ui.returnFocus = document.activeElement; } catch (e) { }
    if (ui.scrollPrev === null) {
      try { ui.scrollPrev = document.body.style.overflow || ''; document.body.style.overflow = 'hidden'; } catch (e) { }
    }
    const opts = html => `<button type="button" class="chip bfb-opt${html === ui.reason ? ' is-on' : ''}" data-bfb-reason="${esc(html)}" aria-pressed="${html === ui.reason}">${esc(html)}</button>`;
    const confs = html => `<button type="button" class="chip bfb-opt${html === ui.confidence ? ' is-on' : ''}" data-bfb-confidence="${esc(html)}" role="radio" aria-checked="${html === ui.confidence}">${esc(html)}</button>`;
    const layer = document.createElement('div');
    layer.className = 'bfb-dialog';
    layer.setAttribute('role', 'presentation');
    layer.innerHTML =
      '<button type="button" class="bfb-scrim" aria-label="Close report dialog" data-bfb-close style="position:absolute;inset:0;border:0;background:transparent;cursor:default"></button>' +
      '<div class="panel" role="dialog" aria-modal="true" aria-labelledby="bfb-title">' +
        '<div class="bt-row-between"><p class="kicker" id="bfb-title">Flag question locally</p>' +
          '<button type="button" class="chip" data-bfb-close aria-label="Close">✕</button></div>' +
        '<p class="bt-muted" style="margin:4px 0 0;font-family:var(--mono,monospace);font-size:11px">' + esc(key) + '</p>' +
        '<p class="hm-note" style="margin:8px 0 0">This note is saved in this browser for your reference — it is not sent automatically. To get it to the team, open the Report bug / suggestion link below and send your report there.</p>' +
        '<fieldset><legend>What\'s wrong?</legend><div class="bfb-opts">' + REASONS.map(opts).join('') + '</div></fieldset>' +
        '<fieldset><legend>How sure are you?</legend><div class="bfb-opts" role="radiogroup" aria-label="Confidence level">' + CONFIDENCES.map(confs).join('') + '</div></fieldset>' +
        '<fieldset><legend>Note (optional)</legend>' +
          '<textarea data-bfb-note maxlength="' + NOTE_MAX + '" placeholder="What exactly is wrong?">' + esc(ui.note) + '</textarea>' +
          '<div class="hm-row" style="margin-top:4px"><span class="bt-muted" data-bfb-count>' + ui.note.length + '/' + NOTE_MAX + '</span></div>' +
        '</fieldset>' +
        '<div class="bfb-foot"><a href="' + esc(ui.feedbackUrl || FEEDBACK_URL) + '" target="_blank" rel="noopener noreferrer">Report bug / suggestion ↗</a>' +
          '<span class="hm-row"><button type="button" class="chip" data-bfb-close>Cancel</button>' +
            '<button type="button" class="btn small" data-bfb-save>Save on this device</button></span></div>' +
      '</div>';
    (document.body || document.documentElement).appendChild(layer);
    layer.addEventListener('click', onLayerClick);
    ui.layer = layer;
    const ta = layer.querySelector('[data-bfb-note]');
    if (ta) { ta.focus(); ta.addEventListener('input', () => {
      ui.note = cap(ta.value, NOTE_MAX);
      const c = layer.querySelector('[data-bfb-count]'); if (c) c.textContent = ui.note.length + '/' + NOTE_MAX;
    }); }
  }
  function onDocKey(e) {
    if (!ui.layer) return;
    if (e && (e.key === 'Escape' || e.key === 'Esc' || e.keyCode === 27)) { e.preventDefault(); closeDialog(); }
  }
  function onRouteChange() {
    if (ui.layer) closeDialog();
  }
  function wireGlobal() {
    if (globalWired) return;
    globalWired = true;
    if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('keydown', onDocKey);
    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('hashchange', onRouteChange);
      window.addEventListener('popstate', onRouteChange);
    }
  }
  function unwireGlobal() {
    if (!globalWired) return;
    globalWired = false;
    if (typeof document !== 'undefined' && document.removeEventListener) document.removeEventListener('keydown', onDocKey);
    if (typeof window !== 'undefined' && window.removeEventListener) {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    }
  }

  /* ---------- mounting + per-question decoration ---------- */
  const mounts = [];
  let activeHosts = [];
  const filterState = typeof WeakMap === 'function' ? new WeakMap() : null;

  function ensureFilterBar(root) {
    if (!root || typeof root.querySelector !== 'function') return null;
    let bar = root.querySelector('[data-bfb-filter]');
    if (bar) return bar;
    ensureStyle();
    const only = !!(filterState && filterState.get(root));
    bar = document.createElement('div');
    bar.className = 'panel bfb-filter';
    bar.setAttribute('data-bfb-filter', '');
    bar.innerHTML =
      '<p class="kicker">Saved questions</p>' +
      '<button type="button" class="chip' + (only ? ' is-on' : '') + '" data-bfb-only aria-pressed="' + (only ? 'true' : 'false') + '">Bookmarked only</button>' +
      '<span class="chip" data-bfb-count>0 saved</span>' +
      '<button type="button" class="chip" data-bfb-list>Show bookmarked list</button>';
    root.insertBefore(bar, root.firstChild);
    return bar;
  }

  function questionIdOf(el, opts) {
    if (!el || !el.getAttribute) return '';
    if (opts && typeof opts.questionId === 'function') {
      try { const v = opts.questionId(el); if (v) return str(v).trim(); } catch (e) { }
    }
    let id = str(el.getAttribute('data-wq') || el.getAttribute('data-qid') || el.getAttribute('data-question-id') || '').trim();
    if (!id && el.classList && el.classList.contains('qz-prompt')) {
      const k = el.querySelector('.kicker'), m = /Question\s*#\s*([^\s·|]+)/i.exec(k ? k.textContent : '');
      if (m) id = m[1];
    }
    return id;
  }
  function decorate(el, opts) {
    if (!el || !el.getAttribute || el.getAttribute('data-bfb-done') === '1') return false;
    const id = questionIdOf(el, opts);
    if (!id) return false;
    /* the past attempts box inside a question carries the same id: one bar per question */
    if (el.parentElement && el.parentElement.closest('[data-bfb-id="' + id.replace(/["\\]/g, '\\$&') + '"]')) return false;
    el.setAttribute('data-bfb-done', '1');
    el.setAttribute('data-bfb-id', id);
    el.classList.add('bfb-card');
    const bar = document.createElement('div');
    bar.className = 'bfb-bar';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Bookmark or flag this question');
    bar.innerHTML =
      '<button type="button" class="chip bfb-btn" data-bfb-bookmark="' + esc(id) + '" aria-pressed="' + (isBookmarked(id) ? 'true' : 'false') + '">' +
        (isBookmarked(id) ? '★ Bookmarked' : '☆ Bookmark') + '</button>' +
      (isFlagged(id)
        ? '<span class="chip is-on" role="status" data-bfb-flag-status>⚑ Flagged locally</span>'
        : '<button type="button" class="chip bfb-btn" data-bfb-flag="' + esc(id) + '" aria-haspopup="dialog">⚑ Flag issue</button>');
    const top = el.querySelector('.wq-top');
    if (top && top.parentNode === el) { const clock = top.querySelector('.wq-timer'); if (clock) top.insertBefore(bar, clock); else top.appendChild(bar); }
    else el.insertBefore(bar, el.firstChild);
    return true;
  }
  function scanSafely(root, opts, mo) {
    /* scan() inserts the filter bar and per-card buttons. Observing those
       mutations would retrigger this callback forever and block the main
       thread, so pause the observer while we decorate. */
    if (!mo || mo._bfbScanning) return;
    mo._bfbScanning = true;
    try { mo.disconnect(); scan(root, opts); }
    finally { mo._bfbScanning = false; try { mo.observe(root, { childList: true, subtree: true }); } catch (e) { } }
  }
  function scan(root, opts) {
    if (!root || typeof root.querySelectorAll !== 'function') return;
    ensureFilterBar(root);
    const selector = (opts && opts.selector) || CARD_SELECTOR;
    let nodes;
    try { nodes = root.querySelectorAll(selector); } catch (e) { return; }
    Array.prototype.forEach.call(nodes, el => decorate(el, opts));
    applyFilter(root);
  }
  function applyFilter(root) {
    if (!root || typeof root.querySelectorAll !== 'function') return;
    const btn = root.querySelector('[data-bfb-only]');
    const only = !!(btn && btn.getAttribute('aria-pressed') === 'true');
    if (filterState) filterState.set(root, only);
    const count = root.querySelector('[data-bfb-count]');
    if (count) { const n = bookmarks().length; count.textContent = n + ' saved'; count.classList.toggle('is-on', n > 0); const bar = root.querySelector('[data-bfb-filter]'); if (bar) bar.hidden = !n && !only; }
    Array.prototype.forEach.call(root.querySelectorAll('[data-bfb-id]'), el => {
      el.hidden = only && !isBookmarked(el.getAttribute('data-bfb-id'));
    });
  }
  /* A bookmark on a practice question opens its case; any other bookmark opens Exam practice. */
  function caseHash(id) {
    const m = /^P[12]_(?:U\d_)?(?:SET|NEW)_\d+/.exec(id);
    return m ? '#practice/case/' + m[0] : '#practice';
  }
  function toggleList(root) {
    let box = root.querySelector('[data-bfb-list-panel]');
    if (box) { box.parentNode.removeChild(box); return; }
    ensureStyle();
    const ids = bookmarks();
    box = document.createElement('div');
    box.className = 'panel bfb-list';
    box.setAttribute('data-bfb-list-panel', '');
    box.innerHTML = '<p class="kicker" style="margin:0 0 8px">Bookmarked questions (' + ids.length + ')</p>' +
      (ids.length
        ? '<div class="hm-row">' + ids.map(id => '<a class="chip" href="' + esc(caseHash(id)) + '" title="Open this question">' + esc(id) + '</a>').join('') + '</div>'
        : '<p class="hm-note" style="margin:0">No bookmarks saved yet. Use ☆ Bookmark on any question.</p>');
    const bar = root.querySelector('[data-bfb-filter]');
    if (bar && bar.parentNode) bar.parentNode.insertBefore(box, bar.nextSibling);
  }
  function refreshAll() {
    mounts.forEach(m => { applyFilter(m.root); scan(m.root, m.opts); });
  }
  function paintButtons(root, id) {
    if (!root || typeof root.querySelectorAll !== 'function') return;
    Array.prototype.forEach.call(root.querySelectorAll('[data-bfb-bookmark="' + id.replace(/"/g, '\\"') + '"]'), btn => {
      const on = isBookmarked(id);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.textContent = on ? '★ Bookmarked' : '☆ Bookmark';
    });
  }

  function mount(host, opts) {
    opts = opts || {};
    if (typeof document === 'undefined' || !document.body) return () => {};
    const root = host && host.querySelectorAll ? host : (opts.root && opts.root.querySelectorAll ? opts.root : document.body);
    /* idempotent per host: repeated mount() after a re-render only refreshes opts */
    const existing = mounts.filter(m => m.root === root)[0];
    if (existing) { existing.opts = opts; ui.feedbackUrl = opts.feedbackUrl || FEEDBACK_URL; scan(root, opts); return existing.unmountThis; }
    ui.feedbackUrl = opts.feedbackUrl || FEEDBACK_URL;
    wireGlobal();
    ensureStyle();

    /* one filter bar per root (re-created by scan() after any innerHTML wipe) */
    ensureFilterBar(root);

    const record = { root: root, opts: opts, cleanups: [], observer: null };
    function click(e) {
      const t = e.target;
      const node = t && t.closest ? t.closest('[data-bfb-bookmark],[data-bfb-flag],[data-bfb-only],[data-bfb-list]') : null;
      if (!node || !root.contains(node)) return;
      const id = node.getAttribute('data-bfb-bookmark');
      if (id !== null) {
        e.preventDefault();
        const now = toggle(id);
        paintButtons(root, id);
        applyFilter(root);
        if (typeof opts.onBookmark === 'function') { try { opts.onBookmark(id, now); } catch (err) { } }
        return;
      }
      const fid = node.getAttribute('data-bfb-flag');
      if (fid !== null) { e.preventDefault(); openDialog(fid, opts.onFlag); return; }
      if (node.hasAttribute('data-bfb-only')) {
        e.preventDefault();
        const on = node.getAttribute('aria-pressed') !== 'true';
        node.setAttribute('aria-pressed', on ? 'true' : 'false');
        node.classList.toggle('is-on', on);
        applyFilter(root);
        return;
      }
      if (node.hasAttribute('data-bfb-list')) { e.preventDefault(); toggleList(root); return; }
    }
    root.addEventListener('click', click);
    record.cleanups.push(() => root.removeEventListener('click', click));

    if (typeof MutationObserver === 'function') {
      try {
        const mo = new MutationObserver(() => scanSafely(root, opts, mo));
        mo.observe(root, { childList: true, subtree: true });
        record.observer = mo;
        record.cleanups.push(() => mo.disconnect());
      } catch (e) { /* re-render decoration is best-effort */ }
    }
    scan(root, opts);
    mounts.push(record);
    activeHosts.push(root);

    let closed = false;
    record.unmountThis = function unmountThis() {
      if (closed) return;
      closed = true;
      closeDialog();
      teardownDom(root);
      record.cleanups.splice(0).forEach(f => { try { f(); } catch (e) { } });
      const i = mounts.indexOf(record); if (i >= 0) mounts.splice(i, 1);
      const j = activeHosts.indexOf(root); if (j >= 0) activeHosts.splice(j, 1);
    };
    return record.unmountThis;
  }
  function teardownDom(root) {
    if (!root || typeof root.querySelectorAll !== 'function') return;
    Array.prototype.forEach.call(root.querySelectorAll('[data-bfb-done]'), el => {
      const bar = el.querySelector('.bfb-bar');
      if (bar && bar.parentNode === el) bar.parentNode.removeChild(bar);
      el.removeAttribute('data-bfb-done'); el.removeAttribute('data-bfb-id');
      if (el.classList) el.classList.remove('bfb-card');
      el.hidden = false;
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-bfb-filter],[data-bfb-list-panel]'), el => {
      if (el.parentNode) el.parentNode.removeChild(el);
    });
  }
  function unmount() {
    closeDialog();
    mounts.splice(0).forEach(m => {
      teardownDom(m.root);
      m.cleanups.splice(0).forEach(f => { try { f(); } catch (e) { } });
    });
    activeHosts = [];
    unwireGlobal();
  }

  /* Small deterministic check used by the integration request note; not a dep. */
  function SELFTEST() {
    return {
      keys: [KEY_BOOKMARKS, KEY_FLAGS, KEY_FLAG_IDS],
      bookmarkShape: isArr(bookmarks()) && bookmarks().every(x => typeof x === 'string'),
      flagShape: flags().every(f => isObj(f) && !!f.questionId && !!f.reason && !!f.confidence && typeof f.note === 'string' && !!f.timestamp),
      reasons: REASONS.slice(), confidences: CONFIDENCES.slice(),
      filter: typeof filterBookmarked === 'function' && csv().indexOf('"type","questionId"') === 0,
      feedbackUrl: FEEDBACK_URL
    };
  }

  window.BizFlagBookmark = {
    mount: mount, unmount: unmount,
    toggle: toggle, removeBookmark: removeBookmark,
    flag: flag, removeFlag: removeFlag,
    bookmarks: bookmarks, flags: flags, records: records, csv: csv,
    isBookmarked: isBookmarked, isFlagged: isFlagged,
    filterBookmarked: filterBookmarked,
    KEY_BOOKMARKS: KEY_BOOKMARKS, KEY_FLAGS: KEY_FLAGS, KEY_FLAG_IDS: KEY_FLAG_IDS,
    FEEDBACK_URL: FEEDBACK_URL, REASONS: REASONS, CONFIDENCES: CONFIDENCES,
    SELFTEST: SELFTEST
  };
})();
