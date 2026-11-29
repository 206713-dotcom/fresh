/* EcBiz Business: inline per-point concept-video player for the LIVE Syllabus checklist
   (learn/site/tools.js PAGES.checklist). No build step, no dependencies, no data edits.

   The live checklist renders one "<a class="bt-vid" href="#films">▶ Video</a>" chip per
   subtopic heading (tools.js:319). This module turns that chip into a real <button> and, on
   click, mounts window.BizVideo (site/vplayer.js) inline in a panel INSIDE the subtopic row —
   it never navigates to #films. The mapping is the exact 3-level chapter_code of all 61
   syllabus-point videos in ../data/syllabus_videos.json; the 25 originals (2-level codes) in
   ../data/videos_manifest.json are a secondary lookup for "originals where relevant".

   window.BizChecklistVideo = { mount(host, opts), videoForCode(code), unmount(), ... }
   `mount` is idempotent and returns `unmount`; call it again after the checklist re-renders
   (a MutationObserver also refreshes automatically). `unmount` is the single teardown hook. */
(function () {
  'use strict';
  if (window.BizChecklistVideo) return;

  var STYLE_ID = 'biz-checklist-video-style';
  /* Small, scoped additions only. Everything else reuses learn classes (.bt-vid, .chip,
     .def-wait, .bt-cl-sub) and the live CSS custom properties (--hue, --ink-2, --line,
     --surface-practice, --display). box-sizing + max-width keep the panel inside 390px. */
  var CSS = [
    '.bt-vid.bcv-chip{border:0;display:inline-block;cursor:pointer;text-decoration:none;line-height:1.4;-webkit-appearance:none;appearance:none;}',
    '.bt-vid.bcv-chip[aria-expanded="true"]{box-shadow:0 0 0 2px var(--hue);}',
    '.bcv-panel{box-sizing:border-box;width:100%;max-width:100%;margin:10px 0 2px;padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:var(--surface-practice,#f6f9e8);overflow:hidden;}',
    '.bcv-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;}',
    '.bcv-head b{min-width:0;overflow-wrap:anywhere;font:500 12.5px/1.4 var(--display);color:var(--ink-2);}',
    '.bcv-head .bcv-back{flex:0 0 auto;}',
    '.bcv-host{box-sizing:border-box;width:100%;max-width:100%;overflow:hidden;}',
    '.bcv-host .bv{max-width:100%;margin:8px 0 0;}',
    '@media(max-width:480px){.bcv-panel{padding:8px;}.bcv-head b{font-size:12px;}}'
  ].join('\n');

  /* ------------------------------------------------------------------ state */
  var sylByCode = Object.create(null);   // 61 point videos, keyed by exact 3-level chapter_code
  var origByCode = Object.create(null);  // 25 originals, keyed by 2-level chapter_code
  var byId = Object.create(null);        // both catalogues, keyed by video_id
  var dataPromise = null;
  var lastVideos = null;
  var host = null;
  var opts = {};
  var wired = false;
  var observer = null;
  var refreshing = false;
  var styleEl = null;
  var open = null;
  var seq = 0;

  /* ------------------------------------------------------------------ helpers */
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function norm(c) { return c == null ? '' : String(c).trim().replace(/\s+/g, ''); }

  function injectStyle() {
    if (styleEl && styleEl.isConnected) return;
    styleEl = document.getElementById(STYLE_ID);
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = STYLE_ID;
      styleEl.textContent = CSS;
      (document.head || document.documentElement).appendChild(styleEl);
    }
  }
  function removeStyle() {
    if (styleEl && styleEl.parentNode) styleEl.parentNode.removeChild(styleEl);
    styleEl = null;
  }

  /* LearnData.load handles the gz + plain-JSON pipeline when site/data.js is present;
     otherwise read the same data/ files directly (never write to them). */
  function loadJSON(name) {
    var LD = window.LearnData;
    if (LD && typeof LD.load === 'function') return Promise.resolve(LD.load(name));
    return fetch('../data/' + name + '.json').then(function (r) {
      if (!r.ok) throw new Error(name + ' did not load (' + r.status + ')');
      return r.json();
    });
  }

  function indexData(videosData, originalsData) {
    sylByCode = Object.create(null);
    origByCode = Object.create(null);
    byId = Object.create(null);
    ((videosData && videosData.videos) || []).forEach(function (v) {
      if (!v || !v.video_id) return;
      byId[v.video_id] = v;
      if (v.chapter_code) sylByCode[v.chapter_code] = v;
    });
    ((originalsData && originalsData.videos) || []).forEach(function (v) {
      if (!v || !v.video_id) return;
      if (!byId[v.video_id]) byId[v.video_id] = v;
      if (v.chapter_code) origByCode[v.chapter_code] = v;
    });
  }

  function ensureData(o) {
    o = o || {};
    if (o.videos) {
      /* Owner passes the already-loaded syllabus_videos.json object from tools.js:363, so
         videoForCode() is correct synchronously; originals are filled in the background. */
      indexData(o.videos, o.originals || { videos: [] });
      if (!o.originals) {
        loadJSON('videos_manifest').catch(function () { return { videos: [] }; }).then(function (m) {
          if (host) { indexData(o.videos, m); refresh(); }
        });
      }
      return Promise.resolve(true);
    }
    if (dataPromise) return dataPromise;
    dataPromise = Promise.all([
      loadJSON('syllabus_videos').catch(function () { return { videos: [] }; }),
      loadJSON('videos_manifest').catch(function () { return { videos: [] }; })
    ]).then(function (res) { indexData(res[0], res[1]); return true; })
      .catch(function () { indexData({ videos: [] }, { videos: [] }); return false; });
    return dataPromise;
  }

  /* Primary: exact 3-level chapter_code -> one of the 61 syllabus point videos.
     Secondary: exact video_id; exact 2-level original; parent 2-level original. */
  function videoForCode(code) {
    var c = norm(code);
    if (!c) return null;
    if (sylByCode[c]) return sylByCode[c];
    if (byId[c]) return byId[c];
    if (origByCode[c]) return origByCode[c];
    var p = c.split('.');
    if (p.length === 3) {
      var parent = p[0] + '.' + p[1];
      if (origByCode[parent]) return origByCode[parent];
    }
    return null;
  }
  function codeOf(sub) {
    var el = sub.querySelector('h4 > span') || sub.querySelector('h4 span');
    return el ? norm(el.textContent) : '';
  }

  /* --------------------------------------------------------------- chip wiring */
  function convertChip(chip, code, video) {
    if (chip.tagName === 'BUTTON' && chip.getAttribute('data-bcv') === '1') {
      var isOpen = !!(open && open.sub === chip.closest('.bt-cl-sub'));
      chip.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      return chip;
    }
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = (chip.className ? chip.className + ' ' : '') + 'bcv-chip';
    btn.setAttribute('data-bcv', '1');
    btn.setAttribute('data-bcv-code', code);
    btn.setAttribute('aria-expanded', 'false');
    btn.title = chip.getAttribute('title') || (video && video.video_title) || 'Concept video';
    btn.textContent = (chip.textContent || '').trim() || '▶ Video';
    if (chip.parentNode) chip.parentNode.replaceChild(btn, chip);
    return btn;
  }

  function addChip(sub, code, video) {
    var h4 = sub.querySelector('h4');
    if (!h4) return null;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bt-vid bcv-chip';
    btn.setAttribute('data-bcv', '1');
    btn.setAttribute('data-bcv-added', '1');
    btn.setAttribute('data-bcv-code', code);
    btn.setAttribute('aria-expanded', 'false');
    btn.title = (video && video.video_title) || 'Concept video';
    btn.textContent = opts.label || 'Watch concept video';
    h4.appendChild(btn);
    return btn;
  }

  function refresh() {
    if (!host || refreshing) return;
    /* The observer watches childList/subtree; our own mutations below would
       otherwise retrigger it forever and block the main thread. */
    refreshing = true;
    if (observer) observer.disconnect();
    try { refreshBody(); } finally {
      refreshing = false;
      if (observer) observer.observe(host, { childList: true, subtree: true });
    }
  }
  function refreshBody() {
    if (open && open.panel && !open.panel.isConnected) closePanel(false);
    var subs = host.querySelectorAll('.bt-cl-sub');
    for (var i = 0; i < subs.length; i++) {
      var sub = subs[i];
      var code = codeOf(sub);
      var chip = sub.querySelector('h4 .bt-vid') || sub.querySelector('.bt-vid');
      if (chip && chip.getAttribute && chip.getAttribute('data-bcv') === '1') continue; /* already converted */
      var video = videoForCode(code);
      if (!chip && video) chip = addChip(sub, code, video);
      if (chip) convertChip(chip, code, video);
    }
  }

  function startObserver() {
    if (observer || typeof MutationObserver === 'undefined' || !host) return;
    observer = new MutationObserver(function () { if (host) refresh(); });
    observer.observe(host, { childList: true, subtree: true });
  }

  /* --------------------------------------------------------------- player panel */
  function closePanel(focus) {
    var rec = open;
    if (!rec) return;
    open = null;
    try { if (rec.cleanup) rec.cleanup(); } catch (e) { }
    if (rec.panel && rec.panel.parentNode) rec.panel.parentNode.removeChild(rec.panel);
    if (rec.trigger && rec.trigger.isConnected) {
      rec.trigger.setAttribute('aria-expanded', 'false');
      rec.trigger.removeAttribute('aria-controls');
      if (focus !== false) { try { rec.trigger.focus(); } catch (e) { } }
    }
    if (typeof opts.onClose === 'function') opts.onClose(rec.video);
  }

  function renderPanel(sub, video, trigger) {
    closePanel(false);
    seq++;
    var panel = document.createElement('div');
    panel.className = 'bcv-panel';
    panel.id = 'bcv-panel-' + seq;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', 'Concept video: ' + (video.video_title || 'video'));

    var head = document.createElement('div');
    head.className = 'bcv-head';
    var label = document.createElement('b');
    label.textContent = [video.chapter_code, video.video_title].filter(Boolean).join(' · ') || 'Concept video';
    var back = document.createElement('button');
    back.type = 'button';
    back.className = 'chip bcv-back';
    back.textContent = 'Back to checklist';
    back.addEventListener('click', closePanel);
    head.appendChild(label);
    head.appendChild(back);

    var vhost = document.createElement('div');
    vhost.className = 'bcv-host';
    panel.appendChild(head);
    panel.appendChild(vhost);
    sub.appendChild(panel);

    var rec = { sub: sub, panel: panel, host: vhost, trigger: trigger, video: video, cleanup: null };
    open = rec;
    if (trigger) {
      trigger.setAttribute('aria-expanded', 'true');
      trigger.setAttribute('aria-controls', panel.id);
    }

    var BV = window.BizVideo;
    if (!BV || typeof BV.mount !== 'function') {
      vhost.innerHTML = '<p class="def-wait">The video player did not load. Reload the page to try again.</p>';
    } else if (!video.video_id) {
      vhost.innerHTML = '<p class="def-wait">The concept video for ' + esc(video.chapter_code || 'this point') + ' was not found.</p>';
    } else {
      try {
        var stop = BV.mount(vhost, video.video_id, {
          root: opts.root,
          autoplay: opts.autoplay !== false,
          onClose: closePanel
        });
        if (typeof stop === 'function') rec.cleanup = stop;
      } catch (e) {
        vhost.innerHTML = '<p class="def-wait">The video could not be opened. Reload the page to try again.</p>';
      }
    }
    try { panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) { }
    if (typeof opts.onOpen === 'function') opts.onOpen(video);
  }

  function openFor(el) {
    if (!host || !host.contains(el)) return;
    var sub = el.closest('.bt-cl-sub');
    if (!sub) return;
    var code = el.getAttribute('data-bcv-code') || codeOf(sub);
    if (open && open.sub === sub && open.panel && open.panel.isConnected) { closePanel(); return; }
    var trigger = el;
    ensureData().then(function () {
      if (!host) return;
      var video = videoForCode(code);
      if (!video) video = { chapter_code: code, video_title: 'Concept video', video_id: '' };
      renderPanel(sub, video, trigger);
    });
  }

  /* Delegated capture listener: works on the original chip anchor, on converted buttons,
     and after the checklist re-renders its list. Capture + stopPropagation keeps tools.js's
     own [data-bt] click handler away from our chip (the chip has no data-bt attribute). */
  function onClick(e) {
    var el = e.target && e.target.closest ? e.target.closest('.bt-vid') : null;
    if (!el || !host || !host.contains(el)) return;
    e.preventDefault();
    e.stopPropagation();
    openFor(el);
  }
  function onKey(e) {
    if (!open) return;
    if (e.key === 'Escape' || e.keyCode === 27) { e.preventDefault(); closePanel(); }
  }

  function detach() {
    closePanel(false);
    if (observer) { try { observer.disconnect(); } catch (e) { } observer = null; }
    if (host && wired) host.removeEventListener('click', onClick, true);
    host = null;
    wired = false;
    document.removeEventListener('keydown', onKey);
  }

  /* --------------------------------------------------------------------- API */
  function mount(el, o) {
    o = o || {};
    if (!el || typeof el.querySelectorAll !== 'function') return unmount;
    if (host !== el) detach();
    host = el;

    var prev = opts;
    opts = {
      label: o.label || prev.label || 'Watch concept video',
      autoplay: o.autoplay != null ? o.autoplay : (prev.autoplay != null ? prev.autoplay : true),
      root: o.root !== undefined ? o.root : prev.root,
      onOpen: o.onOpen || prev.onOpen,
      onClose: o.onClose || prev.onClose
    };

    injectStyle();
    if (!wired) {
      host.addEventListener('click', onClick, true);
      document.addEventListener('keydown', onKey);
      wired = true;
      startObserver();
    }

    if (o.videos && o.videos !== lastVideos) { lastVideos = o.videos; dataPromise = ensureData(o); }
    else if (!dataPromise) dataPromise = ensureData();

    refresh();
    Promise.resolve(dataPromise).then(function () { if (host === el) refresh(); });
    return unmount;
  }

  function unmount() {
    detach();
    removeStyle();
    opts = {};
  }

  function ready() { return ensureData(); }
  function verify() {
    var codes = Object.keys(sylByCode), bad = [];
    codes.forEach(function (c) {
      var v = videoForCode(c);
      if (!v || v.video_id !== sylByCode[c].video_id || String(v.chapter_code) !== c) bad.push(c);
    });
    return { total: codes.length, resolved: codes.length - bad.length, unmapped: bad,
      originals: Object.keys(origByCode).length };
  }

  window.BizChecklistVideo = {
    mount: mount,
    videoForCode: videoForCode,
    unmount: unmount,
    ready: ready,
    verify: verify
  };
})();
