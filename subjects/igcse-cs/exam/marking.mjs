let worker;
let pending = Promise.resolve();

export function markAnswer(task, answer, progress) {
  if (!navigator.gpu) return Promise.reject(new Error('On-device marking requires WebGPU. You can still use the practice rubric.'));
  const result = pending.then(() => new Promise((resolve, reject) => {
    worker ??= new Worker(new URL('../../english/marker-worker.mjs?v=qwen3-16', import.meta.url), {type:'module', name:'Computer Science'});
    function finish(error, result, reset = false) {
      clearTimeout(timeout);
      worker.onmessage = worker.onerror = worker.onmessageerror = null;
      if (reset) {
        worker.terminate();
        worker = undefined;
      }
      if (error) reject(new Error(error));
      else resolve(result);
    }
    const timeout = setTimeout(() => finish('Marking timed out. Try again or use the practice rubric.', null, true), 300000);
    worker.onmessage = ({data}) => {
      if (data.progress) progress(data.progress);
      else finish(data.error, data.result);
    };
    worker.onerror = () => finish('The on-device model could not start.', null, true);
    worker.onmessageerror = () => finish('The browser could not read the marking feedback.', null, true);
    try {
      worker.postMessage({task, answer});
    } catch {
      finish('The browser could not send the answer to the on-device marker.', null, true);
    }
  }));
  pending = result.catch(() => {});
  return result;
}
