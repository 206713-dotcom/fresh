/* Local AI on every device: capability decisions and download resume logic for the
 * EcBiz Economics marker (subjects/economics/marking-model-cache.js + trained-marker.js)
 * and the EcBiz Business marker (subjects/business/js/views/ai-marker.js).
 * Everything here is mocked: no model, no network, no browser. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const econ = await import('../subjects/economics/marking-model-cache.js');
const businessSource = readFileSync(new URL('../subjects/business/js/views/ai-marker.js', import.meta.url), 'utf8');

const UA = {
  iphone: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1',
  iphoneChrome: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/126.0 Mobile/15E148 Safari/604.1',
  ipadDesktop: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15',
  android: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36',
  androidTablet: 'Mozilla/5.0 (Linux; Android 13; SM-X200) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  chromebook: 'Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  winChrome: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  winEdge: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36 Edg/126.0.0.0',
  winFirefox: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:128.0) Gecko/20100101 Firefox/128.0',
  macSafari: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15',
};
const GPU_OK = { available: true, maxBufferSize: 2 ** 31, maxStorageBufferBindingSize: 2 ** 31 - 4 };
const base = over => ({
  ua: UA.winChrome, touch: 0, wasm: true, simd: true, exceptions: true, jspi: true, mem64: true, threads: false,
  deviceMemory: 8, saveData: false, cellular: false, slowNetwork: false, cacheStorage: true,
  gpu: GPU_OK, storage: { quota: 10e9, usage: 1e8 }, crashed: null, ...over,
});
const ECON_MODEL = { bytes: econ.modelBytes, extraBytes: econ.checkerBytes, cachedBytes: 0, kvBytes: 50e6, runtimeBytes: 200e6 };

/* the Business marker, executed for real in a sandbox, exposes the same decision */
function loadBusiness(extra = {}) {
  const EC = { esc: v => String(v == null ? '' : v), register: () => {}, store: { get: () => false, set: () => {} } };
  const windowObj = { location: { protocol: 'https:' }, EC };
  const sandbox = {
    window: windowObj, EC,
    document: { getElementById: () => null, createElement: () => ({ style: {}, setAttribute() {} }), head: { appendChild() {} }, body: { appendChild() {} } },
    navigator: { userAgent: 'test' }, localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    console, setTimeout, clearTimeout, setInterval, clearInterval, Date, Promise, JSON, Object, Uint8Array,
    fetch: () => Promise.reject(new TypeError('Failed to fetch')),
    ...extra,
  };
  runInNewContext(businessSource, sandbox, { filename: 'ai-marker.js' });
  return { EC, sandbox, windowObj };
}
const biz = loadBusiness().EC.ai._deviceTest;
const BIZ_MODEL = { bytes: 639446880, cachedBytes: 0, kvBytes: 470e6, runtimeBytes: 60e6 };

/* Both markers make the same call on the same device. */
function both(facts, check) {
  check(econ.decideDevice(facts, ECON_MODEL), 'economics');
  check(biz.decideDevice(facts, BIZ_MODEL), 'business');
}

test('device classes are recognised from the user agent', () => {
  const cases = [[UA.iphone, 0, 'iphone'], [UA.iphoneChrome, 5, 'iphone'], [UA.ipadDesktop, 5, 'ipad'], [UA.macSafari, 0, 'mac'],
    [UA.android, 5, 'android-phone'], [UA.androidTablet, 5, 'android-tablet'], [UA.chromebook, 0, 'chromebook'],
    [UA.winChrome, 0, 'windows'], [UA.winFirefox, 0, 'windows']];
  for (const [ua, touch, want] of cases) {
    assert.equal(econ.classifyDevice(ua, touch), want, ua);
    assert.equal(biz.classifyDevice(ua, touch), want, ua);
  }
  assert.equal(econ.browserName(UA.iphoneChrome), 'safari', 'Chrome on iOS is WebKit underneath');
  assert.equal(econ.browserName(UA.winEdge), 'edge');
  assert.equal(econ.browserName(UA.winFirefox), 'firefox');
});

test('Windows/Mac laptop with WebGPU: ok, graphics chip, background start allowed', () => {
  both(base(), (d, who) => {
    assert.equal(d.verdict, 'ok', who);
    assert.equal(d.backend, 'webgpu', who);
    assert.equal(d.autoLoad, true, who);
    assert.match(d.summary, /^On this Windows computer the AI uses about \d+ MB of storage\.$/, who);
    assert.match(d.speed, /graphics chip/, who);
  });
});

