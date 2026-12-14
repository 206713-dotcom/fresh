// A subject's own AI marker: the worker. It reads one mark-scheme point against a student's answer at a time and says
// how sure it is that the answer makes that point. Each AI is trained on its own subject's mark schemes and runs on the
// processor, so it needs no graphics chip.
// First message: { type: 'who', id, files, whole } (which subject, where its AI is kept, and whether it learned with the
//   whole mark scheme in view)
// Messages in: { type: 'have' }                          -> { have: true | false }
//              { type: 'download' }                      -> { loaded, total } ... { saved: true }
//              { type: 'load' }                          -> { ready: true }
//              { type: 'points', id, stem, rubric, answer } -> { id, scores } (above 0: the point is made)
//              anything that fails                       -> { error } (with the id, when there is one)
const VENDOR = new URL('../business/ocr-test/assets/vendor/', import.meta.url).href;
const MAX = 384;
let MODEL = '', CACHE = '', WHOLE = false;
let session = null, tok = null, ort = null, loading = null, queue = Promise.resolve();

const list = async (cache, net) => { const u = MODEL + 'parts.json', hit = await cache.match(u); if (hit || !net) return hit ? hit.json() : null; const r = await fetch(u, { cache: 'no-cache' }); if (!r.ok) throw new Error('fetch failed (' + r.status + ')'); return r.json(); };
async function have() { if (typeof caches === 'undefined') return false; const c = await caches.open(CACHE), p = await list(c, false); if (!p) return false; for (const f of p.files) if (!(await c.match(MODEL + f.name))) return false; return true; }
async function download() {
  const c = await caches.open(CACHE), p = await list(c, true), total = p.files.reduce((n, f) => n + f.size, 0); let done = 0;
  for (const f of p.files) {
    const u = MODEL + f.name;
    if (!(await c.match(u))) {
      const r = await fetch(u); if (!r.ok) throw new Error('fetch failed (' + r.status + ')');
      const bytes = new Uint8Array(f.size), rd = r.body.getReader(); let n = 0, told = 0;
      for (;;) { const { value, done: end } = await rd.read(); if (end) break; if (n + value.length > f.size) throw new Error('The download was not complete. Try again.'); bytes.set(value, n); n += value.length; if (n - told > 2e6) { told = n; self.postMessage({ loaded: done + n, total }); } }
      const sum = [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))].map(b => b.toString(16).padStart(2, '0')).join('');
      if (n !== f.size || sum !== f.sha256) throw new Error('The download was not complete. Try again.');
      await c.put(u, new Response(bytes));
    }
    done += f.size; self.postMessage({ loaded: done, total });
  }
  await c.put(MODEL + 'parts.json', new Response(JSON.stringify(p)));   // last, so a half-finished download never counts as saved
}
function load() {
  if (session) return Promise.resolve(); if (loading) return loading;
  return loading = (async () => {
    const c = await caches.open(CACHE), p = await list(c, false); if (!p) throw new Error('The AI marker is not downloaded on this device.');
    const get = async n => { const r = await c.match(MODEL + n); if (!r) throw new Error('The AI marker is not downloaded on this device.'); return r; };
    const [O, X] = await Promise.all([import(VENDOR + 'ort/ort.min.mjs'), import(VENDOR + 'transformers/transformers.min.js')]);
    ort = O.default && O.default.InferenceSession ? O.default : O;
    ort.env.wasm.wasmPaths = { mjs: VENDOR + 'ort/ort-wasm-simd-threaded.mjs', wasm: VENDOR + 'ort/ort-wasm-simd-threaded.wasm' };
    ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;
    tok = new X.PreTrainedTokenizer(await (await get('tokenizer.json')).json(), await (await get('tokenizer_config.json')).json());
    const parts = p.files.filter(f => f.name.startsWith('ai.')), all = new Uint8Array(parts.reduce((n, f) => n + f.size, 0)); let at = 0;
    for (const f of parts) { all.set(new Uint8Array(await (await get(f.name)).arrayBuffer()), at); at += f.size; }
    session = await ort.InferenceSession.create(all, { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
  })().finally(() => { loading = null; });
}
// the wording the AI learned from; a point that leans on the one before it ("second", "this") is given that one too
const LEANS = /\b(second|distinct|another|corresponding|different|also|this|it|they|same)\b/i;
const others = (rubric, i) => { const s = rubric.filter((p, j) => j !== i).join('; '); return s ? ` (Judge only this point, not the others: ${Array.from(s).slice(0, 420).join('')})` : ''; };
const say = (rubric, i) => WHOLE ? "The student's answer makes this point: " + rubric[i] + others(rubric, i) : "The student's answer makes this point: " + rubric[i] + (i && LEANS.test(rubric[i]) ? ` (The point before it: ${rubric[i - 1]})` : '');
const ids = t => Array.from(tok.encode(t, { add_special_tokens: false }), Number);
async function points({ stem, rubric, answer }) {
  const a = ids(`Question: ${stem.replace(/\s*\[\d+\]\s*$/, '')}\nStudent's answer: ${answer}`), out = [];
  for (let i = 0; i < rubric.length; i++) {
    const b = ids(say(rubric, i)), x = [1, ...a.slice(0, MAX - 3 - b.length), 2, ...b, 2], n = x.length;
    const r = await session.run({ input_ids: new ort.Tensor('int64', BigInt64Array.from(x, BigInt), [1, n]), attention_mask: new ort.Tensor('int64', new BigInt64Array(n).fill(1n), [1, n]) });
    const [no, yes, unsure] = r.logits.data, m = Math.max(no, unsure);
    out.push(yes - (m + Math.log(Math.exp(no - m) + Math.exp(unsure - m))));
  }
  return out;
}
self.onmessage = ({ data: d }) => {
  const bad = e => self.postMessage({ id: d.id, error: String(e && e.message || e) });
  if (d.type === 'who') { MODEL = d.files; CACHE = 'fresh-ai-' + d.id; WHOLE = !!d.whole; return; }
  if (d.type === 'have') have().then(v => self.postMessage({ have: v }), () => self.postMessage({ have: false }));
  else if (d.type === 'download') download().then(() => self.postMessage({ saved: true }), bad);
  else if (d.type === 'load') load().then(() => self.postMessage({ ready: true }), bad);
  else if (d.type === 'points') queue = queue.then(async () => { try { await load(); self.postMessage({ id: d.id, scores: await points(d) }); } catch (e) { bad(e); } });
};
