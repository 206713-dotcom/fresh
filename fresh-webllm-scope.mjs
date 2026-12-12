// Fresh: each subject has its own copy of the AI marker on the device, downloaded for that subject alone.
// WebLLM keeps a model in three caches ("webllm/model", "webllm/config", "webllm/wasm"). A marking worker is started
// with its subject as the worker's name, and here its caches become "webllm/model:Biology" and so on, so one subject
// never reads, changes or needs another's files. fresh-ai-gate.js looks in the same caches. Import this first.
const open = CacheStorage.prototype.open;
export const openShared = name => open.call(caches, name);
export const subject = String(self.name || '');
if (subject) CacheStorage.prototype.open = function (name) { return open.call(this, /^webllm\//.test(name) ? name + ':' + subject : name); };

// before December 2026 all the subjects shared one copy: the first subject that asks for the marker takes it over
// (moved, not copied, so it is not left behind taking up space)
export async function takeShared(base, lib) {
  if (!subject) return;
  for (const [name, mine] of [['webllm/config', u => u.startsWith(base)], ['webllm/wasm', u => u.endsWith('/' + lib)], ['webllm/model', u => u.startsWith(base)]]) {
    if (!(await caches.has(name))) continue;
    const from = await openShared(name), to = await caches.open(name);
    for (const req of await from.keys()) {
      if (!mine(req.url)) continue;
      if (!(await to.match(req.url))) { const r = await from.match(req.url); if (r) await to.put(req.url, r); }
      await from.delete(req.url);
    }
  }
}