test('Firefox without WebGPU: runs on the processor in compatibility mode and says so', () => {
  both(base({ ua: UA.winFirefox, gpu: { available: false }, jspi: false, deviceMemory: 0 }), (d, who) => {
    assert.equal(d.verdict, 'ok', who);
    assert.equal(d.backend, 'wasm', who);
    assert.match(d.speed, /Firefox compatibility mode.*Chrome or Edge are faster/, who);
  });
});

test('a WebGPU adapter that is a software fallback or too small uses the processor', () => {
  both(base({ gpu: { available: true, fallback: true } }), d => assert.equal(d.backend, 'wasm'));
  both(base({ gpu: { available: true, maxBufferSize: 128 * 2 ** 20, maxStorageBufferBindingSize: 128 * 2 ** 20 } }), d => assert.equal(d.backend, 'wasm'));
  both(base({ gpu: { available: false, noAdapter: true } }), d => assert.equal(d.backend, 'wasm'));
  both(base({ gpu: { available: true } }), d => assert.equal(d.backend, 'webgpu', 'unknown limits do not block WebGPU'));
});

test('iPhone without WebGPU: Wi-Fi note, compatibility-mode speed note, never auto-downloads; the 1.2 GB Business model warns', () => {
  const facts = base({ ua: UA.iphone, touch: 5, deviceMemory: 0, gpu: { available: false }, jspi: false, mem64: false });
  both(facts, (d, who) => {
    assert.equal(d.device, 'iphone', who);
    assert.equal(d.backend, 'wasm', who);
    assert.match(d.summary, /^On this iPhone the AI uses about \d+ MB of storage and works best on Wi-Fi\.$/, who);
    assert.match(d.speed, /Safari compatibility mode/, who);
    assert.equal(d.autoLoad, false, who);
    assert.equal(d.memoryEstimated, true, who);
  });
  const b = biz.decideDevice(facts, BIZ_MODEL);
  assert.equal(b.verdict, 'warn');
  assert.match(b.reasons.join(' '), /processor and needs about 1\.2 GB of memory/);
  // Economics' model (500 MiB weights, small KV cache) needs about 0.8 GB on the processor
  assert.equal(econ.decideDevice(facts, ECON_MODEL).verdict, 'ok');
});

test('iPhone/iPad with WebGPU (iOS 26): ok, but a phone still waits for the user unless the model is saved', () => {
  both(base({ ua: UA.ipadDesktop, touch: 5, deviceMemory: 0, gpu: { available: true } }), (d, who) => {
    assert.equal(d.device, 'ipad', who);
    assert.equal(d.verdict, 'ok', who);
    assert.equal(d.backend, 'webgpu', who);
    assert.equal(d.autoLoad, false, who);
  });
  assert.equal(econ.decideDevice(base({ ua: UA.iphone, touch: 5, deviceMemory: 0 }), { ...ECON_MODEL, cachedBytes: econ.modelBytes }).autoLoad, true);
  assert.equal(biz.decideDevice(base({ ua: UA.iphone, touch: 5, deviceMemory: 0 }), { ...BIZ_MODEL, cachedBytes: BIZ_MODEL.bytes }).autoLoad, true);
});

test('old iOS / browsers without WebAssembly SIMD are told exactly why', () => {
  both(base({ ua: UA.iphone, simd: false }), d => {
    assert.equal(d.verdict, 'no');
    assert.match(d.reasons[0], /iOS 16\.4 or later/);
  });
  both(base({ simd: true, exceptions: false }), d => {
    assert.equal(d.verdict, 'no');
    assert.match(d.reasons[0], /too old/);
  });
  both(base({ wasm: false }), d => assert.match(d.reasons[0], /WebAssembly/));
});

