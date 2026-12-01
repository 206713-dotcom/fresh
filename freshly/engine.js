/* Freshly AI engine: runs the small on-device language model for Freshly (freshly/freshly.js).
   It lives in freshly/engine.html, a hidden frame on the same origin, and talks to its parent with postMessage only:
   it answers only its own parent, and only when that parent is this same origin.

   One model for the whole site: Qwen3 0.6B (Q4_K_M GGUF, Apache-2.0), the same file, address and cache as the Quilio
   Tutor and the Chemistry answer marker (subjects/chemistry/js/fresh-ai-model.js), so one ~400 MB download serves all
   of Fresh. It is downloaded once from Hugging Face at a pinned revision, checked against its SHA-256 while it streams
   in, and kept as one entry in Cache Storage "fresh-ai-models-v1", keyed by that address. A copy saved by an older
   Quilio Tutor ("quilio-local-tutor-v3") is checked and moved across instead of downloaded again. Freshly's old model
   (Qwen2.5 0.5B, cache "freshly-model-v1") is a different file: Freshly offers to remove it.
   It runs through wllama (llama.cpp compiled to WebAssembly, WebGPU where the browser has it), the same runtime and
   version as the other Fresh AIs. Qwen3's thinking mode is off: the prompt ends with an empty think block, which is
   exactly what Qwen3's chat template writes for enable_thinking=false. Questions and answers never leave the device. */

export const MODEL = {
  name: 'Qwen3 0.6B (Q4_K_M)',
  licence: 'Apache-2.0 licence',
  revision: '50968a4468ef4233ed78cd7c3de230dd1d61a56b',
  url: 'https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/resolve/50968a4468ef4233ed78cd7c3de230dd1d61a56b/Qwen3-0.6B-Q4_K_M.gguf',
  size: 396705472,
  sha256: 'ac2d97712095a558e31573f62f466a3f9d93990898b0ec79d7c974c1780d524a',
};
export const CACHE = 'fresh-ai-models-v1';
// where older versions of Fresh saved this same file (checked, then moved into CACHE)
export const LEGACY = [{ cache: 'quilio-local-tutor-v3', urls: [MODEL.url, 'https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/resolve/main/Qwen3-0.6B-Q4_K_M.gguf'] }];
// Freshly's previous model (Qwen2.5 0.5B): a different file, only ever offered for removal
export const OLD_CACHE = 'freshly-model-v1';
export const OLD_SIZE = 397808192;
const WLLAMA = 'https://cdn.jsdelivr.net/npm/@wllama/wllama@3.13.0/esm/';

// Qwen3's chat format with thinking switched off: exactly what its template writes for enable_thinking=false
export function chatPrompt(messages) {
  let p = '';
  for (const m of messages) p += `<|im_start|>${m.role}\n${m.content}<|im_end|>\n`;
  return p + '<|im_start|>assistant\n<think>\n\n</think>\n\n';
}

