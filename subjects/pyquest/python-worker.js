// Learner code runs in a Web Worker using the bundled Pyodide runtime.
const indexURL = new URL('./assets/pyodide/', self.location.href).href;
const outputLimit = 24000;
let runtimePromise;
let stdout;
let stderr;
let lastPartial = 0;

function collect(stream, line) {
  if (stream.length >= outputLimit) return stream;
  const text = (stream ? stream + '\n' : '') + line;
  return text.length > outputLimit ? text.slice(0, outputLimit) + '\n[Output truncated]' : text;
}

// While a program runs, the page is sent what it has printed so far (a few times a
// second at most), so an endless loop can still show its output when it is stopped.
function partial() {
  const now = Date.now();
  if (now - lastPartial < 250) return;
  lastPartial = now;
  postMessage({type: 'partial', output: stdout});
}

// input() reads the answers typed so far. When it needs one more, the run stops with
// _PQNeedInput, the page asks the student, and the program runs again from the start
// with every answer (as the pseudocode page does). random is seeded the same way on
// each of those runs, so the program does the same thing again.
// When an answer is checked, the page types its own test answers (quiet: the prompts
// and answers are not echoed, so only what the program prints is compared).
// Each run starts in an empty folder (/pq) holding only the task's own files, so a
// program that writes a file and runs again for input() finds what it found the first time.
const setup = `
import builtins, sys, random, os, shutil
class _PQNeedInput(BaseException):
    pass
_pq_answers = []
_pq_quiet = [False]
def _pq_input(prompt=''):
    prompt = str(prompt)
    if _pq_answers:
        answer = _pq_answers.pop(0)
        if not _pq_quiet[0]:
            sys.stdout.write(prompt + answer + '\\n')
        return answer
    sys.stdout.write(prompt + '\\n')
    sys.stdout.flush()
    raise _PQNeedInput(prompt)
builtins.input = _pq_input
def _pq_start(answers, seed, quiet=False, files=None):
    _pq_answers[:] = [str(a) for a in answers]
    _pq_quiet[0] = bool(quiet)
    random.seed(seed)
    os.chdir('/')
    shutil.rmtree('/pq', ignore_errors=True)
    os.makedirs('/pq')
    os.chdir('/pq')
    for name, text in dict(files or {}).items():
        with open(os.path.basename(str(name)), 'w') as f:
            f.write(str(text))
`;

async function loadRuntime() {
  try {
    importScripts(indexURL + 'pyodide.js');
    const py = await loadPyodide({indexURL});
    py.setStdout({batched: line => { stdout = collect(stdout ?? '', line); partial(); }});
    py.setStderr({batched: line => { stderr = collect(stderr ?? '', line); }});
    py.runPython(setup);
    postMessage({type: 'ready'});
    return py;
  } catch (error) {
    postMessage({type: 'load-error', message: String(error.message || error)});
    throw error;
  }
}

function initialize() {
  runtimePromise ??= loadRuntime();
  return runtimePromise;
}

async function evaluate(py, code, globals, filename) {
  const value = await py.runPythonAsync(code, {globals, filename});
  if (value instanceof py.ffi.PyProxy) value.destroy();
}

// Python's traceback without the frames of Pyodide's own code: only the student's
// lines (main.py), with line numbers matching their editor.
function cleanTraceback(text, keep = 'main.py') {
  const lines = String(text || '').replace(/\s+$/, '').split('\n');
  const out = [];
  let inFrame = false, keepFrame = false;
  for (const line of lines) {
    const frame = line.match(/^ {2}File "([^"]*)", line \d+/);
    if (frame) {
      inFrame = true;
      keepFrame = frame[1] === keep;
      if (keepFrame) out.push(line);
      continue;
    }
    if (inFrame && /^ {4}/.test(line)) {
      if (keepFrame) out.push(line);
      continue;
    }
    inFrame = false;
    out.push(line);
  }
  // A "Traceback" heading with none of the student's frames under it says nothing.
  // A syntax error is shown without it, as Python itself does.
  return out.filter((line, i) => !(line.startsWith('Traceback (most recent call last):') && !/^ {2}File .*, in /.test(out[i + 1] || ''))).join('\n');
}

function errorType(error) {
  return String(error?.type || (String(error?.message || '').trim().split('\n').pop().match(/^(\w+)/) || [])[1] || '');
}

onmessage = async ({data}) => {
  if (data.type === 'init') {
    // The runner has already reported an initialization failure to the page.
    await initialize().catch(() => {});
    return;
  }
  if (data.type !== 'run') return;

  const {requestId, code, tests} = data;
  const answers = Array.isArray(data.inputs) ? data.inputs.slice(0, 200).map(String) : [];
  const seed = Number.isFinite(data.seed) ? data.seed : Math.floor(Math.random() * 1e9);
  let globals;
  stdout = '';
  stderr = '';
  lastPartial = 0;
  try {
    const py = await initialize();
    const files = data.files && typeof data.files === 'object' ? data.files : {};
    py.globals.get('_pq_start')(py.toPy(answers), seed, !!data.quiet, py.toPy(files));
    globals = py.toPy({});
    postMessage({type: 'running', requestId});
    try {
      await evaluate(py, code || '', globals, 'main.py');
    } catch (error) {
      py.runPython('import sys; sys.stdout.flush(); sys.stderr.flush()');
      if (errorType(error) === '_PQNeedInput') {
        // The prompt is the last line printed; the page shows a box after it.
        const lines = stdout.split('\n');
        const prompt = lines.pop();
        postMessage({type: 'input', requestId, output: lines.join('\n'), prompt, count: answers.length});
        return;
      }
      postMessage({
        type: 'result',
        requestId,
        output: stdout,
        errors: [stderr, cleanTraceback(error.message || error)].filter(Boolean).join('\n')
      });
      return;
    }
    py.runPython('import sys; sys.stdout.flush(); sys.stderr.flush()');

    // Challenge assertions see this run's definitions, never a previous run's.
    const output = stdout;
    const errors = stderr;
    let testsPassed = null;
    let testFail = null;
    if (typeof tests === 'string' && tests.trim()) {
      try {
        await evaluate(py, tests, globals, 'checks.py');
        testsPassed = true;
      } catch (error) {
        testsPassed = false;
        // Which check failed (its line in checks.py), and why, in plain words.
        const message = String(error.message || error);
        const at = [...message.matchAll(/File "checks\.py", line (\d+)/g)].pop();
        const checks = tests.split('\n');
        const line = at ? Number(at[1]) : 0;
        const last = message.trim().split('\n').pop();
        testFail = {
          number: line ? checks.slice(0, line).filter(s => /^\s*assert\b/.test(s)).length : 0,
          total: checks.filter(s => /^\s*assert\b/.test(s)).length,
          check: line ? (checks[line - 1] || '').trim() : '',
          error: errorType(error) === 'AssertionError' ? '' : cleanTraceback(message),
          type: errorType(error),
          last
        };
      }
    }
    postMessage({type: 'result', requestId, output, errors, testsPassed, testFail});
  } catch (error) {
    postMessage({
      type: 'result',
      requestId,
      output: stdout,
      errors: [stderr, cleanTraceback(error.message || error)].filter(Boolean).join('\n')
    });
  } finally {
    globals?.destroy();
  }
};
