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
    business: { name: 'Business', marks: '2-, 4- and 6-mark Paper 1 answers', sizeMB: 265, files: 'https://raw.githubusercontent.com/Junyi-chai/fresh-ai/8b6429b45b3a75f53814d856f201709671178ec0/business/' }
  };
  const tag = document.currentScript, key = tag.dataset.subject, ME = LIST[key];
  if (window.OwnAI || !window.FreshAIGate || !ME) return;
  const HERE = new URL('./', tag.src).href, FILES = window.OWN_AI_FILES || ME.files;   // OWN_AI_FILES: a local copy, for testing
  const make = () => { const w = new Worker(HERE + 'worker.mjs?v=1', { type: 'module' }); w.postMessage({ type: 'who', id: key, files: FILES }); return w; };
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
    id: key + '-ai', name: ME.name + ' AI', subject: ME.name, sizeMB: ME.sizeMB, note: 'This is ' + ME.name + '’s own AI. It marks ' + (ME.marks || ME.name + ' answers') + ' only.',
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
})();
