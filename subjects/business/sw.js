/* EcBiz Business service worker.
 *
 * Scope: subjects/business/ (registered from learn/index.html). It only touches
 * same-origin GET subresources:
 *   - versioned .js/.css (?v=...) -> cache-first, so returning visits never
 *     spend a revalidation round trip on the ~48 tagged assets;
 *   - data/*.json and data/*.json.gz -> stale-while-revalidate, so data is
 *     served instantly and refreshed in the background.
 *
 * HTML/navigation is deliberately never served from cache. Every cache call is
 * guarded: a missing, full, corrupt or outdated cache just falls through to the
 * network, so a broken cache can never break the page.
 *
 * Bump CACHE_VERSION whenever the caching rules change; old caches are deleted
 * on activate and the new worker takes over immediately.
 */
'use strict';
const CACHE_VERSION = 'v102';
const PREFIX = 'ecbiz-business-';
const ASSETS_CACHE = PREFIX + CACHE_VERSION + '-assets';
const DATA_CACHE = PREFIX + CACHE_VERSION + '-data';

/* Exact names this worker owns. On activate we delete ONLY names in this set
 * that are not the current two. NEVER use prefix/substring matching here: the
 * ~600 MB local-AI GGUF cache `ecbiz-business-qwen3-gguf-v1` (created by
 * js/views/ai-marker.js) must never be added to this list or deleted. */
const OWNED_CACHES = new Set([
  'ecbiz-business-v1-assets',
  'ecbiz-business-v1-data',
  'ecbiz-business-v2-assets',
  'ecbiz-business-v2-data',
  'ecbiz-business-v3-assets',
  'ecbiz-business-v3-data',
  'ecbiz-business-v11-assets',
  'ecbiz-business-v11-data',
  'ecbiz-business-v12-assets',
  'ecbiz-business-v12-data',
  'ecbiz-business-v13-assets',
  'ecbiz-business-v13-data',
  'ecbiz-business-v16-assets',
  'ecbiz-business-v16-data',
  'ecbiz-business-v17-assets',
  'ecbiz-business-v17-data',
  'ecbiz-business-v18-assets',
  'ecbiz-business-v18-data',
  'ecbiz-business-v19-assets',
  'ecbiz-business-v19-data',
  'ecbiz-business-v20-assets',
  'ecbiz-business-v20-data',
  'ecbiz-business-v21-assets',
  'ecbiz-business-v21-data',
  'ecbiz-business-v22-assets',
  'ecbiz-business-v22-data',
  'ecbiz-business-v23-assets',
  'ecbiz-business-v23-data',
  'ecbiz-business-v24-assets',
  'ecbiz-business-v24-data',
  'ecbiz-business-v25-assets',
  'ecbiz-business-v25-data',
  'ecbiz-business-v26-assets',
  'ecbiz-business-v26-data',
  'ecbiz-business-v27-assets',
  'ecbiz-business-v27-data',
  'ecbiz-business-v28-assets',
  'ecbiz-business-v28-data',
  'ecbiz-business-v29-assets',
  'ecbiz-business-v29-data',
  'ecbiz-business-v30-assets',
  'ecbiz-business-v30-data',
  'ecbiz-business-v31-assets',
  'ecbiz-business-v31-data',
  'ecbiz-business-v32-assets',
  'ecbiz-business-v32-data',
  'ecbiz-business-v33-assets',
  'ecbiz-business-v33-data',
  'ecbiz-business-v34-assets',
  'ecbiz-business-v34-data',
  'ecbiz-business-v35-assets',
  'ecbiz-business-v35-data',
  'ecbiz-business-v36-assets',
  'ecbiz-business-v36-data',
  'ecbiz-business-v37-assets',
  'ecbiz-business-v37-data',
  'ecbiz-business-v38-assets',
  'ecbiz-business-v38-data',
  'ecbiz-business-v39-assets',
  'ecbiz-business-v39-data',
  'ecbiz-business-v40-assets',
  'ecbiz-business-v40-data',
  'ecbiz-business-v41-assets',
  'ecbiz-business-v41-data',
  'ecbiz-business-v42-assets',
  'ecbiz-business-v42-data',
  'ecbiz-business-v43-assets',
  'ecbiz-business-v43-data',
  'ecbiz-business-v44-assets',
  'ecbiz-business-v44-data',
  'ecbiz-business-v45-assets',
  'ecbiz-business-v45-data',
  'ecbiz-business-v46-assets',
  'ecbiz-business-v46-data',
  'ecbiz-business-v47-assets',
  'ecbiz-business-v47-data',
  'ecbiz-business-v48-assets',
  'ecbiz-business-v48-data',
  'ecbiz-business-v49-assets',
  'ecbiz-business-v49-data',
  'ecbiz-business-v50-assets',
  'ecbiz-business-v50-data',
  'ecbiz-business-v58-assets',
  'ecbiz-business-v58-data',
  'ecbiz-business-v59-assets',
  'ecbiz-business-v59-data',
  'ecbiz-business-v60-assets',
  'ecbiz-business-v60-data',
  'ecbiz-business-v61-assets',
  'ecbiz-business-v61-data',
  'ecbiz-business-v62-assets',
  'ecbiz-business-v62-data',
  'ecbiz-business-v63-assets',
  'ecbiz-business-v63-data',
  'ecbiz-business-v64-assets',
  'ecbiz-business-v64-data',
  'ecbiz-business-v65-assets',
  'ecbiz-business-v65-data',
  'ecbiz-business-v66-assets',
  'ecbiz-business-v66-data',
  'ecbiz-business-v67-assets',
  'ecbiz-business-v67-data',
  'ecbiz-business-v68-assets',
  'ecbiz-business-v68-data',
  'ecbiz-business-v100-assets',
  'ecbiz-business-v100-data',
]);

