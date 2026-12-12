/* Fresh: the AI marker for written answers, shared by Chemistry (Quilio), IGCSE Computer Science and Coordinated Science.
   - Model: Qwen3 4B through WebLLM (WebGPU), about 2.3 GB, downloaded once when the student presses Download in the
     pop-up (fresh-ai-gate.js) and kept in the browser. Answering is locked until it is there.
   - It checks one mark-scheme point at a time against the student's answer (fresh-marker-worker.mjs) and says yes or
     no; on 28 hand-labelled points it agreed with the examiner on 27 (the 0.6B model used before: 21).
   - Devices without WebGPU, and phones, are told why and keep the key-word marking they had before.
   - Nothing the student writes leaves the device.
   window.FreshMarker = { mount, gate, state, on, check, download, cancel, load, ready, complete, device, reader, model }
   It has the same shape as Quilio's engine (QuilioAI), so js/ai-marker.js and ../local-marker.js use either. */
(function (root) {
  'use strict';
  if (root.FreshMarker || !root.FreshAIGate) return;
  const G = root.FreshAIGate;
  const HERE = new URL('./', document.currentScript.src).href;
  const BASE = 'Qwen3-4B', SIZE_MB = 2263;
  const model = { name: 'Qwen3 4B', size: SIZE_MB * 1e6 };

  /* ---------- state, in the shape the sites already read (QuilioAI's) ---------- */
  // phase: checking · missing · downloading · saved · loading · ready · error · blocked
  const S = { phase: 'checking', saved: false, loaded: 0, total: model.size, error: '' };
  const subs = new Set();
  const set = p => { Object.assign(S, p); subs.forEach(fn => { try { fn(state()); } catch (e) { } }); };
  const state = () => Object.assign({}, S);
  const on = fn => { subs.add(fn); return () => subs.delete(fn); };

  // the page's subject (data-subject on this script's tag): known from the start, so whichever part of the page asks for
  // the marker first gets the subject's own copy
  const SUBJECT = (() => { try { return root.document.currentScript.dataset.subject || ''; } catch (e) { return ''; } })();
  let gateObj = null;
  // the pop-up and the lock; the page says what to lock (its answer boxes and mark buttons)
  function gate(o) {
    o = Object.assign({}, o, { subject: SUBJECT || (o && o.subject) || '' });
    if (!gateObj) {
      gateObj = G.webllm({
        id: 'fresh-marker', base: BASE, sizeMB: SIZE_MB, noPhones: true,
        subject: o.subject, note: o.note || (o.subject ? 'It is ' + o.subject + '’s own AI marker. Each subject has its own download.' : ''), intro: o.intro, waiting: o.waiting,
        fallback: o.fallback || 'by key words from the mark scheme', without: o.without, lock: o.lock || ''
      });
      gateObj.on(g => {
        const map = { checking: 'checking', missing: 'missing', downloading: 'downloading', loading: 'downloading', ready: engine ? 'ready' : 'saved', error: 'error', blocked: 'blocked' };
        set({ phase: map[g.phase] || g.phase, saved: g.phase === 'ready' || S.saved, loaded: g.loaded, total: g.total || S.total, error: g.error || '' });
      });
    } else if (o.lock) gateObj.lockAlso(o.lock);
    return gateObj;
  }
  // o.ctx: the longest prompt and reply this page needs, in tokens (more memory on the graphics chip)
  let ctx = 4096;
  const mount = o => { if (o && o.ctx > ctx && !engine) ctx = o.ctx; return gate(o); };

  /* ---------- the engine: one worker, loaded once ---------- */
  let worker = null, engine = false, loadP = null, nextId = 0;
  const pending = new Map();
  function spawn() {
    if (worker) return worker;
    worker = new Worker(HERE + 'fresh-marker-worker.mjs?v=26', { type: 'module', name: gate().subject || '' });
    worker.onmessage = ({ data }) => {
      if (data.id != null && pending.has(data.id)) {
        const p = pending.get(data.id); pending.delete(data.id);
        if (data.lost) { engine = false; set({ phase: 'saved' }); }
        data.error ? p.no(Object.assign(new Error(data.error), { lost: !!data.lost })) : p.yes('text' in data ? data.text : data.pYes);
        return;
      }
      if (loadP && loadP.watch) loadP.watch(data);
    };
    worker.onerror = () => { const e = new Error('The AI marker stopped. Reload the page to try again.'); pending.forEach(p => p.no(e)); pending.clear(); if (loadP && loadP.fail) loadP.fail(e); worker = null; engine = false; };
    return worker;
  }
  function load() {
    if (engine) return Promise.resolve();
    if (loadP) return loadP.p;
    const g = gate();
    const it = {};
    it.p = new Promise((yes, no) => {
      it.fail = no;
      it.watch = d => { if (d.ready) { engine = true; set({ phase: 'ready', saved: true }); yes(); } else if (d.error) no(new Error(d.error)); };
      if (!g.ready()) return no(new Error('The AI marker is not downloaded on this device.'));
      set({ phase: 'loading' });
      G.webllmModel(BASE).then(m => spawn().postMessage({ type: 'load', model: m, ctx }));
    }).catch(e => { set({ phase: S.saved ? 'saved' : 'error', error: e.message }); throw e; }).finally(() => { loadP = null; });
    loadP = it;
    return it.p;
  }
  const ready = () => engine;
  // one request to the worker; if the graphics device was lost on the way, load the model again (it is saved) and ask once more
  async function send(msg) {
    for (let tries = 0; ; tries++) {
      await load();
      const id = ++nextId;
      try { return await new Promise((yes, no) => { pending.set(id, { yes, no }); spawn().postMessage(Object.assign({ id }, msg)); }); }
      catch (e) { if (!e.lost || tries) throw e; }
    }
  }
  // one point: req is the reader's prompt ({ question, answer, claim }); resolves { top: [{ yes, no }], text } like QuilioAI.complete
  async function complete(req, o) {
    await load();
    if (o && o.signal && o.signal.aborted) throw Object.assign(new Error('aborted'), { name: 'AbortError' });
    const p = await send(Object.assign({ type: 'check' }, req));
    if (p == null) return { text: '', top: null };
    const lp = x => Math.log(Math.max(1e-9, x));
    return { text: p >= 0.5 ? 'yes' : 'no', top: [{ yes: lp(p), no: lp(1 - p) }] };
  }
  // a free reply to a conversation (messages: [{ role, content }]); resolves the text. o.think lets the model reason
  // first (Qwen3's thinking; slower, and the reasoning is dropped from the text); o.json, a JSON schema, keeps the reply to that shape (not with o.think)
  async function chat(messages, o) {
    return send({ type: 'chat', messages, max_tokens: o && o.max_tokens, think: !!(o && o.think), json: o && o.json });
  }
  // how a mark-scheme point is put to the model, and how its reply is read (the markers' "reader")
  const reader = {
    yesAt: 0.5, split: false,
    promptFor: (question, answer, claim) => ({ question: String(question || ''), answer: String(answer || ''), claim: String(claim || '') }),
    pYes: top => { const t = top && top[0]; if (!t) return null; const e = v => Number.isFinite(+v) ? Math.exp(+v) : 0, y = e(t.yes), n = e(t.no); return y + n > 0 ? y / (y + n) : null; },
    readVerdict: t => /^\s*yes/i.test(String(t || '')) ? true : /^\s*no/i.test(String(t || '')) ? false : null
  };
  const check = () => gate().recheck().then(() => gate().ready());
  const download = () => { const g = gate(); return g.ready() ? Promise.resolve(true) : g.ensure().then(() => true); };
  const cancel = () => { };
  const device = () => ({ blocked: S.phase === 'blocked' ? (gate().state().why || 'This device cannot run the AI marker.') : '' });

  root.FreshMarker = { mount, gate, state, on, check, download, cancel, load, ensure: () => download().then(load), ready, complete, chat, device, reader, model };
})(typeof window !== 'undefined' ? window : globalThis);