test('Android phones: 1 GB is blocked, 2 GB warns, 8 GB is fine; data saver and cellular never auto-download', () => {
  both(base({ ua: UA.android, touch: 5, deviceMemory: 1 }), d => { assert.equal(d.verdict, 'no'); assert.match(d.reasons[0], /about 1 GB of memory/); });
  both(base({ ua: UA.android, touch: 5, deviceMemory: 2 }), d => { assert.equal(d.verdict, 'warn'); assert.match(d.reasons[0], /may close/); });
  both(base({ ua: UA.android, touch: 5, deviceMemory: 8 }), d => { assert.equal(d.verdict, 'ok'); assert.equal(d.autoLoad, false); assert.match(d.summary, /this Android phone.*Wi-Fi/); });
  both(base({ saveData: true }), d => { assert.equal(d.autoLoad, false); assert.match(d.notes[0], /Data Saver/); });
  both(base({ ua: UA.chromebook, cellular: true }), d => { assert.equal(d.autoLoad, false); assert.match(d.summary, /this Chromebook.*Wi-Fi/); });
});

test('free storage is checked against what is still missing, and an iPhone is told where to free space', () => {
  both(base({ storage: { quota: 300e6, usage: 0 } }), d => { assert.equal(d.verdict, 'no'); assert.match(d.reasons[0], /free storage/); });
  both(base({ ua: UA.iphone, touch: 5, storage: { quota: 200e6, usage: 0 } }), d => assert.match(d.reasons.join(' '), /Settings → General → iPhone Storage/));
  // a mostly finished download needs little more space
  const econPartial = econ.decideDevice(base({ storage: { quota: 300e6, usage: 0 } }), { ...ECON_MODEL, cachedBytes: econ.modelBytes - 100e6 });
  assert.equal(econPartial.verdict, 'ok');
  const unknown = econ.decideDevice(base({ storage: {} }), ECON_MODEL);
  assert.equal(unknown.verdict, 'ok', 'no estimate (older Safari) does not block');
});

test('private windows that cannot save the model are blocked with a reason', () => {
  both(base({ cacheStorage: false }), d => { assert.equal(d.verdict, 'no'); assert.match(d.reasons.join(' '), /private browsing/); });
});

test('a load that closed the page last time downgrades to a warning and stops background starts', () => {
  both(base({ crashed: { at: Date.now(), backend: 'webgpu' } }), d => {
    assert.equal(d.verdict, 'warn');
    assert.equal(d.autoLoad, false);
    assert.match(d.reasons.join(' '), /page closed before it finished/);
  });
});

test('Economics crash flag survives a reload, clears on a normal finish and expires after a week', () => {
  const store = new Map();
  const previous = globalThis.localStorage;
  globalThis.localStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) };
  try {
    econ.markLoading('webgpu');
    assert.equal(econ.previousLoadCrashed().backend, 'webgpu');
    assert.equal(econ.previousLoadCrashed(Date.now() + 8 * 864e5), null);
    econ.clearLoadingFlag();
    assert.equal(econ.previousLoadCrashed(), null);
  } finally {
    globalThis.localStorage = previous;
  }
});

/* ---------- download parts: idle timeout, retry, progress, cancel ---------- */
const streamResponse = (chunks, { stallAfter } = {}) => ({
  ok: true, status: 200,
  body: {
    getReader() {
      let i = 0;
      return {
        read: () => (stallAfter !== undefined && i >= stallAfter)
          ? new Promise(() => {})
          : Promise.resolve(i < chunks.length ? { done: false, value: chunks[i++] } : { done: true }),
      };
    },
  },
});

test('Economics fetchPart streams with progress, retries a stalled part and never double-counts it', async () => {
  let calls = 0, counted = 0;
  const chunk = new Uint8Array(1000);
  const fetchImpl = () => { calls++; return Promise.resolve(calls === 1 ? streamResponse([chunk, chunk], { stallAfter: 1 }) : streamResponse([chunk, chunk])); };
  const blob = await econ.fetchPart('https://x/model.part-00', { fetchImpl, idleMs: 30, onBytes: n => { counted += n; } });
  assert.equal(calls, 2, 'the stalled attempt is retried');
  assert.equal(blob.size, 2000);
  assert.equal(counted, 2000, 'bytes from the failed attempt are taken back');
});

