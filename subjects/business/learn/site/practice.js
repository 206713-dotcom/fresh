/* EcBiz Business: exam practice inside the study site, marked on this device by the Business workspace's own
   marker (js/views/ai-marker.js, loaded unchanged). It marks instantly with the Cambridge 0264 examiner rules;
   "Download local AI" adds the Qwen 3 0.6B model, the same download the workspace uses. */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const para = s => String(s || '').split(/\n\s*\n|\n/).filter(x => x.trim()).map(p => `<p>${esc(p)}</p>`).join('');
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };

  /* the marker expects the workspace's EC object; this is the small part of it the marker uses */
  if (!window.EC) window.EC = {
    esc, views: {}, register(name, def) { this.views[name] = def; },
    store: { get(k, d) { try { const v = localStorage.getItem('ecbiz_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('ecbiz_' + k, JSON.stringify(v)); } catch (e) { } }, remove(k) { try { localStorage.removeItem('ecbiz_' + k); } catch (e) { } } },
  };
  let ready = null; const subs = new Set();
  function load() {
    return ready || (ready = new Promise((res, rej) => { const s = document.createElement('script'); s.src = '../js/views/ai-marker.js?v=fresh-2'; s.onload = () => { if (!EC.autoMark) return rej(new Error('marker missing')); if (EC.ai && EC.ai.onChange) EC.ai.onChange(() => subs.forEach(f => f())); res(EC); }; s.onerror = () => { ready = null; rej(new Error('The marker did not load. Check your connection.')); }; document.head.append(s); }));
  }
  const ai = () => (window.EC && EC.ai) || null;

  /* ---------- the panel that offers the download ---------- */
  function panelHtml() {
    return `<section class="ai-card panel" data-ai><div class="ai-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 3.5V7M9 12h.01M15 12h.01M9.5 15h5M3 11v3M21 11v3"/></svg></div>
      <div class="ai-main"><p class="kicker">Local AI marking</p><h3 data-ai-title>Loading the marker…</h3><p data-ai-note>Answers are marked on your device with the Cambridge 0264 rules: knowledge, application, analysis and evaluation. Nothing is sent anywhere.</p><div class="ai-bar" hidden><i></i></div></div>
      <div class="ai-act"><button type="button" class="btn small" data-ai-download>Download local AI</button><span class="seg" data-ai-mode hidden><button type="button" data-v="local">Local AI</button><button type="button" data-v="instant">Instant</button></span><small data-ai-size>Qwen 3 0.6B, about 650 MB, once. Shared with the Business workspace. Instant marking works without it.</small></div></section>`;
  }
  function paint(root) {
    const card = root && root.querySelector('[data-ai]'); if (!card) return; const A = ai(), st = A ? A.state() : null;
    const readyAI = !!(A && A.isReady()), loading = !!(A && A.isLoading());
    card.dataset.state = readyAI ? 'ready' : loading ? 'loading' : 'missing';
    card.querySelector('[data-ai-title]').textContent = !A ? 'Loading the marker…' : readyAI ? 'Local AI ready' : loading ? 'Downloading the local AI…' : 'Instant marking is ready. Download the local AI for deeper feedback.';
    card.querySelector('[data-ai-note]').textContent = loading || readyAI ? String((st && st.status) || '').replace(/^Local AI:\s*/, '') : 'Answers are marked on your device with the Cambridge 0264 rules: knowledge, application, analysis and evaluation. Nothing is sent anywhere.';
    const dl = card.querySelector('[data-ai-download]'); dl.hidden = !A || readyAI || loading;
    const mode = card.querySelector('[data-ai-mode]'); mode.hidden = !readyAI; if (readyAI) [...mode.children].forEach(b => b.classList.toggle('is-on', b.dataset.v === A.getMode()));
    card.querySelector('[data-ai-size]').hidden = readyAI;
    const bar = card.querySelector('.ai-bar'), pct = st ? +st.percent || 0 : 0; bar.hidden = !loading; bar.firstChild.style.width = pct + '%'; bar.classList.toggle('is-busy', loading && !pct);
  }
  function mountPanel(root) {
    paint(root); const f = () => paint(root); subs.add(f); load().then(f, () => { const t = root.querySelector('[data-ai-title]'); if (t) t.textContent = 'The marker did not load. Check your connection and reload.'; });
    root.addEventListener('click', e => { if (e.target.closest('[data-ai-download]')) { load().then(() => { ai().load(); f(); }); return; } const m = e.target.closest('[data-ai-mode] button'); if (m && ai()) { ai().setMode(m.dataset.v); f(); } });
    return () => subs.delete(f);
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
  function caseHtml(sc, paper) {
    if (paper === 1) return `<div class="wq-case">${para(sc.scenario_stem)}</div>`;
    const c = sc.case_study_insert || {};
    return `<div class="wq-case">${para(c.main_stem)}${c.appendix_1_marketing_ops ? `<h6>Appendix 1</h6>${para(caseText(c.appendix_1_marketing_ops))}` : ''}${c.appendix_2_financial_data ? `<h6>Appendix 2</h6>${table(c.appendix_2_financial_data)}` : ''}${c.appendix_3_external_environment ? `<h6>Appendix 3</h6>${para(caseText(c.appendix_3_external_environment))}` : ''}</div>`;
  }
  const qid = (sc, q) => sc.scenario_id + ':' + (q.part || q.number);
  /* 181 Paper 2 questions store only sub_parts — show them as numbered text
     rather than a blank prompt. The source data is never rewritten. */
  const questionText = q => {
    if (!q) return '';
    const parts = q.sub_parts;
    if (Array.isArray(parts) && parts.length) {
      return parts.map((sp, i) => `${sp.part || '(' + (i + 1) + ')'} ${sp.question_text || ''}${sp.marks != null ? ' [' + sp.marks + ' marks]' : ''}`).join('\n');
    }
    return String(q.question_text || '');
  };
  const saved = () => store.get('biz.written', {});
  function questionHtml(sc, q, paper) {
    const id = qid(sc, q), prev = saved()[id], label = paper === 1 ? `(${q.part})` : q.number;
    return `<div class="wq panel" data-wq="${esc(id)}"><div class="wq-top"><span class="tag">Paper ${paper} · ${q.mark_value} marks</span>${prev && prev.score != null ? `<span class="wq-last">Last mark: ${prev.score} / ${q.mark_value}</span>` : ''}</div>
      <p class="wq-q"><b>${esc(label)}</b> ${esc(questionText(q)).replace(/\n/g, '<br>')} <span class="mk">[${q.mark_value}]</span></p>
      <textarea rows="${q.mark_value >= 8 ? 9 : q.mark_value >= 4 ? 6 : 3}" placeholder="Write your answer here…" aria-label="Your answer">${esc(prev ? prev.answer : '')}</textarea>
      <div class="wq-row"><button type="button" class="btn small" data-wq-mark>Mark my answer</button><button type="button" class="chip" data-wq-scheme>Mark scheme</button><span class="wq-status" aria-live="polite"></span></div>
      <div class="wq-scheme" hidden><h5>Mark scheme</h5>${Object.entries(q.mark_scheme || {}).map(([k, v]) => `<p class="hm-note" style="margin:6px 0 2px"><b>${esc(k.replace(/_/g, ' ').replace(/\bmax (\d+)/, '(max $1)'))}</b></p><div class="mark-scheme">${esc([].concat(v).join('\n'))}</div>`).join('')}<details class="wr-model" style="margin-top:8px"><summary>Model answer</summary>${para(q.model_answer)}</details></div><div class="wq-result"></div></div>`;
  }
  function setHtml(sc, paper) { return `${caseHtml(sc, paper)}${(sc.questions || []).map(q => questionHtml(sc, q, paper)).join('')}`; }
  const AO = { ao1: 'Knowledge', ao2: 'Application', ao3: 'Analysis', ao4: 'Evaluation' };
  function resultHtml(r, q) {
    const max = r.maxMarks || q.mark_value, pct = Math.round((r.totalScore || 0) / max * 100), ao = r.aoBreakdown || {};
    const list = (t, a) => a && a.length ? `<div class="wr-sec"><h5>${t}</h5><ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
    const localMode = !!(ai() && typeof ai().getMode === 'function' && ai().getMode() === 'local');
    const localNote = !r.isAiEvaluated && localMode
      ? `<p style="margin:0"><small>Marked by the Instant Examiner — local AI: ${esc(r.localAiNote || ((window.EC && EC.ai && EC.ai.state && EC.ai.state().status) || ''))}</small></p>` : '';
    return `<div class="wr"><div class="wr-score"><div class="ring" style="--p:${pct}"><b>${esc(r.totalScore)}</b><span>/ ${max}</span></div><div><p class="kicker">${r.isAiEvaluated ? 'Marked by the local AI' : 'Marked by the instant examiner'}${r.level ? ' · ' + esc(r.level) : ''}</p><p>${esc(String(r.examinerNotes || r.feedback || '').replace(/^\[[^\]]*\]\s*/, ''))}</p></div></div>${localNote}
      ${Object.keys(AO).some(k => ao[k] && ao[k].max) ? `<div class="wr-sec wr-ao"><h5>Assessment objectives</h5>${Object.keys(AO).filter(k => ao[k] && ao[k].max).map(k => `<div><span>${AO[k]}</span><span class="meter"><i style="--v:${Math.round(ao[k].score / ao[k].max * 100)}%"></i></span><b>${ao[k].score}/${ao[k].max}</b>${ao[k].feedback ? `<small>${esc(ao[k].feedback)}</small>` : ''}</div>`).join('')}</div>` : ''}
      ${list('What worked', r.strengths)}${list('How to reach full marks', r.improvements)}
      <details class="wr-model"><summary>Model answer</summary>${para(r.modelAnswerSnippet || q.model_answer)}</details></div>`;
  }
  function payload(sc, q, paper, answer) {
    const keys = q.qwen_marking_keys || {}, stem = paper === 2 ? p2Context(sc) : sc.scenario_stem;
    return { questionId: qid(sc, q), scenarioId: sc.scenario_id, part: q.part || q.number, unit: sc.unit, paper, markValue: q.mark_value, mark_value: q.mark_value, questionText: questionText(q), question_text: questionText(q), caseStem: stem, caseMainStem: stem, scenario_stem: stem, case_stem: stem, answer, markScheme: q.mark_scheme || {}, mark_scheme: q.mark_scheme || {}, validAppWords: keys.valid_app_words || [], qwen_marking_keys: keys, modelAnswer: q.model_answer || '', model_answer: q.model_answer || '', indicativeKnowledgePoints: (q.mark_scheme || {}).knowledge_max_2 || [] };
  }
  // wire the questions inside root; find(id) returns [scenario, question, paper]
  function wire(root, find, onMarked) {
    root.addEventListener('click', async e => {
      const card = e.target.closest('[data-wq]'); if (!card) return; const hit = find(card.dataset.wq); if (!hit) return; const [sc, q, paper] = hit;
      if (e.target.closest('[data-wq-scheme]')) { const s = card.querySelector('.wq-scheme'); s.hidden = !s.hidden; return; }
      if (!e.target.closest('[data-wq-mark]')) return;
      const ta = card.querySelector('textarea'), btn = card.querySelector('[data-wq-mark]'), st = card.querySelector('.wq-status'), answer = ta.value.trim();
      if (!answer) { st.textContent = 'Write an answer first.'; ta.focus(); return; }
      const all = saved(); all[card.dataset.wq] = { answer, at: Date.now() }; store.set('biz.written', all);
      btn.disabled = true; st.textContent = ai() && ai().isReady() && ai().getMode() !== 'instant' ? 'The local AI is marking your answer… this can take a minute.' : 'Marking…';
      try { await load(); const r = await Promise.resolve(EC.autoMark(payload(sc, q, paper, answer))); if (!r) throw new Error('The answer could not be marked.'); card.querySelector('.wq-result').innerHTML = resultHtml(r, q); st.textContent = ''; const a2 = saved(); a2[card.dataset.wq] = { answer, score: r.totalScore, at: Date.now() }; store.set('biz.written', a2); if (onMarked) onMarked(card.dataset.wq, r); }
      catch (er) { st.textContent = (er && er.message) || 'The answer couldn’t be marked. Try again.'; }
      finally { btn.disabled = false; }
    });
  }
  /* ------------------------------------------------------------------ *
   * Lazy Paper 2 bank for the study site. app.js fetches paper2.json
   * directly; serve that request from paper2-index.json plus one 500-case
   * section, then pull the remaining sections only for cross-section search
   * or navigation. Sections are cached in memory for the tab. The small
   * status line is inline beside the case — never a full-screen overlay.
   * ------------------------------------------------------------------ */
  const P2_DATA = '../data/';
  const nativeFetch = typeof window.fetch === 'function' ? window.fetch.bind(window) : null;
  const p2Cache = Object.create(null), p2Pending = Object.create(null);
  let p2IndexP = null, p2BankP = null, p2ActiveBank = null;

  function p2JSON(url) {
    const f = nativeFetch || window.fetch;
    return f(url, { cache: 'force-cache' }).then(r => {
      if (!r.ok) throw new Error(url + ' ' + r.status);
      return r.json();
    });
  }
  function p2Index() {
    return p2IndexP || (p2IndexP = p2JSON(P2_DATA + 'paper2-index.json').catch(e => { p2IndexP = null; throw e; }));
  }
  function p2Section(n) {
    if (p2Cache[n]) return Promise.resolve(p2Cache[n]);
    if (p2Pending[n]) return p2Pending[n];
    p2Pending[n] = p2JSON(P2_DATA + 'paper2.sections/section-' + n + '.json').then(arr => {
      delete p2Pending[n];
      if (!Array.isArray(arr) || !arr.length) throw new Error('empty section ' + n);
      p2Cache[n] = arr;
      return arr;
    }, e => { delete p2Pending[n]; throw e; });
    return p2Pending[n];
  }
  function p2Status(text) {
    let el = document.getElementById('p2-inline-status');
    if (!el) {
      const anchor = document.getElementById('prCase');
      if (!anchor || !anchor.parentNode) return;
      el = document.createElement('span');
      el.id = 'p2-inline-status';
      el.setAttribute('role', 'status');
      el.style.cssText = 'display:inline-flex;align-items:center;gap:6px;font-size:11px;color:#78716C;margin:6px 0';
      anchor.parentNode.insertBefore(el, anchor.nextSibling);
    }
    el.textContent = text || '';
    el.hidden = !text;
  }
  function LazyPaper2(index) {
    this.sections = Array.isArray(index.sections) ? index.sections : [];
    this.total = index.total || 3000;
    this.sectionSize = index.sectionSize || 500;
    this.section = 1;
    this.all = [];
    this.loading = null;
    this.full = false;
  }
  LazyPaper2.prototype.rebuild = function () {
    const out = [];
    this.sections.forEach(sec => { const arr = p2Cache[sec.n]; if (arr) out.push.apply(out, arr); });
    this.all = out;
    this.full = this.sections.length > 0 && this.sections.every(sec => !!p2Cache[sec.n]);
  };
  LazyPaper2.prototype.filter = function (fn) { return Array.prototype.filter.call(this.all, fn); };
  LazyPaper2.prototype.forEach = function (fn) { return Array.prototype.forEach.call(this.all, fn); };
  LazyPaper2.prototype.map = function (fn) { return Array.prototype.map.call(this.all, fn); };
  LazyPaper2.prototype.find = function (fn) { return Array.prototype.find.call(this.all, fn); };
  Object.defineProperty(LazyPaper2.prototype, 'length', { get() { return this.all.length; } });
  LazyPaper2.prototype.loadAll = function () {
    if (this.loading) return this.loading;
    if (this.full) return Promise.resolve(this);
    const missing = this.sections.map(sec => sec.n).filter(n => !p2Cache[n]);
    if (!missing.length) { this.rebuild(); return Promise.resolve(this); }
    p2Status('Searching all ' + Number(this.total).toLocaleString('en-GB') + ' case studies…');
    this.loading = Promise.all(missing.map(p2Section)).then(() => {
      this.loading = null; this.rebuild(); p2Status(''); return this;
    }, () => {
      this.loading = null; this.rebuild(); p2Status('Some sections could not be loaded.'); return this;
    });
    return this.loading;
  };
  function p2InitialSection(index) {
    let at = 0;
    try { const P = store.get('biz.pr', {}); at = +((P.at || {}).p2 || 0) || 0; } catch (e) { }
    const size = index.sectionSize || 500;
    return Math.min(Math.max(1, Math.floor(at / size) + 1), index.sections.length || 6);
  }
  function p2LazyBank() {
    if (p2BankP) return p2BankP;
    p2BankP = p2Index().then(idx => {
      const bank = new LazyPaper2(idx);
      p2ActiveBank = bank;
      let q = '';
      try { q = String((store.get('biz.pr', {}) || {}).q || ''); } catch (e) { }
      const firstNo = p2InitialSection(idx);
      bank.section = firstNo;
      const first = p2Section(firstNo);
      return (q.trim() ? first.then(() => bank.loadAll()) : first).then(() => {
        bank.rebuild();
        /* app.js only reads .ok and .json() from the fetch response. */
        return { ok: true, status: 200, json: () => Promise.resolve(bank) };
      });
    }).catch(() => {
      p2BankP = null;
      /* Untouched original bank remains the fallback. */
      return nativeFetch ? nativeFetch(P2_DATA + 'paper2.json') : window.fetch(P2_DATA + 'paper2.json');
    });
    return p2BankP;
  }
  function p2Redraw(target) {
    const input = document.getElementById('prFind');
    if (!input) return;
    const ev = (typeof Event === 'function') ? new Event('input', { bubbles: true }) : document.createEvent('Event');
    if (typeof Event !== 'function') ev.initEvent('input', true, false);
    ev.__p2redo = true;
    input.dispatchEvent(ev);
  }
  if (nativeFetch) {
    window.fetch = function (input, init) {
      const url = typeof input === 'string' ? input : (input && input.url) || '';
      if (/(?:^|\/)data\/paper2\.json(?:\?|$)/.test(url)) return p2LazyBank();
      return nativeFetch(input, init);
    };
    /* Cross-section search / navigation: load the rest on demand, then let
       app.js redraw with the complete list. No full-screen loader is used. */
    document.addEventListener('input', e => {
      if (!e.target || e.target.id !== 'prFind' || e.__p2redo) return;
      const bank = p2ActiveBank;
      if (!bank || bank.full || bank.loading || !String(e.target.value || '').trim()) return;
      bank.loadAll().then(() => { p2Status(''); p2Redraw(e.target); });
    }, true);
    document.addEventListener('click', e => {
      const bank = p2ActiveBank;
      if (!bank || bank.full || bank.loading || !e.target || !e.target.closest) return;
      if (!e.target.closest('.case-nav [data-nav]')) return;
      bank.loadAll().then(() => { p2Status(''); p2Redraw(e.target); });
    }, true);
  }

  window.BizPractice = { panelHtml, mountPanel, setHtml, questionHtml, caseHtml, wire, qid, load, loadPaper2: p2LazyBank };
})();
