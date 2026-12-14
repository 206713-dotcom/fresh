/* EcBiz Business: local attempt history and self-assessment overrides for written practice.
   Dependency-free, no build, no network. Owns exactly one storage key, "biz.history"
   (raw JSON, array, oldest first, capped at 500). "biz.written" is read for the latest
   saved answer/score and is never written, migrated or deleted.
   window.BizHistory = { history, add, forQuestion, clear, render, renderOverride, wireOverride, ... } */
(function () {
  'use strict';

  const KEY = 'biz.history';            /* the only key this module writes */
  const WRITTEN = 'biz.written';        /* read-only, back-compat */
  const CAP = 500;
  const OVERRIDE_REASONS = ['Valid Alternative', 'Benefit of Doubt', 'Case Context Present', 'Clear Cause & Effect'];
  const AO_NAMES = { ao1: 'Knowledge', ao2: 'Application', ao3: 'Analysis', ao4: 'Evaluation' };

  /* ---------- small helpers (empty-safe) ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const str = v => String(v == null ? '' : v);
  const num = (v, d) => { const n = Number(v); return isFinite(n) ? n : (d || 0); };
  const isNum = v => v != null && v !== '' && isFinite(Number(v));
  const pick = (o, keys, d) => {
    if (!o || typeof o !== 'object') return d;
    for (let i = 0; i < keys.length; i++) if (o[keys[i]] != null) return o[keys[i]];
    return d;
  };
  const atTime = v => {
    if (isNum(v)) return Number(v);
    const t = Date.parse(str(v));
    return isFinite(t) ? t : Date.now();
  };
  const para = s => str(s).split(/\n\s*\n|\n/).filter(x => x.trim()).map(p => `<p>${esc(p)}</p>`).join('');
  const pad2 = n => (n < 10 ? '0' : '') + n;
  const clock = s => { s = Math.max(0, Math.floor(num(s, 0))); return pad2(Math.floor(s / 60)) + ':' + pad2(s % 60); };
  const dateLabel = ts => {
    if (!ts) return '';
    const d = new Date(isNum(ts) ? Number(ts) : ts);
    return isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };
  const arrStr = v => Array.isArray(v) ? v.map(str).filter(Boolean) : (v == null ? [] : [str(v)].filter(Boolean));
  const each = (list, fn) => {
    if (list && typeof list.forEach === 'function') list.forEach(fn);
    else if (list && list.length) for (let i = 0; i < list.length; i++) fn(list[i], i);
  };

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  };

  /* Tell chrome.js to refresh its review badge after any recorded attempt/override.
     events.js is a separate optional helper; stay a no-op if it is not loaded. */
  function notifyHistoryChanged() {
    try { if (window.BizEvents && typeof window.BizEvents.historyChanged === 'function') window.BizEvents.historyChanged(); } catch (e) { }
  }

  /* ---------- entry shape ----------
     { id, paper, marks, answer, total, ao, feedback, strengths, improvements,
       level, model, elapsed, at, source, override: null | { total, reason, note, at } }
     `total` is always the ORIGINAL examiner mark. An override is stored beside it. */
  function normaliseAO(ao) {
    const out = {};
    if (!ao || typeof ao !== 'object') return out;
    Object.keys(AO_NAMES).forEach(k => {
      const v = ao[k];
      if (!v || typeof v !== 'object' || !isNum(pick(v, ['score', 'max'], null))) return;
      out[k] = { score: num(pick(v, ['score'], 0), 0), max: num(pick(v, ['max'], 0), 0), feedback: str(pick(v, ['feedback'], '')) };
    });
    return out;
  }
  function normaliseEntry(x) {
    x = (x && typeof x === 'object' && !Array.isArray(x)) ? x : {};
    const r = (x.result && typeof x.result === 'object') ? x.result : {};
    const o = (x.override && typeof x.override === 'object') ? x.override : null;
    const ov = (o && isNum(pick(o, ['total', 'score'], null)))
      ? { total: num(pick(o, ['total', 'score'], 0), 0), reason: str(pick(o, ['reason', 'preset'], '')), note: str(pick(o, ['note'], '')), at: atTime(pick(o, ['at'], Date.now())) }
      : null;
    const paper = pick(x, ['paper'], null);
    return {
      id: str(pick(x, ['id', 'questionId', 'qid'], pick(r, ['questionId', 'id'], ''))),
      paper: paper == null ? null : num(paper, 0),
      marks: num(pick(x, ['marks', 'mark_value'], pick(r, ['maxMarks', 'mark_value'], 0)), 0),
      answer: str(pick(x, ['answer'], pick(r, ['answer', 'answerText'], ''))),
      total: num(pick(x, ['total', 'score'], pick(r, ['totalScore', 'score'], 0)), 0),
      ao: normaliseAO(pick(x, ['ao', 'aoBreakdown'], r.aoBreakdown)),
      feedback: str(pick(x, ['feedback'], pick(r, ['examinerNotes', 'feedback'], ''))),
      strengths: arrStr(pick(x, ['strengths'], r.strengths)),
      improvements: arrStr(pick(x, ['improvements'], r.improvements)),
      level: str(pick(x, ['level'], r.level)),
      model: str(pick(x, ['model'], pick(r, ['modelAnswerSnippet', 'modelAnswer'], ''))),
      elapsed: num(pick(x, ['elapsed', 'timeSpentSeconds', 'timerSeconds'], 0), 0),
      at: atTime(pick(x, ['at', 'timestamp'], Date.now())),
      source: str(pick(x, ['source'], 'ai')),
      override: ov
    };
  }

  /* ---------- storage API ---------- */
  function history() {
    const v = store.get(KEY, []);
    if (!Array.isArray(v)) return [];
    return v.filter(x => x && typeof x === 'object' && !Array.isArray(x)).slice(-CAP).map(normaliseEntry);
  }
  function add(entry, result) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return null;
    if (result && typeof result === 'object' && entry.result == null) entry = Object.assign({}, entry, { result: result });
    const e = normaliseEntry(entry);
    const all = history();
    all.push(e);
    if (all.length > CAP) all.splice(0, all.length - CAP);
    store.set(KEY, all);
    notifyHistoryChanged();
    return e;
  }
  function forQuestion(id) {
    const key = str(id);
    return history().filter(e => str(e.id) === key);
  }
  function clear() { store.set(KEY, []); }              /* never touches biz.written */
  function writtenFor(id) {
    const w = store.get(WRITTEN, {});
    return (w && typeof w === 'object' && !Array.isArray(w)) ? w[str(id)] : null;
  }

  /* ---------- history viewer ---------- */
  function feedbackText(e) { return str(e.feedback).replace(/^\[[^\]]*\]\s*/, '').trim(); }
  function overrideLine(e) {
    const o = e && e.override;
    if (!o || !isNum(o.total)) return '';
    const max = num(e.marks, 0);
    if (e.source === 'self') return `You marked this ${num(o.total, 0)}/${max}`;   // Mark it myself: there was no AI mark
    return `AI ${num(e.total, 0)}/${max} → you ${num(o.total, 0)}/${max}` + (o.reason ? ` (${o.reason})` : '');
  }
  function listHtml(title, arr) {
    const a = arrStr(arr).filter(Boolean);
    return a.length ? `<div class="wr-sec"><h5>${esc(title)}</h5><ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
  }
  function aoHtml(ao) {
    const keys = Object.keys(AO_NAMES).filter(k => ao[k] && num(ao[k].max, 0) > 0);
    if (!keys.length) return '';
    return `<div class="wr-sec wr-ao"><h5>Assessment objectives</h5>${keys.map(k => {
      const a = ao[k], pct = Math.round(num(a.score, 0) / num(a.max, 1) * 100);
      return `<div><span>${AO_NAMES[k]}</span><span class="meter"><i style="--v:${pct}%"></i></span><b>${num(a.score, 0)}/${num(a.max, 0)}</b>${a.feedback ? `<small>${esc(a.feedback)}</small>` : ''}</div>`;
    }).join('')}</div>`;
  }
  function attemptHtml(e, i) {
    e = normaliseEntry(e);
    const max = num(e.marks, 0), ai = num(e.total, 0);
    const eff = e.override ? num(e.override.total, ai) : ai;
    const ovLine = overrideLine(e), fb = feedbackText(e);
    const badge = e.override ? '<span class="chip is-on">Self-assessment</span>' : '<span class="chip">AI mark</span>';
    const tm = clock(e.elapsed);
    return `<details class="hist-att wr-sec"><summary><b class="hist-score">${eff}/${max}</b>${badge}<span class="hist-date">${esc(dateLabel(e.at) || '—')}</span>${tm !== '0:00' ? `<span class="hist-time">${tm}</span>` : ''}</summary>
      <div class="hist-body">${ovLine ? `<p class="hist-ovline"><b>${esc(ovLine)}</b>${e.override.note ? ` — ${esc(e.override.note)}` : ''}</p>` : ''}
        <div class="wr-sec"><h5>Your answer</h5><div class="hist-ans">${para(e.answer || 'No answer text recorded.')}</div></div>
        ${(fb || Object.keys(e.ao).length || e.strengths.length || e.improvements.length)
          ? `<div class="wr-sec hist-fb"><h5>Examiner feedback</h5>${fb ? `<p>${esc(fb)}</p>` : ''}${aoHtml(e.ao)}${listHtml('What worked', e.strengths)}${listHtml('How to reach full marks', e.improvements)}</div>` : ''}
        <details class="wr-model"><summary>Model answer</summary><p>${e.model ? esc(e.model) : 'See the mark scheme on the question card.'}</p></details>
      </div></details>`;
  }
  function trendHtml(list) {
    if (!list.length) return '';
    const max = num(list[0].marks, 0);
    const eff = e => e.override ? num(e.override.total, num(e.total, 0)) : num(e.total, 0);
    const first = eff(list[0]), last = eff(list[list.length - 1]);
    return `<span class="chip is-on hist-trend">${first}/${max}${list.length > 1 ? ` → ${last}/${max}` : ''}</span>`;
  }
  function groupHtml(id, list) {
    const written = writtenFor(id);
    return `<div class="hist-q panel" data-hist-q="${esc(id)}"><div class="hist-q-top"><p class="kicker">Past attempts</p><span class="chip">${list[0].paper ? `Paper ${esc(list[0].paper)} · ` : ''}${esc(id || 'Question')}</span>${trendHtml(list)}<span class="hist-n">${list.length} ${list.length === 1 ? 'attempt' : 'attempts'}</span></div>
      ${written && written.score != null ? `<p class="hist-written">Saved mark on this device: <b>${esc(written.score)}/${esc(num(list[0].marks, 0))}</b></p>` : ''}
      <div class="hist-list">${list.map(attemptHtml).join('')}</div></div>`;
  }
  function legacyHtml(id, w) {
    return `<div class="hist-q panel" data-hist-q="${esc(id)}"><div class="hist-q-top"><p class="kicker">Past attempts</p><span class="chip">${esc(id)}</span><span class="chip">Saved answer</span></div>
      ${w.score != null ? `<p class="hist-written">Saved mark on this device: <b>${esc(w.score)}</b></p>` : ''}
      <details class="wr-sec"><summary>View saved answer</summary><div class="hist-ans">${para(w.answer || 'No saved answer text.')}</div></details>
      <p class="def-wait">Saved before attempt history was available on this device.</p></div>`;
  }
  function resolveFilter(root, idOrFilter) {
    if (typeof idOrFilter === 'function') return idOrFilter;
    if (typeof idOrFilter === 'string' && idOrFilter) return idOrFilter;
    if (idOrFilter && typeof idOrFilter === 'object' && idOrFilter.id != null) return str(idOrFilter.id);
    let el = root;
    if (typeof root === 'string') { try { el = document.querySelector(root); } catch (e) { el = null; } }
    if (el && el.getAttribute) {
      const id = el.getAttribute('data-qid') || el.getAttribute('data-wq') || el.getAttribute('data-hist-q');
      if (id) return id;
    }
    return null;
  }
  /* render(root, idOrFilter) -> HTML string.
     root: optional element/selector, used only to read data-qid / data-wq when idOrFilter is omitted.
     idOrFilter: optional question id (string) or predicate fn(entry) -> bool; omit to show all attempts. */
  function render(root, idOrFilter) {
    const f = resolveFilter(root, idOrFilter);
    const all = history();
    const list = f ? (typeof f === 'function' ? all.filter(f) : all.filter(e => str(e.id) === f)) : all;
    const groups = [], byId = Object.create(null);
    list.forEach(e => {
      const id = str(e.id);
      if (!byId[id]) { byId[id] = []; groups.push([id, byId[id]]); }
      byId[id].push(e);
    });
    let body = groups.map(g => groupHtml(g[0], g[1])).join('');
    if (!groups.length && typeof f === 'string' && f) {
      const w = writtenFor(f);
      if (w) body = legacyHtml(f, w);
    }
    const head = '<header class="hist-head"><p class="kicker">Past attempts</p><h3>Your answer history</h3><p>Every marked attempt in order, with the original examiner mark and any self-assessment kept separately.</p></header>';
    return `<section class="hist panel" data-hist>${head}${body || '<p class="def-wait">No attempts recorded yet. Mark an answer and it will appear here.</p>'}</section>`;
  }

  /* ---------- F7 self-assessment / override ---------- */
  const pending = Object.create(null);
  let seq = 0;
  function ovDoneHtml(e) {
    return `<p class="kicker">Self-assessment saved</p><p><b>${esc(overrideLine(e))}</b></p>` +
      (e.override && e.override.note ? `<p>${esc(e.override.note)}</p>` : '') +
      '<small>Recorded in Past attempts as a separate entry. The original AI mark is unchanged.</small>';
  }
  /* renderOverride(q, result, elapsed, meta) -> HTML string.
     q: question object (mark_value / id / paper / answer). result: the EC.autoMark result.
     elapsed: timer seconds. meta (optional): { id, paper, marks, answer } overrides the above.
     Call wireOverride(root, opts) on the element after inserting this HTML. */
  function renderOverride(q, result, elapsed, meta) {
    q = (q && typeof q === 'object') ? q : {};
    result = (result && typeof result === 'object') ? result : {};
    meta = (meta && typeof meta === 'object') ? meta : {};
    const max = Math.max(0, Math.floor(num(pick(q, ['mark_value', 'marks'], pick(meta, ['marks'], pick(result, ['maxMarks'], 0))), 0)));
    const ai = Math.max(0, Math.floor(num(pick(result, ['totalScore', 'score'], 0), 0)));
    const base = normaliseEntry({
      id: pick(meta, ['id', 'questionId', 'qid'], pick(q, ['id', 'questionId', 'qid'], result.questionId)),
      paper: pick(meta, ['paper'], q.paper),
      marks: max, answer: pick(meta, ['answer'], pick(q, ['answer'], result.answer)),
      result: result, total: ai, elapsed: elapsed, at: Date.now(), source: 'ai'
    });
    const key = 'bh' + (++seq);
    pending[key] = base;
    let marks = '';
    for (let i = 0; i <= max; i++) marks += `<button type="button" class="chip${i === ai ? ' is-on' : ''}" data-bh-mark="${i}" aria-pressed="${i === ai}">${i}</button>`;
    let reasons = '';
    OVERRIDE_REASONS.forEach(r => { reasons += `<button type="button" class="chip ov-reason" data-bh-reason="${esc(r)}" aria-pressed="false">${esc(r)}</button>`; });
    return `<section class="hist-ov panel" data-bh-ov data-bh-key="${esc(key)}"><p class="kicker">Self-assessment</p><h3>Adjust your mark</h3><p>The examiner marked this <b>${ai}/${max}</b>. If it missed valid work, choose the mark you believe it deserves and pick a preset reason. Your choice is recorded separately — the AI mark is kept.</p>
      <p class="ov-pick">Examiner mark: <b>${ai}/${max}</b> · Your mark (self-assessed): <b data-bh-sel>${ai}/${max}</b></p><div class="ov-marks" role="group" aria-label="Your mark (self-assessed)">${marks}</div>
      <p class="ov-pick">Reason for self-assessment (required):</p><div class="ov-reasons" role="group" aria-label="Reason for self-assessment">${reasons}</div>
      <p class="ov-pick">Optional note:<input type="text" data-bh-note placeholder="e.g. AI missed my application to the case figures" aria-label="Optional self-assessment note"></p>
      <p class="ov-hint" data-bh-hint hidden>Pick a preset reason before saving.</p>
      <div class="hist-actions"><button type="button" class="btn small" data-bh-save disabled>Save self-assessment</button><button type="button" class="chip" data-bh-cancel>Keep AI mark</button></div>
      <div class="hist-ovdone wr-sec" data-bh-ovdone hidden></div></section>`;
  }
  /* wireOverride(root, opts) -> cleanup function. opts: { onSaved(entry, mark), onCancel() }.
     The reason is mandatory; the save button stays disabled until one is chosen. On save a NEW
     history entry is appended carrying override: { total, reason, note, at }; the original stays. */
  function wireOverride(root, opts) {
    opts = (opts && typeof opts === 'object') ? opts : {};
    const el = (typeof root === 'string') ? document.querySelector(root) : root;
    if (!el || !el.addEventListener || !el.getAttribute) return function () { };
    const key = el.getAttribute('data-bh-key');
    const base = pending[key];
    if (!base) return function () { };
    let mark = num(base.total, 0), reason = '', done = false;
    const sel = el.querySelector('[data-bh-sel]');
    const save = el.querySelector('[data-bh-save]');
    const hint = el.querySelector('[data-bh-hint]');
    const note = el.querySelector('[data-bh-note]');
    const doneBox = el.querySelector('[data-bh-ovdone]');
    const markBtns = el.querySelectorAll('[data-bh-mark]');
    const reasonBtns = el.querySelectorAll('[data-bh-reason]');
    function onClick(e) {
      if (done || !e || !e.target || !e.target.closest) return;
      const t = e.target.closest('button');
      if (!t || !el.contains(t)) return;
      const m = t.getAttribute('data-bh-mark');
      if (m != null) {
        mark = num(m, 0);
        each(markBtns, b => { const on = b === t; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
        if (sel) sel.textContent = mark + '/' + num(base.marks, 0);
        return;
      }
      const r = t.getAttribute('data-bh-reason');
      if (r != null) {
        reason = r;
        each(reasonBtns, b => { const on = b === t; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
        if (save) save.disabled = false;
        if (hint) hint.hidden = true;
        return;
      }
      if (t.hasAttribute('data-bh-save')) {
        if (!reason) { if (hint) hint.hidden = false; return; }
        const entry = Object.assign({}, base, {
          at: Date.now(),
          override: { total: mark, reason: reason, note: note ? str(note.value).trim() : '', at: Date.now() }
        });
        add(entry);
        done = true;
        if (doneBox) { doneBox.hidden = false; doneBox.innerHTML = ovDoneHtml(entry); }
        each(el.querySelectorAll('button'), b => { b.disabled = true; });
        if (note) note.disabled = true;
        delete pending[key];
        if (opts.onSaved) opts.onSaved(entry, mark);
        return;
      }
      if (t.hasAttribute('data-bh-cancel')) {
        delete pending[key];
        if (opts.onCancel) opts.onCancel();
      }
    }
    el.addEventListener('click', onClick);
    return function () { el.removeEventListener('click', onClick); delete pending[key]; };
  }

  window.BizHistory = {
    KEY: KEY, CAP: CAP, OVERRIDE_REASONS: OVERRIDE_REASONS.slice(),
    history: history, add: add, forQuestion: forQuestion, clear: clear,
    render: render, renderOverride: renderOverride, wireOverride: wireOverride,
    wire: wireOverride
  };
})();
