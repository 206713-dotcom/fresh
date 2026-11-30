const modelPath = 'https://raw.githubusercontent.com/206713-dotcom/fresh/8717a83cc4fa19ab8cff01ffee55a1034020f6c2/ecbiz-model/';
export const modelCacheName = 'ecbiz-economics-qwen-v1';

// Checksums from SHA256SUMS at the pinned model revision.
const hashes = [
  '1ad1fd631e7039597daa6ff6f7f2e74333660b40ae8d450d1826f1c7dfb6623e',
  '8909288bd26acee342801565086daaf8f27505f47547b20f9d286bad2fac1d0f',
  '10f889a706d3d3722dd6cad14229e9fb472610130d88ffb30365b1d691a5a802',
  '3b7425bf3d9a1d44c25380353e81c119f50bbd22ab99ede5164aed7666cfc33a',
  '938f1e1f853621bb762a18b057d54404025febedc6f7ef0e1491a26b2276df5b',
  '30b3b38d0fc6a48e6c8a499acc6414c3d04e5ae679e69478e8f40a090769c9a9',
  '6fc766e50a6898ad47f186ef3991faf5c1241eaba7489e073a77ce918617e51c',
  'b4d794b45a4896ac903dce6f131371ad33bb8c1cb6ab7bef0c4f34598cba2241',
  'a64634da7f44ffb3fb3881e5360223272670a78183778ef37761eab917406588',
  '2db986340b9b0961aab74b2a835280af652743e0e8f3b1d6b15709ca25da30ba',
  'a9aab8116e2def0c99e1d28b946c3f794ef00a6e98de90928fb410b2415b1a0d'
];
// Sizes from the pinned revision: ten 48 MiB parts and a shorter last part.
const PART = 50331648, LAST = 27751392;

export const modelParts = hashes.map((hash, index) => ({
  hash, url: modelPath + 'model.part-' + String(index).padStart(2, '0'),
  size: index === hashes.length - 1 ? LAST : PART
}));
export const modelBytes = modelParts.reduce((sum, part) => sum + part.size, 0);
// Transformers.js fetches the small meaning checker (Xenova/nli-deberta-v3-xsmall, q8 + tokenizer) on first use.
export const checkerBytes = 96000000;

export async function hasCachedEconomicsModel() {
  try {
    const storage = globalThis.caches;
    if (!storage || !await storage.has(modelCacheName)) return false;
    const cache = await storage.open(modelCacheName);
    const urls = new Set((await cache.keys()).map(request => request.url));
    return modelParts.every(({url}) => urls.has(url));
  } catch {
    return false;
  }
}

/* How much of the model is already saved: finished parts are kept, so a download stopped by a lost
   connection, a closed tab or iOS suspending the page resumes from the next part. */
export async function cachedEconomicsParts() {
  try {
    const storage = globalThis.caches;
    if (!storage || !await storage.has(modelCacheName)) return { parts: 0, bytes: 0 };
    const cache = await storage.open(modelCacheName);
    const urls = new Set((await cache.keys()).map(request => request.url));
    const saved = modelParts.filter(({url}) => urls.has(url));
    return { parts: saved.length, bytes: saved.reduce((sum, part) => sum + part.size, 0) };
  } catch {
    return { parts: 0, bytes: 0 };
  }
}

export async function removeEconomicsModel() {
  try { await globalThis.caches?.delete(modelCacheName); } catch { /* nothing saved */ }
  clearLoadingFlag();
}

/* ---------- a load that never finished (the page closed, usually because the device ran out of memory) ---------- */
const LOADING_KEY = 'ecbiz-economics-ai-loading';
let loadingFlagWired = false;
export function markLoading(backend) {
  try { globalThis.localStorage?.setItem(LOADING_KEY, JSON.stringify({ at: Date.now(), backend })); } catch { /* private mode */ }
  // a normal navigation or tab close is not a crash
  if (!loadingFlagWired && typeof globalThis.addEventListener === 'function') {
    loadingFlagWired = true;
    globalThis.addEventListener('pagehide', clearLoadingFlag);
  }
}
export function clearLoadingFlag() {
  try { globalThis.localStorage?.removeItem(LOADING_KEY); } catch { /* private mode */ }
}
export function previousLoadCrashed(now = Date.now()) {
  try {
    const flag = JSON.parse(globalThis.localStorage?.getItem(LOADING_KEY) || 'null');
    return flag && now - flag.at < 7 * 864e5 ? flag : null;
  } catch {
    return null;
  }
}

/* ---------- device capability: decided before anything is downloaded ---------- */
const SIMD = [0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11];
const EXCEPTIONS = [0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 8, 1, 6, 0, 6, 64, 25, 11, 11];
const MIN_GPU_BUFFER = 256 * 1048576;
const within = (promise, ms, fallback) => new Promise(resolve => {
  const timer = setTimeout(() => resolve(fallback), ms);
  Promise.resolve(promise).then(value => { clearTimeout(timer); resolve(value); }, () => { clearTimeout(timer); resolve(fallback); });
});

