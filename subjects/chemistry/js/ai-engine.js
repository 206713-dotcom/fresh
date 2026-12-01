/* Quilio: the on-device AI engine, shared by the Tutor (js/local-tutor.js) and the answer marker (js/ai-marker.js).
   - One model for all of Fresh: window.FreshAIModel (js/fresh-ai-model.js), pinned to a Hugging Face commit.
   - It is downloaded only when the student presses a Download button, checked with SHA-256 while it downloads, and
     saved in Cache Storage ("fresh-ai-models-v1", keyed by the pinned address). Nothing is downloaded by itself.
   - A copy saved by an older Tutor (cache "quilio-local-tutor-v3") is checked, moved across and reused.
   - One engine (wllama: llama.cpp in WebAssembly, WebGPU when there is one) is loaded once and shared; completions
     run one at a time through a queue, so the Tutor and the marker never talk over each other.
   Privacy: questions and answers never leave the browser.
   window.QuilioAI = { state, on, check, download, cancel, load, ready, run, complete, device, remove, sha256Hex } */
(function () {
  'use strict';
  const M = window.FreshAIModel; if (!M || window.QuilioAI) return;
  const hasCaches = () => { try { return typeof caches !== 'undefined' && !!caches && typeof caches.open === 'function'; } catch (e) { return false; } };

  /* ---------- SHA-256, fed piece by piece while the file downloads ---------- */
  const K = new Int32Array([0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2]);
  function block(H, W, p, o) {
    let i, a, b, c, d, e, f, g, h;
    for (i = 0; i < 16; i++, o += 4) W[i] = (p[o] << 24) | (p[o + 1] << 16) | (p[o + 2] << 8) | p[o + 3];
    for (i = 16; i < 64; i++) { const x = W[i - 15], y = W[i - 2];
      W[i] = (W[i - 16] + (((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3)) + W[i - 7] + (((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10))) | 0; }
    a = H[0]; b = H[1]; c = H[2]; d = H[3]; e = H[4]; f = H[5]; g = H[6]; h = H[7];
    for (i = 0; i < 64; i++) {
      const t1 = (h + (((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7))) + ((e & f) ^ (~e & g)) + K[i] + W[i]) | 0;
      const t2 = ((((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10))) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0; H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  function Sha256() { this.h = new Int32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]); this.w = new Int32Array(64); this.buf = new Uint8Array(64); this.bl = 0; this.len = 0; }
  Sha256.prototype.update = function (data) {
    const n = data.length; let i = 0; this.len += n;
    if (this.bl) { while (this.bl < 64 && i < n) this.buf[this.bl++] = data[i++]; if (this.bl === 64) { block(this.h, this.w, this.buf, 0); this.bl = 0; } }
    for (; i + 64 <= n; i += 64) block(this.h, this.w, data, i);
    while (i < n) this.buf[this.bl++] = data[i++];
    return this;
  };
  Sha256.prototype.hex = function () {
    const buf = this.buf; let bl = this.bl; buf[bl++] = 0x80;
    if (bl > 56) { buf.fill(0, bl); block(this.h, this.w, buf, 0); bl = 0; }
    buf.fill(0, bl, 56); const bits = this.len * 8, hi = Math.floor(bits / 4294967296), lo = bits >>> 0;
    buf[56] = hi >>> 24; buf[57] = hi >>> 16; buf[58] = hi >>> 8; buf[59] = hi; buf[60] = lo >>> 24; buf[61] = lo >>> 16; buf[62] = lo >>> 8; buf[63] = lo;
    block(this.h, this.w, buf, 0);
    let out = ''; for (let i = 0; i < 8; i++) out += (this.h[i] >>> 0).toString(16).padStart(8, '0'); return out;
  };
  const sha256Hex = bytes => new Sha256().update(bytes).hex();
  async function hashBlob(blob, onBytes) {
    const s = new Sha256(), STEP = 8 * 1048576;
    for (let o = 0; o < blob.size; o += STEP) { s.update(new Uint8Array(await blob.slice(o, o + STEP).arrayBuffer())); if (onBytes) onBytes(Math.min(blob.size, o + STEP)); }
    return s.hex();
  }

  /* ---------- state, shown by the notice and the Tutor ---------- */
  // phase: unknown · checking · missing · downloading · verifying · saved · loading · ready · error
  const S = { phase: 'unknown', saved: false, loaded: 0, total: M.size, error: '', backend: '' };
  const subs = new Set();
  function set(p) { Object.assign(S, p); subs.forEach(fn => { try { fn(state()); } catch (e) { } }); }
  const state = () => Object.assign({}, S);
  const on = fn => { subs.add(fn); return () => subs.delete(fn); };

  async function openCache(name) { if (!hasCaches()) return null; try { return await caches.open(name); } catch (e) { return null; } }
  const modelResponse = blob => new Response(blob, { headers: { 'content-type': 'application/octet-stream', 'content-length': String(blob.size), 'x-fresh-sha256': M.sha256 } });
  // the saved model as a Blob (read from disk, not copied into memory), or null
  async function savedBlob() {
    const c = await openCache(M.cache); if (!c) return null;
    const r = await c.match(M.url).catch(() => null); if (!r) return null;
    const b = await r.blob().catch(() => null);
    if (b && b.size === M.size) return b;
    try { await c.delete(M.url); } catch (e) { }   // a partial or damaged copy is never used
    return null;
  }
  async function savedHere() {
    const c = await openCache(M.cache); if (!c) return false;
    const r = await c.match(M.url).catch(() => null); if (!r) return false;
    const len = +r.headers.get('content-length'); return !len || len === M.size;
  }
  // an older Tutor saved the same file under the unpinned address: check it, move it across, reuse it
  async function adoptLegacy() {
    if (!hasCaches()) return false;
    for (const name of M.legacyCaches || []) {
      let has = false; try { has = await caches.has(name); } catch (e) { }
      if (!has) continue;
      const c = await openCache(name); if (!c) continue;
      for (const u of M.legacyUrls || []) {
        const r = await c.match(u).catch(() => null); if (!r) continue;
        const b = await r.blob().catch(() => null); if (!b || b.size !== M.size) continue;
        set({ phase: 'verifying', loaded: 0, total: b.size });
        let sum = ''; try { sum = await hashBlob(b, n => set({ loaded: n })); } catch (e) { continue; }
        if (sum !== M.sha256) continue;
        const shared = await openCache(M.cache); if (!shared) return false;
        try { await shared.put(M.url, modelResponse(b)); } catch (e) { return false; }
        try { await c.delete(u); if (!(await c.keys()).length) await caches.delete(name); } catch (e) { }   // one copy on the device, not two
        return true;
      }
    }
    return false;
  }
  let checkP = null;
  // is the model saved on this device? (looks in the shared cache, then in the legacy one)
  function check() {
    if (S.saved) return Promise.resolve(true);
    if (checkP) return checkP;
    if (S.phase === 'unknown') set({ phase: 'checking' });
    checkP = (async () => {
      let ok = false;
      try { ok = (await savedHere()) || (await adoptLegacy()); } catch (e) { ok = false; }
      if (S.phase === 'checking' || S.phase === 'verifying') set({ phase: ok ? 'saved' : 'missing', saved: ok });
      else if (ok) set({ saved: true });
      return ok;
    })().finally(() => { checkP = null; });
    return checkP;
  }

  /* ---------- the download (only ever started by the student) ---------- */
  let dlP = null, ctl = null;
  function friendly(e) {
    const n = e && (e.name || ''), m = String((e && e.message) || e || '');
    if (n === 'AbortError') return 'Download cancelled.';
    if (n === 'QuotaExceededError' || /quota/i.test(m)) return 'There is not enough free storage on this device for the AI (about ' + Math.round(M.size / 1e6) + ' MB).';
    if (/Failed to fetch|NetworkError|network|load failed/i.test(m)) return 'The connection dropped. Check the internet and try again.';
    return m || 'Something went wrong.';
  }
  function download(onProgress) {
    if (S.saved) return Promise.resolve(true);
    if (dlP) return dlP;
    const off = onProgress ? on(onProgress) : null;
    dlP = (async () => {
      if (await check()) return true;
      if (!hasCaches()) throw new Error('This browser window cannot save the AI (private browsing, or site data is blocked).');
      try { const est = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate() : null;
        if (est && est.quota && est.quota - (est.usage || 0) < M.size * 1.05) throw Object.assign(new Error('quota'), { name: 'QuotaExceededError' }); } catch (e) { if (e && e.name === 'QuotaExceededError') throw e; }
      ctl = typeof AbortController === 'function' ? new AbortController() : null;
      set({ phase: 'downloading', loaded: 0, total: M.size, error: '' });
      const res = await fetch(M.url, { signal: ctl && ctl.signal, credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' });
      if (!res.ok || !res.body || !res.body.getReader) throw new Error('The download did not start (' + res.status + ').');
      const len = +res.headers.get('content-length'); if (len && len !== M.size) throw new Error('The AI file on the server is not the expected one, so it was not saved.');
      const reader = res.body.getReader(), sha = new Sha256(), parts = []; let chunk = [], chunkBytes = 0, got = 0, last = 0;
      for (;;) {
        const { done, value } = await reader.read(); if (done) break;
        sha.update(value); got += value.length; chunk.push(value); chunkBytes += value.length;
        if (got > M.size) throw new Error('The AI file is larger than expected, so it was not saved.');
        if (chunkBytes >= 32 * 1048576) { parts.push(new Blob(chunk)); chunk = []; chunkBytes = 0; }
        const now = Date.now(); if (now - last > 200) { last = now; set({ loaded: got }); }
      }
      if (chunk.length) parts.push(new Blob(chunk));
      set({ phase: 'verifying', loaded: got });
      if (got !== M.size || sha.hex() !== M.sha256) throw new Error('The download was damaged, so it was not saved. Please try again.');
      const c = await openCache(M.cache); if (!c) throw new Error('This browser window cannot save the AI.');
      await c.put(M.url, modelResponse(new Blob(parts)));
      try { if (navigator.storage && navigator.storage.persisted && !(await navigator.storage.persisted()) && navigator.storage.persist && !/Firefox\//.test(navigator.userAgent)) navigator.storage.persist().catch(() => { }); } catch (e) { }
      set({ phase: 'saved', saved: true, loaded: M.size });
      return true;
    })().catch(e => { set({ phase: S.saved ? 'saved' : 'error', error: friendly(e) }); throw e; })
      .finally(() => { dlP = null; ctl = null; if (off) off(); });
    return dlP;
  }
  function cancel() { if (ctl) try { ctl.abort(); } catch (e) { } }

  /* ---------- the engine: loaded once, used by everyone ---------- */
  let engine = null, engineP = null;
  function load(onProgress) {
    if (engine) return Promise.resolve(engine);
    if (engineP) return engineP;
    const off = onProgress ? on(onProgress) : null;
    engineP = (async () => {
      let blob = await savedBlob();
      // not there (any more: site data cleared, or removed elsewhere)? look again, legacy cache included, before giving up
      if (!blob) { set({ saved: false }); if (await check()) blob = await savedBlob(); }
      if (!blob) { set({ phase: 'missing', saved: false }); throw new Error('The Chemistry AI is not downloaded on this device.'); }
      set({ phase: 'loading', error: '' });
      const mod = await import(M.runtime + 'index.js');
      const start = async params => {
        const w = new mod.Wllama({ default: M.runtime + 'wasm/wllama.wasm' });
        try { w.setCompat('default', 'firefox_safari'); } catch (e) { }
        try { await w.loadModel([blob], params); return w; } catch (e) { try { await w.exit(); } catch (x) { } throw e; }
      };
      let w, backend = 'gpu';
      try { w = await start({ n_ctx: 2048 }); try { if (!w.isSupportWebGPU()) backend = 'cpu'; } catch (e) { } }
      catch (e) { w = await start({ n_ctx: 2048, n_gpu_layers: 0 }); backend = 'cpu'; }   // WebGPU failed: the processor
      // warm up, so the first real answer is quick (the reply is forced to plain ASCII: a cut multi-byte token upsets the runtime)
      try { await w.createCompletion({ prompt: '<|im_start|>user\nReply with JSON only: {"ok":"yes"}<|im_end|>\n<|im_start|>assistant\n<think>\n\n</think>\n\n{"ok":"', max_tokens: 2, temperature: 0, stop: ['"'] }); } catch (e) { }
      engine = w; set({ phase: 'ready', saved: true, backend });
      return w;
    })().catch(e => { engineP = null; if (S.phase === 'loading') set({ phase: S.saved ? 'saved' : 'error', error: friendly(e) }); throw e; })
      .finally(() => { if (off) off(); });
    return engineP;
  }
  // download if needed, then load (the Tutor's "Explain simply" button)
  const ensure = onProgress => download(onProgress).then(() => load(onProgress));
  const ready = () => !!engine;

  // one completion at a time, whoever asks
  let queue = Promise.resolve();
  function run(task) { const p = queue.then(() => task()); queue = p.catch(() => { }); return p; }
  // raw completion on a prompt already in the chat format; resolves { text, timings }
  function complete(prompt, o) {
    o = o || {};
    return run(async () => {
      const w = await load();
      if (o.signal && o.signal.aborted) throw Object.assign(new Error('aborted'), { name: 'AbortError' });
      const r = await w.createCompletion(Object.assign({ prompt: String(prompt), max_tokens: o.max_tokens || 8, temperature: 0, stop: o.stop, abortSignal: o.signal }, o.logprobs ? { logprobs: o.logprobs } : {}));
      const c = r && r.choices && r.choices[0], lp = c && c.logprobs;
      // top: for each reply token, its likeliest tokens -> log-probability (asked for with logprobs: n); both reply shapes are read
      const top = !lp ? null : Array.isArray(lp.content) ? lp.content.map(t => { const m = {}; (t.top_logprobs || [t]).forEach(x => { if (x && x.token != null && !(x.token in m)) m[x.token] = x.logprob; }); return m; })
        : Array.isArray(lp.top_logprobs) ? lp.top_logprobs : null;
      return { text: String((c && (c.text || (c.message && c.message.content))) || ''), top, timings: r && r.timings };
    });
  }

  /* ---------- what this device can do (decided before anything is downloaded) ---------- */
  const WASM_SIMD = [0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11];
  const WASM_EXC = [0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 8, 1, 6, 0, 6, 64, 25, 11, 11];
  let dev = null;
  function device() {
    if (dev) return dev;
    const nav = navigator, ua = String(nav.userAgent || ''), touch = +nav.maxTouchPoints || 0, conn = nav.connection || {};
    const W = typeof WebAssembly !== 'undefined' ? WebAssembly : null, valid = b => { try { return !!(W && W.validate(new Uint8Array(b))); } catch (e) { return false; } };
    const ios = /iPhone|iPod|iPad/.test(ua) || (/Macintosh/.test(ua) && touch > 1);
    let coarse = false; try { coarse = matchMedia('(pointer: coarse)').matches; } catch (e) { }
    const small = Math.min(screen.width || 9999, screen.height || 9999) < 600;
    const phone = /iPhone|iPod/.test(ua) || (/Android/.test(ua) && /Mobile/.test(ua)) || (coarse && small);
    const mobile = phone || ios || /Android/.test(ua) || (coarse && touch > 0);
    const mem = +nav.deviceMemory || 0, saveData = !!conn.saveData, cellular = conn.type === 'cellular';
    const blocked = !W ? 'This browser cannot run the Chemistry AI (no WebAssembly).'
      : !valid(WASM_SIMD) || !valid(WASM_EXC) ? (ios ? 'The Chemistry AI needs iOS 16.4 or later.' : 'This browser is too old for the Chemistry AI. Update it, or use a current Chrome, Edge, Firefox or Safari.')
        : !hasCaches() ? 'This browser window cannot save the Chemistry AI (private browsing, or site data is blocked).'
          : mem && mem <= 1 ? 'This device has too little memory for the Chemistry AI.' : '';
    // the download is offered everywhere and never started by itself; on phones, with Data Saver, or on mobile data, the offer says so
    dev = { phone, mobile, ios, saveData, cellular, memory: mem || null, blocked, offer: !blocked, desktop: !mobile };
    return dev;
  }
  async function remove() {
    try { if (engine) await engine.exit(); } catch (e) { }
    engine = null; engineP = null;
    const c = await openCache(M.cache); if (c) try { await c.delete(M.url); } catch (e) { }
    set({ phase: 'missing', saved: false, loaded: 0, backend: '' });
  }

  window.QuilioAI = { model: M, state, on, check, download, cancel, load, ensure, ready, run, complete, device, remove, sha256Hex, hashBlob, Sha256 };
})();
