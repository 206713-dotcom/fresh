/* Economics practice marks supported schemes instantly and offers an optional on-device AI recheck. */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const para = s => String(s || '').split(/\n\s*\n/).map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
  const BASE = new URL('./', location.href);   // the page lives in subjects/economics/
  const MARKER = new URL('economics-written-marker.mjs?v=prepared-answers-1', BASE).href, CACHE = new URL('marking-model-cache.js?v=2', BASE).href;
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const instantPreferenceKey = 'ecbiz-economics-instant-examiner';
  let instantSelected = store.get(instantPreferenceKey, false) === true;
  const instantMarkTier = marks => [1, 2, 4, 6].includes(marks);
  const usesInstantExaminer = marks => instantSelected && instantMarkTier(marks);
  const unavailableInstant = 'Instant Examiner can’t score this answer. Use the mark scheme or choose local AI to recheck it.';
  const discussionPreviewKey = 'ecbiz-economics-discussion-preview';
  const READY = 'The marker is ready. Your answers stay on this device.';
  let state = 'checking', note = '', marker = null, cacheModule = null, queue = Promise.resolve();
  let device = null, stored = { parts: 0, bytes: 0 }, progress = null, controller = null, lastError = null;
  const subs = new Set(), emit = () => subs.forEach(f => { try { f(state, note); } catch (e) { } });
  const set = (s, n = '') => { state = s; note = n; emit(); };
  const getCache = async () => cacheModule || (cacheModule = await import(CACHE));
  const getMarker = async () => marker || (marker = await import(MARKER));
  const MB = b => Math.round((b || 0) / 1e6);
  async function check() {
    if (!(window.WebAssembly && typeof Worker === 'function')) return set('unsupported', 'This browser can’t run the on-device marker. Update it, or use a current Chrome, Edge, Firefox or Safari.');
    try {
      const m = await getCache();
      const [d, s] = await Promise.all([m.assessEconomicsDevice(), m.cachedEconomicsParts()]);
      device = d; stored = s;
      if (marker && marker.isModelReady && marker.isModelReady()) return set('ready', READY);
      if (state === 'loading') return emit();
      if (d.verdict === 'no' && !d.cached) return set('unsupported', d.reasons.join(' '));
      set(d.cached ? 'downloaded' : s.parts ? 'partial' : 'missing');
    } catch (e) { set('missing'); }
  }
  function enqueue(job) { const p = queue.then(job); queue = p.catch(() => { }); return p; }
  function download() {
    if (state === 'loading' || state === 'ready' || state === 'unsupported' || state === 'checking') return Promise.resolve();
    controller = typeof AbortController === 'function' ? new AbortController() : null; lastError = null;
    progress = { phase: 'start', loaded: stored.bytes, total: 0 };
    set('loading', 'Preparing download…');
    let release = () => { };
    return enqueue(async () => {
      const c = await getCache();
      release = c.keepScreenAwake();
      c.askToKeepStorage();   // asks the browser not to clear the model when space runs low (user-started only)
      const m = await getMarker();
      await m.prepare({
        signal: controller && controller.signal, backend: device && device.backend, label: device && device.label,
        report: msg => { if (state === 'loading') { note = msg; emit(); } },
        onProgress: p => { progress = p; emit(); }
      });
    }).then(() => { progress = null; set('ready', READY + (backendNote() ? ' ' + backendNote() : '')); }, e => {
      progress = null; lastError = e;
      const kind = e && e.kind;
      state = 'error';
      return check().then(() => {
        if (kind === 'cancelled') return set(stored.parts ? 'partial' : 'missing', 'Download paused. ' + MB(stored.bytes) + ' MB is saved and it resumes from there.');
        set('error', (e && e.message) || 'The download stopped. Check your connection and try again.');
      });
    }).finally(() => { release(); controller = null; emit(); });
  }
  function cancel() { if (controller) controller.abort(); }
  function remove() {
    if (state === 'loading') return Promise.resolve();
    return enqueue(async () => { const m = await getMarker(); await m.removeModel(); }).catch(() => { }).then(() => { state = 'missing'; lastError = null; return check(); }).then(() => { if (state === 'missing') set('missing', 'The downloaded model was removed from this browser.'); });
  }
  const backendNote = () => { const b = marker && marker.modelBackend && marker.modelBackend(); return b === 'webgpu' ? 'It is using the graphics chip.' : b === 'wasm' ? 'It is using the processor, so marking can take a minute or two.' : ''; };
  // a phone can suspend a background download; when the page is back, carry on from the saved parts
  function resumeIfDropped() { if (document.visibilityState === 'visible' && state === 'error' && lastError && lastError.kind === 'network' && navigator.onLine !== false) download(); }
  document.addEventListener('visibilitychange', resumeIfDropped);
  window.addEventListener('online', resumeIfDropped);
  // question shape used by the Economics workspace: { prompt, marks, context, scheme, note }
  async function mark(q, answer, report, mode) {
    if (mode === 'instant' && !instantMarkTier(q.marks)) throw new Error(unavailableInstant);
    if (q.sourceItems) {
      const { markSourceItems } = await import(new URL('source-item-marker.mjs?v=1', BASE));
      const result = markSourceItems(q, answer);
      if (result) return result;
    }
    if (q.calculation) {
      const { markCalculation } = await import(new URL('calculation-marker.mjs?v=1', BASE));
      const result = markCalculation(q, answer);
      if (result) return result;
    }
    const question = { prompt: q.q, marks: q.marks, context: q.case || '', scheme: q.scheme, note: q.note };
    const m = await getMarker();
    if (mode === 'instant' || (mode !== 'local' && usesInstantExaminer(question.marks))) {
      const instant = m.markInstant(question, answer);
      if (instant) return instant;
      throw new Error(unavailableInstant);
    }
    if (await sharedChoice) {
      if (!window.FreshScheme.usable()) {
        if (gate) gate.open();
        throw new Error(mode === 'local' ? 'Download the AI marker to recheck your mark.' : 'This question needs the AI marker. Download it to mark this answer.');
      }
      const limit = m.writtenAnswerLimit(question, answer);
      if (limit === 0) return m.evaluate(question, answer, report ?? (() => {}));
      const r = await enqueue(() => window.FreshScheme.economics(question, answer, report ?? (() => {})));
      if (r) return limit === 1 && r.score > 1 ? { ...r, score: 1, credits: r.credits.slice(0, 1), feedback: 'The term can earn one mark. Add the rest of the required points or explain the economic link.' } : r;
    }
    if (state === 'unsupported') throw new Error('Local AI is unavailable on this browser.');
    if (['missing', 'partial', 'error', 'checking'].includes(state)) {
      const settings = document.querySelector('#view:not([hidden]) .marking-settings, #start:not([hidden]) .marking-settings');
      if (settings) settings.open = true;
      (settings ?? document.querySelector('[data-ai]'))?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (gate) gate.open();
      throw new Error(mode === 'local' ? 'Download the AI marker to recheck your mark.' :
        'This question needs the AI marker. Download it to mark this answer.');
    }
    return enqueue(async () => {
      if (m.writtenAnswerLimit(question, answer) === 0) return m.evaluate(question, answer, report ?? (() => {}));
      if (state !== 'ready') set('loading', 'Loading the marker…');
      if (!m.isModelReady()) await m.prepare({ backend: device && device.backend, label: device && device.label, report: msg => { report && report(msg); if (state !== 'ready') set('loading', msg); } });
      // watchdog: if the model stops reporting for 10 minutes (a stuck GPU or a frozen worker), free it so the next try reloads
      let timer, fail; const idle = new Promise((resolve, reject) => { fail = reject; });
      const arm = () => { clearTimeout(timer); timer = setTimeout(() => fail(new Error('The local AI stopped responding, so it was unloaded. Try marking again.')), 600000); };
      arm();
      const work = m.evaluate(question, answer, msg => { arm(); report && report(msg); if (state !== 'ready') set('loading', msg); });
      let r;
      try { r = await Promise.race([work, idle]); }
      catch (e) { if (/stopped responding/.test(e.message)) { m.unload().catch(() => { }); state = 'downloaded'; check(); } throw e; }
      finally { clearTimeout(timer); }
      if (state !== 'ready') set('ready', READY); return r;
    }).catch(e => { if (state === 'loading' && !(marker && marker.isModelReady())) { state = 'downloaded'; check(); } throw e; });
  }

  /* ---------- the panel that offers the download ---------- */
  function panelHtml() {
    return `<section class="ai-card panel" data-ai><div class="ai-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 3.5V7M9 12h.01M15 12h.01M9.5 15h5M3 11v3M21 11v3"/></svg></div>
      <div class="ai-main"><p class="kicker">Written marking</p><h3 data-ai-title>Checking this browser…</h3><p data-ai-note>Written answers are marked on your device against the Cambridge mark scheme. Nothing is sent anywhere.</p><div class="ai-bar" hidden><i></i></div><small data-ai-meter aria-live="polite" hidden></small><p><label><input type="checkbox" data-instant-examiner ${instantSelected ? 'checked' : ''}> Mark 1-, 2-, 4- and 6-mark answers without AI</label><br><small>Instant Examiner gives provisional marks for supported schemes and may miss valid wording. Multiple-choice answers already use the answer key.</small></p><p><label><input type="checkbox" data-discussion-preview ${store.get(discussionPreviewKey, false) ? 'checked' : ''}> Try the trained marker for 8-mark discussions</label><br><small>Preview marks are provisional. First use downloads about 676 MB.</small></p></div>
      <div class="ai-act"><button type="button" class="btn small" data-ai-download>Download local AI</button><button type="button" class="chip" data-ai-cancel hidden>Cancel</button><small data-ai-size>About 530 MB. Download once per browser.</small><button type="button" class="chip" data-ai-remove hidden>Remove downloaded model</button></div></section>`;
  }
  function paint(root) {
    const card = root && root.querySelector('[data-ai]'); if (!card) return;
    if (shared) return paintShared(card);
    const warn = device && device.verdict === 'warn';
    const T = { checking: 'Checking this browser…', missing: 'Download local AI for written marking', partial: 'The download is part done', downloaded: 'Local AI downloaded', loading: progress && progress.phase === 'download' ? 'Downloading the local AI…' : 'Loading the local AI…', ready: 'Local AI ready', error: 'The download didn’t finish', unsupported: 'Local AI isn’t available on ' + ((device && device.label) || 'this device') }[state];
    card.querySelector('[data-ai-title]').textContent = T;
    card.querySelector('[data-instant-examiner]').checked = instantSelected;
    const intro = state === 'downloaded' ? 'It is saved in this browser and loads when you mark your first answer.' : state === 'partial' ? MB(stored.bytes) + ' MB is already saved; the rest downloads from where it stopped.' : 'Local AI marks written answers on this device.';
    const caution = warn && /missing|partial|downloaded|error/.test(state) ? ' ' + device.reasons.join(' ') : '';
    const extra = state === 'unsupported' ? ' Instant Examiner and the mark schemes are still available.' : '';
    card.querySelector('[data-ai-note]').textContent = (note || intro) + caution + extra;
    const btn = card.querySelector('[data-ai-download]'); btn.hidden = !['missing', 'partial', 'error', 'downloaded'].includes(state);
    btn.textContent = state === 'error' ? (lastError && lastError.kind === 'network' ? 'Resume download' : 'Try again') : state === 'downloaded' ? (warn ? 'Load it anyway' : 'Load it now') : state === 'partial' ? 'Resume download' : warn ? 'Download anyway' : 'Download local AI';
    card.querySelector('[data-ai-cancel]').hidden = !(state === 'loading' && controller && (!progress || /start|download|read/.test(progress.phase)));
    card.querySelector('[data-ai-remove]').hidden = !(state === 'ready' || state === 'downloaded' || state === 'partial' || (state === 'error' && stored.parts));
    const size = card.querySelector('[data-ai-size]');
    size.hidden = state === 'ready' || state === 'loading' || state === 'unsupported';
    size.textContent = device ? device.summary + ' ' + device.speed + (device.notes.length ? ' ' + device.notes.join(' ') : '') : 'About 530 MB. Download once per browser.';
    card.dataset.state = state;
    const bar = card.querySelector('.ai-bar'), meter = card.querySelector('[data-ai-meter]');
    const pct = progress && progress.total && progress.phase === 'download' ? Math.min(100, Math.round(progress.loaded / progress.total * 100)) : null;
    bar.hidden = state !== 'loading'; bar.firstChild.style.width = pct == null ? '100%' : pct + '%'; bar.classList.toggle('is-busy', pct == null);
    meter.hidden = state !== 'loading' || !progress || !progress.total;
    if (!meter.hidden) meter.textContent = progress.phase === 'download' ? MB(progress.loaded) + ' of ' + MB(progress.total) + ' MB · ' + pct + '%' : progress.phase === 'read' ? 'Checking the saved model · part ' + progress.part + ' of ' + progress.parts : progress.phase === 'check' ? 'Checking that the model runs…' : 'Loading into memory…';
  }
  // the shared AI marker (fresh-marker.js), on a device that can run it: one download for eight subjects
  function paintShared(card) {
    const g = window.FreshMarker.gate().state(), on = g.phase === 'ready', busy = g.phase === 'downloading';
    card.dataset.state = on ? 'ready' : busy ? 'loading' : 'missing';
    card.querySelector('[data-ai-title]').textContent = on ? 'The AI marker is ready' : busy ? 'Downloading the AI marker…' : 'Download the AI marker for written marking';
    card.querySelector('[data-instant-examiner]').checked = instantSelected;
    card.querySelector('[data-ai-note]').textContent = on ? READY : 'It marks each answer point by point against the Cambridge mark scheme, on this device. One download of about 2.3 GB, shared with Chemistry, Computer Science, Coordinated Science, English, History and Business.';
    const btn = card.querySelector('[data-ai-download]'); btn.hidden = on; btn.textContent = busy ? 'Show progress' : 'Download (2.3 GB)';
    card.querySelector('[data-ai-cancel]').hidden = true; card.querySelector('[data-ai-remove]').hidden = true; card.querySelector('[data-ai-size]').hidden = true;
    card.querySelector('.ai-bar').hidden = true; card.querySelector('[data-ai-meter]').hidden = true;
  }
  function mountPanel(root) {
    paint(root); const f = () => paint(root); subs.add(f);
    root.addEventListener('click', e => {
      if (e.target.closest('[data-ai-download]')) { if (shared && gate) gate.open(); else download(); }
      else if (e.target.closest('[data-ai-cancel]')) cancel();
      else if (e.target.closest('[data-ai-remove]')) remove();
    });
    const changeSetting = e => {
      if (e.target.matches('[data-discussion-preview]')) store.set(discussionPreviewKey, e.target.checked);
      if (e.target.matches('[data-instant-examiner]')) {
        instantSelected = e.target.checked;
        store.set(instantPreferenceKey, instantSelected);
        emit();
      }
    };
    root.addEventListener('change', changeSetting);
    return () => { subs.delete(f); root.removeEventListener('change', changeSetting); };
  }

  /* ---------- one written question with an answer box ---------- */
  const answersKey = 'ecbiz-economics-practice-answers';
  const saved = () => ({ ...store.get('econ.written', {}), ...store.get(answersKey, {}) });
  function saveAttempt(id, answer, score, fromPhoto = false) {
    const answers = store.get(answersKey, {}) || {};
    answers[id] = { answer, score, fromPhoto, at: Date.now() };
    store.set(answersKey, answers);
  }
  function withMarker(operation) {
    return enqueue(async () => {
      const model = await getMarker();
      try { return await operation(model); }
      finally { if (model.isModelReady()) set('ready', 'The marker is ready. Your answers stay on this device.'); }
    });
  }
  function checkPhotoTranscript(pages, report, signal) {
    return withMarker(async model => {
      signal.throwIfAborted();
      if (state === 'unsupported') throw new Error('Local AI is unavailable on this device.');
      if (!model.isModelReady()) {
        await model.prepare({ signal, report, backend: device?.backend, label: device?.label });
      }
      return model.checkPhotoTranscript(pages, report, signal);
    });
  }
  function sourceHtml(q) {
    const source = q.reference;
    if (!source?.label || !/^https:\/\//i.test(source.url)) return '';
    return `<p class="hm-note"><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a></p>`;
  }
  function cardHtml(q, i) {
    const prev = saved()[q.id];
    return `<div class="wq panel" data-wq="${esc(q.id)}"${prev?.fromPhoto ? ' data-from-photo' : ''}${needsAI(q) ? ' data-wq-ai' : ''}><div class="wq-top"><span class="tag">${esc(q.type || q.marks + '-mark')}</span><span class="code-chip">${esc(q.topic)} ${esc(q.topicName || '')}</span>${prev && prev.score != null ? `<span class="wq-last">Last mark: ${prev.score} / ${q.marks}</span>` : ''}</div>
      ${q.case ? `<div class="wq-case">${para(q.case)}</div>` : ''}<p class="wq-q">${i != null ? `<b>${i}.</b> ` : ''}${esc(q.q)}</p>${sourceHtml(q)}
      <textarea rows="${q.marks >= 6 ? 8 : 4}" placeholder="Write your answer here…" aria-label="Your answer">${esc(prev ? prev.answer : '')}</textarea>
      ${window.EconPhotoAnswer?.markup() || ''}
      <div class="wq-row">${window.SelfMark ? '<button type="button" class="btn small" data-wq-self>Mark it myself</button>' : ''}<button type="button" class="${window.SelfMark ? 'chip' : 'btn small'}" data-wq-mark>${needsAI(q) ? 'Mark with AI' : 'Mark it for me'}</button>${instantMarkTier(q.marks) && !prev?.fromPhoto ? '<button type="button" class="chip" data-wq-instant>Mark without AI</button>' : ''}<button type="button" class="chip" data-wq-scheme>Mark scheme</button><span class="wq-status" aria-live="polite"></span></div>
      <div class="wq-scheme" hidden><h5>Mark scheme</h5><div class="mark-scheme">${esc(q.scheme)}</div>${q.note ? `<p class="hm-note">${esc(q.note)}</p>` : ''}</div><div class="wq-result"></div>${modelAnswerAction(q.id)}</div>`;
  }
  /* Mark it myself (../../self-mark.js). A scheme written as "point (1); point (1)" becomes ticks, with each "OR" a route
     of its own; any other scheme is shown as it is, and the student chooses the mark. */
  function schemeRoutes(q) {
    const routes = [[]]; let plain = false;
    String(q.scheme || '').split('\n').map(line => line.trim()).filter(Boolean).forEach((line, i) => {
      if (/^OR\b/.test(line)) { routes.push([]); return; }
      if (!/^[•-]/.test(line)) { if (i) plain = true; return; }
      const bits = line.replace(/^[•-]\s*/, '').split(/\(1\)\s*[;.,]?\s*/);
      if (bits.pop().trim() || !bits.length) { plain = true; return; }
      routes[routes.length - 1].push(...bits.map(bit => bit.trim()));
    });
    return !plain && routes.every(points => points.length >= q.marks) ? routes : null;
  }
  function selfMarkHtml(q, done) {
    const routes = schemeRoutes(q), note = q.note ? `<p>${esc(q.note)}</p>` : '';
    return window.SelfMark.html('econ:' + q.id, {
      max: q.marks, save: done,
      ...(!routes ? { scheme: esc(q.scheme) + note }
        : routes.length === 1 ? { points: routes[0].map(esc) }
          : { best: true, groups: routes.map((points, i) => ({ title: i ? 'Or' : 'One way', max: q.marks, points: points.map(esc) })) }),
    });
  }
  function modelAnswerAction(id, diagram = false) {
    const title = diagram ? 'How to draw the diagram' : 'Show model answer';
    return `<details class="wr-model" data-model-answer="${esc(id)}"><summary>${title}</summary><div aria-live="polite"></div></details>`;
  }

  document.addEventListener('toggle', async event => {
    const details = event.target;
    if (!details.matches?.('details[data-model-answer][open]') || details.dataset.loading) return;
    const content = details.lastElementChild;
    if (content.dataset.ready) return;
    const id = details.dataset.modelAnswer;
    details.dataset.loading = 'true';
    content.textContent = 'Loading model answer…';
    try {
      const {findModelAnswer} = await import(new URL('model-answer-bank.mjs?v=1', BASE).href);
      let question = {id};
      if (id.startsWith('mock-')) {
        await EconTools.loadEconomicsMarker();
        question = ecbizMarking.questionData(id);
      }
      const model = question && findModelAnswer(question);
      if (!model) throw new Error('No published model answer for ' + id);
      content.innerHTML = para(model.answer) + (model.alternatives
        ? `<h5>Other creditworthy points</h5>${para(model.alternatives)}` : '');
      content.dataset.ready = 'true';
    } catch (error) {
      console.warn('Economics model answer could not be displayed', error);
      content.textContent = 'Close and reopen to retry loading the model answer.';
    } finally {
      delete details.dataset.loading;
    }
  }, true);

  function resultHtml(r, q) {
    if (!r) return '';
    const c = r.coaching || {}, pct = Math.max(0, Math.min(1, (r.score || 0) / q.marks));
    const sec = (t, b) => b ? `<div class="wr-sec"><h5>${t}</h5>${para(b)}</div>` : '';
    return `<div class="wr"><div class="wr-score"><div class="ring" style="--p:${Math.round(pct * 100)}"><b>${esc(r.score)}</b><span>/ ${q.marks}</span></div><div><p class="kicker">${r.instant ? 'Instant Examiner · provisional' : r.provisional === false ? 'Mark' : 'Provisional AI mark'}${r.discussionPreview ? ' · Discussion preview' : ''}${r.band && r.band !== 'point-based' ? ' · Band ' + esc(r.band) : ''}</p>${para(r.feedback)}</div></div>
      ${r.credits && r.credits.length ? `<div class="wr-sec"><h5>What earned credit</h5><ul>${r.credits.map(x => `<li><b>${esc(x.criterion)}</b>${x.evidence ? ` <q>${esc(x.evidence)}</q>` : ''}</li>`).join('')}</ul></div>` : ''}
      ${r.instant ? '<div class="wq-row"><button type="button" class="chip" data-wq-local>Recheck with local AI</button></div>' : ''}
      ${sec('What worked', c.strengths)}${sec('What to improve', c.gaps)}${sec('How to reach full marks', c.next || (r.score < q.marks ? r.nextStep : ''))}
      </div>`;
  }
  // wire every written question inside root; find(id) returns the question
  function wire(root, find, onMarked) {
    root.addEventListener('click', async e => {
      const card = e.target.closest('[data-wq]'); if (!card) return; const q = find(card.dataset.wq); if (!q) return;
      if (e.target.closest('[data-wq-scheme]')) { const s = card.querySelector('.wq-scheme'); s.hidden = !s.hidden; return; }
      if (e.target.closest('[data-wq-self]')) {
        const box = card.querySelector('textarea'), status = card.querySelector('.wq-status'), text = box.value.trim(), photo = card.dataset.fromPhoto !== undefined;
        if (box.readOnly && !box.hasAttribute('data-ai-locked')) return;   // being marked already
        if (!text) { status.textContent = 'Write an answer first.'; box.focus(); return; }
        status.textContent = ''; saveAttempt(q.id, text, undefined, photo); window.SelfMark.start('econ:' + q.id);
        card.querySelector('.wq-scheme').hidden = true;
        card.querySelector('.wq-result').innerHTML = `<div class="wr">${selfMarkHtml(q, r => { saveAttempt(q.id, box.value.trim(), r.score, photo); if (onMarked) onMarked(q, { score: r.score, self: true }); })}</div>`;
        return;
      }
      const local = e.target.closest('[data-wq-local]');
      const instant = e.target.closest('[data-wq-instant]');
      if (!local && !instant && !e.target.closest('[data-wq-mark]')) return;
      const ta = card.querySelector('textarea'), btn = card.querySelector('[data-wq-mark]'), st = card.querySelector('.wq-status'), answer = ta.value.trim();
      const fromPhoto = card.dataset.fromPhoto !== undefined;
      const mode = fromPhoto || local ? 'local' : instant ? 'instant' : undefined;
      if (!answer) { st.textContent = 'Write an answer first.'; ta.focus(); return; }
      if (answer.length > 8000) { st.textContent = 'That answer is too long to mark.'; return; }
      if (btn.disabled) return;
      saveAttempt(q.id, answer, undefined, fromPhoto);
      const buttons = card.querySelectorAll('[data-wq-mark], [data-wq-instant], [data-wq-local]');
      for (const button of buttons) button.disabled = true;
      ta.readOnly = true;
      st.textContent = instant ? 'Checking against the mark scheme…' : 'Marking on your device…';
      // a slow device (processor, compatibility mode) keeps saying that it is still working rather than looking stuck
      let last = st.textContent; const started = Date.now();
      const slow = setInterval(() => { const s = Math.round((Date.now() - started) / 1000); if (s >= 45) st.textContent = last + ' Still working (' + s + ' s); on this device it can take a few minutes.'; }, 5000);
      try { const r = await mark(q, answer, m => { last = m; st.textContent = m; }, mode); card.querySelector('.wq-result').innerHTML = resultHtml(r, q); st.textContent = ''; saveAttempt(q.id, answer, r.score, fromPhoto); if (onMarked) onMarked(q, r); }
      // if the AI could not settle a mark at all, the mark scheme is opened so the student can still check the answer
      catch (er) { st.textContent = ((er && er.message) || 'The answer couldn’t be marked. Try again.') + ' Compare your answer with the mark scheme below.'; card.querySelector('.wq-scheme').hidden = false; }
      finally {
        clearInterval(slow);
        for (const button of buttons) button.disabled = false;
        ta.readOnly = false;
      }
    });
  }
  const first = check();
  let shared = false;
  const sharedChoice = (window.FreshMarker && window.FreshScheme && window.FreshAIGate
    ? window.FreshAIGate.webllmBlocked({ noPhones: true }).then(why => !why, () => false) : Promise.resolve(false)).then(use => (shared = use));

  /* ---------- the shared download pop-up (fresh-ai-gate.js) ----------
     "Mark with AI" (answers outside the Instant Examiner tiers, source items and calculations) waits until the marker is
     saved; touching it opens the pop-up, which runs the download above with its progress. Writing and Mark it myself
     never wait. */
  const needsAI = q => !q.sourceItems && !q.calculation && !instantMarkTier(q.marks);
  const LOCK = '[data-wq-ai] [data-wq-mark], [data-wq-local]';
  let gate = null;
  // a device that can run the shared AI marker (WebGPU, not a phone) uses it: it marks point by point against the mark
  // scheme (fresh-scheme-marker.js) and agrees with the examiner far more often; others keep Economics' own marker
  function sharedGate() {
    gate = window.FreshMarker.mount({ subject: 'Economics', lock: LOCK,
      note: 'Biology, Chemistry, Computer Science, Coordinated Science, Economics, Business, English Language, English Literature and History share this one download.',
      intro: 'An AI that runs on your device can mark your written answers. You can also mark them yourself with the mark scheme, with no download.',
      waiting: 'You can hide this and carry on. “Mark with AI” works as soon as it finishes.',
      without: 'Mark it yourself with the mark scheme, or use Instant Examiner (Mark without AI) for 1-, 2-, 4- and 6-mark answers.' });
    gate.on(() => emit());
  }
  function ownGate() {
    if (!window.FreshAIGate) return;
    gate = window.FreshAIGate.create({
      id: 'economics-marker', subject: 'Economics', sizeMB: 530,
      note: 'It is Economics’ own marker, trained on Cambridge 0455 mark schemes, and it also runs on devices without a graphics chip.',
      intro: 'An AI that runs on your device can mark your written answers. You can also mark them yourself with the mark scheme, with no download.',
      waiting: 'You can hide this and carry on. “Mark with AI” works as soon as it finishes.',
      without: 'Mark it yourself with the mark scheme, or use Instant Examiner (Mark without AI) for 1-, 2-, 4- and 6-mark answers.',
      lock: LOCK,
      ready: first,
      blocked: () => state === 'unsupported' ? note : '',
      check: async () => { await first; return state === 'downloaded' || state === 'ready'; },
      download: report => new Promise((yes, no) => {
        const watch = s => {
          if (s === 'loading' && progress) report(progress.phase === 'download' ? { loaded: progress.loaded, total: progress.total } : { phase: 'loading', loaded: 1, total: 1, label: note || 'Checking that the model runs…' });
          else if (s === 'ready' || s === 'downloaded') { subs.delete(watch); yes(); }
          else if (s === 'error' || s === 'partial' || s === 'missing') { subs.delete(watch); no(Object.assign(new Error(note || 'The download stopped. Check your connection and try again.'), lastError && lastError.kind === 'cancelled' ? { name: 'AbortError' } : {})); }
        };
        subs.add(watch);
        download();
      }),
      cancel,
    });
    // downloaded from the panel instead: the pop-up's lock opens too
    subs.add(s => { if ((s === 'ready' || s === 'downloaded') && !gate.ready()) gate.markReady(); });
  }
  sharedChoice.then(use => { if (use) sharedGate(); else ownGate(); emit(); });

  window.EconPractice = { panelHtml, mountPanel, cardHtml, sourceHtml, mark, resultHtml, wire, download, saved, saveAttempt, withMarker, checkPhotoTranscript, modelAnswerAction, usesInstantExaminer, unavailableInstant, state: () => state };
})();

