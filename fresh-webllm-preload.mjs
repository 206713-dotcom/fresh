// Fresh: downloads (and checks) a WebLLM model for the AI marker gate (fresh-ai-gate.js), then frees the graphics chip.
// It runs in its own worker so the page stays smooth. The weights go into WebLLM's own cache (fresh-webllm-weights.mjs),
// which the subject's marking worker then reads, so nothing is downloaded twice.
// Messages: in { model } · out { loaded, total } or { phase: 'loading', ratio } while working, then { done } or { error }.
import { MLCEngine } from 'https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.86/+esm';
import { downloadWeights, reloadRetry, friendly } from './fresh-webllm-weights.mjs';

self.onmessage = async ({ data: { model } }) => {
  let engine;
  try {
    await downloadWeights(model, p => self.postMessage(p));
    engine = new MLCEngine();
    engine.setInitProgressCallback(({ progress }) => self.postMessage({ phase: 'loading', ratio: progress }));
    await reloadRetry(engine, model, { context_window_size: 2048 });
    self.postMessage({ done: true });
  } catch (error) {
    self.postMessage({ error: friendly(error) });
  } finally {
    try { if (engine) await engine.unload(); } catch { /* already gone */ }
  }
};
