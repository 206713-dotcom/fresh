const runtimeUrl = 'https://cdn.jsdelivr.net/npm/@wllama/wllama@4.0.0/esm/';
const modelUrl = 'https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/9217f5db79a29953eb74d5343926648285ec7e67/qwen2.5-0.5b-instruct-q8_0.gguf';
const adapterUrl = new URL('./discussion-preview.gguf?v=1', import.meta.url);
const adapterHash = '38fe415785dd06c89a59e3e2889f928514d2844c067f7e99e9767b77e81fe149';
const contextLength = 2048;
const instructions = 'Mark a Cambridge IGCSE Economics 0455 answer from the supplied scheme. ' +
  'Separate bare statements from correctly developed economic links. Accept equivalent wording. ' +
  'Give no credit for irrelevant or incorrect claims. Mark the quoted answer only. ' +
  'For an eight-mark discussion, use bands 0, 1–2 for undeveloped statements, ' +
  '3–5 for developed analysis, and 6–8 for relevant developed arguments on both sides.';

export function buildDiscussionPrompt(question, answer) {
  const context = question.context ? '\nContext: ' + question.context : '';
  const note = question.note ? '\n' + question.note : '';
  const body = ('Question: ' + question.prompt + context + '\nMaximum: 8\nMark scheme: ' +
    question.scheme + note + '\nStudent answer: ' + JSON.stringify(answer) + '\nReturn one mark:')
    .replace(/<\|/g, '‹|');
  return '<|im_start|>system\n' + instructions + '<|im_end|>\n<|im_start|>user\n' +
    body + '<|im_end|>\n<|im_start|>assistant\n';
}

export function readDiscussionScore(text) {
  const clean = text?.trim();
  return /^[0-8]$/.test(clean) ? Number(clean) : null;
}

async function adapter(signal) {
  const response = await fetch(adapterUrl, { signal, cache: 'force-cache' });
  if (!response.ok) throw new Error('The discussion weights could not be downloaded.');
  const blob = await response.blob();
  const digest = await crypto.subtle.digest('SHA-256', await blob.arrayBuffer());
  const fingerprint = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  if (fingerprint !== adapterHash) throw new Error('The discussion weights could not be verified.');
  return blob;
}

function timeLimit(action, milliseconds) {
  let timer;
  const control = new AbortController();
  return Promise.race([
    Promise.resolve().then(() => action(control.signal)),
    new Promise((_, reject) => {
      timer = setTimeout(() => {
        control.abort();
        reject(new Error('The discussion preview timed out.'));
      }, milliseconds);
    })
  ]).finally(() => clearTimeout(timer));
}

export async function scoreDiscussion(question, answer, report) {
  const { Wllama } = await timeLimit(() => import(runtimeUrl + 'index.js'), 30000);
  const engine = new Wllama({ default: runtimeUrl + 'wasm/wllama.wasm' }, { suppressNativeLog: true });
  engine.setCompat('default');
  try {
    report('Preparing the discussion preview…');
    const weights = await timeLimit(adapter, 30000);
    await timeLimit(signal => engine.loadModelFromUrl(modelUrl, {
      lora_adapters: [{ blob: weights }],
      n_ctx: contextLength, n_gpu_layers: 0, n_threads: 2, warmup: false, signal,
      progressCallback({ loaded, total }) {
        if (total) report('Downloading the discussion preview · ' +
          Math.round(loaded * 100 / total) + '%');
      }
    }), 420000);
    const prompt = buildDiscussionPrompt(question, answer);
    if ((await timeLimit(() => engine.tokenize(prompt), 15000)).length >= contextLength - 1) {
      throw new Error('This question and answer exceed the preview’s context window.');
    }
    report('Marking with the trained discussion preview…');
    const result = await timeLimit(abortSignal => engine.createCompletion({
      prompt, max_tokens: 1, grammar: 'root ::= [0-8]', temperature: 0, abortSignal
    }), 120000);
    const score = readDiscussionScore(result.choices?.[0]?.text);
    if (score === null) throw new Error('The discussion preview did not return a whole mark.');
    return score;
  } finally {
    await timeLimit(() => engine.exit(), 5000).catch(() => {});
  }
}
