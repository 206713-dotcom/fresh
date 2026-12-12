// Fresh: fetch a WebLLM model's weight files into WebLLM's own cache, reliably.
// WebLLM's own downloader fetches several weight files at once, and Hugging Face's CDN often drops one of them, which
// fails the whole load. Here the weight files ("params_shard_*.bin", nearly all of the download) are fetched one at a
// time, each tried several times, checked for length, and saved in the subject's own "webllm/model" under the address WebLLM looks for.
// A file already saved is never fetched again, so a stopped download carries on where it stopped.
// Used by fresh-webllm-preload.mjs and fresh-marker-worker.mjs (both workers).
import { takeShared } from './fresh-webllm-scope.mjs';
import { prebuiltAppConfig } from 'https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.86/+esm';

const wait = ms => new Promise(r => setTimeout(r, ms));
async function fetchRetry(url, tries = 5) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, { credentials: 'omit' });
      if (!r.ok) throw new Error('The download did not start (' + r.status + ').');
      return r;
    } catch (e) {
      if (i >= tries) throw e;
      await wait(800 * i);
    }
  }
}

// report({ loaded, total }) as files arrive
export async function downloadWeights(model, report) {
  const rec = prebuiltAppConfig.model_list.find(m => m.model_id === model);
  if (!rec) return;
  const base = new URL(rec.model.replace(/\/?$/, '/') + 'resolve/main/').href;
  await takeShared(base, model.replace(/-MLC$/, '') + '_cs1k-webgpu.wasm');
  const cache = await caches.open('webllm/model');
  const listUrl = base + 'tensor-cache.json';
  let list = await cache.match(listUrl);
  if (!list) { await cache.put(listUrl, await fetchRetry(listUrl)); list = await cache.match(listUrl); }
  const { records } = await list.json();
  const have = new Set((await cache.keys()).map(r => r.url));
  const total = records.reduce((a, r) => a + r.nbytes, 0);
  let loaded = records.filter(r => have.has(base + r.dataPath)).reduce((a, r) => a + r.nbytes, 0);
  report({ loaded, total });
  for (const r of records) {
    const url = base + r.dataPath;
    if (have.has(url)) continue;
    for (let i = 1; ; i++) {
      try {
        const buf = await (await fetchRetry(url)).arrayBuffer();   // whole file in hand before it is saved: a cut file is never kept
        if (buf.byteLength !== r.nbytes) throw new Error('A model file was cut short.');
        await cache.put(url, new Response(buf, { headers: { 'content-type': 'application/octet-stream', 'content-length': String(buf.byteLength) } }));
        break;
      } catch (e) {
        if (i >= 3 || (e && e.name === 'QuotaExceededError') || /quota/i.test(String(e && e.message))) throw e;
        await wait(1500 * i);
      }
    }
    loaded += r.nbytes;
    report({ loaded, total });
  }
}

// WebLLM fetches the few small files left (config, tokenizer, runtime); try again if one drops
export async function reloadRetry(engine, model, opts) {
  let last;
  for (let i = 0; i < 3; i++) {
    try { await engine.reload(model, opts); return; } catch (e) { last = e; if (/quota|memory|device|GPU|adapter/i.test(String(e && e.message))) break; await wait(1000 * (i + 1)); }
  }
  throw last;
}

export const friendly = error => {
  const m = String((error && error.message) || error);
  return /quota/i.test(m) || (error && error.name === 'QuotaExceededError') ? 'quota: not enough storage' : m;
};