/* ---------- SHA-256, fed chunk by chunk as the download streams (WebCrypto cannot hash a stream) ---------- */
const K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2]);
export class Sha256 {
  constructor() { this.h = new Int32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]); this.buf = new Uint8Array(64); this.n = 0; this.len = 0; this.w = new Int32Array(64); }
  update(data) {
    let i = 0; this.len += data.length;
    if (this.n) { const take = Math.min(64 - this.n, data.length); this.buf.set(data.subarray(0, take), this.n); this.n += take; i = take; if (this.n < 64) return this; this.block(this.buf, 0); this.n = 0; }
    for (; i + 64 <= data.length; i += 64) this.block(data, i);
    if (i < data.length) { this.buf.set(data.subarray(i), 0); this.n = data.length - i; }
    return this;
  }
  block(d, o) {
    const w = this.w, H = this.h;
    for (let j = 0; j < 16; j++, o += 4) w[j] = (d[o] << 24) | (d[o + 1] << 16) | (d[o + 2] << 8) | d[o + 3];
    for (let j = 16; j < 64; j++) {
      const x = w[j - 15], y = w[j - 2];
      w[j] = (w[j - 16] + (((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3)) + w[j - 7] + (((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10))) | 0;
    }
    let a = H[0], b = H[1], c = H[2], e = H[4], f = H[5], g = H[6], h = H[7], dd = H[3];
    for (let j = 0; j < 64; j++) {
      const t1 = (h + (((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7))) + ((e & f) ^ (~e & g)) + K[j] + w[j]) | 0;
      const t2 = ((((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10))) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      h = g; g = f; f = e; e = (dd + t1) | 0; dd = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + dd) | 0;
    H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  hex() {
    const bits = this.len * 8, pad = new Uint8Array(((this.n + 9 + 63) >> 6) * 64 - this.n);
    pad[0] = 0x80;
    const hi = Math.floor(bits / 0x100000000), lo = bits >>> 0, L = pad.length;
    pad[L - 8] = hi >>> 24; pad[L - 7] = hi >>> 16; pad[L - 6] = hi >>> 8; pad[L - 5] = hi;
    pad[L - 4] = lo >>> 24; pad[L - 3] = lo >>> 16; pad[L - 2] = lo >>> 8; pad[L - 1] = lo;
    const len = this.len; this.update(pad); this.len = len;
    return Array.from(this.h, v => (v >>> 0).toString(16).padStart(8, '0')).join('');
  }
}

/* ---------- the engine (only in the browser, only inside Fresh) ---------- */
if (typeof window !== 'undefined' && typeof document !== 'undefined') boot();

function boot() {
  const ORIGIN = location.origin;
  const framed = window.parent && window.parent !== window;
  if (!framed) { document.body.textContent = 'This page is part of Freshly, the Fresh helper, and only works inside Fresh.'; return; }
  let state = 'none', dl = null, engine = null, loading = null, checking = null, chain = Promise.resolve(), current = null, old = false, backend = '';

  const post = msg => { try { window.parent.postMessage({ freshly: 1, ...msg }, ORIGIN); } catch (e) { } };
  const status = extra => post({ type: 'status', state, old, backend, model: { name: MODEL.name, size: MODEL.size, licence: MODEL.licence }, ...(extra || {}) });
  const friendly = e => {
    const m = String((e && (e.message || e.name)) || e || '');
    if (e && e.name === 'QuotaExceededError' || /quota|storage/i.test(m)) return 'There isn’t enough free storage on this device for Freshly AI (it needs about 400 MB).';
    if (e && e.name === 'AbortError') return '';
    if (/fetch|network|load failed/i.test(m)) return 'The connection dropped. Check your internet and try again.';
    if (/memory|allocation|out of bounds|wasm/i.test(m)) return 'This device ran out of memory loading Freshly AI. Instant answers still work.';
    return m.slice(0, 160) || 'Something went wrong. Please try again.';
  };
  const has = async name => { try { return await caches.has(name); } catch (e) { return false; } };
  // the shared format: one entry, keyed by the pinned address, with the checked SHA-256 in a header
  const modelResponse = blob => new Response(blob, { headers: { 'content-type': 'application/octet-stream', 'content-length': String(blob.size), 'x-fresh-sha256': MODEL.sha256 } });
  async function hashBlob(blob) {
    const s = new Sha256(), STEP = 8 << 20;
    for (let o = 0; o < blob.size; o += STEP) { s.update(new Uint8Array(await blob.slice(o, o + STEP).arrayBuffer())); post({ type: 'progress', loaded: Math.min(blob.size, o + STEP), total: blob.size, verifying: true }); }
    return s.hex();
  }
  // The saved model as a Blob (read from disk, not copied into memory), or null. A copy without the checked-hash
  // header (saved by some other page) is hashed once and saved again with it; a wrong or partial copy is removed.
  async function savedBlob() {
    if (!(await has(CACHE))) return null;
    const c = await caches.open(CACHE), r = await c.match(MODEL.url).catch(() => null);
    if (!r) return null;
    const b = await r.blob().catch(() => null);
    if (!b || b.size !== MODEL.size) { try { await c.delete(MODEL.url); } catch (e) { } return null; }
    if (r.headers.get('x-fresh-sha256') === MODEL.sha256) return b;
    state = 'verifying'; status();
    if ((await hashBlob(b)) !== MODEL.sha256) { try { await c.delete(MODEL.url); } catch (e) { } return null; }
    try { await c.put(MODEL.url, modelResponse(b)); } catch (e) { }
    return b;
  }
  // an older Quilio Tutor saved the same file: check it, move it across, reuse it (one copy on the device, not two)
  async function adoptLegacy() {
    for (const L of LEGACY) {
      if (!(await has(L.cache))) continue;
      const c = await caches.open(L.cache);
      for (const u of L.urls) {
        const r = await c.match(u).catch(() => null); if (!r) continue;
        const b = await r.blob().catch(() => null); if (!b || b.size !== MODEL.size) continue;
        state = 'verifying'; status();
        if ((await hashBlob(b).catch(() => '')) !== MODEL.sha256) continue;
        await (await caches.open(CACHE)).put(MODEL.url, modelResponse(b));
        try { await c.delete(u); if (!(await c.keys()).length) await caches.delete(L.cache); } catch (e) { }
        return true;
      }
    }
    return false;
  }
  // is the model on this device? (the shared cache first, then the legacy one)
  function cached() {
    if (checking) return checking;
    checking = (async () => {
      try {
        old = await has(OLD_CACHE);
        if (await savedBlob()) return true;
        return await adoptLegacy();
      } catch (e) { return false; }
    })().finally(() => { checking = null; });
    return checking;
  }
  async function check() {
    if (state !== 'none') return status();
    state = 'checking'; status();
    const ok = await cached();
    if (state === 'checking' || state === 'verifying') state = ok ? 'downloaded' : 'none';
    status();
  }

  async function download() {
    if (dl || state === 'loading' || state === 'loaded') return status();
    if (await cached()) { state = 'downloaded'; return status(); }
    try {
      const est = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate() : null;
      if (est && est.quota && est.quota - (est.usage || 0) < MODEL.size * 1.05) { state = 'none'; return status({ error: friendly({ name: 'QuotaExceededError' }) }); }
    } catch (e) { }
    const ctl = new AbortController(); dl = ctl;
    state = 'downloading'; status({ loaded: 0, total: MODEL.size });
    try {
      const res = await fetch(MODEL.url, { signal: ctl.signal, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' });
      if (!res.ok || !res.body) throw new Error(`The model download is unavailable right now (${res.status}). Try again later.`);
      const len = Number(res.headers.get('content-length'));
      if (len && len !== MODEL.size) throw new Error('The model file on the server is not the one Freshly expects, so it was not saved.');
      // hashed and counted as it streams, gathered in 32 MB pieces, and saved as one entry only once the hash matches
      const sha = new Sha256(), reader = res.body.getReader(), pieces = [];
      let got = 0, last = 0, magic = '', chunk = [], chunkBytes = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!magic) magic = String.fromCharCode(...value.subarray(0, 4));
        sha.update(value); got += value.length;
        if (got > MODEL.size) throw new Error('The model file is larger than expected, so it was not saved.');
        chunk.push(value); chunkBytes += value.length;
        if (chunkBytes >= 32 << 20) { pieces.push(new Blob(chunk)); chunk = []; chunkBytes = 0; }
        const now = performance.now(); if (now - last > 250) { last = now; post({ type: 'progress', loaded: got, total: MODEL.size }); }
      }
      if (chunk.length) pieces.push(new Blob(chunk));
      post({ type: 'progress', loaded: got, total: MODEL.size });
      // only a file that matches the pinned size, the GGUF header and the SHA-256 is ever saved
      if (got !== MODEL.size || magic !== 'GGUF' || sha.hex() !== MODEL.sha256) throw new Error('The download was damaged, so it was not saved. Please try again.');
      await (await caches.open(CACHE)).put(MODEL.url, modelResponse(new Blob(pieces)));
      try { if (navigator.storage && navigator.storage.persist && !(await navigator.storage.persisted())) navigator.storage.persist().catch(() => { }); } catch (e) { }
      state = 'downloaded'; status();
    } catch (e) {
      state = 'none'; status({ error: ctl.signal.aborted ? '' : friendly(e) });
    } finally { dl = null; }
  }

  async function load() {
    if (engine) return engine;
    if (loading) return loading;
    loading = (async () => {
      const blob = (await savedBlob()) || ((await adoptLegacy()) ? await savedBlob() : null);
      if (!blob) throw new Error('Freshly AI is not downloaded yet.');
      state = 'loading'; status();
      const { Wllama } = await import(WLLAMA + 'index.js');
      const start = async params => {
        const w = new Wllama({ default: WLLAMA + 'wasm/wllama.wasm' }, { suppressNativeLog: true, logger: { debug() { }, log() { }, warn: (...a) => console.warn(...a), error: (...a) => console.error(...a) } });
        try { w.setCompat('default', 'firefox_safari'); } catch (e) { }
        try { await w.loadModel([blob], params); return w; } catch (e) { try { await w.exit(); } catch (x) { } throw e; }
      };
      let w; backend = 'gpu';
      try { w = await start({ n_ctx: 2048 }); try { if (!w.isSupportWebGPU()) backend = 'cpu'; } catch (e) { } }
      catch (e) { w = await start({ n_ctx: 2048, n_gpu_layers: 0 }); backend = 'cpu'; }   // WebGPU failed: the processor
      engine = w; state = 'loaded'; status();
      return w;
    })();
    try { return await loading; }
    catch (e) { state = (await cached()) ? 'downloaded' : 'none'; status({ error: friendly(e) }); throw e; }
    finally { loading = null; }
  }

  function ask(d) {
    const id = String(d.id || '').slice(0, 24);
    const messages = (Array.isArray(d.messages) ? d.messages : [])
      .filter(m => m && (m.role === 'system' || m.role === 'user') && typeof m.content === 'string')
      .slice(0, 4).map(m => ({ role: m.role, content: m.content.replace(/<\|[^|>]*\|>/g, '').slice(0, 6000) }));
    if (!id || !messages.length) return;
    if (current) current.ctl.abort();
    const job = { id, ctl: new AbortController() }; current = job;
    // one completion at a time: a new question waits for the previous one to stop
    chain = chain.then(async () => {
      if (job.ctl.signal.aborted) return post({ type: 'fail', id, error: 'stopped' });
      try {
        const w = await load(), t0 = performance.now();
        let text = '', last = 0;
        const out = await w.createCompletion({ prompt: chatPrompt(messages), temperature: 0.2, penalty_repeat: 1.1, max_tokens: Math.max(16, Math.min(260, Number(d.max) || 160)), stop: ['<|im_end|>', '<|im_start|>'], stream: true, abortSignal: job.ctl.signal });
        if (out && typeof out[Symbol.asyncIterator] === 'function') {
          for await (const c of out) {
            const ch = c && c.choices && c.choices[0], piece = ch && (ch.text || (ch.delta && ch.delta.content));
            if (piece) { text += piece; const now = performance.now(); if (now - last > 150) { last = now; post({ type: 'chunk', id, text }); } }
          }
        } else text = (out && out.choices && out.choices[0] && (out.choices[0].text || (out.choices[0].message && out.choices[0].message.content))) || '';
        post(job.ctl.signal.aborted ? { type: 'fail', id, error: 'stopped' } : { type: 'reply', id, text: String(text), ms: Math.round(performance.now() - t0) });
      } catch (e) { post({ type: 'fail', id, error: friendly(e) || 'stopped' }); }
      finally { if (current === job) current = null; }
    });
  }

  async function remove() {
    if (dl) dl.abort();
    if (current) current.ctl.abort();
    try { if (engine) await engine.exit(); } catch (e) { }
    engine = null; backend = '';
    // only this model's entry: the shared cache may hold other Fresh models one day
    try { const c = await caches.open(CACHE); await c.delete(MODEL.url); if (!(await c.keys()).length) await caches.delete(CACHE); } catch (e) { }
    state = 'none'; status();
  }
  async function removeOld() { try { await caches.delete(OLD_CACHE); } catch (e) { } old = false; status(); }

  addEventListener('message', e => {
    // only Freshly, in the page that holds this frame, on this same origin
    if (e.source !== window.parent || e.origin !== ORIGIN) return;
    const d = e.data; if (!d || d.freshly !== 1 || typeof d.type !== 'string') return;
    if (d.type === 'status') check();
    else if (d.type === 'download') download();
    else if (d.type === 'cancel') { if (dl) dl.abort(); }
    else if (d.type === 'load') load().catch(() => { });
    else if (d.type === 'ask') ask(d);
    else if (d.type === 'abort') { if (current && current.id === d.id) current.ctl.abort(); }
    else if (d.type === 'remove') remove();
    else if (d.type === 'remove-old') removeOld();
  });
  post({ type: 'hello' });
}