function openCache(name) {
  try { return caches.open(name); } catch (e) { return Promise.resolve(null); }
}
function usable(response, isData, isGzip) {
  if (!response || !response.ok || response.type === 'opaque') return false;
  if (!isData) return true;
  const type = String(response.headers.get('content-type') || '').toLowerCase();
  if (/html/.test(type)) return false;
  if (!type) return true;
  if (/json/.test(type)) return true;
  /* A .json.gz file is legitimately served as gzip or as a binary stream. */
  return !!(isGzip && /(?:gzip|octet-stream)/.test(type));
}
function storable(response) {
  return usable(response, false) && !(/(^|,)\s*no-store\s*(,|$)/i.test(response.headers.get('cache-control') || ''));
}
async function cached(cache, request, isData) {
  if (!cache) return null;
  let hit = null;
  try { hit = await cache.match(request, { ignoreVary: true }); } catch (e) { return null; }
  if (!hit) return null;
  let isGzip = false;
  try { isGzip = /\.json\.gz$/i.test(new URL(request.url).pathname); } catch (e) { }
  if (!usable(hit, isData, isGzip)) {
    try { await cache.delete(request); } catch (e) { }
    return null;
  }
  return hit;
}
async function cacheFirst(request) {
  const cache = await openCache(ASSETS_CACHE);
  const hit = await cached(cache, request, false);
  if (hit) return hit;
  /* A cache miss (or a deleted bad entry) always goes to the network. */
  const response = await fetch(request);
  if (cache && storable(response)) {
    try { await cache.put(request, response.clone()); } catch (e) { }
  }
  return response;
}
async function staleWhileRevalidate(request) {
  const cache = await openCache(DATA_CACHE);
  /* Start the revalidation first; it also fills an empty cache. Its result is
     ignored when a good cached copy is already available. */
  const fresh = fetch(request).then(response => {
    if (cache && storable(response)) {
      try { cache.put(request, response.clone()).catch(() => { }); } catch (e) { }
    }
    return response;
  }).catch(() => null);
  const hit = await cached(cache, request, true);
  if (hit) return hit;
  const response = await fresh;
  if (response) return response;
  const again = await cached(cache, request, true);
  if (again) return again;
  /* Let the page show its own "did not load" message rather than serving a
     made-up payload that could break its view model. */
  throw new TypeError('Business data is unavailable offline');
}

/* The assets cache is keyed by the full URL, including ?v=. A version bump
 * writes a NEW key for the same pathname without evicting the old bytes, so the
 * cache grows on every deploy. cache.keys() returns keys in insertion order, so
 * for each pathname we keep only the newest key and delete the older ?v=
 * duplicates. Unversioned keys and unparseable URLs are left alone, and every
 * cache call is guarded so a corrupt cache can never break activation. Nothing
 * here touches navigation: it only prunes subresource keys already stored in
 * the assets cache. */
async function pruneVersionedAssets() {
  let cache;
  try { cache = await openCache(ASSETS_CACHE); } catch (e) { return; }
  if (!cache) return;
  let keys;
  try { keys = await cache.keys(); } catch (e) { return; }
  const newest = new Map();
  const versioned = [];
  for (const key of keys) {
    let url;
    try { url = new URL(key.url); } catch (e) { continue; }
    if (!/\?v=/.test(url.search)) continue;
    newest.set(url.pathname, key);
    versioned.push({ key, pathname: url.pathname });
  }
  await Promise.all(versioned.map(async ({ key, pathname }) => {
    if (newest.get(pathname) === key) return;
    try { await cache.delete(key); } catch (e) { }
  }));
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    try { await openCache(ASSETS_CACHE); await openCache(DATA_CACHE); } catch (e) { }
    try { await self.skipWaiting(); } catch (e) { }
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter(k => OWNED_CACHES.has(k) && k !== ASSETS_CACHE && k !== DATA_CACHE)
        .map(k => caches.delete(k).catch(() => { })));
    } catch (e) { }
    try { await pruneVersionedAssets(); } catch (e) { }
    try { await self.clients.claim(); } catch (e) { }
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  let url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;
  /* Never intercept navigation: an old HTML shell would break routing. */
  if (request.mode === 'navigate') return;
  const path = url.pathname;
  if (/\?v=/.test(url.search) && /\.(?:js|css)$/i.test(path)) {
    event.respondWith(cacheFirst(request));
  } else if (/\/data\/.*\.json$/i.test(path) || /\/data\/.*\.json\.gz$/i.test(path)) {
    event.respondWith(staleWhileRevalidate(request));
  }
});