test('Economics fetchPart: a 404 is final, a user cancel stops at once, errors are explained', async () => {
  let calls = 0;
  await assert.rejects(econ.fetchPart('https://x/p', { fetchImpl: () => { calls++; return Promise.resolve({ ok: false, status: 404 }); } }), /unavailable \(404\)/);
  assert.equal(calls, 1);
  const ctl = new AbortController(); ctl.abort();
  await assert.rejects(econ.fetchPart('https://x/p', { signal: ctl.signal, fetchImpl: () => assert.fail('no fetch after cancel') }), e => e.name === 'AbortError');
  assert.equal(econ.friendlyError(new DOMException('full', 'QuotaExceededError'), 'this iPhone').kind, 'quota');
  assert.match(econ.friendlyError(new DOMException('full', 'QuotaExceededError'), 'this iPhone').message, /this iPhone/);
  assert.equal(econ.friendlyError(new TypeError('Load failed')).kind, 'network', 'Safari network error');
  assert.equal(econ.friendlyError(new Error('The download stalled')).kind, 'network');
  assert.equal(econ.friendlyError(new RangeError('WebAssembly.Memory(): could not allocate memory')).kind, 'memory');
  assert.equal(econ.friendlyError(Object.assign(new Error('x'), { name: 'AbortError' })).kind, 'cancelled');
});

/* ---------- Economics resume: saved parts are read, only missing parts are fetched ---------- */
function fakeCaches(initial = new Map(), { putError } = {}) {
  const store = initial;
  const cache = {
    match: url => Promise.resolve(store.has(url) ? new Response(store.get(url)) : undefined),
    put: (url, response) => putError ? Promise.reject(putError) : response.blob().then(b => { store.set(url, b); }),
    delete: url => Promise.resolve(store.delete(url)),
    keys: () => Promise.resolve([...store.keys()].map(url => ({ url }))),
  };
  return { store, api: { open: () => Promise.resolve(cache), has: () => Promise.resolve(true), delete: () => Promise.resolve(store.clear() || true) } };
}
/* part i is a 1-byte blob holding i; its "SHA-256" is the pinned hash for part i */
function withFakeDigest(run) {
  const desc = Object.getOwnPropertyDescriptor(globalThis, 'crypto');
  const hashes = econ.modelParts.map(p => p.hash);
  const fake = { subtle: { digest: (alg, buf) => Promise.resolve(Uint8Array.from(Buffer.from(hashes[new Uint8Array(buf)[0]], 'hex')).buffer) } };
  Object.defineProperty(globalThis, 'crypto', { value: fake, configurable: true, writable: true });
  return Promise.resolve().then(run).finally(() => Object.defineProperty(globalThis, 'crypto', desc));
}
const partIndex = url => Number(/part-(\d+)$/.exec(url)[1]);

test('Economics resumes a stopped download from the saved parts', async () => {
  const marker = await import('../subjects/economics/trained-marker.js');
  const saved = new Map(econ.modelParts.slice(0, 5).map((p, i) => [p.url, new Blob([Uint8Array.of(i)])]));
  const { store, api } = fakeCaches(saved);
  const fetched = [], progress = [];
  const prev = { caches: globalThis.caches, fetch: globalThis.fetch };
  globalThis.caches = api;
  globalThis.fetch = url => { fetched.push(partIndex(url)); return Promise.resolve(streamResponse([Uint8Array.of(partIndex(url))])); };
  try {
    await withFakeDigest(async () => {
      // the runtime itself cannot load in Node, so the run stops right after the download: exactly the part under test
      await assert.rejects(marker.prepare({ backend: 'wasm', onProgress: p => progress.push(p) }));
    });
  } finally { Object.assign(globalThis, prev); }
  assert.deepEqual(fetched, [5, 6, 7, 8, 9, 10], 'only the missing parts are downloaded');
  assert.equal(store.size, 11, 'every new part is saved for next time');
  assert.equal(marker.isModelReady(), false, 'not ready without a verified load');
  const loaded = progress.filter(p => p.phase === 'download').map(p => p.loaded);
  assert.ok(loaded.every((v, i) => i === 0 || v >= loaded[i - 1]), 'progress only moves forward');
  assert.equal(progress.find(p => p.phase === 'load').loaded, econ.modelBytes);
});

