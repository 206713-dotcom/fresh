// Fresh: the AI marker's worker. It checks one mark-scheme point against a student's answer at a time, on the device.
// Model: Qwen3 4B (WebLLM, WebGPU), thinking switched off. Chosen by measurement: on 28 hand-labelled chemistry,
// biology and computer science points (right answers in other words, and wrong answers that share the key words),
// it agreed with the examiner on 27, against 21 for the 0.6B model the site used before and 24-25 for Qwen2.5 3B.
// Each point gets a quick yes or no and a careful look at the student's words (fresh-point-check.mjs).
// Messages in:  { type: 'load', model }                       -> { loaded, total } / { phase: 'loading', ratio } ... { ready }
//               { type: 'check', id, question, answer, claim } -> { id, pYes } or { id, error }
//               { type: 'chat', id, messages, max_tokens, think, json } -> { id, text } or { id, error }   (a free answer, e.g. Literature's essay marking)
//               an error has lost: true when the graphics device was lost; the next load loads the model again
// load may give ctx, the longest prompt plus answer in tokens (4096 if not given; Literature asks for 8192)
import { MLCEngine } from 'https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.86/+esm';
import { downloadWeights, reloadRetry, friendly } from './fresh-webllm-weights.mjs?v=2';
import { pointCheck } from './fresh-point-check.mjs?v=17';


let engine = null, loading = null, queue = Promise.resolve();
// the graphics device can be lost (a driver reset, or the GPU busy with something else): the engine is dead then, so it
// is dropped and the page loads it again from the saved weights (lost: true in the reply)
const LOST = /instance|disposed|device.*lost|lost.*device|gpudevice|mapasync/i;
function fail(id, e) {
  const lost = LOST.test(String(e && e.message || e));
  if (lost) { try { engine && engine.unload && engine.unload(); } catch (x) { } engine = null; }
  self.postMessage({ id, error: friendly(e), lost });
}
function load(model, ctx) {
  if (engine) return Promise.resolve();
  if (loading) return loading;
  loading = (async () => {
    await downloadWeights(model, p => self.postMessage(p));
    const e = new MLCEngine();
    e.setInitProgressCallback(({ progress }) => self.postMessage({ phase: 'loading', ratio: progress }));
    await reloadRetry(e, model, { context_window_size: ctx || 4096 });
    engine = e;
  })().finally(() => { loading = null; });
  return loading;
}

self.onmessage = ({ data }) => {
  if (data.type === 'load') {
    load(data.model, data.ctx).then(() => self.postMessage({ ready: true }), e => self.postMessage({ error: friendly(e) }));
    return;
  }
  if (data.type === 'chat') {
    queue = queue.then(async () => {
      try {
        if (!engine) throw new Error('The AI marker is not loaded.');
        const r = await engine.chat.completions.create({ messages: data.messages, max_tokens: data.max_tokens || 600, temperature: 0, extra_body: { enable_thinking: !!data.think }, ...(data.json && !data.think ? { response_format: { type: 'json_object', schema: JSON.stringify(data.json) } } : {}) });
        const text = String(r.choices[0]?.message?.content || '').replace(/^\s*<think>[\s\S]*?<\/think>\s*/, '').trim();
        self.postMessage({ id: data.id, text });
      } catch (e) { fail(data.id, e); }
    });
    return;
  }
  if (data.type === 'check') {
    // one at a time, in order
    queue = queue.then(async () => {
      try {
        if (!engine) throw new Error('The AI marker is not loaded.');
        self.postMessage({ id: data.id, pYes: await pointCheck(engine, data.answer, data.claim, data.question) });
      } catch (e) { fail(data.id, e); }
    });
  }
};
