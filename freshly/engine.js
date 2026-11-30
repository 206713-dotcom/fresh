/* Freshly AI engine: runs a small instruction-tuned language model on this device for Freshly (freshly/freshly.js).
   It lives in freshly/engine.html, a hidden frame on the same origin, and talks to its parent with postMessage only:
   it answers only its own parent, and only when that parent is this same origin.

   The model (Qwen2.5 0.5B Instruct, Q4_K_M GGUF, Apache-2.0) is downloaded once from Hugging Face at a pinned revision,
   checked against its SHA-256 while it streams in, and kept in Cache Storage ("freshly-model-v1"). It runs on the CPU
   (and WebGPU where the browser has it) through wllama, llama.cpp compiled to WebAssembly, the same runtime and version
   the Economics and Business AI markers use. Questions and answers never leave the device. */

export const MODEL = {
  name: 'Qwen2.5 0.5B Instruct (Q4_K_M)',
  licence: 'Apache-2.0 licence',
  url: 'https://huggingface.co/bartowski/Qwen2.5-0.5B-Instruct-GGUF/resolve/41ba88dbac95fed2528c92514c131d73eb5a174b/Qwen2.5-0.5B-Instruct-Q4_K_M.gguf',
  size: 397808192,
  sha256: '6eb923e7d26e9cea28811e1a8e852009b21242fb157b26149d3b188f3a8c8653',
};
export const CACHE = 'freshly-model-v1';
const WLLAMA = 'https://cdn.jsdelivr.net/npm/@wllama/wllama@3.13.0/esm/';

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
  const OK_KEY = new URL('freshly-model-verified', location.href).href;   // a marker saved only after the checksum matched
  const framed = window.parent && window.parent !== window;
  if (!framed) { document.body.textContent = 'This page is part of Freshly, the Fresh helper, and only works inside Fresh.'; return; }
  let state = 'none', dl = null, engine = null, loading = null, chain = Promise.resolve(), current = null;

  const post = msg => { try { window.parent.postMessage({ freshly: 1, ...msg }, ORIGIN); } catch (e) { } };
  const status = extra => post({ type: 'status', state, model: { name: MODEL.name, size: MODEL.size, licence: MODEL.licence }, ...(extra || {}) });
  const friendly = e => {
    const m = String((e && (e.message || e.name)) || e || '');
    if (e && e.name === 'QuotaExceededError' || /quota|storage/i.test(m)) return 'There isn’t enough free storage on this device for Freshly AI (it needs about 400 MB).';
    if (e && e.name === 'AbortError') return '';
    if (/fetch|network|load failed/i.test(m)) return 'The connection dropped. Check your internet and try again.';
    if (/memory|allocation|out of bounds|wasm/i.test(m)) return 'This device ran out of memory loading Freshly AI. Instant answers still work.';
    return m.slice(0, 160) || 'Something went wrong. Please try again.';
  };

  const PART = 32 << 20;
  const partKey = i => MODEL.url + '?freshly-part=' + i;
  async function marker(c) {
    try { const ok = await c.match(OK_KEY); const m = ok && JSON.parse(await ok.text()); return m && m.sha256 === MODEL.sha256 && Number.isInteger(m.parts) && m.parts > 0 && m.parts < 100 ? m : null; } catch (e) { return null; }
  }
  async function cached() {
    try {
      const c = await caches.open(CACHE), m = await marker(c);
      return !!(m && await c.match(partKey(m.parts - 1)));
    } catch (e) { return false; }
  }

  async function download() {
    if (dl || state === 'loading' || state === 'loaded') return status();
    if (await cached()) { state = 'downloaded'; return status(); }
    try {
      const est = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate() : null;
      if (est && est.quota && est.quota - (est.usage || 0) < MODEL.size * 1.1) { state = 'none'; return status({ error: friendly({ name: 'QuotaExceededError' }) }); }
    } catch (e) { }
    const ctl = new AbortController(); dl = ctl;
    state = 'downloading'; status({ loaded: 0, total: MODEL.size });
    let cache = null;
    try {
      await caches.delete(CACHE);   // start clean: no parts left from an earlier, unfinished download
      cache = await caches.open(CACHE);
      const res = await fetch(MODEL.url, { signal: ctl.signal, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' });
      if (!res.ok || !res.body) throw new Error(`The model download is unavailable right now (${res.status}). Try again later.`);
      const len = Number(res.headers.get('content-length'));
      if (len && len !== MODEL.size) throw new Error('The model file on the server is not the one Freshly expects, so it was not saved.');
      // hashed and counted as it streams, and saved in 32 MB parts (browsers refuse one huge Cache entry, which is why
      // the Business marker's model is in parts too). The parts only count once the marker below is written.
      const sha = new Sha256(), reader = res.body.getReader();
      let got = 0, last = 0, magic = '', chunk = [], chunkBytes = 0, parts = 0;
      const flush = async () => { if (!chunk.length) return; const blob = new Blob(chunk); chunk = []; chunkBytes = 0; await cache.put(partKey(parts), new Response(blob)); parts++; };
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!magic) magic = String.fromCharCode(...value.subarray(0, 4));
        sha.update(value); got += value.length;
        if (got > MODEL.size) throw new Error('The model file is larger than expected, so it was not saved.');
        chunk.push(value); chunkBytes += value.length;
        if (chunkBytes >= PART) await flush();
        const now = performance.now(); if (now - last > 250) { last = now; post({ type: 'progress', loaded: got, total: MODEL.size }); }
      }
      await flush();
      post({ type: 'progress', loaded: got, total: MODEL.size });
      // only a file that matches the pinned size, the GGUF header and the SHA-256 is ever marked as usable
      if (got !== MODEL.size || magic !== 'GGUF' || sha.hex() !== MODEL.sha256) throw new Error('The download was damaged, so it was not saved. Please try again.');
      await cache.put(OK_KEY, new Response(JSON.stringify({ sha256: MODEL.sha256, parts }), { headers: { 'content-type': 'application/json' } }));
      state = 'downloaded'; status();
    } catch (e) {
      try { await caches.delete(CACHE); } catch (x) { }
      state = 'none'; status({ error: ctl.signal.aborted ? '' : friendly(e) });
    } finally { dl = null; }
  }

  async function load() {
    if (engine) return engine;
    if (loading) return loading;
    loading = (async () => {
      if (!(await cached())) throw new Error('Freshly AI is not downloaded yet.');
      state = 'loading'; status();
      const c = await caches.open(CACHE), mark = await marker(c), pieces = [];
      for (let i = 0; mark && i < mark.parts; i++) { const r = await c.match(partKey(i)); if (!r) break; pieces.push(await r.blob()); }
      const blob = new Blob(pieces);   // the parts joined back into the one GGUF file (no copy)
      if (!mark || pieces.length !== mark.parts || blob.size !== MODEL.size) { await caches.delete(CACHE); throw new Error('The saved model was incomplete, so it was removed. Download it again.'); }
      const { Wllama } = await import(WLLAMA + 'index.js');
      const w = new Wllama({ default: WLLAMA + 'wasm/wllama.wasm' }, { suppressNativeLog: true, logger: { debug() { }, log() { }, warn: (...a) => console.warn(...a), error: (...a) => console.error(...a) } });
      try { w.setCompat('default', 'firefox_safari'); } catch (e) { }
      try { await w.loadModel([blob], { n_ctx: 2048 }); } catch (e) { try { await w.exit(); } catch (x) { } throw e; }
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
      .slice(0, 4).map(m => ({ role: m.role, content: m.content.slice(0, 5000) }));
    if (!id || !messages.length) return;
    if (current) current.ctl.abort();
    const job = { id, ctl: new AbortController() }; current = job;
    // one completion at a time: a new question waits for the previous one to stop
    chain = chain.then(async () => {
      if (job.ctl.signal.aborted) return post({ type: 'fail', id, error: 'stopped' });
      try {
        const w = await load();
        let text = '', last = 0;
        const out = await w.createChatCompletion({ messages, temperature: 0.2, max_tokens: Math.max(16, Math.min(220, Number(d.max) || 150)), stream: true, abortSignal: job.ctl.signal });
        if (out && typeof out[Symbol.asyncIterator] === 'function') {
          for await (const c of out) {
            const piece = c && c.choices && c.choices[0] && c.choices[0].delta && c.choices[0].delta.content;
            if (piece) { text += piece; const now = performance.now(); if (now - last > 150) { last = now; post({ type: 'chunk', id, text }); } }
          }
        } else text = (out && out.choices && out.choices[0] && out.choices[0].message && out.choices[0].message.content) || '';
        post(job.ctl.signal.aborted ? { type: 'fail', id, error: 'stopped' } : { type: 'reply', id, text: String(text) });
      } catch (e) { post({ type: 'fail', id, error: friendly(e) || 'stopped' }); }
      finally { if (current === job) current = null; }
    });
  }

  async function remove() {
    if (dl) dl.abort();
    if (current) current.ctl.abort();
    try { if (engine) await engine.exit(); } catch (e) { }
    engine = null;
    try { await caches.delete(CACHE); } catch (e) { }
    state = 'none'; status();
  }

  addEventListener('message', e => {
    // only Freshly, in the page that holds this frame, on this same origin
    if (e.source !== window.parent || e.origin !== ORIGIN) return;
    const d = e.data; if (!d || d.freshly !== 1 || typeof d.type !== 'string') return;
    if (d.type === 'status') { if (state === 'none') cached().then(ok => { if (ok && state === 'none') state = 'downloaded'; status(); }); else status(); }
    else if (d.type === 'download') download();
    else if (d.type === 'cancel') { if (dl) dl.abort(); }
    else if (d.type === 'load') load().catch(() => { });
    else if (d.type === 'ask') ask(d);
    else if (d.type === 'abort') { if (current && current.id === d.id) current.ctl.abort(); }
    else if (d.type === 'remove') remove();
  });
  post({ type: 'hello' });
}
