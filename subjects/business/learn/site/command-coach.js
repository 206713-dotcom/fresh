/* EcBiz Business — G23 command-word coach inside LIVE lessons.
 * ONE new file. No frameworks, no build step, no data writes, no other edits.
 *
 * window.BizCommandCoach = { mount(host, opts), unmount(host), refresh(),
 *   helpFor(text), helpChip(text), htmlFor(text), commandWords(), ready(), version }
 *
 * READ-ONLY reuse: every lookup goes through the already-loaded public
 * window.BizMarkingView.commandWordHelp(questionText) and its word list
 * window.BizMarkingView.commandWords. No marking engine, storage or DOM owned by
 * another module is touched; nothing is guessed when the word is unknown.
 * If BizMarkingView is absent the module is a no-op (guarded, dependency-free). */
(function () {
  'use strict';

  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.BizCommandCoach) return;

  var VERSION = 'biz-G23';
  var MARK = 'data-biz-command-coach';
  var MARK_LIST = 'data-biz-command-coach-list';

  function view() { return window.BizMarkingView; }
  function api() {
    var M = view();
    return M && typeof M.commandWordHelp === 'function' ? M : null;
  }
  function words() {
    var M = api(), out = [];
    if (!M) return out;
    try { out = (M.commandWords || []).slice(); } catch (e) { out = []; }
    if (!out.length) {
      /* The exposed list is authoritative; fall back only to what help() can
         answer, never to a locally invented command-word list. */
      try { out = Object.keys(M.commandWordCounts || {}); } catch (e) { out = []; }
    }
    return out;
  }
  function helpFor(text) {
    var M = api();
    if (!M) return null;
    try {
      var h = M.commandWordHelp(text);
      if (!h || !h.word) return null;
      if (words().length && words().indexOf(h.word) < 0) return null;
      return h;
    } catch (e) { return null; }
  }
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  /* Same house markup as marking-view.js helpChip() — class-for-class — with a
     single extra hook class so mounts are idempotent and easy to unmount. */
  function chipHtml(text) {
    var h = helpFor(text);
    if (!h) return '';
    return '<details class="bm-command-help cc-coach" ' + MARK + '="1">' +
      '<summary class="chip" style="cursor:pointer;list-style:none" title="Command word guidance: ' + esc(h.word) + '">' +
      esc(h.word) + ' ⓘ</summary>' +
      '<div class="panel" style="margin-top:6px;padding:10px 12px;display:grid;gap:6px;max-width:36em">' +
      '<p class="kicker" style="margin:0">Command word · ' + esc(h.word) + '</p>' +
      '<div class="wr-sec"><p class="am-card-note" style="margin:0">' + esc(h.guidance) + '</p>' +
      '<p class="mark-scheme" style="margin:6px 0 0">' + esc(h.tariff) + '</p></div></div></details>';
  }
  function listHtml() {
    var list = words(), out = [], i, h;
    if (!list.length) return '';
    for (i = 0; i < list.length; i++) {
      h = helpFor(list[i] + ' —');
      out.push('<div class="wr-sec" style="padding:6px 0;border-bottom:1px solid var(--line,#d7ddcd)">' +
        '<b class="chip" style="height:auto;min-height:22px">' + esc(list[i]) + '</b> ' +
        '<span class="am-card-note">' + esc(h ? h.guidance : '') + '</span></div>');
    }
    return '<details class="bm-command-help cc-coach-list" ' + MARK_LIST + '="1">' +
      '<summary class="chip" style="cursor:pointer;list-style:none" title="All command words used across the question bank">All command words (' + list.length + ')</summary>' +
      '<div class="panel" style="margin-top:6px;padding:10px 12px;max-width:42em">' +
      '<p class="kicker" style="margin:0 0 6px">Command word coach</p>' + out.join('') + '</div></details>';
  }

  /* ----------------------------------------------------------------- mount */
  function textOf(node, sel) {
    var el = node && typeof node.querySelector === 'function' ? node.querySelector(sel) : null;
    return el && typeof el.textContent === 'string' ? el.textContent.trim() : '';
  }
  function questionOf(block, o) {
    if (o && typeof o.questionFor === 'function') {
      try { var v = o.questionFor(block); if (v) return String(v); } catch (e) { }
    }
    if (o && o.practice && o.practice.question) return String(o.practice.question);
    return textOf(block, '.pr-q, [data-question], .qz-prompt, .wq-prompt');
  }
  function wordOf(block, o) {
    if (o && o.practice && o.practice.commandWord) return String(o.practice.commandWord);
    if (o && typeof o.commandWordFor === 'function') {
      try { var v = o.commandWordFor(block); if (v) return String(v); } catch (e) { }
    }
    return textOf(block, '.pr-cmd .tag, [data-command-word], .pr-cmd');
  }
  function insertAfter(anchor, html) {
    var tmp = document.createElement('div');
    tmp.innerHTML = html;
    var node = tmp.firstChild;
    if (!node || !anchor || !anchor.parentNode) return null;
    anchor.parentNode.insertBefore(node, anchor.nextSibling);
    return node;
  }
  function mount(host, opts) {
    if (!api() || !host || typeof host.querySelectorAll !== 'function') return function () { };
    opts = opts || {};
    var selector = opts.selector || '.practice, [data-biz-command-coach-host]';
    var blocks, i, block, question, word, html, anchor;
    try {
      blocks = Array.prototype.slice.call(host.querySelectorAll(selector));
    } catch (e) { blocks = []; }
    if (host.getAttribute && matchesSelector(host, selector)) blocks.push(host);
    for (i = 0; i < blocks.length; i++) {
      block = blocks[i];
      if (block.getAttribute && block.getAttribute(MARK) === '1') continue;
      question = questionOf(block, opts);
      word = wordOf(block, opts);
      html = chipHtml((word ? word + ' ' : '') + question);
      if (!html) continue;
      anchor = block.querySelector('.pr-cmd, [data-command-word], .wq-top') || block.firstChild;
      if (insertAfter(anchor, html)) {
        if (block.setAttribute) block.setAttribute(MARK, '1');
      }
    }
    if (opts.list !== false && !host.querySelector('[' + MARK_LIST + ']')) {
      html = listHtml();
      if (html) host.insertAdjacentHTML('beforeend', html);
    }
    return function () { unmount(host); };
  }
  function matchesSelector(node, selector) {
    try {
      if (typeof node.matches === 'function') return node.matches(selector);
      if (typeof node.webkitMatchesSelector === 'function') return node.webkitMatchesSelector(selector);
    } catch (e) { }
    return false;
  }
  function unmount(host) {
    var root = host && typeof host.querySelectorAll === 'function' ? host : document;
    var nodes, i;
    try { nodes = root.querySelectorAll('[' + MARK + '], [' + MARK_LIST + ']'); } catch (e) { return; }
    for (i = 0; i < nodes.length; i++) if (nodes[i].parentNode) nodes[i].parentNode.removeChild(nodes[i]);
  }
  function refresh() { unmount(document); return mount(document); }

  window.BizCommandCoach = Object.freeze({
    mount: mount,
    unmount: unmount,
    refresh: refresh,
    helpFor: helpFor,
    helpChip: chipHtml,
    htmlFor: chipHtml,
    commandWords: words,
    ready: function () { return !!api(); },
    version: VERSION
  });
})();