test('Economics: cancel keeps finished parts; a full disk stops with a storage message', async () => {
  const marker = await import('../subjects/economics/trained-marker.js');
  const prev = { caches: globalThis.caches, fetch: globalThis.fetch };
  const ctl = new AbortController();
  const { store, api } = fakeCaches();
  globalThis.caches = api;
  globalThis.fetch = url => { if (partIndex(url) === 3) ctl.abort(); return Promise.resolve(streamResponse([Uint8Array.of(partIndex(url))])); };
  try {
    await withFakeDigest(async () => {
      await assert.rejects(marker.prepare({ backend: 'wasm', signal: ctl.signal }), e => e.kind === 'cancelled');
      assert.ok(store.size >= 3 && store.size < 11, 'parts before the cancel are kept');
      const full = fakeCaches(new Map(), { putError: new DOMException('full', 'QuotaExceededError') });
      globalThis.caches = full.api;
      globalThis.fetch = url => Promise.resolve(streamResponse([Uint8Array.of(partIndex(url))]));
      await assert.rejects(marker.prepare({ backend: 'wasm', label: 'this iPad' }), e => e.kind === 'quota' && /this iPad/.test(e.message));
    });
  } finally { Object.assign(globalThis, prev); }
});

/* ---------- Business resume, offline manifest and quota ---------- */
function businessHarness({ savedParts = 0, putError = null, offline = false } = {}) {
  const parts = Array.from({ length: 13 }, (_, i) => 'model.part-' + String(i).padStart(2, '0'));
  const hashOf = i => (i + 1).toString(16).padStart(2, '0').repeat(32);
  const manifest = parts.map((p, i) => hashOf(i) + '  ' + p).join('\n');
  const BASE = 'https://huggingface.co/SemiLunarz/qwen3-0.6b-igcse-0264-gguf-v2/resolve/main/';
  class FakeBlob { constructor(bits) { this.bits = bits; this.size = 10; } arrayBuffer() { return Promise.resolve(Uint8Array.from(this.bits[0]).buffer); } }
  class FakeResponse { constructor(body) { this.body0 = body; } blob() { return Promise.resolve(this.body0); } text() { return Promise.resolve(String(this.body0)); } }
  const store = new Map();
  for (let i = 0; i < savedParts; i++) store.set(BASE + parts[i], new FakeBlob([[i]]));
  if (offline) store.set(BASE + 'SHA256SUMS', manifest);
  const cache = {
    match: url => Promise.resolve(store.has(url) ? new FakeResponse(store.get(url)) : undefined),
    put: (url, r) => putError ? Promise.reject(putError) : Promise.resolve(store.set(url, r.body0)),
    delete: url => Promise.resolve(store.delete(url)),
    keys: () => Promise.resolve([...store.keys()].map(url => ({ url }))),
  };
  const fetched = [], loads = [];
  class FakeWllama {
    setCompat() {}
    loadModel(blobs, params) { loads.push(params); return Promise.resolve(); }
    createCompletion() { return Promise.resolve({ choices: [{ text: '{}' }] }); }
    exit() { return Promise.resolve(); }
  }
  const h = loadBusiness({
    Blob: FakeBlob, Response: FakeResponse,
    caches: { open: () => Promise.resolve(cache), has: () => Promise.resolve(true), delete: () => Promise.resolve(store.clear() || true) },
    crypto: { subtle: { digest: (a, buf) => { const i = new Uint8Array(buf)[0]; return Promise.resolve(Uint8Array.from(Buffer.from(hashOf(i), 'hex')).buffer); } } },
    fetch: url => {
      const name = String(url).slice(BASE.length);
      fetched.push(name);
      if (offline) return Promise.reject(new TypeError('Failed to fetch'));
      if (name === 'SHA256SUMS') return Promise.resolve({ ok: true, text: () => Promise.resolve(manifest) });
      const i = parts.indexOf(name);
      return Promise.resolve({ ok: true, blob: () => Promise.resolve(new FakeBlob([[i]])) });
    },
    navigator: { userAgent: UA.winChrome, gpu: { requestAdapter: () => Promise.resolve({ limits: GPU_OK }) }, storage: { estimate: () => Promise.resolve({ quota: 10e9, usage: 0 }) } },
    WebAssembly,
  });
  h.document = h.sandbox.document;
  h.document.head.appendChild = el => { const m = /window\["([^"]+)"\]/.exec(String(el && el.textContent || '')); if (m) h.windowObj[m[1]]({ Wllama: FakeWllama }); };
  return { ...h, store, fetched, loads, parts };
}
async function settle(EC) {
  for (let i = 0; i < 200 && EC.ai.isLoading(); i++) await new Promise(r => setTimeout(r, 2));
}

