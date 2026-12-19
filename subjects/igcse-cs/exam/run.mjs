// Runs Cambridge pseudocode on this site with PyQuest's interpreter (subjects/pyquest/pseudocode.js).
// The interpreter loads only when a student first presses Run, or when a page shows pseudocode.
// INPUT asks in the console and runs the program again from the start with the answers so far.
const ENGINE = new URL('../../pyquest/pseudocode.js?v=2', import.meta.url).href;
const RUNNER = new URL('../../pyquest/index.html', import.meta.url).href;
let loading = null, P = null;
const load = () => (loading ??= import(ENGINE).then(m => (P = m), e => { loading = null; throw e; }));

function encode(code) {
  let bin = '';
  for (const b of new TextEncoder().encode(code)) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
// the full runner on PyQuest: steps, trace table and the Python version
export const runnerLink = code => RUNNER + '?ps=' + encode(code) + '#pseudo';

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

function selectLine(input, n) {
  const lines = input.value.split('\n');
  const at = lines.slice(0, n - 1).reduce((s, l) => s + l.length + 1, 0);
  input.focus();
  input.setSelectionRange(at, at + (lines[n - 1] || '').length);
}

// a Run button for the editor's tool strip, and the console it writes to
export function runPanel(input) {
  const button = el('button', 'cs-run', '▶ Run');
  button.type = 'button';
  button.title = 'Run your pseudocode';
  const box = el('div', 'cs-run-out');
  box.hidden = true;
  box.setAttribute('aria-live', 'polite');
  let prog = null, inputs = [];

  function show(r) {
    const con = el('div', 'cs-run-con');
    for (const e of r.events) {
      con.append(el('div', e.t === 'in' ? 'cs-run-echo' : '', (e.t === 'in' ? '› ' : '') + (e.s || '\u00a0')));
    }
    const foot = el('div', 'cs-run-foot');
    if (r.status === 'input') {
      const form = el('form', 'cs-run-ask');
      const id = 'cs-run-in-' + Math.random().toString(36).slice(2, 8);
      const label = el('label', '', 'INPUT ' + r.need.name);
      label.htmlFor = id;
      const field = el('input');
      field.id = id;
      field.autocomplete = 'off';
      field.autocapitalize = 'off';
      field.spellcheck = false;
      field.enterKeyHint = 'send';
      const go = el('button', 'cs-action', 'Enter');
      go.type = 'submit';
      form.append(label, field, go);
      form.addEventListener('submit', e => { e.preventDefault(); inputs.push(field.value); step(true); });
      // several pasted lines answer several INPUTs
      field.addEventListener('paste', e => {
        const text = e.clipboardData?.getData('text') || '';
        if (!/\n/.test(text.trim())) return;
        e.preventDefault();
        inputs.push(...text.replace(/\r\n?/g, '\n').replace(/\n$/, '').split('\n'));
        step(true);
      });
      foot.append(form);
      if (!inputs.length) foot.append(el('p', 'cs-run-tip', 'Paste several lines to answer several INPUTs at once.'));
    } else if (r.status === 'error') {
      const err = el('p', 'cs-run-err');
      if (r.error.line) {
        const at = el('button', 'cs-run-line', 'Line ' + r.error.line);
        at.type = 'button';
        at.addEventListener('click', () => selectLine(input, r.error.line));
        err.append(at, ' ');
      }
      err.append(r.error.message);
      foot.append(err);
      if (r.error.hint) foot.append(el('p', 'cs-run-tip', r.error.hint));
    } else {
      foot.append(el('p', 'cs-run-done', 'Finished.'));
    }
    if (r.status !== 'input') for (const n of (r.notes || []).slice(0, 2)) foot.append(el('p', 'cs-run-tip', (n.line ? 'Line ' + n.line + ': ' : '') + n.text));
    const more = el('a', 'cs-run-more', 'Step through it, see the trace table or the Python ↗');
    more.href = runnerLink(input.value);
    more.target = '_blank';
    more.rel = 'noopener';
    foot.append(more);
    box.replaceChildren(con, foot);
    box.hidden = false;
    return foot.querySelector('input');
  }

  function step(focus) {
    const field = show(P.run(prog, {inputs, seed: 7}));
    if (field && focus) field.focus();
  }

  button.addEventListener('click', async () => {
    if (!input.value.trim()) { input.focus(); return; }
    button.disabled = true;
    try { await load(); }
    catch { box.replaceChildren(el('p', 'cs-run-err', 'The runner could not load. Check your connection and try again.')); box.hidden = false; return; }
    finally { button.disabled = false; }
    inputs = [];
    try { prog = P.parse(input.value); }
    catch (e) {
      if (!(e instanceof P.PseudoError)) throw e;
      show({status: 'error', error: e, events: [], notes: []});
      return;
    }
    step(true);
  });
  // an edit makes the last run out of date
  input.addEventListener('input', () => { if (!box.hidden) box.classList.add('stale'); });
  button.addEventListener('click', () => box.classList.remove('stale'));
  return {button, box};
}

// "Run" on each pseudocode example in the notes that runs as it stands (fragments are left alone)
export async function markRunnable(root) {
  const figs = [...root.querySelectorAll('figure.code[data-lang="pseudocode"]:not([data-run])')];
  if (!figs.length) return;
  for (const fig of figs) fig.dataset.run = ''; // claimed now, so a second render does not add a second button
  try { await load(); } catch { return; }
  for (const fig of figs) {
    if (!fig.isConnected) continue;
    const code = [...fig.querySelectorAll('.cl')].map(l => l.textContent).join('\n');
    let ok = false;
    try { ok = P.run(P.parse(code), {inputs: Array(60).fill('5'), seed: 7}).status === 'done'; } catch { ok = false; }
    if (!ok) continue;
    const a = el('a', 'code-run', '▶ Run');
    a.href = runnerLink(code);
    a.target = '_blank';
    a.rel = 'noopener';
    a.title = 'Open this in the pseudocode runner';
    fig.querySelector('figcaption')?.append(a);
  }
}
