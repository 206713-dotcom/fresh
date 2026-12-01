/* Fresh: the one on-device AI model shared by the whole site.
   Quilio's Tutor, Quilio's answer marker and Freshly all use this exact file, from this exact address, saved in this
   one Cache Storage cache, so a student downloads it once and every part of Fresh can use it.
   - url is pinned to a Hugging Face commit, so the file can never change under us.
   - sha256 is the file's Git LFS oid (its SHA-256); every download is checked against it before it is saved.
   - The model is saved as one entry in caches["fresh-ai-models-v1"], keyed by url.
   - legacyCaches: caches that older versions of the site saved the same file in. A copy found there is checked
     (size and SHA-256), moved into the shared cache and reused, so nobody downloads it twice.
   Looked up with https://huggingface.co/api/models/unsloth/Qwen3-0.6B-GGUF/tree/main (revision = the repo's sha). */
(function (root) {
  'use strict';
  var REVISION = '50968a4468ef4233ed78cd7c3de230dd1d61a56b';
  var M = {
    name: 'Qwen3 0.6B (Q4_K_M)',
    repo: 'unsloth/Qwen3-0.6B-GGUF',
    file: 'Qwen3-0.6B-Q4_K_M.gguf',
    revision: REVISION,
    url: 'https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/resolve/' + REVISION + '/Qwen3-0.6B-Q4_K_M.gguf',
    size: 396705472,
    sha256: 'ac2d97712095a558e31573f62f466a3f9d93990898b0ec79d7c974c1780d524a',
    licence: 'Apache-2.0',
    cache: 'fresh-ai-models-v1',
    legacyCaches: ['quilio-local-tutor-v3'],
    // the addresses the legacy caches used as keys (the tutor saved the unpinned "main" address)
    legacyUrls: ['https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/resolve/main/Qwen3-0.6B-Q4_K_M.gguf'],
    // the runtime that runs it in the browser (llama.cpp compiled to WebAssembly, with WebGPU when there is one)
    runtime: 'https://cdn.jsdelivr.net/npm/@wllama/wllama@3.13.0/esm/'
  };
  M.legacyUrls.unshift(M.url);
  try { Object.freeze(M.legacyCaches); Object.freeze(M.legacyUrls); Object.freeze(M); } catch (e) { }
  root.FreshAIModel = M;
  if (typeof module !== 'undefined' && module.exports) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