test('Business resumes from saved parts and is ready only after a verified load', async () => {
  const h = businessHarness({ savedParts: 6 });
  h.EC.ai.load();
  await settle(h.EC);
  assert.equal(h.EC.ai.isReady(), true, h.EC.ai.state().status);
  assert.deepEqual(h.fetched.filter(n => n.startsWith('model')), h.parts.slice(6), 'saved parts are not downloaded again');
  assert.equal(h.store.size, 14, '13 parts + the manifest are saved');
  assert.equal(JSON.stringify(h.loads), JSON.stringify([{ n_ctx: 4096 }]), 'WebGPU load uses the unchanged settings');
  assert.equal(h.EC.ai.state().device, 'webgpu');
});

test('Business falls back from WebGPU to the processor when the GPU load fails', async () => {
  const h = businessHarness({ savedParts: 13 });
  const W = { calls: [] };
  h.document.head.appendChild = el => {
    const m = /window\["([^"]+)"\]/.exec(String(el && el.textContent || ''));
    if (m) h.windowObj[m[1]]({ Wllama: class { setCompat() {} loadModel(b, p) { W.calls.push(p); return p.n_gpu_layers === 0 ? Promise.resolve() : Promise.reject(new Error('webgpu init failed')); } createCompletion() { return Promise.resolve({ choices: [{ text: '' }] }); } exit() { return Promise.resolve(); } } });
  };
  h.EC.ai.load();
  await settle(h.EC);
  assert.equal(h.EC.ai.isReady(), true);
  assert.equal(JSON.stringify(W.calls), JSON.stringify([{ n_ctx: 4096 }, { n_ctx: 4096, n_gpu_layers: 0 }]));
  assert.equal(h.EC.ai.state().device, 'wasm');
});

test('Business loads a saved model offline from the saved manifest', async () => {
  const h = businessHarness({ savedParts: 13, offline: true });
  h.EC.ai.load();
  await settle(h.EC);
  assert.equal(h.EC.ai.isReady(), true, h.EC.ai.state().status);
});

test('Business: a full disk stops with a storage message and instant marking stays on', async () => {
  const h = businessHarness({ putError: Object.assign(new Error('quota'), { name: 'QuotaExceededError' }) });
  h.EC.ai.load();
  await settle(h.EC);
  const st = h.EC.ai.state();
  assert.equal(h.EC.ai.isReady(), false);
  assert.equal(st.errorKind, 'quota');
  assert.match(st.status, /^Local AI unavailable \(not enough free storage on this Windows computer.*deterministic marker active\.$/);
});

test('Business background start is declined on a phone without a saved model, and cancel/remove work', async () => {
  const h = businessHarness();
  h.sandbox.navigator.userAgent = UA.android;
  h.EC.ai.load({ auto: true });
  await settle(h.EC);
  assert.equal(h.EC.ai.isReady(), false);
  assert.equal(h.fetched.length, 0, 'nothing downloaded on mobile without a tap');
  assert.equal(h.EC.ai.state().autoSkipped, true);
  assert.equal(h.EC.ai.device().autoLoad, false);

  const realFetch = h.sandbox.fetch;
  h.sandbox.fetch = (url, opts) => /model\.part/.test(url)
    ? new Promise((resolve, reject) => opts.signal.addEventListener('abort', () => reject(Object.assign(new Error('aborted'), { name: 'AbortError' }))))
    : realFetch(url, opts);
  h.EC.ai.load(); /* the tap */
  await new Promise(r => setTimeout(r, 10));
  assert.equal(h.EC.ai.isLoading(), true);
  await h.EC.ai.cancel();
  assert.equal(h.EC.ai.isLoading(), false);
  assert.match(h.EC.ai.state().status, /download paused/);
  await h.EC.ai.remove();
  assert.equal(h.store.size, 0, 'remove clears the saved model');
  assert.match(h.EC.ai.state().status, /removed from this browser/);
});

test('Business blocks a device that cannot run the model before downloading anything', async () => {
  const h = businessHarness();
  h.sandbox.navigator.userAgent = UA.android;
  h.sandbox.navigator.deviceMemory = 1;
  h.EC.ai.load();
  await settle(h.EC);
  assert.equal(h.fetched.length, 0);
  assert.equal(h.EC.ai.state().errorKind, 'unsupported');
  assert.match(h.EC.ai.state().status, /^Local AI unavailable \(This Android phone has about 1 GB of memory/);
});