export async function gatherDeviceFacts(env = globalThis) {
  const nav = env.navigator || {};
  const W = env.WebAssembly;
  const valid = bytes => { try { return !!W?.validate(new Uint8Array(bytes)); } catch { return false; } };
  let mem64 = false;
  try { new W.Memory({ address: 'i64', initial: BigInt(1) }); mem64 = true; } catch { /* wasm32 only */ }
  const connection = nav.connection || {};
  const facts = {
    ua: String(nav.userAgent || ''), touch: Number(nav.maxTouchPoints) || 0,
    wasm: typeof W?.validate === 'function', simd: valid(SIMD), exceptions: valid(EXCEPTIONS),
    jspi: !!W?.Suspending, mem64,
    threads: !!env.crossOriginIsolated && typeof env.SharedArrayBuffer === 'function',
    deviceMemory: Number(nav.deviceMemory) || 0,
    saveData: !!connection.saveData, cellular: connection.type === 'cellular',
    slowNetwork: /(^|-)2g$/.test(connection.effectiveType || ''),
    cacheStorage: false, gpu: { available: false }, storage: {}
  };
  facts.cacheStorage = await within((async () => { await env.caches.has(modelCacheName); return true; })(), 3000, false);
  if (nav.gpu && typeof nav.gpu.requestAdapter === 'function') {
    const adapter = await within(nav.gpu.requestAdapter(), 4000, null);
    if (adapter) {
      const limits = adapter.limits || {};
      facts.gpu = {
        available: true, fallback: !!(adapter.isFallbackAdapter || adapter.info?.isFallbackAdapter),
        maxBufferSize: Number(limits.maxBufferSize) || 0,
        maxStorageBufferBindingSize: Number(limits.maxStorageBufferBindingSize) || 0
      };
    } else facts.gpu = { available: false, noAdapter: true };
  }
  if (nav.storage && typeof nav.storage.estimate === 'function') {
    const estimate = await within(nav.storage.estimate(), 3000, null);
    if (estimate) facts.storage = { quota: Number(estimate.quota) || 0, usage: Number(estimate.usage) || 0 };
    if (typeof nav.storage.persisted === 'function') facts.storage.persisted = !!await within(nav.storage.persisted(), 2000, false);
  }
  return facts;
}

