let worker;
let queue = Promise.resolve();

export function markHistory(task, answer, onProgress = () => {}) {
  if (!globalThis.navigator?.gpu) {
    return Promise.reject(new Error('On-device marking requires a browser with WebGPU. You can still use the marking guidance.'));
  }
  onProgress('Waiting for the on-device marker…');
  const request = queue.then(() => runMarker(task, answer, onProgress));
  // Serial WebGPU requests share one download. A failed request cannot block later work.
  queue = request.catch(() => {});
  return request;
}

function runMarker(task, answer, onProgress) {
  return new Promise((resolve, reject) => {
    worker ??= new Worker(new URL('./history-mark-worker.mjs?v=qwen3-4', import.meta.url), { type: 'module', name: 'History' });
    function finish(error, result, restart = false) {
      clearTimeout(timeout);
      worker.onmessage = null;
      worker.onerror = null;
      worker.onmessageerror = null;
      if (restart) {
        worker.terminate();
        worker = undefined;
      }
      if (error) reject(new Error(error));
      else resolve(result);
    }
    const timeout = setTimeout(() => finish('Marking timed out. Try again or use the marking guidance.', null, true), 300000);
    worker.onmessage = ({ data }) => {
      if (data.progress) onProgress(data.progress);
      else finish(data.error, data.result);
    };
    worker.onerror = () => finish('The on-device marker could not start. Check your connection and try again.', null, true);
    worker.onmessageerror = () => finish('The browser could not read the marking feedback. Try again.', null, true);
    try {
      worker.postMessage({ task, answer });
    } catch {
      finish('The browser could not send the answer to the on-device marker. Try again.', null, true);
    }
  });
}
