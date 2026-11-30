/* EcBiz Business service worker.
 *
 * Scope: subjects/business/ (registered from learn/index.html). It only touches
 * same-origin GET subresources:
 *   - versioned .js/.css (?v=...) -> cache-first, so returning visits never
 *     spend a revalidation round trip on the ~48 tagged assets;
 *   - data/*.json -> stale-while-revalidate, so data is served instantly and
 *     refreshed in the background.
 *
 * HTML/navigation is deliberately never served from cache. Every cache call is
 * guarded: a missing, full, corrupt or outdated cache just falls through to the
 * network, so a broken cache can never break the page.
 *
 * Bump CACHE_VERSION whenever the caching rules change; old caches are deleted
 * on activate and the new worker takes over immediately.
 */
'use strict';
const CACHE_VERSION = 'v1';
const PREFIX = 'ecbiz-business-';
const ASSETS_CACHE = PREFIX + CACHE_VERSION + '-assets';
const DATA_CACHE = PREFIX + CACHE_VERSION + '-data';

function openCache(name) {
  try { return caches.open(name); } catch (e) { return Promise.resolve(null); }
}
function usable(response, isData) {
  if (!response || !response.ok || response.type === 'opaque') return false;
  if (!isData) return true;
  const type = String(response.headers.get('content-type') || '').toLowerCase();
  return !type || (/json/.test(type) && !/html/.test(type));
}
function storable(response) {
  return usable(response, false) && !(/(^|,)\s*no-store\s*(,|$)/i.test(response.headers.get('cache-control') || ''));
}
async function cached(cache, request, isData) {
  if (!cache) return null;
  let hit = null;
  try { hit = await cache.match(request, { ignoreVary: true }); } catch (e) { return null; }
  if (hit && !usable(hit, isData)) {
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
      await Promise.all(keys.filter(k => k.indexOf(PREFIX) === 0 && k !== ASSETS_CACHE && k !== DATA_CACHE)
        .map(k => caches.delete(k).catch(() => { })));
    } catch (e) { }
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
  } else if (/\/data\/.*\.json$/i.test(path)) {
    event.respondWith(staleWhileRevalidate(request));
  }
});
