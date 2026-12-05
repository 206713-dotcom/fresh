# agent-8 - IndexedDB storage (js/storage.js)

## Exports
- `storageAvailable()` -> boolean (sync, no DB open)
- `openDb()` -> Promise<IDBDatabase|null> (cached; null when unavailable)
- `fetchBytesCached(url, { onProgress, cache = true, version = 1 })` -> Promise<ArrayBuffer>
- `clearModels()` -> Promise<number> records removed
- `cacheStats()` -> Promise<{ files, bytes }> for the models store
- `saveResult(obj, id = 'last')` -> Promise<boolean>
- `loadResult(id = 'last')` -> Promise<object|null>
- `clearResult(id = 'last')` -> Promise<boolean>

## Database layout
- DB `ocr-test-db`, version 1. Stores are key-value (no keyPath):
  - `models`: key = request URL string (exact string passed to fetchBytesCached)
  - `results`: key = string id, default `last`
  - `meta`: key = string (created but unused by this module)
- All stores are created in `onupgradeneeded`; the DB opens lazily on first call.

## 'models' record shape
```
{ url: string, buf: ArrayBuffer, bytes: number, ts: number, version: number }
```
A record is a cache hit only when `version` matches the requested version,
`buf` is an ArrayBuffer and `buf.byteLength > 0`. Cached hits report
`onProgress({ url, loaded: bytes, total: bytes, fromCache: true })`.

## Progress contract
`onProgress({ url, loaded, total, fromCache })` fires immediately, then at most
every 120 ms while streaming. `total` is 0 when Content-Length is missing.
Fetch failures throw `Error('HTTP <status> <statusText> - <url>')`.

## Assumptions for the lead
- Inject `fetchBytesCached` directly as the `fetchBytes` function in the Paddle
  wrappers; it has the same `(url, options)` shape and returns an ArrayBuffer.
- Pass a new `version` whenever a model file changes, otherwise the old cached
  bytes are returned.
- Call `await cacheStats()` / `clearModels()` only after a user action; both are
  cheap cursor scans but touch disk.
- Do not expect thrown errors for storage problems: writes swallow
  QuotaExceededError and transaction failures, and the fetched buffer is still
  returned to the caller.
- `openDb()` resolves null (never rejects) when IndexedDB is missing, blocked,
  or disabled; all other exports degrade to 0/false/null in that case.
