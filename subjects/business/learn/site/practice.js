/* EcBiz Business: exam practice inside the study site, marked on this device by the Business workspace's own
   marker (js/views/ai-marker.js, loaded unchanged). It marks instantly with the Cambridge 0264 examiner rules;
   "Download local AI" adds the Qwen 3 0.6B model (about 639 MB), the same download the workspace uses. */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* A model answer labels what each phrase earns: [k], [app], [an], [eval]. Shown as words when every mark is labelled;
     where a machine-made answer labels only some, the labels are taken out, as they would teach the wrong count. */
  const AO_TAG = { k: 'Knowledge', app: 'Application', an: 'Analysis', eval: 'Evaluation' };
  const modelHtml = (text, marks) => {
    const t = String(text || ''), re = /\s*\[(k|app|an|eval)\]/g, n = (t.match(re) || []).length;
    if (!n) return para(t);
    return n === +marks ? para(t).replace(/\s*\[(k|app|an|eval)\]([.,;]?)/g, (m, k, stop) => `${stop} <i class="ao-tag">${AO_TAG[k]}</i>`) : para(t.replace(re, ''));
  };
  const para = s => String(s || '').split(/\n\s*\n|\n/).filter(x => x.trim()).map(p => `<p>${esc(p)}</p>`).join('');
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };

  /* the marker expects the workspace's EC object; this is the small part of it the marker uses */
  if (!window.EC) window.EC = {
    esc, views: {}, register(name, def) { this.views[name] = def; },
    store: { get(k, d) { try { const v = localStorage.getItem('ecbiz_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('ecbiz_' + k, JSON.stringify(v)); } catch (e) { } }, remove(k) { try { localStorage.removeItem('ecbiz_' + k); } catch (e) { } } },
  };
  let ready = null; const subs = new Set();
  function load() {
    return ready || (ready = new Promise((res, rej) => { const s = document.createElement('script'); s.src = '../js/views/ai-marker.js?v=fresh-25'; s.onload = () => { if (!EC.autoMark) return rej(new Error('marker missing')); if (EC.ai && EC.ai.onChange) EC.ai.onChange(() => subs.forEach(f => f())); res(EC); }; s.onerror = () => { ready = null; rej(new Error('The marker did not load. Check your connection.')); }; document.head.append(s); }));
  }
  const ai = () => (window.EC && EC.ai) || null;
  /* The engine persists an explicit Instant Examiner choice under this raw
   * biz.* key. Missing/invalid means the local AI default (i.e. auto-load). */
  const MARKER_MODE_KEY = 'biz.marker_mode';
  const instantPreferred = () => { try { return localStorage.getItem(MARKER_MODE_KEY) === 'instant'; } catch (e) { return false; } };
  /* marking-view.js is a separate, optional script: every call is guarded. */
  const mv = (method, ...args) => { const M = window.BizMarkingView; return M && typeof M[method] === 'function' ? M[method](...args) : ''; };

  /* ---------- Phase 1 practice UX: layout, timers, draft autosave ----------
     All three use the site's raw store: no ecbiz_ keys are read or written. */
  const LAYOUT_KEY = 'biz.practice_layout', DRAFTS_KEY = 'biz.drafts';
  const draftTimers = Object.create(null), setCache = Object.create(null);
  const pad2 = n => String(n).padStart(2, '0');
  const hhmm = at => { const d = new Date(at); return pad2(d.getHours()) + ':' + pad2(d.getMinutes()); };
  const dayKey = () => { const d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); };
  function ensureCss() {
    if (document.querySelector('link[href*="practice.css"]')) return;
    const l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = 'site/practice.css?v=biz-11'; l.setAttribute('data-biz-practice-css', '');
    (document.head || document.documentElement).appendChild(l);
  }
  ensureCss();
  /* Until the student chooses, a computer shows the case beside its questions and a phone shows it above them. */
  function getLayout() { const v = store.get(LAYOUT_KEY, typeof innerWidth === 'number' && innerWidth >= 1100 ? 'split' : 'stacked'); return v === 'split' ? 'split' : 'stacked'; }
  function setLayout(v) { if (v !== 'stacked' && v !== 'split') return false; store.set(LAYOUT_KEY, v); return true; }

  function drafts() { const v = store.get(DRAFTS_KEY, {}); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  function cancelDraft(id) { if (draftTimers[id]) { clearTimeout(draftTimers[id]); delete draftTimers[id]; } }
  function saveDraftNow(id, text) {
    if (!id) return;
    const all = drafts(), t = String(text == null ? '' : text);
    if (t.trim()) all[id] = { text: t, at: Date.now() }; else delete all[id];
    store.set(DRAFTS_KEY, all);
  }
  function clearDraft(card, explicitId) {
    const id = explicitId || (card && card.dataset.wq); if (!id) return;
    cancelDraft(id);
    const all = drafts(); delete all[id]; store.set(DRAFTS_KEY, all);
    if (card) { const ta = card.querySelector('textarea'); if (ta) { ta.value = ''; provenance.set(ta, newProvenance(0)); } paintDraftHint(card); }
  }
  function paintDraftHint(card) {
    if (!card) return; const d = drafts()[card.dataset.wq];
    const hint = card.querySelector('.wq-draft-hint'), btn = card.querySelector('[data-bp-clear-draft]');
    if (hint) { hint.textContent = d && d.at ? 'draft saved ' + hhmm(d.at) : ''; hint.hidden = !(d && d.at); }
    if (btn) btn.hidden = !d;
  }
  function queueDraft(card, text) {
    if (!card || !card.dataset.wq) return; const id = card.dataset.wq;
    cancelDraft(id);
    draftTimers[id] = setTimeout(() => { delete draftTimers[id]; saveDraftNow(id, text); paintDraftHint(card); }, 300);
  }
  let ticker = null;
  function paintClock(t) {
    if (!t) return; const s = +t.dataset.bpElapsed || 0, running = t.dataset.bpRunning === '1';
    const c = t.querySelector('.bp-t-clock'), b = t.querySelector('[data-bp-timer-toggle]');
    if (c) c.textContent = pad2(Math.floor(s / 60)) + ':' + pad2(s % 60);
    if (b) { b.textContent = running ? 'Pause' : 'Start'; b.setAttribute('aria-label', (running ? 'Pause' : 'Start') + ' timer'); }
  }
  function ensureTicker() {
    if (ticker) return;
    ticker = setInterval(() => {
      let live = 0; const all = document.querySelectorAll('[data-bp-timer]');
      for (let i = 0; i < all.length; i++) {
        const t = all[i]; if (!document.body || !document.body.contains(t)) continue;
        live++;
        if (t.dataset.bpRunning === '1') { t.dataset.bpElapsed = String((+t.dataset.bpElapsed || 0) + 1); paintClock(t); }
      }
      if (!live) { clearInterval(ticker); ticker = null; }
    }, 1000);
  }
  const timerOf = card => card && card.querySelector ? card.querySelector('[data-bp-timer]') : null;
  function elapsedOf(card) {
    let t = null;
    if (typeof card === 'string') {
      const all = document.querySelectorAll('[data-wq]');
      for (let i = 0; i < all.length; i++) if (all[i].dataset.wq === card) { t = timerOf(all[i]); break; }
    } else t = timerOf(card);
    return t ? (+t.dataset.bpElapsed || 0) : 0;
  }
  function resetTimers(root) {
    const all = (root || document).querySelectorAll ? (root || document).querySelectorAll('[data-bp-timer]') : [];
    for (let i = 0; i < all.length; i++) { all[i].dataset.bpElapsed = '0'; all[i].dataset.bpRunning = '0'; paintClock(all[i]); }
  }
  /* One clock runs at a time: the question being answered. Every other timer on
     the page (the three parts of a case) is stopped, so they never race. */
  function startOnlyTimer(card) {
    const mine = timerOf(card), all = document.querySelectorAll('[data-bp-timer]');
    for (let i = 0; i < all.length; i++) {
      const t = all[i], on = t === mine;
      t.dataset.bpRunning = on ? '1' : '0';
      if (on && !(+t.dataset.bpElapsed > 0)) t.dataset.bpElapsed = '0';
      paintClock(t);
    }
    ensureTicker();
  }
  const timerHtml = () => `<span class="wq-timer" data-bp-timer data-bp-elapsed="0" data-bp-running="0"><button type="button" class="bp-t-btn" data-bp-timer-toggle aria-label="Start timer">Start</button><span class="bp-t-clock">00:00</span><button type="button" class="bp-t-btn" data-bp-timer-reset aria-label="Reset timer">Reset</button></span>`;
  function layoutBarHtml(layout) {
    const opt = (v, title, label) => `<button type="button" class="bp-layout-btn" data-bp-layout-set="${v}" aria-pressed="${layout === v ? 'true' : 'false'}" title="${title}" aria-label="${title}">${label}</button>`;
    return `<div class="bp-layout-bar"><span class="bp-layout-label">Layout</span><span class="bp-seg" role="group" aria-label="Case study layout">${opt('stacked', 'Text at top, questions below', 'Stacked')}${opt('split', 'Case at the side, questions beside it', 'Split')}</span></div>`;
  }
  /* Rebuild only the .bp-layout wrapper when the preference changes, carrying
     live answer text, draft hints and elapsed timer values across. */
  function relayout(root, layoutEl) {
    if (!layoutEl) return;
    const ctx = setCache[layoutEl.dataset.bpScenario + ':' + layoutEl.dataset.bpPaper];
    if (!ctx) return;
    const times = Object.create(null);
    Array.prototype.forEach.call(layoutEl.querySelectorAll('[data-wq]'), card => {
      const ta = card.querySelector('textarea'); if (ta) saveDraftNow(card.dataset.wq, ta.value);
      const t = timerOf(card); if (t) times[card.dataset.wq] = { e: t.dataset.bpElapsed || '0', r: t.dataset.bpRunning || '1' };
    });
    const tmp = document.createElement('div'); tmp.innerHTML = setHtml(ctx.sc, ctx.paper);
    const fresh = tmp.firstElementChild; if (!fresh || !layoutEl.parentNode) return;
    const find = root && root._bpFind;
    Array.prototype.forEach.call(fresh.querySelectorAll('[data-wq]'), card => {
      const t = timerOf(card), old = times[card.dataset.wq];
      if (t && old) { t.dataset.bpElapsed = old.e; t.dataset.bpRunning = old.r; paintClock(t); }
      wireAos(card, find);
    });
    unwireAos(layoutEl); unwireHist(layoutEl);
    layoutEl.parentNode.replaceChild(fresh, layoutEl);
    if (window.BizExaminerPanel && typeof window.BizExaminerPanel.mount === 'function') {
      if (epStop) { try { epStop(); } catch (e) { } epStop = null; }
      epStop = window.BizExaminerPanel.mount(root, { find });
    }
  }
  function notifyMarked(detail) {
    const H = window.BizHistory;
    if (H) {
      try {
        if (typeof H.add === 'function') H.add({ id: detail.id, paper: detail.paper, marks: detail.marks, answer: detail.answer, result: detail.result, elapsed: detail.elapsed });
        else if (typeof H.record === 'function') H.record(detail);
        else if (typeof H.capture === 'function') H.capture(detail);
      } catch (e) { }
    }
    const M = window.BizMarkingView;
    if (M && typeof M.onMarked === 'function') { try { M.onMarked(detail); } catch (e) { } }
    try { if (typeof CustomEvent === 'function') document.dispatchEvent(new CustomEvent('bizpractice:marked', { detail: detail })); } catch (e) { }
  }

  /* ---------- H2: collapsed, per-question history + self-assessment ----------
     Only the published BizHistory API is used (history / forQuestion / render /
     renderOverride / wireOverride / add happens in wireOverride). The markup
     reuses the learn classes panel / chip / kicker / wr-sec / btn small. */
  const ovUnwires = new WeakMap(); /* override host element -> wireOverride cleanup */
  function historyHtml(id) {
    let n = 0; const H = window.BizHistory;
    if (H && typeof H.forQuestion === 'function') { try { n = H.forQuestion(id).length; } catch (e) { n = 0; } }
    return `<div class="bp-hist panel" data-bp-hist data-qid="${esc(id)}" style="margin-top:10px;padding:10px 12px">
      <div class="bp-hist-top" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
        <p class="kicker" style="margin:0">Past attempts</p>
        <span class="chip${n ? ' is-on' : ''}" data-bp-hist-count>${n} ${n === 1 ? 'attempt' : 'attempts'}</span>
        <button type="button" class="chip" data-bp-hist-toggle aria-expanded="false">Show history</button>
      </div>
      <div class="wr-sec bp-hist-body" data-bp-hist-body hidden style="margin-top:8px">
        <div data-bp-hist-list></div>
        <div class="bp-hist-actions" style="margin-top:8px"><button type="button" class="btn small" data-bp-hist-self>Self-assess latest attempt</button></div>
        <div data-bp-hist-ov></div>
        <p class="def-wait" data-bp-hist-saved hidden></p>
      </div></div>`;
  }
  function unwireHost(host) {
    if (!host) return;
    const u = ovUnwires.get(host);
    if (u) { ovUnwires.delete(host); try { u(); } catch (e) { } }
  }
  function unwireHist(root) {
    if (!root || typeof root.querySelectorAll !== 'function') return;
    ['data-bp-hist-ov', 'data-bp-result-ov'].forEach(attr => {
      if (root.getAttribute && root.getAttribute(attr) !== null) unwireHost(root);
      Array.prototype.forEach.call(root.querySelectorAll('[' + attr + ']'), unwireHost);
    });
  }
  function paintHist(card, find) {
    if (!card || !card.querySelector) return;
    const box = card.querySelector('[data-bp-hist-list]'); if (!box) return;
    const H = window.BizHistory, id = card.dataset.wq;
    if (!H || typeof H.render !== 'function') { box.innerHTML = '<p class="def-wait">Past attempts are not available on this device.</p>'; return; }
    try { box.innerHTML = H.render(card, id); } catch (e) { box.innerHTML = ''; }
    const count = card.querySelector('[data-bp-hist-count]');
    if (count && H && typeof H.forQuestion === 'function') {
      let n = 0; try { n = H.forQuestion(id).length; } catch (e) { n = 0; }
      count.textContent = n + ' ' + (n === 1 ? 'attempt' : 'attempts');
      count.classList.toggle('is-on', n > 0);
    }
  }
  /* Reflect the latest self-assessment beside the examiner mark on the result
     card. The maths is history.js's own: e.override.total when present. */
  function paintResultMarks(card) {
    if (!card || typeof card.querySelector !== 'function') return;
    const wrap = card.querySelector('[data-bp-yours]'); if (!wrap) return;
    const H = window.BizHistory, id = card.dataset.wq;
    let past = []; try { if (H && typeof H.forQuestion === 'function') past = H.forQuestion(id); } catch (e) { past = []; }
    const last = past.length ? past[past.length - 1] : null;
    const ov = last && last.override;
    if (ov && ov.total != null) {
      const b = wrap.querySelector('[data-bp-yours-mark]');
      if (b) b.textContent = ov.total + '/' + (last.marks != null ? last.marks : '');
      wrap.hidden = false;
    } else {
      wrap.hidden = true;
    }
  }
  /* host: the override panel's mount point. Defaults to the collapsed history
     panel; the result-card button passes its own [data-bp-result-ov] host. */
  function openOverride(card, find, host) {
    const H = window.BizHistory, id = card.dataset.wq;
    host = host || card.querySelector('[data-bp-hist-ov]');
    if (!H || typeof H.renderOverride !== 'function' || typeof H.wireOverride !== 'function' || !host) return;
    const hit = typeof find === 'function' && find(id), q = (hit && hit[1]) || {}, paper = hit && hit[2];
    const written = saved()[id];
    let past = []; try { if (typeof H.forQuestion === 'function') past = H.forQuestion(id); } catch (e) { past = []; }
    const last = past.length ? past[past.length - 1] : null;
    if (!last && !(written && written.score != null)) { host.innerHTML = '<p class="def-wait">Mark an answer first — then you can self-assess it.</p>'; return; }
    const marks = Math.max(0, +q.mark_value || (last && +last.marks) || (written && +written.score) || 0);
    const answer = last ? last.answer : String((written && written.answer) || '');
    const total = last ? +last.total || 0 : (+written.score || 0);
    const elapsed = (last && +last.elapsed) || elapsedOf(card);
    /* the exact result of the attempt just marked, when it is still the latest one */
    const live = card._bpLastResult && last && card._bpLastAt === last.at ? card._bpLastResult : null;
    const result = live || { totalScore: total, maxMarks: marks, answer: answer };
    const previous = ovUnwires.get(host);
    if (previous) { ovUnwires.delete(host); try { previous(); } catch (e) { } }
    host.innerHTML = H.renderOverride(q, result, elapsed, { id: id, paper: paper, marks: marks, answer: answer });
    const ov = host.querySelector('[data-bh-ov]'); if (!ov) return;
    const unwire = H.wireOverride(ov, {
      onSaved(entry, mark) {
        paintHist(card, find);
        paintResultMarks(card);
        const note = card.querySelector('[data-bp-hist-saved]');
        if (note) { note.hidden = false; note.textContent = 'Self-assessment saved: you awarded ' + mark + '/' + marks + '. It is recorded in Past attempts; the original mark is kept.'; }
      },
      onCancel() {
        host.innerHTML = '';
        const note = card.querySelector('[data-bp-hist-saved]'); if (note) note.hidden = true;
      }
    });
    if (typeof unwire === 'function') ovUnwires.set(host, unwire);
  }

  /* ---------- the panel that offers the download ---------- */
  function panelHtml() {
    return `<section class="ai-card panel" data-ai><div class="ai-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 3.5V7M9 12h.01M15 12h.01M9.5 15h5M3 11v3M21 11v3"/></svg></div>
      <div class="ai-main"><p class="kicker">Local AI marking</p><h3 data-ai-title>Loading the marker…</h3><p data-ai-note>Answers are marked on your device with the Cambridge 0264 rules: knowledge, application, analysis and evaluation. Nothing is sent anywhere.</p><div class="ai-bar" hidden><i></i></div><small data-ai-meter aria-live="polite" hidden></small></div>
      <div class="ai-act"><button type="button" class="btn small" data-ai-download>Download local AI</button><button type="button" class="chip" data-ai-cancel hidden>Cancel</button><span class="seg" data-ai-mode hidden><button type="button" data-v="local">Local AI</button><button type="button" data-v="instant">Instant</button></span><small data-ai-size>Qwen 3 0.6B, about 639 MB, one time. Shared with the Business workspace. Instant marking works without it. Wi-Fi recommended. Nothing is uploaded.</small><button type="button" class="chip" data-ai-remove hidden>Remove downloaded model</button></div></section>`;
  }
  const MB = b => Math.round((b || 0) / 1e6);
  const INTRO = 'Answers are marked on your device with the Cambridge 0264 rules: knowledge, application, analysis and evaluation. Nothing is sent anywhere.';
  function paint(root) {
    const card = root && root.querySelector('[data-ai]'); if (!card) return;
    const A = ai(), st = A ? A.state() : null;
    const readyAI = !!(A && A.isReady()), loading = !!(A && A.isLoading());
    const dev = A && typeof A.device === 'function' ? A.device() : null;
    const blocked = !readyAI && !loading && st && st.errorKind === 'unsupported';
    const failed = !readyAI && !loading && st && st.error && !blocked;
    const savedBytes = (st && st.cachedBytes) || 0, savedAll = !!(dev && dev.cached) || savedBytes >= 639e6;
    const partial = !readyAI && !loading && savedBytes > 0 && !savedAll;
    const warn = dev && dev.verdict === 'warn';
    card.dataset.state = readyAI ? 'ready' : loading ? 'loading' : blocked ? 'unsupported' : failed ? 'error' : partial ? 'partial' : savedAll ? 'downloaded' : 'missing';
    card.querySelector('[data-ai-title]').textContent = !A ? 'Loading the marker…' : readyAI ? 'Local AI ready'
      : loading ? (st && /download/.test(st.phase || '') ? 'Downloading the local AI…' : 'Loading the local AI…')
        : blocked ? 'Instant marking is ready. The local AI isn’t available on ' + ((dev && dev.label) || 'this device') + '.'
          : failed ? 'Instant marking is ready. The local AI download didn’t finish.'
            : partial ? 'Instant marking is ready. The local AI download is part done.'
              : savedAll ? 'Instant marking is ready. The local AI is saved on this device.'
              : 'Instant marking is ready. Download the local AI for deeper feedback.';
    const status = String((st && st.status) || '').replace(/^Local AI:\s*/, '');
    let text = INTRO;
    if (loading || readyAI) text = status;
    else if (blocked) text = st.error + ' Your answers are still marked instantly with the Cambridge 0264 rules.';
    else if (failed) text = 'The download stopped: ' + st.error + '. Instant marking still works.';
    else if (partial) text = MB(savedBytes) + ' MB is already saved; the rest downloads from where it stopped. Instant marking works meanwhile.';
    else if (st && st.errorKind === 'cancelled') text = savedAll ? 'Loading stopped. The model stays saved; load it when you want deeper feedback.' : status;
    else if (savedAll) text = 'Load it for deeper feedback on knowledge, application, analysis and evaluation. Instant marking works meanwhile.';
    if (warn && !loading && !readyAI && !blocked) text += ' ' + dev.reasons.join(' ');
    card.querySelector('[data-ai-note]').textContent = text;
    const dl = card.querySelector('[data-ai-download]'); dl.hidden = !A || readyAI || loading || blocked;
    dl.textContent = failed && st.errorKind === 'network' ? 'Resume download'
      : failed ? 'Try again'
        : partial ? 'Resume download'
          : savedAll ? (warn ? 'Load it anyway' : 'Load local AI')
            : warn ? 'Download anyway' : 'Download local AI (about 639 MB, once)';
    card.querySelector('[data-ai-cancel]').hidden = !(loading && st && /download|read/.test(st.phase || ''));
    card.querySelector('[data-ai-remove]').hidden = !A || loading || !(readyAI || savedBytes > 0 || savedAll);
    const mode = card.querySelector('[data-ai-mode]'); mode.hidden = !readyAI; if (readyAI) [...mode.children].forEach(b => b.classList.toggle('is-on', b.dataset.v === A.getMode()));
    const size = card.querySelector('[data-ai-size]'); size.hidden = readyAI || loading || blocked;
    if (dev) size.textContent = dev.summary + ' ' + dev.speed + (dev.notes.length ? ' ' + dev.notes.join(' ') : '') + ' Instant marking works without it.';
    const pct = st ? +st.percent || 0 : 0, bytes = loading && st && st.phase === 'download' && st.totalBytes;
    const bar = card.querySelector('.ai-bar'); bar.hidden = !loading; bar.firstChild.style.width = (bytes ? pct : 100) + '%'; bar.classList.toggle('is-busy', loading && !bytes);
    const meter = card.querySelector('[data-ai-meter]'); meter.hidden = !bytes;
    if (bytes) meter.textContent = MB(st.loadedBytes) + ' of ' + MB(st.totalBytes) + ' MB · ' + pct + '%';
  }
  /* The download itself goes through Fresh's shared pop-up (fresh-ai-gate.js): size, one time, progress, Try again.
     Answers do not wait for it: Instant marking works without the local AI. */
  let gate = null;
  const savedOnDevice = () => { const A = ai(), st = A && A.state(), dev = A && typeof A.device === 'function' ? A.device() : null; return !!(A && (A.isReady() || (dev && dev.cached) || ((st && st.cachedBytes) || 0) >= 639e6)); };
  function bizGate() {
    if (gate || !window.FreshAIGate) return gate;
    gate = window.FreshAIGate.create({
      id: 'business-marker', subject: 'Business', sizeMB: 639,
      note: 'It is Business’ own marker, trained on Cambridge 0264 answers.',
      intro: 'The AI reads your written answers and gives feedback on knowledge, application, analysis and evaluation. Without it, you can still use Instant marking or Mark it myself.',
      waiting: 'You can keep this open, or hide it and keep answering: Instant marking works meanwhile.',
      // what is saved here, and whether this device can run it, are only known after the marker's own device check
      ready: load().then(EC => EC.ai.checkDevice && EC.ai.checkDevice()),
      check: () => load().then(savedOnDevice, () => false),
      recommend: () => (ai().device() || {}).verdict !== 'warn',   // short of memory: the panel still offers it, with its warning
      blocked: () => { const A = ai(), st = A && A.state(), dev = A && A.device && A.device(); return dev && dev.verdict === 'no' && !dev.cached ? dev.reasons.join(' ') : st && st.errorKind === 'unsupported' ? String(st.error || 'The local AI isn’t available on this device.') : ''; },
      download: report => load().then(() => new Promise((yes, no) => {
        const A = ai(); let started = false;
        const watch = () => {
          const st = A.state() || {};
          if (A.isReady()) { subs.delete(watch); yes(); return; }
          if (A.isLoading()) {
            started = true;
            if (/download/.test(st.phase || '') && st.totalBytes) report({ loaded: st.loadedBytes, total: st.totalBytes });
            else report({ phase: 'loading', loaded: +st.percent || 0, total: 100, label: String(st.status || '').replace(/^Local AI:\s*/, '') || 'Loading the local AI…' });
          } else if (started) { subs.delete(watch); no(Object.assign(new Error(st.error || 'The download stopped. Check your connection and try again.'), st.errorKind === 'cancelled' ? { name: 'AbortError' } : {})); }
        };
        subs.add(watch);
        try { localStorage.setItem('biz.ai_consent', 'granted'); } catch (e) { }
        A.load(); watch();
      })),
      cancel: () => { const A = ai(); if (A && A.cancel) A.cancel(); },
    });
    return gate;
  }
  /* Starting a written answer: the AI is recommended once a visit if it is not on this device. If it is, it starts
     while the student writes, so a saved AI marks the answer without being loaded by hand. */
  let woken = false;
  function offerAI(box) {
    const g = bizGate(); if (!g) return Promise.resolve();
    return g.offer(box).then(() => {
      const A = ai(); if (woken || !A || A.isReady() || A.isLoading() || !savedOnDevice() || instantPreferred()) return;
      woken = true; A.load({ auto: true });
    });
  }
  document.addEventListener('focusin', e => { if (e.target.matches && e.target.matches('[data-wq] textarea, [data-bt-answer]')) setTimeout(offerAI, 0, e.target); });   // after the browser has finished moving the focus

  /* Background start for a model that is already saved on this device: the student writes an answer with
     the local AI ready instead of waiting for a load the browser has already paid for. This NEVER starts
     the 639 MB download - if the model is not fully saved, it does nothing. */
  const GGUF_CACHE = 'ecbiz-business-qwen3-gguf-v5';   /* mirrors GGUF_CACHE in ../js/views/ai-marker.js */
  const GGUF_PARTS = 13;                               /* 12 x 48 MiB + the last part */
  const PRELOAD_RETRY_MS = 4000;
  const PRELOAD_MAX_ATTEMPTS = 3;
  let preloadAttempts = 0;
  function savedModelParts() {
    if (typeof caches === 'undefined' || !caches || typeof caches.open !== 'function') return Promise.resolve(0);
    const read = () => Promise.resolve().then(() => caches.has(GGUF_CACHE))
      .then(has => has ? caches.open(GGUF_CACHE) : null)
      .then(c => !c ? 0 : c.keys().then(reqs => reqs.filter(r => /model\.part-\d{2}$/.test(String(r.url))).length));
    /* One failed cache read (a busy browser right after the download) must not
       look like a missing model: try the same has/open/keys pass once more. */
    return read().catch(() => 0)
      .then(n => n ? n : new Promise(resolve => setTimeout(resolve, 500)).then(read).catch(() => 0));
  }
  const PRELOAD_FLAG = 'biz.ai_preloaded';   /* sessionStorage: a successful preload happens at most once per browser session */
  const preloadFlag = {
    get() { try { return sessionStorage.getItem(PRELOAD_FLAG) === '1'; } catch (e) { return false; } },
    set() { try { sessionStorage.setItem(PRELOAD_FLAG, '1'); } catch (e) { } },
  };
  function onPracticePage() {
    return /^#practice(\/|$)/.test(location.hash || '') && !!document.getElementById('prBank');
  }
  function mockOrTimedOpen() {
    return document.documentElement.classList.contains('bt-exam-on') || !!document.querySelector('[data-bp-timer][data-bp-running="1"]');
  }
  /* A.load() starts in the background and returns no promise, so watch for the model to
     reach memory. Set the session flag only on success; a failure or cancel sets nothing. */
  function flagWhenWarm(A) {
    if (A.isReady()) { preloadFlag.set(); return; }
    let ticks = 0;
    const timer = setInterval(() => {
      if (A.isReady()) { clearInterval(timer); preloadFlag.set(); return; }
      if (!A.isLoading() || ++ticks > 1200) clearInterval(timer);   /* stopped without becoming ready, or 20-min budget spent */
    }, 1000);
  }
  let preloading = false;
  function preloadSavedAI() {
    if (preloading || preloadFlag.get() || preloadAttempts >= PRELOAD_MAX_ATTEMPTS) return;
    if (!onPracticePage() || mockOrTimedOpen()) return;
    if (location.protocol === 'file:') return;
    const conn = navigator.connection || {};
    if (conn.saveData) return;            /* Data Saver: leave this device alone */
    if (instantPreferred()) return;       /* the student chose the Instant Examiner on purpose */
    const warm = ai();
    if (warm && typeof warm.isReady === 'function' && warm.isReady()) { preloadFlag.set(); return; }   /* already warm: never touch the model */
    preloadAttempts++;
    preloading = true;                    /* one attempt in flight; cleared on every early exit */
    savedModelParts().then(n => {
      if (n < GGUF_PARTS) {               /* not fully saved: never start the 639 MB download here */
        preloading = false;
        if (preloadAttempts < PRELOAD_MAX_ATTEMPTS) setTimeout(preloadSavedAI, PRELOAD_RETRY_MS);
        return;
      }
      if (!onPracticePage() || mockOrTimedOpen()) { preloading = false; return; }
      return load().then(() => {
        const A = ai();
        if (!A || typeof A.load !== 'function' || A.isLoading()) { preloading = false; return; }
        if (A.isReady()) { preloadFlag.set(); preloading = false; return; }
        const check = typeof A.checkDevice === 'function' ? A.checkDevice() : Promise.resolve(null);
        return check.then(() => {
          const dev = typeof A.device === 'function' ? A.device() : null;
          if (!onPracticePage() || mockOrTimedOpen()) { preloading = false; return; }   /* navigated away, or a mock/timed test opened meanwhile */
          if (A.isLoading()) { preloading = false; return; }
          if (A.isReady()) { preloadFlag.set(); preloading = false; return; }
          if (dev && dev.verdict !== 'ok') { preloading = false; return; }   /* the engine's own device check declines */
          if (!savedOnDevice()) { preloading = false; return; }              /* belt and braces */
          A.load({ auto: true });
          flagWhenWarm(A);
          try { console.log('[Local AI] preloading the saved model'); } catch (e) { }
        });
      });
    }).catch(() => { preloading = false; });   /* a missing marker must never break practice */
  }

  /* Wait until the page has really finished: the load event, then an idle slot, and never while the tab
     is hidden. If the entrance film is playing, let it finish first (12 s cap). */
  function whenPageSettled(fn) {
    let fired = false;
    function fire() {
      if (fired) return;
      if (document.visibilityState === 'hidden') {
        document.addEventListener('visibilitychange', function once() {
          if (document.visibilityState !== 'visible') return;
          document.removeEventListener('visibilitychange', once);
          fire();
        });
        return;
      }
      fired = true;
      if (typeof requestIdleCallback === 'function') requestIdleCallback(fn, { timeout: 6000 });
      else setTimeout(fn, 2000);
    }
    function afterIntro() {
      if (!document.documentElement.classList.contains('eb-intro')) return fire();
      const t0 = Date.now();
      const timer = setInterval(() => {
        if (!document.documentElement.classList.contains('eb-intro') || Date.now() - t0 > 12000) {
          clearInterval(timer);
          fire();
        }
      }, 400);
    }
    if (document.readyState === 'complete') afterIntro();
    else window.addEventListener('load', afterIntro, { once: true });
  }

  whenPageSettled(preloadSavedAI);
  /* In-app hash moves do not re-run the script: arriving on practice can preload once if this
     session has not preloaded yet; once the flag is set, coming back never touches the model. */
  window.addEventListener('hashchange', () => { setTimeout(preloadSavedAI, 0); });

  function mountPanel(root) {
    paint(root); const f = () => paint(root); subs.add(f);
    load().then(() => {
      f();
      /* NO automatic download. The model is only fetched when the student
       * presses "Download local AI" and grants consent. Instant Examiner
       * stays the marker until then. The 639 MB model is never fetched
       * without an explicit tap. */
      const A = ai();
      if (!A) return;
    }, () => { const t = root.querySelector('[data-ai-title]'); if (t) t.textContent = 'The marker did not load. Check your connection and reload.'; });
    root.addEventListener('click', e => {
      if (e.target.closest('[data-ai-download]')) {
        const A = ai();
        if (!A) return;
        // not on this device yet: the shared pop-up explains the download and shows its progress
        if (!savedOnDevice() && bizGate()) { bizGate().open(); return; }
        const consent = localStorage.getItem('biz.ai_consent');
        if (consent !== 'granted') {
          if (!confirm('Download the local AI model (about 639 MB, one time) to mark answers on your device? Wi-Fi is recommended. The model is saved on your device and nothing is uploaded.')) return;
          try { localStorage.setItem('biz.ai_consent', 'granted'); } catch (e) { }
        }
        load().then(() => { ai().load(); f(); }); return;
      }
      if (e.target.closest('[data-ai-cancel]')) { const A = ai(); if (A && A.cancel) Promise.resolve(A.cancel()).then(f, f); return; }
      if (e.target.closest('[data-ai-remove]')) { const A = ai(); if (A && A.remove) Promise.resolve(A.remove()).then(f, f); return; }
      const m = e.target.closest('[data-ai-mode] button'); if (m && ai()) { ai().setMode(m.dataset.v); f(); }
    });
    // a phone can suspend a background download; when the page is back, carry on from the saved parts
    const resume = () => { const A = ai(), st = A && A.state(); if (document.visibilityState === 'visible' && A && !A.isReady() && !A.isLoading() && st && st.errorKind === 'network' && navigator.onLine !== false) A.load(); };
    if (document.addEventListener) document.addEventListener('visibilitychange', resume);
    if (typeof window.addEventListener === 'function') window.addEventListener('online', resume);
    return () => { subs.delete(f); if (document.removeEventListener) document.removeEventListener('visibilitychange', resume); if (typeof window.removeEventListener === 'function') window.removeEventListener('online', resume); };
  }

  /* ---------- cases and questions ---------- */
  const caseText = v => v == null ? '' : typeof v === 'string' ? v : JSON.stringify(v, null, 2);
  // the same full case context Paper 2 gives the marker: main stem, Appendix 1, a financial summary, Appendix 3
  function p2Context(sc) {
    const c = sc.case_study_insert || {}, fin = c.appendix_2_financial_data; let sum = '';
    if (fin && fin.rows && fin.rows.length) sum = (fin.title || 'Financials') + ': ' + fin.rows.filter(r => r && r.length).map(r => r[0] + ' ($' + r[r.length - 1] + 'm)').join(', ');
    return [c.main_stem, caseText(c.appendix_1_marketing_ops), sum, caseText(c.appendix_3_external_environment)].filter(x => String(x || '').trim()).join('\n');
  }
  function table(t) { return t && t.rows ? `${t.title ? `<h6>${esc(t.title)}</h6>` : ''}<table>${t.headers ? `<thead><tr>${t.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>` : ''}<tbody>${t.rows.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : para(caseText(t)); }
  /* the sign over a case: the firm's name and what it sells (rooms.js) */
  const sign = t => window.BizRooms ? BizRooms.sign(t) : '';
  function caseHtml(sc, paper) {
    if (paper === 1) return `<div class="wq-case">${sign(sc.scenario_stem)}${para(sc.scenario_stem)}</div>`;
    const c = sc.case_study_insert || {};
    return `<div class="wq-case">${sign(c.main_stem)}${para(c.main_stem)}${c.appendix_1_marketing_ops ? `<h6>Appendix 1</h6>${para(caseText(c.appendix_1_marketing_ops))}` : ''}${c.appendix_2_financial_data ? `<h6>Appendix 2</h6>${table(c.appendix_2_financial_data)}` : ''}${c.appendix_3_external_environment ? `<h6>Appendix 3</h6>${para(caseText(c.appendix_3_external_environment))}` : ''}</div>`;
  }
  const qid = (sc, q) => sc.scenario_id + ':' + (q.part || q.number);
  /* A Paper 2 question in parts is marked as its numbered parts; a part with no text is left out, and a
     question with no text at all is not shown (setHtml). The card also shows the question's lead-in (shown). */
  const questionText = q => {
    if (!q) return '';
    const parts = Array.isArray(q.sub_parts) ? q.sub_parts.filter(sp => sp && String(sp.question_text || '').trim()) : [];
    if (parts.length) {
      return parts.map((sp, i) => `${sp.part || '(' + (i + 1) + ')'} ${sp.question_text}${sp.marks != null ? ' [' + sp.marks + ' marks]' : ''}`).join('\n');
    }
    return String(q.question_text || '').trim();
  };
  const shown = q => {
    const t = questionText(q), stem = Array.isArray(q.sub_parts) && q.sub_parts.length ? String(q.question_text || '').trim() : '';
    return stem && stem !== t ? stem + '\n' + t : t;
  };
  /* F6a: wire the optional AO legend chips for one question card. Chips start
     off (marking-view owns that state); the wireAoChips teardown is retained so
     a layout rebuild can detach the old card's chip/input listeners. */
  const aoUnwires = new WeakMap();
  let epStop = null; /* per-host cleanup for the optional examiner panel */
  function wireAos(card, find) {
    if (!card || typeof card.querySelector !== 'function' || aoUnwires.has(card)) return;
    const M = window.BizMarkingView;
    if (!M || typeof M.wireAoChips !== 'function') return;
    const ta = card.querySelector('textarea'); if (!ta) return;
    const hit = typeof find === 'function' && find(card.dataset.wq);
    const sc = hit && hit[0], q = hit && hit[1], paper = hit && hit[2];
    const keys = (q && q.qwen_marking_keys) || {};
    const unwire = M.wireAoChips(card, {
      source: ta,
      appWords: keys.valid_app_words || [],
      caseText: paper === 2 ? p2Context(sc || {}) : ((sc && sc.scenario_stem) || '')
    });
    if (typeof unwire === 'function') aoUnwires.set(card, unwire);
  }
  function unwireAos(root) {
    if (!root || typeof root.querySelectorAll !== 'function') return;
    const cards = [root].concat(Array.prototype.slice.call(root.querySelectorAll('[data-wq]')));
    cards.forEach(card => {
      const u = aoUnwires.get(card);
      if (u) { aoUnwires.delete(card); try { u(); } catch (e) { } }
    });
  }
  /* Views render their cards after wire() is called (and re-render on case
     navigation), so wire each card as it appears and tear it down on removal. */
  function observeAos(root, find) {
    if (!root || typeof MutationObserver !== 'function') return null;
    const scan = node => {
      if (!node || node.nodeType !== 1 || typeof node.querySelectorAll !== 'function') return;
      if (node.getAttribute && node.getAttribute('data-wq') !== null) wireAos(node, find);
      Array.prototype.forEach.call(node.querySelectorAll('[data-wq]'), card => wireAos(card, find));
    };
    const mo = new MutationObserver(records => {
      records.forEach(rec => {
        Array.prototype.forEach.call(rec.addedNodes, scan);
        Array.prototype.forEach.call(rec.removedNodes, node => {
          if (node && node.nodeType === 1) { unwireAos(node); unwireHist(node); }
        });
      });
    });
    try { mo.observe(root, { childList: true, subtree: true }); } catch (e) { return null; }
    return mo;
  }
  const saved = () => store.get('biz.written', {});
  function questionHtml(sc, q, paper) {
    const id = qid(sc, q), prev = saved()[id], draft = drafts()[id], label = paper === 1 ? `(${q.part})` : q.number;
    const text = draft ? draft.text : prev ? prev.answer : '';
    const hint = draft && draft.at ? `<span class="wq-draft-hint">draft saved ${hhmm(draft.at)}</span>` : `<span class="wq-draft-hint" hidden></span>`;
    const ladder = mv('bandLadderHtml', q, null);
    return `<div class="wq panel" data-wq="${esc(id)}"><div class="wq-top"><span class="tag">Paper ${paper} · ${q.mark_value} marks</span>${timerHtml()}${prev && prev.score != null ? `<span class="wq-last">Last mark: ${prev.score} / ${q.mark_value}</span>` : ''}</div>
      <p class="wq-q"><b>${esc(label)}</b> ${esc(shown(q)).replace(/\n/g, '<br>')} <span class="mk">[${q.mark_value}]</span></p>${mv('helpChip', questionText(q))}${window.BizExaminerPanel ? '<div data-ep-slot></div>' : ''}
      ${ladder ? `<div class="bm-ladder-slot" data-bm-band-slot style="margin:8px 0">${ladder}</div>` : ''}<textarea rows="${q.mark_value >= 8 ? 9 : q.mark_value >= 4 ? 6 : 3}" placeholder="Write your answer here…" aria-label="Your answer">${esc(text)}</textarea>${mv('liveHtml', text)}${window.BizPhotoAnswer?.markup() || ''}
      <div class="wq-row">${window.SelfMark ? '<button type="button" class="btn small" data-wq-self>Mark it myself</button>' : ''}<button type="button" class="${window.SelfMark ? 'chip' : 'btn small'}" data-wq-mark>Mark it for me</button><button type="button" class="chip" data-wq-scheme>Mark scheme</button><button type="button" class="chip" data-bp-clear-draft${draft ? '' : ' hidden'}>Clear draft</button>${hint}<span class="wq-status" aria-live="polite"></span></div>
      <div class="wq-scheme" hidden><h5>Mark scheme</h5>${Object.entries(q.mark_scheme || {}).map(([k, v]) => `<p class="hm-note" style="margin:6px 0 2px"><b>${esc(schemeName(k))}</b></p><div class="mark-scheme">${esc([].concat(v).join('\n'))}</div>`).join('')}${String(q.model_answer || '').trim() ? `<details class="wr-model" style="margin-top:8px"><summary>Model answer</summary>${modelHtml(q.model_answer, q.mark_value)}</details>` : ''}</div><div class="wq-result"></div>${historyHtml(id)}</div>`;
  }
  function setHtml(sc, paper) {
    const key = String((sc && sc.scenario_id) || '') + ':' + paper;
    const cached = Object.keys(setCache); if (cached.length > 80) delete setCache[cached[0]];
    setCache[key] = { sc: sc, paper: paper };
    const layout = getLayout(), cy = caseHtml(sc, paper), qs = (sc.questions || []).filter(q => questionText(q)).map(q => questionHtml(sc, q, paper)).join('');
    const attrs = `data-bp-scenario="${esc(sc.scenario_id)}" data-bp-paper="${esc(paper)}"`;
    if (layout === 'split') {
      return `<div class="bp-layout bp-split" ${attrs}>${layoutBarHtml(layout)}<div class="bp-grid"><aside class="bp-case" aria-label="Case study"><div class="bp-case-head"><b>Case study</b><button type="button" data-bp-case-toggle aria-expanded="false">Show case</button></div><div class="bp-case-body">${cy}</div></aside><div class="bp-questions">${qs}</div></div></div>`;
    }
    return `<div class="bp-layout bp-stacked" ${attrs}>${layoutBarHtml(layout)}${cy}${qs}</div>`;
  }
  const AO = { ao1: 'Knowledge', ao2: 'Application', ao3: 'Analysis', ao4: 'Evaluation' };

  /* ---------- "written by an AI tool?" notice (never changes the mark) ----------
     The signal is HOW the text arrived in this textarea during this visit:
     characters pasted (or dropped) versus typed, and how fast typed text
     appeared. Writing style can only strengthen a borderline paste signal;
     style alone never shows the note, because judging authorship by style is
     unreliable and wrongly accusing a student is the worst outcome. Text that
     was already in the box (a saved draft or an answer re-opened from history)
     arrived without input events, so it counts as neither pasted nor typed. */
  const AI_NOTE = 'This answer looks like it was pasted in or written by an AI tool. You’ll learn more by writing it in your own words — try the next one yourself. (Your mark is not affected.)';
  const NOTE_MIN_CHARS = 300;      /* a long answer only (~50+ words); a short paste is normal */
  const FAST_CPS = 15;             /* far faster than anyone types, sustained */
  const FAST_MIN_CHARS = 300;
  const PAUSE_MS = 3000;           /* gaps longer than this are thinking time, not typing */
  function newProvenance(len) { return { pasted: 0, typed: 0, bulk: 0, activeMs: 0, lastT: 0, prevLen: len || 0, pendingPaste: false, pendingPasteLen: 0 }; }
  /* Pure reducer: one input event -> updated counts. ev = { inputType, len, t } */
  function recordInput(rec, ev) {
    const len = Math.max(0, ev.len | 0), delta = len - rec.prevLen, type = String(ev.inputType || '');
    const isPaste = /^insertFrom(?:Paste|Drop|PasteAsQuotation)/.test(type) || (rec.pendingPaste && !type);
    const clip = isPaste ? (rec.pendingPasteLen > 0 ? rec.pendingPasteLen : Math.max(0, delta)) : 0;
    rec.prevLen = len; rec.pendingPaste = false; rec.pendingPasteLen = 0;
    /* characters that left the box (deleted, or replaced by a paste over a
       selection) leave the counts too: pasted, deleted and rewritten = rewritten */
    const removed = Math.max(0, (isPaste ? clip : Math.max(0, delta)) - delta);
    const sum = rec.pasted + rec.typed + rec.bulk;
    if (removed && sum > 0) { const k = Math.max(0, (sum - removed) / sum); rec.pasted *= k; rec.typed *= k; rec.bulk *= k; }
    if (isPaste) { rec.pasted += clip; return rec; }
    if (delta <= 0) return rec;
    if (delta > 20) { rec.bulk += delta; return rec; } /* dictation, autocorrect, text set by the page: unknown origin */
    rec.typed += delta;
    if (rec.lastT && ev.t - rec.lastT <= PAUSE_MS) rec.activeMs += Math.max(0, ev.t - rec.lastT);
    rec.lastT = ev.t;
    return rec;
  }
  /* Style can only add weight to a paste/speed signal; never decides alone. */
  function aiStyleScore(text) {
    const t = String(text || ''), paras = t.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
    let s = 0;
    if ((t.match(/(?:^|[.!?]\s+|\n)(?:Additionally|Furthermore|Moreover|In conclusion|Ultimately|Notably|Overall|Consequently),/g) || []).length >= 3) s++;
    if ((t.match(/—/g) || []).length >= 2) s++;
    if (paras.length >= 3) {
      const lens = paras.map(p => p.split(/\s+/).length), mean = lens.reduce((a, b) => a + b, 0) / lens.length;
      const sd = Math.sqrt(lens.reduce((a, b) => a + (b - mean) * (b - mean), 0) / lens.length);
      if (mean >= 40 && sd / mean < 0.2) s++;
    }
    if (t.length >= 400 && !/(?:^|\s)i\s|\s{2,}\S|[a-z]\.[A-Z]|\b(?:teh|recieve|thier|alot|becuase|definately|seperate)\b/.test(t)) s++;
    return s;
  }
  /* Decide whether to show the note. Returns { show, reason, pastedShare, cps, style }. */
  function writingCheck(rec, answer, boxText) {
    const text = String(answer || '').trim(), len = text.length;
    const out = { show: false, reason: '', pastedShare: 0, cps: 0, style: 0 };
    if (!rec || len < NOTE_MIN_CHARS) return out;
    /* The box was changed by the page, not by the student (a saved answer
       restored, history re-opened): what is in it now did not arrive by paste. */
    if (boxText != null && String(boxText).length !== rec.prevLen) return out;
    out.pastedShare = Math.min(1, rec.pasted / len);
    out.cps = rec.activeMs > 0 ? rec.typed / (rec.activeMs / 1000) : 0;
    const fast = rec.typed >= FAST_MIN_CHARS && rec.activeMs > 0 && out.cps > FAST_CPS;
    out.style = aiStyleScore(text);
    if (out.pastedShare >= 0.7 && rec.pasted >= NOTE_MIN_CHARS) { out.show = true; out.reason = 'pasted'; }
    else if (fast) { out.show = true; out.reason = 'fast'; }
    else if (out.pastedShare >= 0.4 && rec.pasted >= NOTE_MIN_CHARS && out.style >= 2) { out.show = true; out.reason = 'pasted+style'; }
    return out;
  }
  const provenance = new WeakMap();
  function provenanceOf(ta) {
    if (!ta) return null;
    let rec = provenance.get(ta);
    if (!rec) { rec = newProvenance(String(ta.value || '').length); provenance.set(ta, rec); }
    return rec;
  }
  function aiNoteHtml(check) {
    return check && check.show ? `<p class="hm-note wr-ai-note" role="note" style="margin:8px 0;padding:8px 10px;border-radius:10px;background:var(--soft,rgba(0,0,0,.05))">${esc(AI_NOTE)}</p>` : '';
  }

  /* The model answer the STUDENT sees: the question's own model answer, or the
     local AI's own written answer. Never the instant marker's mark-scheme
     fragment, and never the internal paragraph audit. Empty => no box at all. */
  function modelAnswerText(r, q) {
    const own = String((q && q.model_answer) || '').trim();
    if (own) return own;
    if (r && r.isAiEvaluated) return String(r.modelAnswerSnippet || '').trim();
    return '';
  }
  /* The visible self-assessment entry point on every marking result. It shows
     the examiner mark beside the self-assessed mark and opens the existing
     BizHistory renderOverride/wireOverride panel (never a second override
     system). The self-assessed chip is filled in by paintResultMarks() after a
     save; until then only the examiner mark is shown. */
  function selfAssessHtml(r, max) {
    return `<div class="wq-marks" data-bp-marks style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0 0">` +
      `<span class="chip">Examiner mark <b data-bp-examiner>${esc(r.totalScore)}/${esc(max)}</b></span>` +
      `<span class="chip is-on" data-bp-yours hidden>Your mark (self-assessed) <b data-bp-yours-mark></b></span>` +
      `<button type="button" class="btn small" data-bp-result-self>Self-assess / change mark</button>` +
      `</div><div data-bp-result-ov></div>`;
  }
  function resultHtml(r, q, writing, opts) {
    const max = r.maxMarks || q.mark_value, pct = Math.round((r.totalScore || 0) / max * 100), ao = r.aoBreakdown || {};
    const selfAssess = !(opts && opts.selfAssess === false);
    const list = (t, a) => a && a.length ? `<div class="wr-sec"><h5>${t}</h5><ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
    const st = ai() && typeof ai().state === 'function' ? ai().state() : null;
    const localRequested = !!(st && st.localAiRequested === true);
    const localNote = !r.isAiEvaluated && localRequested
      ? `<p style="margin:0"><small>Marked by the Instant Examiner — local AI: ${esc(r.localAiNote || '')}</small></p>` : '';
    /* Who marked it, in one short line, plus the offer to mark again locally. */
    const readyLocal = !!(ai() && typeof ai().isReady === 'function' && ai().isReady());
    const byline = r.isAiEvaluated
      ? 'Marked by Local AI, on this device'
      : 'Marked by Instant Examiner, a rules-based marker' + (readyLocal ? '' : ' (the local AI is not loaded yet)');
    const again = !r.isAiEvaluated && readyLocal
      ? `<p class="wr-again" style="margin:6px 0 0"><button type="button" class="chip" data-wq-remark-local>Mark again with Local AI</button></p>` : '';
    const model = modelAnswerText(r, q);
    return `<div class="wr"><div class="wr-score"><div class="ring" style="--p:${pct}"><b>${esc(r.totalScore)}</b><span>/ ${max}</span></div><div><p class="kicker">${esc(byline)}${r.level ? ' · ' + esc(r.level) : ''}</p><p>${esc(String(r.examinerNotes || r.feedback || '').replace(/^\[[^\]]*\]\s*/, ''))}</p>${again}</div></div>${selfAssess ? selfAssessHtml(r, max) : ''}${localNote}${aiNoteHtml(writing)}
      ${Object.keys(AO).some(k => ao[k] && ao[k].max) ? `<div class="wr-sec wr-ao"><h5>Assessment objectives</h5>${Object.keys(AO).filter(k => ao[k] && ao[k].max).map(k => `<div><span>${AO[k]}</span><span class="meter"><i style="--v:${Math.round(ao[k].score / ao[k].max * 100)}%"></i></span><b>${ao[k].score}/${ao[k].max}</b>${ao[k].feedback ? `<small>${esc(ao[k].feedback)}</small>` : ''}</div>`).join('')}</div>` : ''}
      ${mv('bandFeedbackHtml', q, r)}
      ${list('What worked', r.strengths)}${list('How to reach full marks', r.improvements)}
      ${Array.isArray(r.marksAwarded) && r.marksAwarded.length ? `<div class="wr-sec wr-marks"><h5>Mark by mark</h5><p style="margin:0 0 6px"><small>Each quote is copied exactly from your answer. A mark with no quote is not awarded.</small></p><ol>${r.marksAwarded.map(m => `<li><b>${esc(m.ao)} +${esc(m.mark)}</b><blockquote>${esc(m.quote)}</blockquote><small>${esc(m.why)}</small></li>`).join('')}</ol></div>` : ''}
      ${Array.isArray(r.marksWithheld) && r.marksWithheld.length ? `<div class="wr-sec wr-held"><h5>Marks withheld</h5><ul>${r.marksWithheld.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
      ${model ? `<details class="wr-model"><summary>Model answer</summary>${modelHtml(model, max)}</details>` : ''}</div>`;
  }
  /* Mark it myself (../../../self-mark.js): one part per assessment objective, with its points to tick or, where the
     scheme only describes them, the marks to choose. A levels scheme is shown as it is, with one mark for the answer.
     Cambridge past papers (pastpapers.js) hold no scheme here, so the student opens the official one. */
  const PART = { knowledge: 'Knowledge', application: 'Application', analysis: 'Analysis', evaluation: 'Evaluation', application_analysis: 'Application and analysis', points: 'Points identified', identification: 'Identification', explanation: 'Explanation', working: 'Method and working', answer: 'Result / answer' };
  function schemeName(k) {
    const m = /^(.*)_max_(\d+)$/.exec(k);
    if (m) return (PART[m[1]] || m[1].replace(/_/g, ' ')) + ' (up to ' + m[2] + (m[2] === '1' ? ' mark)' : ' marks)');
    return k.replace(/^level_(\d+)_(\d+)_to_(\d+)$/, 'Level $1 ($2 to $3 marks)').replace(/_/g, ' ').replace(/^./, c => c.toUpperCase());
  }
  function selfMarkHtml(id, q, done, official) {
    if (official) {
      const pdf = /^https:\/\//.test(official.mark_scheme_pdf || '') ? official.mark_scheme_pdf : '';
      return window.SelfMark.html('biz:' + id, { max: q.mark_value, save: done,
        scheme: pdf ? `<p><a href="${esc(pdf)}" target="_blank" rel="noopener noreferrer">Open the official mark scheme (PDF) ↗</a></p>` : '<p>Use the official Cambridge mark scheme for this paper.</p>' });
    }
    const entries = Object.entries(q.mark_scheme || {}), parts = entries.map(([k, v]) => { const m = /^(.*)_max_(\d+)$/.exec(k); return m && Array.isArray(v) ? { title: PART[m[1]] || m[1].replace(/_/g, ' '), max: +m[2], points: v.map(esc) } : null; });
    const split = parts.length && parts.every(Boolean) && parts.reduce((n, p) => n + p.max, 0) === q.mark_value;
    return window.SelfMark.html('biz:' + id, {
      max: q.mark_value, save: done, model: modelHtml(q.model_answer, q.mark_value),
      ...(split ? { groups: parts } : { scheme: entries.map(([k, v]) => `<p><b>${esc(schemeName(k))}</b><br>${[].concat(v).map(esc).join('<br>')}</p>`).join('') }),
    });
  }
  function payload(sc, q, paper, answer) {
    const keys = q.qwen_marking_keys || {}, stem = paper === 2 ? p2Context(sc) : sc.scenario_stem;
    return { questionId: qid(sc, q), scenarioId: sc.scenario_id, part: q.part || q.number, unit: sc.unit, paper, markValue: q.mark_value, mark_value: q.mark_value, questionText: questionText(q), question_text: questionText(q), caseStem: stem, caseMainStem: stem, scenario_stem: stem, case_stem: stem, answer, markScheme: q.mark_scheme || {}, mark_scheme: q.mark_scheme || {}, validAppWords: keys.valid_app_words || [], qwen_marking_keys: keys, modelAnswer: q.model_answer || '', model_answer: q.model_answer || '', indicativeKnowledgePoints: ((q.mark_scheme || {}).points_max_2 || (q.mark_scheme || {}).identification_max_4 || (q.mark_scheme || {}).identification_max_2 || (q.mark_scheme || {}).knowledge_max_2 || []) };
  }
  // wire the questions inside root; find(id) returns [scenario, question, paper]
  function wire(root, find, onMarked) {
    ensureTicker();
    root._bpFind = find; /* relayout uses the same question lookup for new AO chips */
    if (root._bpAoObserver) { try { root._bpAoObserver.disconnect(); } catch (e) { } }
    root._bpAoObserver = observeAos(root, find);
    Array.prototype.forEach.call(root.querySelectorAll('[data-wq]'), card => { paintDraftHint(card); wireAos(card, find); provenanceOf(card.querySelector('textarea')); });
    /* text already in a box when it is first focused (saved draft, history) is not "pasted now" */
    root.addEventListener('focusin', e => { if (e.target && e.target.tagName === 'TEXTAREA') provenanceOf(e.target); });
    const markPaste = e => { const ta = e.target && e.target.tagName === 'TEXTAREA' ? e.target : null; if (!ta) return; const rec = provenanceOf(ta); rec.pendingPaste = true; try { const d = e.clipboardData || e.dataTransfer; rec.pendingPasteLen = d ? String(d.getData('text') || '').replace(/\r\n/g, '\n').length : 0; } catch (er) { rec.pendingPasteLen = 0; } };
    root.addEventListener('paste', markPaste);
    root.addEventListener('drop', markPaste);
    if (window.BizExaminerPanel && typeof window.BizExaminerPanel.mount === 'function') {
      if (epStop) { try { epStop(); } catch (e) { } }
      epStop = window.BizExaminerPanel.mount(root, { find });
    }
    root.addEventListener('input', e => {
      const ta = e.target && e.target.tagName === 'TEXTAREA' ? e.target : null;
      const card = ta && ta.closest && ta.closest('[data-wq]');
      if (card && root.contains(card)) {
        startOnlyTimer(card);
        recordInput(provenanceOf(ta), { inputType: e.inputType, len: String(ta.value || '').length, t: Date.now() });
        queueDraft(card, ta.value);
      }
    });
    root.addEventListener('click', async e => {
      const lb = e.target.closest && e.target.closest('[data-bp-layout-set]');
      if (lb) { setLayout(lb.dataset.bpLayoutSet); relayout(root, lb.closest('.bp-layout')); return; }
      const ct = e.target.closest && e.target.closest('[data-bp-case-toggle]');
      if (ct) {
        const aside = ct.closest('.bp-case');
        if (aside) { const open = !aside.classList.contains('is-open'); aside.classList.toggle('is-open', open); ct.setAttribute('aria-expanded', open ? 'true' : 'false'); ct.textContent = open ? 'Hide case' : 'Show case'; }
        return;
      }
      const card = e.target.closest && e.target.closest('[data-wq]'); if (!card || !root.contains(card)) return;
      if (e.target.closest('[data-bp-clear-draft]')) { clearDraft(card); return; }
      if (e.target.closest('[data-bp-hist-toggle]')) {
        const body = card.querySelector('[data-bp-hist-body]'), btn = e.target.closest('[data-bp-hist-toggle]');
        if (body) {
          body.hidden = !body.hidden;
          btn.setAttribute('aria-expanded', body.hidden ? 'false' : 'true');
          btn.textContent = body.hidden ? 'Show history' : 'Hide history';
          if (!body.hidden) paintHist(card, find);
        }
        return;
      }
      if (e.target.closest('[data-bp-hist-self]')) { openOverride(card, find); return; }
      if (e.target.closest('[data-bp-result-self]')) { openOverride(card, find, card.querySelector('[data-bp-result-ov]')); return; }
      const tt = e.target.closest('[data-bp-timer-toggle]');
      if (tt) { const t = timerOf(card); if (t) { t.dataset.bpRunning = t.dataset.bpRunning === '1' ? '0' : '1'; paintClock(t); } return; }
      if (e.target.closest('[data-bp-timer-reset]')) { const t = timerOf(card); if (t) { t.dataset.bpElapsed = '0'; t.dataset.bpRunning = '1'; paintClock(t); } return; }
      if (e.target.closest('[data-wq-scheme]')) { const s = card.querySelector('.wq-scheme'); s.hidden = !s.hidden; return; }
      /* Photo answer: open the camera/OCR dialog for this answer box (lazy load). */
      if (e.target.closest('[data-photo-answer]')) {
        const ta = card.querySelector('textarea');
        if (!ta) return;
        if (window.BizPhotoAnswer) {
          window.BizPhotoAnswer.open(ta, { replace: () => {
            card.querySelector('.wq-result').replaceChildren();
            card.querySelector('.wq-status').textContent = 'Transcript confirmed. Ready for local marking.';
          } });
        } else {
          const s = document.createElement('script');
          s.src = 'site/biz-photo-answer.js?v=biz-1';
          s.onload = () => window.BizPhotoAnswer.open(ta, { replace: () => {
            card.querySelector('.wq-result').replaceChildren();
            card.querySelector('.wq-status').textContent = 'Transcript confirmed. Ready for local marking.';
          } });
          document.head.appendChild(s);
        }
        return;
      }
      /* F3: mark this answer again with the local model, once it is loaded. */
      if (e.target.closest('[data-wq-remark-local]')) {
        const A = ai();
        if (A && typeof A.setMode === 'function') A.setMode('local');
        const again = card.querySelector('[data-wq-mark]');
        if (again) again.click();
        return;
      }
      if (e.target.closest('[data-wq-self]')) {
        const found = find(card.dataset.wq); if (!found) return; const [sc, sq, sp] = found, id = card.dataset.wq;
        const box = card.querySelector('textarea'), status = card.querySelector('.wq-status'), text = box.value.trim();
        if (card.querySelector('[data-wq-mark]').disabled) return;   // being marked already
        if (!text) { status.textContent = 'Write an answer first.'; box.focus(); return; }
        status.textContent = ''; saveDraftNow(id, box.value); window.SelfMark.start('biz:' + id); card.querySelector('.wq-scheme').hidden = true;
        const clock = timerOf(card); if (clock) { clock.dataset.bpRunning = '0'; paintClock(clock); }
        card.querySelector('.wq-result').innerHTML = `<div class="wr">${selfMarkHtml(id, sq, r => {
          const answer = box.value.trim(), result = { totalScore: r.score, maxMarks: r.max, selfMarked: true };
          const all = saved(); all[id] = { answer, score: r.score, at: Date.now(), day: dayKey() }; store.set('biz.written', all);
          cancelDraft(id); const left = drafts(); delete left[id]; store.set(DRAFTS_KEY, left); paintDraftHint(card);
          const H = window.BizHistory;
          if (H && typeof H.add === 'function') H.add({ id, paper: sp, marks: r.max, answer, result, elapsed: elapsedOf(card), source: 'self', override: { total: r.score, reason: 'Marked with the mark scheme', at: Date.now() } });
          paintHist(card, find);
          if (onMarked) onMarked(id, result, { id, questionId: id, paper: sp, marks: r.max, answer, result, at: Date.now() });
        }, sc && sc.verified)}</div>`;
        return;
      }
      if (!e.target.closest('[data-wq-mark]')) return;
      const hit = find(card.dataset.wq); if (!hit) return; const [sc, q, paper] = hit;
      const ta = card.querySelector('textarea'), btn = card.querySelector('[data-wq-mark]'), st = card.querySelector('.wq-status'), answer = ta.value.trim();
      if (!answer) { st.textContent = 'Write an answer first.'; ta.focus(); return; }
      cancelDraft(card.dataset.wq);
      const all = saved(); all[card.dataset.wq] = { answer, at: Date.now() }; store.set('biz.written', all);
      btn.disabled = true; st.textContent = ai() && ai().isReady() && ai().getMode() !== 'instant' ? 'The AI is marking your answer… this can take a minute.' : 'Marking…';
      const tm = timerOf(card); if (tm) { tm.dataset.bpRunning = '0'; paintClock(tm); }
      try {
        await load(); const pl = payload(sc, q, paper, answer);
        const r = await Promise.resolve(EC.autoMark(pl)); if (!r) throw new Error('The answer could not be marked.');
        card.querySelector('.wq-result').innerHTML = resultHtml(r, q, writingCheck(provenance.get(ta), answer, ta.value)); st.textContent = '';
        const bandSlot = card.querySelector('[data-bm-band-slot]');
        if (bandSlot) bandSlot.innerHTML = mv('bandLadderHtml', q, r);
        paintResultMarks(card);
        if (window.BizExaminerPanel && typeof window.BizExaminerPanel.update === 'function') {
          window.BizExaminerPanel.update(Object.assign({}, r, { questionId: card.dataset.wq }));
        }
        const a2 = saved(); a2[card.dataset.wq] = { answer, score: r.totalScore, at: Date.now(), day: dayKey() }; store.set('biz.written', a2);
        const d2 = drafts(); delete d2[card.dataset.wq]; store.set(DRAFTS_KEY, d2);
        paintDraftHint(card);
        const elapsed = elapsedOf(card);
        const detail = { id: card.dataset.wq, questionId: card.dataset.wq, paper, marks: q.mark_value || r.maxMarks || 0, answer, result: r, elapsed, elapsedSeconds: elapsed, scenarioId: sc.scenario_id, part: q.part || q.number, unit: sc.unit, questionText: questionText(q), markedAt: Date.now(), at: Date.now() };
        notifyMarked(detail);
        /* H2: keep the collapsed panel's count/list in step with the new attempt */
        card._bpLastResult = r; card._bpLastAt = detail.at;
        paintHist(card, find);
        if (onMarked) onMarked(card.dataset.wq, r, detail);
      }
      catch (er) { saveDraftNow(card.dataset.wq, ta.value); paintDraftHint(card); st.textContent = (er && er.message) || 'The answer couldn’t be marked. Try again.'; }
      finally { btn.disabled = false; }
    });
    /* teardown for the optional AO chip listeners (returned unwire functions) */
    return () => {
      if (root._bpAoObserver) { try { root._bpAoObserver.disconnect(); } catch (e) { } root._bpAoObserver = null; }
      unwireAos(root); unwireHist(root);
      if (epStop) { try { epStop(); } catch (e) { } epStop = null; }
      if (window.BizExaminerPanel && typeof window.BizExaminerPanel.unmount === 'function') window.BizExaminerPanel.unmount();
    };
  }
  /* ------------------------------------------------------------------ *
   * Lazy banks for the study site. app.js fetches paper1.json / paper2.json
   * directly; intercept those requests and serve them from the small index
   * plus only the chunk holding the current case. The remaining chunks are
   * loaded for search / unit filtering, and the next chunk is prefetched
   * when the student is within 10 cases of the current chunk's end. Chunks
   * are cached in memory for the tab. The status line is inline beside the
   * case — never a full-screen overlay. No monolithic bank is ever fetched.
   * ------------------------------------------------------------------ */
  const DATA = '../data/';
  const nativeFetch = typeof window.fetch === 'function' ? window.fetch.bind(window) : null;
  const PREFETCH_WITHIN = 10;

  /* One failed request (a 503, a dropped connection, a read error) used to
     poison this lazy bank for the rest of the tab. Retry a short way — two
     retries after a small pause — so a one-off server blip heals itself. */
  const RETRIES = 2, RETRY_MS = 250;
  function getJSON(url) {
    const f = nativeFetch || window.fetch;
    function attempt(left) {
      return Promise.resolve().then(() => f(url, { cache: 'force-cache' })).then(r => {
        if (!r.ok) throw new Error(url + ' ' + r.status);
        return r.json();
      }).catch(err => {
        if (!left) throw err;
        return new Promise(resolve => setTimeout(resolve, RETRY_MS)).then(() => attempt(left - 1));
      });
    }
    return attempt(RETRIES);
  }

  const banks = {
    1: {
      paper: 1, indexFile: 'paper1-index.json', total: 6000,
      raw: n => DATA + 'paper1.sections/paper1-section-' + n + '.json',
      cache: Object.create(null), pending: Object.create(null),
      indexP: null, bankP: null, active: null
    },
    2: {
      paper: 2, indexFile: 'paper2-index.json', total: 3300,
      raw: n => DATA + 'paper2.sections/paper2-section-' + n + '.json',
      cache: Object.create(null), pending: Object.create(null),
      indexP: null, bankP: null, active: null
    }
  };
  function status(paper, text) {
    const id = 'p' + paper + '-inline-status';
    let el = document.getElementById(id);
    if (!el) {
      const anchor = document.getElementById('prCase');
      if (!anchor || !anchor.parentNode) return;
      el = document.createElement('span');
      el.id = id;
      el.setAttribute('role', 'status');
      el.style.cssText = 'display:inline-flex;align-items:center;gap:6px;font-size:11px;color:#78716C;margin:6px 0';
      anchor.parentNode.insertBefore(el, anchor.nextSibling);
    }
    el.textContent = text || '';
    el.hidden = !text;
  }
  function loadChunk(cfg, n) {
    if (cfg.cache[n]) return Promise.resolve(cfg.cache[n]);
    if (cfg.pending[n]) return cfg.pending[n];
    cfg.pending[n] = getJSON(cfg.raw(n)).then(arr => {
      delete cfg.pending[n];
      if (!Array.isArray(arr) || !arr.length) throw new Error('empty chunk ' + n);
      cfg.cache[n] = arr;
      return arr;
    }, e => { delete cfg.pending[n]; throw e; });
    return cfg.pending[n];
  }
  function loadIndex(cfg) {
    if (!cfg.indexP) {
      cfg.indexP = getJSON(DATA + cfg.indexFile).catch(e => { cfg.indexP = null; throw e; });
    }
    return cfg.indexP;
  }

  /* Array-like face used by app.js: it calls ALL.filter(...), reads .length
     and (for Paper 2) .total. Nothing else in app.js needs the full bank. */
  function LazyBank(cfg, index) {
    this.cfg = cfg;
    this.index = index;
    this.sections = Array.isArray(index.sections) ? index.sections : [];
    this.total = index.total || cfg.total;
    this.sectionSize = Number(index.chunkSize || index.sectionSize) || 100;
    this.section = 1;
    this.all = [];
    this.loading = null;
    this.full = false;
    /* left_out: 1-based places in the bank that the site does not offer (Paper 1's check, and the old
       machine-made Paper 2 cases). They stay in the bank so saved answers and bookmarks still open. */
    this.leftOut = new Set(((index && index.left_out) || []).map(Number));
  }
  /* How many cases the bank offers: everything except left_out. */
  LazyBank.prototype.offered = function () {
    return Math.max(0, (Number(this.total) || 0) - this.leftOut.size);
  };
  /* A chunk is only fetched when it holds at least one offered case (the 55 old Paper 2 chunks hold none). */
  LazyBank.prototype.chunkHasOffered = function (n) {
    if (!this.leftOut.size) return true;
    const m = this.meta(n), a = +m.start || 0, b = +m.end || 0;
    for (let g = a; g <= b; g++) if (!this.leftOut.has(g)) return true;
    return false;
  };
  LazyBank.prototype.needed = function () {
    if (!this.neededList) this.neededList = this.sections.filter(sec => this.chunkHasOffered(+sec.n));
    return this.neededList;
  };
  LazyBank.prototype.meta = function (n) {
    for (let i = 0; i < this.sections.length; i++) if (+this.sections[i].n === n) return this.sections[i];
    return { n: n, start: (n - 1) * this.sectionSize + 1, end: n * this.sectionSize };
  };
  /* Real counts, straight from the index (never a hard-coded headline).
     Paper 1 stores unit_positions[unit] = the 1-based global case numbers of
     every case in that syllabus section, so its true size is that list's
     length; Paper 2 is one flat bank. */
  LazyBank.prototype.unitCount = function (unit) {
    if (this.cfg.paper !== 1) return Number(this.total) || 0;
    const pos = this.index && this.index.unit_positions && this.index.unit_positions[String(unit)];
    return Array.isArray(pos) ? pos.length : 0;
  };
  LazyBank.prototype.caseCount = function (unit) {
    if (this.cfg.paper !== 1) return Number(this.total) || 0;
    return this.unitCount(unit) || Number(this.total) || 0;
  };
  /* Unit-local index (0-based) -> 1-based global case number. */
  LazyBank.prototype.globalCase = function (unit, i) {
    if (this.cfg.paper !== 1) return i + 1;
    const pos = this.index && this.index.unit_positions && this.index.unit_positions[String(unit)];
    if (Array.isArray(pos) && pos[i] != null) return +pos[i];
    return i + 1;
  };
  /* The bank check (tools/check-paper1.mjs) lists Paper 1 cases with a real defect in the index's left_out. They stay in
     the bank, so a saved answer or bookmark still opens them, but the sections, Random and search step over them.
     kept(unit): the unit-local indexes that are offered, in order. */
  LazyBank.prototype.kept = function (unit) {
    const memo = this.keptBy || (this.keptBy = {});
    if (memo[unit]) return memo[unit];
    const out = this.leftOut || (this.leftOut = new Set((this.index && this.index.left_out) || [])), a = [];
    for (let i = 0, n = this.caseCount(unit); i < n; i++) if (!out.has(this.globalCase(unit, i))) a.push(i);
    return (memo[unit] = a);
  };
  /* A case's id gives its place in the bank: P1_U3_SET_12 is (12 - 1) * 6 + 3; P1_SET_2001 and P2_SET_12 are 2001 and 12. */
  const placeOf = id => { const m = /^P[12]_(?:U(\d)_)?SET_(\d+)$/.exec(String(id || '')); return m ? (m[1] ? (+m[2] - 1) * 6 + +m[1] : +m[2]) : 0; };
  LazyBank.prototype.caseById = function (id) {
    const g = placeOf(id);
    return g ? this.caseAtGlobal(g).then(sc => sc && sc.scenario_id === id ? sc : null) : Promise.resolve(null);
  };
  /* Fetch exactly the chunk that holds one global case, then that case. */
  LazyBank.prototype.caseAtGlobal = function (g) {
    const self = this, cfg = this.cfg, total = Number(this.total) || 0;
    let n = 1;
    for (let i = 0; i < this.sections.length; i++) { if (g >= +this.sections[i].start && g <= +this.sections[i].end) { n = +this.sections[i].n; break; } }
    const size = this.sectionSize || 100;
    const offset = Math.max(0, g - (this.meta(n).start != null ? +this.meta(n).start : (n - 1) * size + 1));
    return loadChunk(cfg, n).then(arr => arr[offset] || arr[0] || null).catch(() => null);
  };
  LazyBank.prototype.caseAt = function (unit, i) {
    const n = this.caseCount(unit);
    const at = Math.max(0, Math.min(n - 1, i | 0));
    return this.caseAtGlobal(this.globalCase(unit, at));
  };
  /* Load only the chunks that hold the selected unit's cases (Paper 1), so a
     section really contains all of its cases instead of the handful that sit
     in chunk 1. */
  LazyBank.prototype.loadUnit = function (unit) {
    const cfg = this.cfg;
    if (cfg.paper !== 1) return this.loadAll();
    const pos = this.index && this.index.unit_positions && this.index.unit_positions[String(unit)];
    if (!Array.isArray(pos) || !pos.length) return this.loadAll();
    const size = this.sectionSize || 100, need = new Set();
    pos.forEach(g => need.add(Math.max(1, Math.ceil(g / size))));
    const missing = [...need].filter(n => !cfg.cache[n]);
    if (!missing.length) { this.rebuild(); return Promise.resolve(this); }
    if (this.loading) return this.loading;
    this.loading = Promise.all(missing.map(n => loadChunk(cfg, n).catch(() => null))).then(() => {
      this.loading = null; this.rebuild(); return this;
    });
    return this.loading;
  };
  LazyBank.prototype.rebuild = function () {
    const cfg = this.cfg, out = [];
    this.sections.forEach(sec => { const arr = cfg.cache[sec.n]; if (arr && this.chunkHasOffered(+sec.n)) out.push.apply(out, arr); });
    this.all = out;
    const need = this.needed();
    this.full = need.length > 0 && need.every(sec => !!cfg.cache[sec.n]);
  };
  LazyBank.prototype.filter = function (fn) {
    this.prefetch(); this.kept('1');
    const out = this.leftOut || new Set();
    return Array.prototype.filter.call(this.all, sc => !out.has(placeOf(sc.scenario_id)) && fn(sc));
  };
  LazyBank.prototype.forEach = function (fn) { return Array.prototype.forEach.call(this.all, fn); };
  LazyBank.prototype.map = function (fn) { return Array.prototype.map.call(this.all, fn); };
  LazyBank.prototype.find = function (fn) { return Array.prototype.find.call(this.all, fn); };
  Object.defineProperty(LazyBank.prototype, 'length', { get() { return this.all.length; } });
  LazyBank.prototype.loadAll = function () {
    if (this.loading) return this.loading;
    if (this.full) return Promise.resolve(this);
    const cfg = this.cfg, missing = this.needed().map(sec => sec.n).filter(n => !cfg.cache[n]);
    if (!missing.length) { this.rebuild(); return Promise.resolve(this); }
    status(cfg.paper, 'Searching all ' + this.offered().toLocaleString('en-GB') + ' case studies…');
    this.loading = Promise.all(missing.map(n => loadChunk(cfg, n))).then(() => {
      this.loading = null; this.rebuild(); status(cfg.paper, ''); return this;
    }, () => {
      this.loading = null; this.rebuild(); status(cfg.paper, 'Some chunks could not be loaded.'); return this;
    });
    return this.loading;
  };
  /* The site keeps a unit-local position for Paper 1; unit_positions in the
     index maps it to the 1-based global set number. Paper 2 stores a global
     0-based index already. Silent, cached, and guarded against duplicates. */
  LazyBank.prototype.prefetch = function () {
    if (this.full || this.loading) return;
    let at = 0, unit = '1';
    try {
      const P = store.get('biz.pr', {}) || {};
      unit = String(P.unit || '1');
      const key = this.cfg.paper === 1 ? 'p1-' + unit : 'p2';
      at = +((P.at || {})[key] || 0) || 0;
    } catch (e) { }
    let globalCase = at + 1;
    if (this.cfg.paper === 1) {
      const positions = this.index.unit_positions && this.index.unit_positions[unit];
      if (positions && positions[at] != null) globalCase = positions[at];
    }
    const meta = this.meta(this.section), end = +meta.end || this.section * this.sectionSize;
    if (globalCase < end - PREFETCH_WITHIN || globalCase > end) return;
    const next = this.section + 1, cfg = this.cfg;
    if (next > this.sections.length || cfg.cache[next] || cfg.pending[next]) return;
    loadChunk(cfg, next).catch(() => { });
  };

  function savedUnit() {
    try { return String((store.get('biz.pr', {}) || {}).unit || '1'); } catch (e) { return '1'; }
  }
  function globalPosition(cfg, index, unit, at) {
    let globalCase = at + 1;
    if (cfg.paper === 1) {
      const positions = index.unit_positions && index.unit_positions[unit];
      if (positions && positions[at] != null) globalCase = positions[at];
    }
    return globalCase;
  }
  function initialSection(cfg, index, at) {
    let g = globalPosition(cfg, index, savedUnit(), at);
    /* Paper 2: the old machine-made cases are left out (left_out), so a fresh visitor (or an old saved place)
       starts on the first case the site offers instead of downloading a chunk that is never shown. */
    if (cfg.paper === 2) {
      const out = new Set(((index && index.left_out) || []).map(Number));
      if (out.has(g)) {
        const total = Number(index && index.total) || 0;
        for (let k = 1; k <= total; k++) if (!out.has(k)) { g = k; break; }
      }
    }
    for (let i = 0; i < index.sections.length; i++) {
      const sec = index.sections[i];
      if (g >= +sec.start && g <= +sec.end) return +sec.n;
    }
    return 1;
  }
  function lazyBank(paper) {
    const cfg = banks[paper];
    if (cfg.bankP) return cfg.bankP;
    cfg.bankP = loadIndex(cfg).then(idx => {
      const bank = new LazyBank(cfg, idx);
      cfg.active = bank;
      let q = '', at = 0;
      try {
        const P = store.get('biz.pr', {}) || {};
        q = String(P.q || '');
        at = +((P.at || {})[paper === 1 ? 'p1-' + savedUnit() : 'p2'] || 0) || 0;
      } catch (e) { }
      bank.section = initialSection(cfg, idx, at);
      const first = loadChunk(cfg, bank.section);
      /* A text search needs every chunk. Browsing by number does not: caseAt()
         fetches just the chunk that holds the case on screen (about 100 KB), so
         opening a section no longer downloads all ~60 chunks (27 MB) that its
         cases are spread across. */
      const needAll = !!q.trim();
      const after = needAll ? first.then(() => bank.loadAll()) : first;
      return after.then(() => {
        bank.rebuild();
        /* app.js only reads .ok and .json() from the fetch response. */
        return { ok: true, status: 200, json: () => Promise.resolve(bank) };
      });
    }).catch(() => {
      cfg.bankP = null;
      /* No monolithic fallback: tell app.js to show its retryable error. */
      status(paper, 'The case data could not be loaded. Try again.');
      return { ok: false, status: 503, json: () => Promise.reject(new Error('case data unavailable')) };
    });
    return cfg.bankP;
  }
  function p2LazyBank() { return lazyBank(2); }
  function p1LazyBank() { return lazyBank(1); }
  function activeBank() {
    let preferred = 1;
    try { if (/#practice\/p2(?:\?|$)/.test(String(location.hash || ''))) preferred = 2; } catch (e) { }
    return banks[preferred].active || banks[preferred === 1 ? 2 : 1].active;
  }
  function redraw() {
    const input = document.getElementById('prFind');
    if (!input) return;
    const ev = (typeof Event === 'function') ? new Event('input', { bubbles: true }) : document.createEvent('Event');
    if (typeof Event !== 'function') ev.initEvent('input', true, false);
    ev.__p2redo = true; /* app.js uses this to preserve the current position */
    input.dispatchEvent(ev);
  }
  if (nativeFetch) {
    window.fetch = function (input, init) {
      const url = typeof input === 'string' ? input : (input && input.url) || '';
      if (/(?:^|\/)data\/paper1\.json(?:\?|$)/.test(url)) return lazyBank(1);
      if (/(?:^|\/)data\/paper2\.json(?:\?|$)/.test(url)) return lazyBank(2);
      return nativeFetch(input, init);
    };
    /* Search / unit selection / navigation: load more chunks on demand, then
       let app.js redraw. No full-screen loader is used. Wait until the query
       has at least two characters and the typing has paused, so the first
       keystroke never starts fetching the whole bank; the results already
       loaded still show while the rest arrives. */
    let findTimer = 0;
    document.addEventListener('input', e => {
      if (!e.target || e.target.id !== 'prFind' || e.__p2redo) return;
      const value = String(e.target.value || '').trim();
      if (value.length < 2) return;
      const bank = activeBank();
      if (!bank || bank.full || bank.loading) return;
      clearTimeout(findTimer);
      findTimer = setTimeout(() => {
        findTimer = 0;
        const b = activeBank();
        if (!b || b.full || b.loading) return;
        if (String(e.target.value || '').trim().length < 2) return;
        b.loadAll().then(() => { status(b.cfg.paper, ''); redraw(); });
        redraw();
      }, 250);
    }, true);
    document.addEventListener('click', e => {
      if (!e.target || !e.target.closest) return;
      const unit = e.target.closest('#prUnit button');
      const nav = e.target.closest('.case-nav [data-nav]');
      const bank = activeBank();
      if (!bank || bank.loading) return;
      if (unit) return; /* app.js fetches the one chunk it needs through caseAt() */
      if (nav) {
        setTimeout(() => { if (bank && !bank.full) bank.prefetch(); }, 0);
      }
    }, true);
  }

  window.BizPractice = {
    modelHtml,
    panelHtml, mountPanel, offerAI, setHtml, questionHtml, caseHtml, wire, qid, load, loadPaper1: p1LazyBank, loadPaper2: p2LazyBank,
    payload, resultHtml,
    /* how the answer arrived (paste / typing speed) -> the AI-tool notice; it never changes a mark */
    writingCheck, recordInput, newProvenance, aiStyleScore, aiNoteText: AI_NOTE,
    /* new optional hooks for the history / marking-view modules */
    getLayout, setLayout, relayout,
    historyHtml, paintHistory: paintHist, openSelfAssessment: openOverride,
    layoutKey: LAYOUT_KEY, draftKey: DRAFTS_KEY,
    drafts, saveDraft: saveDraftNow, clearDraft: id => clearDraft(null, id),
    timers: { seconds: elapsedOf, reset: resetTimers },
    notifyMarked
  };
})();
