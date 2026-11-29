/* EcBiz Economics: exam practice inside the study site, marked on this device by the Economics workspace's own
   local AI (trained-marker.js and marking-model-cache.js, loaded unchanged). The model is downloaded once
   (about 506 MiB) into the browser cache and shared with the Economics workspace. */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const para = s => String(s || '').split(/\n\s*\n/).map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
  const BASE = new URL('./', location.href);   // the page lives in subjects/economics/
  const MARKER = new URL('trained-marker.js?v=20', BASE).href, CACHE = new URL('marking-model-cache.js?v=1', BASE).href;
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  let state = 'checking', note = '', marker = null, queue = Promise.resolve();
  const subs = new Set(), emit = () => subs.forEach(f => { try { f(state, note); } catch (e) { } });
  const set = (s, n = '') => { state = s; note = n; emit(); };
  const supported = () => !!(window.WebAssembly && typeof Worker === 'function' && window.caches);
  async function check() {
    if (!supported()) return set('unsupported', 'This browser can’t run the on-device marker. Try Chrome or Edge on a laptop.');
    try { const m = await import(CACHE); set(await m.hasCachedEconomicsModel() ? 'downloaded' : 'missing'); } catch (e) { set('missing'); }
  }
  const getMarker = async () => marker || (marker = await import(MARKER));
  function enqueue(job) { const p = queue.then(job); queue = p.catch(() => { }); return p; }
  function download() {
    if (state === 'loading' || state === 'ready' || state === 'unsupported') return Promise.resolve();
    set('loading', 'Preparing download…');
    return enqueue(async () => { const m = await getMarker(); await m.evaluate(null, '', msg => set('loading', msg)); }).then(() => set('ready', 'The marker is ready. Your answers stay on this device.'), e => set('error', (e && e.message) || 'The download stopped. Check your connection and try again.'));
  }
  // question shape used by the Economics workspace: { prompt, marks, context, scheme, note }
  function mark(q, answer, report) {
    const question = { prompt: q.q, marks: q.marks, context: q.case || '', scheme: q.scheme, note: q.note };
    return enqueue(async () => { const m = await getMarker(); if (state !== 'ready') set('loading', 'Loading the marker…'); const r = await m.evaluate(question, answer, msg => { report && report(msg); if (state !== 'ready') set('loading', msg); }); if (state !== 'ready') set('ready', 'The marker is ready. Your answers stay on this device.'); return r; });
  }

  /* ---------- the panel that offers the download ---------- */
  function panelHtml() {
    return `<section class="ai-card panel" data-ai><div class="ai-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 3.5V7M9 12h.01M15 12h.01M9.5 15h5M3 11v3M21 11v3"/></svg></div>
      <div class="ai-main"><p class="kicker">Local AI marking</p><h3 data-ai-title>Checking this browser…</h3><p data-ai-note>Written answers are marked on your device against the Cambridge mark scheme. Nothing is sent anywhere.</p><div class="ai-bar" hidden><i></i></div></div>
      <div class="ai-act"><button type="button" class="btn small" data-ai-download>Download local AI</button><small>About 506 MiB. Download once per browser.</small></div></section>`;
  }
  function paint(root) {
    const card = root && root.querySelector('[data-ai]'); if (!card) return;
    const T = { checking: 'Checking this browser…', missing: 'Download the local AI to mark written answers', downloaded: 'Local AI downloaded', loading: 'Downloading the local AI…', ready: 'Local AI ready', error: 'The download didn’t finish', unsupported: 'Local AI isn’t available here' }[state];
    card.querySelector('[data-ai-title]').textContent = T;
    card.querySelector('[data-ai-note]').textContent = note || (state === 'downloaded' ? 'It is saved in this browser and loads when you mark your first answer.' : 'Written answers are marked on your device against the Cambridge mark scheme. Nothing is sent anywhere.');
    const btn = card.querySelector('[data-ai-download]'); btn.hidden = !['missing', 'error', 'downloaded'].includes(state); btn.textContent = state === 'error' ? 'Try again' : state === 'downloaded' ? 'Load it now' : 'Download local AI';
    card.dataset.state = state; const bar = card.querySelector('.ai-bar'), m = /part (\d+) of (\d+)/.exec(note); bar.hidden = state !== 'loading'; bar.firstChild.style.width = m ? Math.round(+m[1] / +m[2] * 100) + '%' : '100%'; bar.classList.toggle('is-busy', !m);
  }
  function mountPanel(root) { paint(root); const f = () => paint(root); subs.add(f); root.addEventListener('click', e => { if (e.target.closest('[data-ai-download]')) download(); }); return () => subs.delete(f); }

  /* ---------- one written question with an answer box ---------- */
  const answersKey = 'ecbiz-economics-practice-answers';
  const saved = () => ({ ...store.get('econ.written', {}), ...store.get(answersKey, {}) });
  function saveAttempt(id, answer, score) {
    const answers = store.get(answersKey, {}) || {};
    answers[id] = { answer, score, at: Date.now() };
    store.set(answersKey, answers);
  }
  function withMarker(operation) {
    return enqueue(async () => {
      const model = await getMarker();
      try { return await operation(model); }
      finally { if (model.isModelReady()) set('ready', 'The marker is ready. Your answers stay on this device.'); }
    });
  }
  function sourceHtml(q) {
    const source = q.reference;
    if (!source?.label || !/^https:\/\//i.test(source.url)) return '';
    return `<p class="hm-note"><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a></p>`;
  }
  function cardHtml(q, i) {
    const prev = saved()[q.id];
    return `<div class="wq panel" data-wq="${esc(q.id)}"><div class="wq-top"><span class="tag">${esc(q.type || q.marks + '-mark')}</span><span class="code-chip">${esc(q.topic)} ${esc(q.topicName || '')}</span>${prev && prev.score != null ? `<span class="wq-last">Last mark: ${prev.score} / ${q.marks}</span>` : ''}</div>
      ${q.case ? `<div class="wq-case">${para(q.case)}</div>` : ''}<p class="wq-q">${i != null ? `<b>${i}.</b> ` : ''}${esc(q.q)}</p>${sourceHtml(q)}
      <textarea rows="${q.marks >= 6 ? 8 : 4}" placeholder="Write your answer here…" aria-label="Your answer">${esc(prev ? prev.answer : '')}</textarea>
      <div class="wq-row"><button type="button" class="btn small" data-wq-mark>Mark my answer</button><button type="button" class="chip" data-wq-scheme>Mark scheme</button><span class="wq-status" aria-live="polite"></span></div>
      <div class="wq-scheme" hidden><h5>Mark scheme</h5><div class="mark-scheme">${esc(q.scheme)}</div>${q.note ? `<p class="hm-note">${esc(q.note)}</p>` : ''}</div><div class="wq-result"></div></div>`;
  }
  function resultHtml(r, q) {
    if (!r) return '';
    const c = r.coaching || {}, pct = Math.max(0, Math.min(1, (r.score || 0) / q.marks));
    const sec = (t, b) => b ? `<div class="wr-sec"><h5>${t}</h5>${para(b)}</div>` : '';
    return `<div class="wr"><div class="wr-score"><div class="ring" style="--p:${Math.round(pct * 100)}"><b>${esc(r.score)}</b><span>/ ${q.marks}</span></div><div><p class="kicker">${r.provisional === false ? 'Mark' : 'Provisional AI mark'}${r.band && r.band !== 'point-based' ? ' · Band ' + esc(r.band) : ''}</p>${para(r.feedback)}</div></div>
      ${r.credits && r.credits.length ? `<div class="wr-sec"><h5>What earned credit</h5><ul>${r.credits.map(x => `<li><b>${esc(x.criterion)}</b>${x.evidence ? ` <q>${esc(x.evidence)}</q>` : ''}</li>`).join('')}</ul></div>` : ''}
      ${sec('What worked', c.strengths)}${sec('What to improve', c.gaps)}${sec('How to reach full marks', c.next || (r.score < q.marks ? r.nextStep : ''))}
      ${r.modelResponse && (r.modelResponseVerified || r.diagram) ? `<details class="wr-model"><summary>Model answer${r.modelResponseVerified ? ' · checked by the marker' : ''}</summary>${para(r.modelResponse)}</details>` : ''}</div>`;
  }
  // wire every written question inside root; find(id) returns the question
  function wire(root, find, onMarked) {
    root.addEventListener('click', async e => {
      const card = e.target.closest('[data-wq]'); if (!card) return; const q = find(card.dataset.wq); if (!q) return;
      if (e.target.closest('[data-wq-scheme]')) { const s = card.querySelector('.wq-scheme'); s.hidden = !s.hidden; return; }
      if (!e.target.closest('[data-wq-mark]')) return;
      const ta = card.querySelector('textarea'), btn = card.querySelector('[data-wq-mark]'), st = card.querySelector('.wq-status'), answer = ta.value.trim();
      if (!answer) { st.textContent = 'Write an answer first.'; ta.focus(); return; }
      if (answer.length > 8000) { st.textContent = 'That answer is too long to mark.'; return; }
      if (state === 'unsupported') { st.textContent = 'This browser can’t run the marker. Use the mark scheme to check your answer.'; card.querySelector('.wq-scheme').hidden = false; return; }
      if (state === 'missing' || state === 'error' || state === 'checking') { st.innerHTML = 'Download the local AI first (the button at the top of Practice).'; const p = document.querySelector('[data-ai]'); if (p) p.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      saveAttempt(q.id, answer);
      btn.disabled = true; ta.readOnly = true; st.textContent = 'Marking on your device…';
      try { const r = await mark(q, answer, m => { st.textContent = m; }); card.querySelector('.wq-result').innerHTML = resultHtml(r, q); st.textContent = ''; saveAttempt(q.id, answer, r.score); if (onMarked) onMarked(q, r); }
      catch (er) { st.textContent = (er && er.message) || 'The answer couldn’t be marked. Try again.'; }
      finally { btn.disabled = false; ta.readOnly = false; }
    });
  }
  check();
  window.EconPractice = { panelHtml, mountPanel, cardHtml, sourceHtml, wire, download, saved, saveAttempt, withMarker, state: () => state };
})();
