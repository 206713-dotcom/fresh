/* A subject's own AI marker (worker.mjs): each subject in LIST has a separate AI and a separate download. It runs on the
   student's device and nothing they write is sent anywhere. The pop-up is Fresh's usual one (../../fresh-ai-gate.js).
   A page asks for its subject: <script src="own-ai.js?v=1" data-subject="biology">
   window.OwnAI = { mount(o) -> gate, gate(), load(), points({ stem, rubric, answer }) -> [true | false, ...] }
   The files are in github.com/Junyi-chai/fresh-ai, so the website stays small. The
   address names the exact commit: a new version of an AI has a new address and is never mixed with a saved one. */
(function () {
  'use strict';
  const LIST = {
    biology: { name: 'Biology', sizeMB: 265, files: 'https://raw.githubusercontent.com/Junyi-chai/fresh-ai/c5059c583d4588698cab933f30b6b96c27e71355/biology/' },
    chemistry: { name: 'Chemistry', sizeMB: 265, slot: true, files: 'https://raw.githubusercontent.com/Junyi-chai/fresh-ai/41626d57b1b4a091f71d99177d1842b9c131a64f/chemistry/' },
    'computer-science': { name: 'Computer Science', sizeMB: 265, slot: true, whole: true, files: 'https://raw.githubusercontent.com/Junyi-chai/fresh-ai/41626d57b1b4a091f71d99177d1842b9c131a64f/computer-science/' },
    'coordinated-science': { name: 'Coordinated Science', sizeMB: 265, slot: true, files: 'https://raw.githubusercontent.com/Junyi-chai/fresh-ai/41626d57b1b4a091f71d99177d1842b9c131a64f/coordinated-science/' }
  };
  const tag = document.currentScript, key = tag.dataset.subject, ME = LIST[key];
  if (window.OwnAI || !window.FreshAIGate || !ME) return;
  const HERE = new URL('./', tag.src).href, FILES = window.OWN_AI_FILES || ME.files;   // OWN_AI_FILES: a local copy, for testing
  const make = () => { const w = new Worker(HERE + 'worker.mjs?v=2', { type: 'module' }); w.postMessage({ type: 'who', id: key, files: FILES, whole: ME.whole }); return w; };
  // one short job in a worker of its own (is it saved? · download it)
  let stop = null;
  const job = (type, key, report) => new Promise((yes, no) => {
    const w = make(), end = f => v => { w.terminate(); stop = null; f(v); };
    w.onmessage = ({ data }) => { if (data.error) end(no)(new Error(data.error)); else if (key in data) end(yes)(data[key]); else if (report) report(data); };
    w.onerror = () => end(no)(new Error('The AI marker could not start. Reload the page to try again.'));
    if (report) stop = () => end(no)(Object.assign(new Error('Download cancelled.'), { name: 'AbortError' }));
    w.postMessage({ type });
  });
  let g = null, w = null, loadP = null, next = 0; const wait = new Map();
  const gate = o => g || (g = window.FreshAIGate.create(Object.assign({
    id: key + '-ai', name: ME.name + ' AI', subject: ME.name, sizeMB: ME.sizeMB, note: 'This is ' + ME.name + '’s own AI. It marks ' + ME.name + ' answers only.',
    check: () => job('have', 'have'), download: report => job('download', 'saved', report), cancel: () => { if (stop) stop(); },
    blocked: () => typeof caches === 'undefined' || typeof WebAssembly === 'undefined' ? 'This browser cannot save the AI marker. Use a current Chrome, Edge, Safari or Firefox, outside a private window.' : ''
  }, o)));
  function fail(e) { wait.forEach(p => p.no(e)); wait.clear(); if (w) w.terminate(); w = null; loadP = null; }
  function load() {
    if (loadP) return loadP;
    return loadP = new Promise((yes, no) => {
      w = make();
      w.onmessage = ({ data }) => { const p = wait.get(data.id); if (p) { wait.delete(data.id); data.error ? p.no(new Error(data.error)) : p.yes(data.scores); } else if (data.ready) yes(); else if (data.error) { const e = new Error(data.error); no(e); fail(e); } };
      w.onerror = () => { const e = new Error('The AI marker stopped. Try again.'); no(e); fail(e); };
      w.postMessage({ type: 'load' });
    });
  }
  async function points(q) { await load(); const id = ++next; const s = await new Promise((yes, no) => { wait.set(id, { yes, no }); w.postMessage(Object.assign({ type: 'points', id }, q)); }); window.OwnAI.last = s;
    const one = !/\S\s+\S/.test(q.answer.trim()), best = Math.max(...s);   // a single word can make one point, never two
    return s.map(v => v > 0 && (!one || v === best)); }
  window.OwnAI = { mount: gate, gate: () => gate(), load, points };
  /* ME.slot: Chemistry, Computer Science and Coordinated Science mark through ../chemistry/js/ai-marker.js and
     ../local-marker.js, which ask for window.OwnMarker and put one point at a time to it. This AI reads the whole mark
     scheme at once, so the first point asked marks them all and the others read that result.
     mount({ ..., offer: 'textarea…' }): the boxes that recommend the download when a written answer is started. */
  if (!ME.slot) return;
  const subs = new Set(), phase = { loaded: false, loading: false }, boxes = [];
  let seen = false, last = null;
  const state = () => { const s = gate().state(); return { phase: s.phase !== 'ready' ? s.phase : phase.loaded ? 'ready' : phase.loading ? 'loading' : 'saved', saved: s.phase === 'ready', loaded: s.loaded, total: s.total, error: s.error }; };
  const tell = () => subs.forEach(fn => { try { fn(state()); } catch (e) { } });
  function start() { if (phase.loaded) return load(); phase.loading = true; tell(); return load().then(() => { phase.loaded = true; }).finally(() => { phase.loading = false; tell(); }); }
  function mountSlot(o) {
    const { offer, ...say } = o || {}; Object.keys(say).forEach(k => say[k] === undefined && delete say[k]);
    const made = gate(say); if (say.lock) window.FreshAIGate.create({ id: made.id, lock: say.lock });   // a second script on the page adds its own buttons
    if (!seen) { seen = true; made.on(tell); document.addEventListener('focusin', e => { const b = e.target; if (b.matches && boxes.some(s => b.matches(s))) setTimeout(() => made.offer(b), 0); }); }
    if (offer) boxes.push(offer);
    return made;
  }
  const mark = q => { const k = JSON.stringify(q); if (!last || last.k !== k) { const p = points(q), me = last = { k, p }; p.catch(() => { if (last === me) last = null; }); } return last.p; };
  window.OwnMarker = {
    mount: mountSlot, gate: () => gate(), state, on: fn => { subs.add(fn); return () => subs.delete(fn); },
    check: () => gate().recheck().then(() => gate().ready()), download: () => gate().ensure().then(() => true), cancel: () => { if (stop) stop(); },
    load: start, ready: () => phase.loaded, model: { name: ME.name + ' AI', size: ME.sizeMB * 1e6 },
    device: () => { const s = gate().state(); return { blocked: s.phase === 'blocked' ? s.why : '' }; },
    complete: async q => ({ text: (await mark({ stem: q.stem, rubric: q.rubric, answer: q.answer }))[q.i] ? 'yes' : 'no', top: null }),
    // whole: it was trained on short and odd answers too, so only a blank, copied or cheating answer is turned away first
    reader: { whole: true, yesAt: .5, split: false, promptFor: (stem, answer, point, all, i) => ({ stem, answer, rubric: all || [point], i: all ? i : 0 }), pYes: () => null, readVerdict: t => t === 'yes' ? true : t === 'no' ? false : null }
  };
})();