const LABELS = {
  iphone: 'this iPhone', ipad: 'this iPad', 'android-phone': 'this Android phone', 'android-tablet': 'this Android tablet',
  chromebook: 'this Chromebook', mac: 'this Mac', windows: 'this Windows computer', linux: 'this computer', other: 'this device'
};
export function classifyDevice(ua, touch = 0) {
  if (/iPhone|iPod/.test(ua)) return 'iphone';
  if (/iPad/.test(ua) || (/Macintosh/.test(ua) && touch > 1)) return 'ipad';
  if (/Android/.test(ua)) return /Mobile/.test(ua) ? 'android-phone' : 'android-tablet';
  if (/CrOS/.test(ua)) return 'chromebook';
  if (/Macintosh|Mac OS X/.test(ua)) return 'mac';
  if (/Windows/.test(ua)) return 'windows';
  if (/Linux|X11/.test(ua)) return 'linux';
  return 'other';
}
export function browserName(ua) {
  if (/iPhone|iPod|iPad/.test(ua)) return 'safari';   // every iOS browser is Safari (WebKit) underneath
  if (/Firefox\/|FxiOS/.test(ua)) return 'firefox';
  if (/Edg\//.test(ua)) return 'edge';
  if (/Chrome\/|CriOS|Chromium/.test(ua)) return 'chrome';
  if (/Safari\//.test(ua)) return 'safari';
  return 'other';
}
const mb = bytes => Math.max(1, Math.round(bytes / 1e6 / 10) * 10);

/* Pure decision from the facts above: never downloads anything, so it can be tested with plain objects.
   model = { bytes (download), extraBytes (other files saved later), cachedBytes, kvBytes, runtimeBytes, name } */
export function decideDevice(facts, model) {
  const device = classifyDevice(facts.ua, facts.touch);
  const label = LABELS[device], browser = browserName(facts.ua);
  const ios = device === 'iphone' || device === 'ipad';
  const mobile = ios || device === 'android-phone' || device === 'android-tablet';
  const reasons = [], notes = [];
  let verdict = 'ok';
  const block = text => { verdict = 'no'; reasons.push(text); };
  const warn = text => { if (verdict === 'ok') verdict = 'warn'; reasons.push(text); };

  const gpu = facts.gpu || {};
  const gpuFits = (!gpu.maxBufferSize || gpu.maxBufferSize >= MIN_GPU_BUFFER) &&
    (!gpu.maxStorageBufferBindingSize || gpu.maxStorageBufferBindingSize >= MIN_GPU_BUFFER);
  const backend = gpu.available && !gpu.fallback && gpuFits ? 'webgpu' : 'wasm';
  const compat = !facts.jspi || !facts.mem64;

  if (!facts.wasm) block('This browser cannot run WebAssembly, which the local AI needs.');
  else if (!facts.simd || !facts.exceptions) {
    block(ios ? 'The local AI needs iOS 16.4 or later. Update in Settings → General → Software Update.'
      : 'This browser is too old for the local AI. Update it, or use a current Chrome, Edge, Firefox or Safari.');
  }
  if (!facts.cacheStorage) block('This browser window cannot save the model (private browsing, or site data is blocked). Open the site in a normal window.');

  const need = Math.max(0, model.bytes + (model.extraBytes || 0) - (model.cachedBytes || 0));
  const { quota = 0, usage = 0 } = facts.storage || {};
  const free = quota ? Math.max(0, quota - usage) : null;
  if (free !== null && need && free < need * 1.05 + 50e6) {
    block(`The local AI needs about ${mb(need)} MB of free storage, but this browser can only save about ${mb(free)} MB more. ` +
      (ios ? `Free up space in Settings → General → ${device === 'iphone' ? 'iPhone' : 'iPad'} Storage, then try again.` : 'Free up space on ' + label + ', then try again.'));
  }

  // the CPU path keeps the weights, the 4096-token KV cache and the compute buffers in the tab's own memory
  const cpuMemory = model.bytes + (model.kvBytes ?? 470e6) + (model.runtimeBytes ?? 60e6);
  const heavy = cpuMemory > 0.9e9;
  const memoryGB = facts.deviceMemory || 0;
  if (memoryGB && memoryGB <= 1) block(`${cap(label)} has about ${memoryGB < 1 ? 'less than 1' : '1'} GB of memory; the local AI needs at least 3 GB.`);
  else if (memoryGB && memoryGB <= 2) warn(`${cap(label)} has about 2 GB of memory, so the page may close while the AI loads.`);
  else if (ios && backend === 'wasm' && heavy) warn(`On ${label} the AI runs on the processor and needs about ${(cpuMemory / 1e9).toFixed(1)} GB of memory, so older models may close the page while it loads.`);
  else if (mobile && !memoryGB && backend === 'wasm' && heavy) warn(`On ${label} the AI needs about ${(cpuMemory / 1e9).toFixed(1)} GB of memory, so the page may close on phones with little memory.`);

  const crashed = facts.crashed;
  if (crashed && verdict !== 'no') warn('Last time the local AI was loading here, the page closed before it finished (usually because the device ran short of memory).');

  if (facts.saveData) notes.push('Data Saver is on, so the download waits for you to start it.');
  else if (facts.slowNetwork) notes.push('The connection looks slow; the download can take a long time.');

  const total = model.bytes + (model.extraBytes || 0);
  const summary = `On ${label} the AI uses about ${mb(total)} MB of storage${mobile || facts.cellular ? ' and works best on Wi-Fi' : ''}.`;
  const speed = backend === 'webgpu' ? 'It runs on the graphics chip (WebGPU).'
    : compat ? `It runs on the processor in ${browser === 'firefox' ? 'Firefox' : 'Safari'} compatibility mode, so marking can take a few minutes${browser === 'firefox' && !mobile ? ' (Chrome or Edge are faster)' : ''}.`
      : 'It runs on the processor (no WebGPU here), so marking can take a minute or two.';
  const cached = (model.cachedBytes || 0) >= model.bytes;
  return {
    device, label, browser, mobile, ios, verdict, backend, reasons, notes, summary, speed, compat,
    threads: !!facts.threads, memoryGB: memoryGB || null, memoryEstimated: !memoryGB,
    storage: { quota: quota || null, free, need }, cached,
    autoLoad: verdict === 'ok' && !facts.saveData && (cached || (!mobile && !facts.cellular))
  };
}
const cap = text => text.charAt(0).toUpperCase() + text.slice(1);

export async function assessEconomicsDevice(env = globalThis) {
  const [facts, saved] = await Promise.all([gatherDeviceFacts(env), cachedEconomicsParts()]);
  facts.crashed = previousLoadCrashed();
  // measured with llama.cpp: 501 MiB weights, 48 MiB KV cache at 4096 tokens, 41 MiB compute; plus the meaning checker
  return decideDevice(facts, { bytes: modelBytes, extraBytes: checkerBytes, cachedBytes: saved.bytes, kvBytes: 50e6, runtimeBytes: 200e6, name: 'Economics' });
}

/* ---------- robust part download: idle timeout (not a total one), progress, cancel, retries ---------- */
export class DownloadError extends Error {
  constructor(message, kind) { super(message); this.name = 'DownloadError'; this.kind = kind; }
}
const isQuota = error => error?.name === 'QuotaExceededError' || /quota|storage.*full|exceeded/i.test(String(error?.message || ''));
export function friendlyError(error, label = 'this device') {
  if (error instanceof DownloadError) return error;
  const text = String(error?.message || error || '');
  if (error?.name === 'AbortError') return new DownloadError('The download was paused. Finished parts are kept.', 'cancelled');
  if (isQuota(error)) return new DownloadError(`There is not enough free storage on ${label} to save the local AI. Free up space, then try again; finished parts are kept.`, 'quota');
  if (/memory|allocation|out of bounds|Aborted\(|RangeError|OOM/i.test(text)) return new DownloadError(`${cap(label)} ran out of memory loading the local AI.`, 'memory');
  if (/timed out|stalled/i.test(text)) return new DownloadError('The download stalled (no data for a minute). Check the connection and tap Resume; finished parts are kept.', 'network');
  if (/fetch|network|load failed|connection/i.test(text) || error?.name === 'TypeError') return new DownloadError('The connection dropped. Tap Resume to continue; finished parts are kept.', 'network');
  return new DownloadError(text.slice(0, 160) || 'The download stopped. Try again.', 'other');
}
export { isQuota };

export async function fetchPart(url, { signal, onBytes, idleMs = 60000, attempts = 3, fetchImpl = globalThis.fetch } = {}) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    if (signal?.aborted) throw Object.assign(new Error('Download cancelled'), { name: 'AbortError' });
    let received = 0;
    try {
      return await fetchOnce(url, { signal, idleMs, fetchImpl, onBytes: n => { received += n; onBytes?.(n); } });
    } catch (error) {
      onBytes?.(-received);   // the progress bar never counts a part twice
      if (error?.name === 'AbortError' && signal?.aborted) throw error;
      if (error instanceof DownloadError && error.kind === 'http' && !/^5|429/.test(error.status)) throw error;
      lastError = error;
      if (attempt < attempts) await new Promise(resolve => setTimeout(resolve, attempt * 2000));
    }
  }
  throw lastError;
}

async function fetchOnce(url, { signal, idleMs, fetchImpl, onBytes }) {
  const control = typeof AbortController === 'function' ? new AbortController() : null;
  let stalled = false, timer, wake;
  // a stall also rejects the pending read, in case the browser does not end the stream on abort
  const stallSignal = new Promise((resolve, reject) => { wake = reject; });
  stallSignal.catch(() => {});
  const stop = () => control?.abort();
  const arm = () => { clearTimeout(timer); timer = setTimeout(() => { stalled = true; stop(); wake(new Error('The download stalled')); }, idleMs); };
  signal?.addEventListener?.('abort', stop, { once: true });
  let reader;
  try {
    arm();
    const response = await Promise.race([fetchImpl(url, { cache: 'no-store', credentials: 'omit', signal: control?.signal }), stallSignal]);
    if (!response.ok) {
      throw Object.assign(new DownloadError('The model download is unavailable (' + response.status + '). Try again later.', 'http'), { status: String(response.status) });
    }
    reader = response.body?.getReader?.();
    if (!reader) { const blob = await response.blob(); onBytes?.(blob.size || 0); return blob; }
    const chunks = [];
    for (;;) {
      arm();
      const { done, value } = await Promise.race([reader.read(), stallSignal]);
      if (done) break;
      chunks.push(value);
      onBytes?.(value.length);
    }
    return new Blob(chunks);
  } catch (error) {
    if (stalled) { reader?.cancel?.().catch?.(() => {}); throw new Error('The download stalled'); }
    throw error;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener?.('abort', stop);
  }
}

/* ---------- keep the screen on while a long download runs (Wake Lock, where the browser has it) ---------- */
export function keepScreenAwake(env = globalThis) {
  const nav = env.navigator, doc = env.document;
  if (!nav?.wakeLock?.request) return () => {};
  let lock = null, active = true;
  const take = () => { if (active && doc?.visibilityState !== 'hidden') nav.wakeLock.request('screen').then(l => { if (active) lock = l; else l.release().catch(() => {}); }, () => {}); };
  // the browser drops the lock whenever the page is hidden; take it again on return
  const again = () => { if (doc?.visibilityState === 'visible' && (!lock || lock.released)) take(); };
  take();
  doc?.addEventListener?.('visibilitychange', again);
  return () => { active = false; doc?.removeEventListener?.('visibilitychange', again); lock?.release?.().catch(() => {}); lock = null; };
}

export async function askToKeepStorage(env = globalThis) {
  try { return !!await within(env.navigator?.storage?.persist?.(), 5000, false); } catch { return false; }
}
