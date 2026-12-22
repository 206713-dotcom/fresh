// The Pseudocode page of PyQuest: an editor with highlighting, Run, Output / Trace table / Python, example programs,
// a quick reference and text files for OPENFILE. The program, its inputs and its files stay in this browser.
import {pic} from './pq-art.js?v=1';
import {parse, run, toPython, traceTable, EXAMPLES, BUILTINS, PseudoError} from './pseudocode.js?v=2';

const CODE_KEY = 'pq-pseudo-code';
const PREV_KEY = 'pq-pseudo-prev';
const FILES_KEY = 'pq-pseudo-files';
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const read = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

const S = {
  code: read(CODE_KEY, EXAMPLES[0].code),
  files: read(FILES_KEY, {}),
  tab: 'out',
  result: null,
  prog: null,
  inputs: [],
  seed: 1,
  snapshot: {},
  errLine: 0,
  step: 0,
  stale: false
};
let notify = () => {};
let saveTimer = 0;

const KWS = new Set('DECLARE CONSTANT ARRAY OF INPUT OUTPUT PRINT IF THEN ELSE ENDIF CASE OTHERWISE ENDCASE FOR TO STEP NEXT WHILE DO ENDWHILE REPEAT UNTIL PROCEDURE ENDPROCEDURE CALL FUNCTION RETURNS RETURN ENDFUNCTION BYREF BYVAL AND OR NOT DIV MOD OPENFILE READFILE WRITEFILE CLOSEFILE READ WRITE APPEND'.split(' '));
const TYPES = new Set(['INTEGER', 'REAL', 'CHAR', 'STRING', 'BOOLEAN', 'TRUE', 'FALSE']);
const FNS = new Set(BUILTINS);
function hlLine(line) {
  return line.replace(/(\/\/.*$)|("[^"]*"?)|('[^']*'?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|(←|<-)|([&<>])/g, (m, c, s, ch, n, w, arrow, raw) => {
    if (c) return `<span class="c">${esc(c)}</span>`;
    if (s || ch) return `<span class="s">${esc(m)}</span>`;
    if (n) return `<span class="n">${n}</span>`;
    if (w) return KWS.has(w) ? `<span class="k">${w}</span>` : TYPES.has(w) ? `<span class="t">${w}</span>` : FNS.has(w) ? `<span class="f">${w}</span>` : w;
    if (arrow) return `<span class="o">${esc(arrow)}</span>`;
    return esc(raw);
  });
}
function highlight(code, errLine, curLine) {
  return code.split('\n').map((l, i) => `<span class="l${i + 1 === errLine ? ' err' : ''}${i + 1 === curLine ? ' cur' : ''}"><i>${i + 1}</i>${hlLine(l)}</span>`).join('');
}

// a program travels in a link as ?ps=<base64url of its UTF-8 text>
function encode(code) {
  let bin = '';
  for (const b of new TextEncoder().encode(code)) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function decode(text) {
  const bin = atob(text.replace(/-/g, '+').replace(/_/g, '/'));
  return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
}
export function pseudoLink(code) {
  return location.origin + location.pathname + '?ps=' + encode(code) + '#pseudo';
}

const REF = [
  ['Variables', 'DECLARE Total : INTEGER\nDECLARE Name : STRING\nCONSTANT Pi = 3.142\nTotal ← 0'],
  ['Input and output', 'INPUT Name\nOUTPUT "Hello ", Name\nOUTPUT "A" & "B"'],
  ['IF', 'IF Mark >= 50\n  THEN\n    OUTPUT "Pass"\n  ELSE\n    OUTPUT "Retake"\nENDIF'],
  ['CASE', 'CASE OF Day\n  1 : OUTPUT "Mon"\n  2 TO 5 : OUTPUT "Weekday"\n  OTHERWISE : OUTPUT "Weekend"\nENDCASE'],
  ['FOR', 'FOR i ← 1 TO 10 STEP 2\n  OUTPUT i\nNEXT i'],
  ['WHILE and REPEAT', 'WHILE x < 10 DO\n  x ← x + 1\nENDWHILE\n\nREPEAT\n  INPUT x\nUNTIL x > 0'],
  ['Arrays', 'DECLARE A : ARRAY[1:5] OF INTEGER\nDECLARE G : ARRAY[1:3, 1:3] OF CHAR\nA[1] ← 7\nG[2, 3] ← \'X\''],
  ['Procedures', 'PROCEDURE Greet(Name : STRING)\n  OUTPUT "Hi ", Name\nENDPROCEDURE\nCALL Greet("Ada")'],
  ['Functions', 'FUNCTION Double(n : INTEGER) RETURNS INTEGER\n  RETURN n * 2\nENDFUNCTION\nx ← Double(4)'],
  ['Files', 'OPENFILE "a.txt" FOR WRITE\nWRITEFILE "a.txt", Line\nCLOSEFILE "a.txt"\n\nOPENFILE "a.txt" FOR READ\nWHILE NOT EOF("a.txt") DO\n  READFILE "a.txt", Line\nENDWHILE\nCLOSEFILE "a.txt"'],
  ['Operators', '+  -  *  /  ^\nDIV  MOD   (or DIV(a, b), MOD(a, b))\n=  <>  <  >  <=  >=\nAND  OR  NOT\n&  joins strings'],
  ['Functions you can use', 'LENGTH(s)  UCASE(s)  LCASE(s)\nSUBSTRING(s, start, length)\nMID(s, start, length)\nLEFT(s, n)  RIGHT(s, n)\nROUND(x, places)  INT(x)\nRANDOM()  RAND(x)\nNUM_TO_STR(x)  STR_TO_NUM(s)\nASC(c)  CHR(n)  EOF(file)']
];

export function pseudoView() {
  const ex = EXAMPLES.find(e => e.code === S.code);
  return `<div class="page-head pq-hero pq-top"><div>
      <p class="pq-k">Pseudocode</p>
      <h1>Write it. Run it.</h1>
      <p>Cambridge IGCSE 0478 and A Level 9618 pseudocode. Run your program, check it with a trace table, and see the same program in Python.</p>
    </div>${pic('clipboard', 'pq-top-art')}</div>
  <div class="ps">
    <section class="ps-card ps-edit" aria-labelledby="ps-ed-h">
      <div class="ps-bar">
        <h2 id="ps-ed-h" class="visually-hidden">Your pseudocode</h2>
        <label class="visually-hidden" for="ps-ex">Load an example</label>
        <select id="ps-ex" class="ps-select"><option value="">${ex ? 'Example: ' + esc(ex.title) : 'Examples'}</option>${EXAMPLES.map(e => `<option value="${e.id}">${esc(e.title)}</option>`).join('')}${read(PREV_KEY, '') ? '<option value="prev">Your other program</option>' : ''}</select>
        <button type="button" class="ps-mini" data-ps="arrow" title="Insert ← (or type <-)" aria-label="Insert the arrow ←">←</button>
        <button type="button" class="ps-mini" data-ps="clear" title="Start a new program">New</button>
        <button type="button" class="ps-mini" data-ps="share" title="Copy a link that opens this program">Share</button>
        <button type="button" class="btn btn-primary ps-run" data-ps="run"><span aria-hidden="true">▶</span> Run</button>
      </div>
      <p id="ps-help" class="visually-hidden">Tab indents. Press Escape, then Tab, to leave the editor. Control or Command and Enter runs the program.</p>
      <div class="ps-ed"><div class="ps-ed-in">
        <pre class="ps-hl" id="ps-hl" aria-hidden="true">${highlight(S.code, S.errLine, curLine())}</pre>
        <textarea id="ps-code" aria-label="Pseudocode" aria-describedby="ps-help" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" wrap="off">${esc(S.code)}</textarea>
      </div></div>
      <p class="ps-tip">Keywords in capitals. Type <code>&lt;-</code> for ←. <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>Enter</kbd> runs.</p>
    </section>
    <section class="ps-card ps-out" aria-label="Result">
      <div class="seg" role="tablist" aria-label="Show">
        ${[['out', 'Output'], ['steps', 'Steps'], ['trace', 'Trace table'], ['py', 'Python']].map(([id, t]) => `<button type="button" role="tab" id="ps-tab-${id}" aria-controls="ps-res" aria-selected="${S.tab === id}" data-ps-tab="${id}">${t}</button>`).join('')}
      </div>
      <div id="ps-res" class="ps-res" role="tabpanel" aria-labelledby="ps-tab-${S.tab}">${resultHTML()}</div>
    </section>
  </div>
  <div class="ps-more">
    <details class="ps-card ps-ref"><summary>Quick reference</summary><div class="ps-ref-grid">${REF.map(([h, c]) => `<div><h3>${h}</h3><pre>${c.split('\n').map(hlLine).join('\n')}</pre></div>`).join('')}</div></details>
    <details class="ps-card ps-files"><summary>Files <span class="ps-count">${Object.keys(S.files).length}</span></summary><div id="ps-files">${filesHTML()}</div></details>
  </div>`;
}

function filesHTML() {
  const names = Object.keys(S.files);
  return `<p class="ps-tip">Text files for OPENFILE, READFILE and WRITEFILE. Files your program writes appear here.</p>
    ${names.map(n => `<div class="ps-file"><div class="ps-file-h"><b>${esc(n)}</b><button type="button" class="ps-mini" data-ps-del="${esc(n)}">Delete</button></div>
      <textarea class="ps-file-t" data-ps-file="${esc(n)}" spellcheck="false" aria-label="Contents of ${esc(n)}">${esc(S.files[n])}</textarea></div>`).join('')}
    <form id="ps-newfile" class="ps-newfile"><label for="ps-fname" class="visually-hidden">New file name</label><input id="ps-fname" placeholder="name.txt" maxlength="40" autocomplete="off"><button type="submit" class="btn btn-light">Add file</button></form>`;
}

function resultHTML() {
  if (S.tab === 'py') return pythonHTML();
  if (S.tab === 'trace') return traceHTML();
  if (S.tab === 'steps') return stepsHTML();
  const r = S.result;
  if (!r) return '<p class="ps-empty">Press Run to see the output.</p>';
  const lines = r.events.map(e => e.t === 'in' ? `<div class="ps-echo"><span aria-hidden="true">›</span> ${esc(e.s)}</div>` : `<div>${esc(e.s) || '&nbsp;'}</div>`).join('');
  let tail = '';
  if (r.status === 'input') {
    const n = r.need;
    tail = `<form id="ps-ask" class="ps-ask"><label for="ps-in">INPUT ${esc(n.name)}${n.type ? ` <small>${n.type}</small>` : ''}</label>
      <div><input id="ps-in" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="send"><button type="submit" class="btn btn-primary">Enter</button></div>
      ${S.inputs.length ? '' : '<p class="ps-tip">Paste several lines to answer several INPUTs at once.</p>'}</form>`;
  } else if (r.status === 'error') {
    const e = r.error;
    tail = `<div class="ps-err" role="alert"><p>${e.line ? `<button type="button" class="ps-line" data-ps-line="${e.line}">Line ${e.line}</button> ` : ''}${esc(e.message)}</p>${e.hint ? `<p class="ps-hint">${esc(e.hint)}</p>` : ''}</div>`;
  } else {
    tail = `<p class="ps-done">Finished.</p>`;
  }
  const notes = r.notes?.length && r.status !== 'input' ? `<ul class="ps-notes">${r.notes.slice(0, 4).map(n => `<li>${n.line ? `<button type="button" class="ps-line" data-ps-line="${n.line}">Line ${n.line}</button> ` : ''}${esc(n.text)}</li>`).join('')}</ul>` : '';
  return `<div class="ps-console" aria-live="polite">${lines}${tail}</div>${notes}`;
}

const steppable = () => S.result && S.result.log && !S.stale && S.result.log.length > 0;
function curLine() {
  if (S.tab !== 'steps' || !steppable()) return 0;
  return S.result.log[S.step]?.line || 0;
}
function stepsHTML() {
  const r = S.result;
  if (!r) return '<p class="ps-empty">Run the program, then step through it one line at a time.</p>';
  if (S.stale) return '<p class="ps-empty">You changed the program. Run it again to step through it.</p>';
  if (!r.log?.length) return '<p class="ps-empty">There are no steps to show.</p>';
  const log = r.log, n = log.length, k = Math.min(S.step, n);
  const end = k === n;
  const at = end ? {tr: r.trace.length, ev: r.events.length} : log[k];
  const was = k > 0 ? log[k - 1] : {tr: 0, ev: 0};
  const vars = new Map(), changed = new Set();
  r.trace.slice(0, at.tr).forEach((t, i) => {
    if (t.name === undefined) return;
    vars.set(t.name, t.v);
    if (i >= was.tr) changed.add(t.name);
  });
  const outs = r.events.slice(0, at.ev).map(e => e.t === 'in' ? `<div class="ps-echo"><span aria-hidden="true">›</span> ${esc(e.s)}</div>` : `<div>${esc(e.s) || '&nbsp;'}</div>`).join('');
  const line = end ? 0 : log[k].line;
  const where = end
    ? (r.status === 'error' ? 'Stopped by an error' : r.status === 'input' ? 'Waiting for INPUT. Answer it in Output.' : 'Finished')
    : `Next: <button type="button" class="ps-line" data-ps-line="${line}">Line ${line}</button> <code>${esc((S.code.split('\n')[line - 1] || '').trim())}</code>`;
  return `<div class="ps-steps">
    <div class="ps-step-bar">
      <button type="button" class="ps-mini" data-ps-step="first" aria-label="First step" ${k === 0 ? 'disabled' : ''}>⏮</button>
      <button type="button" class="ps-mini" data-ps-step="prev" aria-label="Previous step" ${k === 0 ? 'disabled' : ''}>◀</button>
      <input type="range" id="ps-step-r" min="0" max="${n}" value="${k}" aria-label="Step">
      <button type="button" class="ps-mini" data-ps-step="next" aria-label="Next step" ${end ? 'disabled' : ''}>▶</button>
      <button type="button" class="ps-mini" data-ps-step="last" aria-label="Last step" ${end ? 'disabled' : ''}>⏭</button>
    </div>
    <p class="ps-step-at" aria-live="polite"><b>Step ${k} of ${n}</b> · ${where}</p>
    ${end && r.status === 'error' ? `<div class="ps-err"><p>${esc(r.error.message)}</p></div>` : ''}
    <div class="ps-step-grid">
      <div><h3>Variables</h3>${vars.size ? `<table class="ps-vars"><tbody>${[...vars].map(([nm, v]) => `<tr${changed.has(nm) ? ' class="new"' : ''}><th scope="row">${esc(nm)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>` : '<p class="ps-tip">No values yet.</p>'}</div>
      <div><h3>Output so far</h3><div class="ps-console ps-step-out">${outs || '<span class="ps-tip">Nothing yet.</span>'}</div></div>
    </div>
    <p class="ps-tip">The highlighted line in the editor runs next. Values changed by the last step are marked.${n >= 5000 ? ' Only the first 5000 steps are kept.' : ''}</p>
  </div>`;
}
function setStep(k) {
  if (!steppable()) return;
  S.step = Math.max(0, Math.min(S.result.log.length, k));
  paintResult();
  paintCode();
  const cur = document.querySelector('#ps-hl .l.cur');
  if (cur) {
    // keep the line in view inside the editor without moving the page
    const box = cur.closest('.ps-ed');
    if (box) {
      const top = cur.offsetTop, h = cur.offsetHeight;
      if (top < box.scrollTop || top + h > box.scrollTop + box.clientHeight) box.scrollTop = Math.max(0, top - box.clientHeight / 2);
    }
  }
}

function traceHTML() {
  const r = S.result;
  if (!r) return '<p class="ps-empty">Run the program, then come back here to see how each variable changes.</p>';
  const t = traceTable(r.trace);
  if (!t.rows.length) return '<p class="ps-empty">Nothing was stored or output, so the trace table is empty.</p>';
  return `<div class="ps-trace" tabindex="0" role="region" aria-label="Trace table"><table><thead><tr>${t.cols.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
    <tbody>${t.rows.map(row => `<tr>${t.cols.map(c => `<td>${c in row ? esc(row[c]) : ''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <p class="ps-tip">A new row starts when a variable that already has a value in the row changes again.${t.cut ? ' Only the first 400 rows are shown.' : ''}${r.status === 'input' ? ' The program is waiting for INPUT.' : ''}</p>`;
}

function pythonHTML() {
  let py;
  try { py = toPython(parse(S.code)); }
  catch (e) {
    if (!(e instanceof PseudoError)) throw e;
    return `<div class="ps-err" role="alert"><p>${e.line ? `<button type="button" class="ps-line" data-ps-line="${e.line}">Line ${e.line}</button> ` : ''}${esc(e.message)}</p>${e.hint ? `<p class="ps-hint">${esc(e.hint)}</p>` : ''}</div><p class="ps-tip">Fix the pseudocode first, then the Python appears here.</p>`;
  }
  return `<pre class="ps-py" tabindex="0" aria-label="Python version">${esc(py)}</pre>
    <div class="ps-py-b"><button type="button" class="btn btn-light" data-ps="copy-py">Copy Python</button><p class="ps-tip">The same program in Python 3. Arrays keep their pseudocode index numbers, so <code>A[1]</code> stays <code>A[1]</code>.</p></div>`;
}

function paintResult() {
  const box = $('ps-res');
  if (!box) return;
  box.innerHTML = resultHTML();
  box.setAttribute('aria-labelledby', 'ps-tab-' + S.tab);
  for (const b of document.querySelectorAll('[data-ps-tab]')) b.setAttribute('aria-selected', String(b.dataset.psTab === S.tab));
}
function paintCode() {
  const hl = $('ps-hl');
  if (hl) hl.innerHTML = highlight(S.code, S.errLine, curLine());
}

function setCode(code) {
  S.code = code;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => write(CODE_KEY, S.code), 300);
}
function execute(focusAsk) {
  const r = run(S.prog, {inputs: S.inputs, seed: S.seed, files: S.snapshot});
  S.result = r;
  S.step = 0;
  S.stale = false;
  S.errLine = r.status === 'error' ? r.error.line : 0;
  if (r.status === 'done') { S.files = r.files; write(FILES_KEY, S.files); const f = $('ps-files'); if (f) f.innerHTML = filesHTML(); updateCount(); }
  if (S.tab === 'py' || r.status === 'input' || (S.tab === 'steps' && r.status === 'error')) S.tab = 'out';
  paintCode();
  paintResult();
  if (r.status === 'input' && focusAsk) $('ps-in')?.focus({preventScroll: false});
}
function runProgram() {
  S.inputs = [];
  S.seed = (Math.random() * 2 ** 32) >>> 0;
  S.snapshot = {...S.files};
  try { S.prog = parse(S.code); }
  catch (e) {
    if (!(e instanceof PseudoError)) throw e;
    S.prog = null;
    S.result = {status: 'error', error: e, events: [], trace: [], log: [], notes: []};
    S.errLine = e.line;
    S.stale = false;
    if (S.tab !== 'trace') S.tab = 'out';
    paintCode(); paintResult();
    return;
  }
  execute(true);
  if (S.result.status !== 'input' && window.matchMedia?.('(max-width: 900px)').matches) $('ps-res')?.scrollIntoView({block: 'nearest', behavior: 'smooth'});
}
function updateCount() { const c = document.querySelector('.ps-count'); if (c) c.textContent = Object.keys(S.files).length; }
function goToLine(n) {
  const ta = $('ps-code');
  if (!ta) return;
  const lines = S.code.split('\n');
  const at = lines.slice(0, n - 1).reduce((s, l) => s + l.length + 1, 0);
  ta.focus({preventScroll: true});
  ta.setSelectionRange(at, at + (lines[n - 1] || '').length);
  document.querySelector(`#ps-hl .l:nth-child(${n})`)?.scrollIntoView({block: 'center', behavior: 'smooth'});
}
function insert(ta, text) {
  // execCommand keeps the browser's undo history; setRangeText is the fallback
  if (document.activeElement === ta && document.execCommand?.('insertText', false, text)) return;
  ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, 'end');
  ta.dispatchEvent(new Event('input', {bubbles: true}));
}

const OPEN_RE = /^(IF\b|THEN$|ELSE$|WHILE\b|FOR\b|REPEAT$|CASE\b|PROCEDURE\b|FUNCTION\b|OTHERWISE$)/;
const exitKeys = new WeakSet();

function openShared() {
  let code;
  try {
    const url = new URL(location.href);
    const ps = url.searchParams.get('ps');
    if (!ps) return;
    url.searchParams.delete('ps');
    history.replaceState(history.state, '', url.pathname + url.search + (url.hash || '#pseudo'));
    code = decode(ps).replace(/\r\n?/g, '\n').slice(0, 60000);
  } catch { notify('That program link is broken. Ask for a new one.'); return; }
  if (!code.trim() || code === S.code) return;
  if (S.code.trim() && !EXAMPLES.some(x => x.code === S.code)) write(PREV_KEY, S.code);
  S.code = code;
  write(CODE_KEY, code);
  S.result = null; S.errLine = 0;
  setTimeout(() => notify(read(PREV_KEY, '') ? 'Opened the program from the link. Your own program is in Examples, under “Your other program”.' : 'Opened the program from the link.'), 600);
}

export function initPseudo(opts = {}) {
  notify = opts.notify || notify;
  openShared();
  document.addEventListener('paste', e => {
    if (e.target.id !== 'ps-in' || S.result?.status !== 'input') return;
    const text = e.clipboardData?.getData('text') || '';
    if (!/\n/.test(text.trim())) return;
    e.preventDefault();
    const lines = text.replace(/\r\n?/g, '\n').replace(/\n$/, '').split('\n');
    S.inputs.push(...lines);
    execute(true);
  });
  document.addEventListener('input', e => {
    if (e.target.id === 'ps-step-r') setStep(Number(e.target.value));
  });
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'ps-code') {
      // <- becomes ← as it is typed
      const at = t.selectionStart;
      if (e.inputType === 'insertText' && e.data === '-' && t.value[at - 2] === '<') {
        t.setRangeText('←', at - 2, at, 'end');
      }
      // a block's closing word moves back to the level of its opening line
      if (e.inputType === 'insertText' && /[A-Z]/.test(e.data || '')) {
        const start = t.value.lastIndexOf('\n', at - 1) + 1;
        const m = t.value.slice(start, at).match(/^( {4,})(ENDIF|ENDWHILE|ENDCASE|ENDPROCEDURE|ENDFUNCTION|NEXT|UNTIL|ELSE|OTHERWISE)$/);
        if (m && t.value.slice(at).match(/^[^\n]*/)[0] === '') t.setRangeText('', start, start + 4, 'preserve');
      }
      setCode(t.value);
      if (S.result && !S.stale) { S.stale = true; if (S.tab === 'steps') paintResult(); }
      paintCode();
      return;
    }
    if (t.dataset?.psFile !== undefined) { S.files[t.dataset.psFile] = t.value; write(FILES_KEY, S.files); }
  });
  document.addEventListener('keydown', e => {
    const t = e.target;
    if (t.id !== 'ps-code' || e.isComposing) return;
    if (e.key === 'Escape') { exitKeys.add(t); return; }
    const leaving = exitKeys.has(t);
    exitKeys.delete(t);
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); runProgram(); return; }
    if (e.key === 'Tab' && !leaving && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      const s = t.selectionStart, start = t.value.lastIndexOf('\n', s - 1) + 1;
      if (e.shiftKey) {
        const lead = t.value.slice(start).match(/^ {1,4}/)?.[0].length || 0;
        if (lead) { t.setRangeText('', start, start + lead, 'preserve'); t.setSelectionRange(Math.max(start, s - lead), Math.max(start, s - lead)); t.dispatchEvent(new Event('input', {bubbles: true})); }
        return;
      }
      insert(t, '    ');
      return;
    }
    if (e.key === 'Enter' && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      const s = t.selectionStart, start = t.value.lastIndexOf('\n', s - 1) + 1;
      const line = t.value.slice(start, s);
      const lead = line.match(/^\s*/)[0];
      const opens = OPEN_RE.test(line.trim()) && !/\b(ENDIF|ENDWHILE|ENDCASE|ENDPROCEDURE|ENDFUNCTION|NEXT)\b/.test(line);
      insert(t, '\n' + lead + (opens ? '    ' : ''));
    }
  });
  document.addEventListener('click', e => {
    const tab = e.target.closest('[data-ps-tab]');
    if (tab) { S.tab = tab.dataset.psTab; paintResult(); paintCode(); return; }
    const st = e.target.closest('[data-ps-step]');
    if (st) {
      const n = S.result?.log?.length || 0;
      setStep({first: 0, prev: S.step - 1, next: S.step + 1, last: n}[st.dataset.psStep]);
      document.querySelector(`[data-ps-step="${st.dataset.psStep}"]:not(:disabled)`)?.focus();
      return;
    }
    const line = e.target.closest('[data-ps-line]');
    if (line) { goToLine(Number(line.dataset.psLine)); return; }
    const del = e.target.closest('[data-ps-del]');
    if (del) {
      const n = del.dataset.psDel;
      if (!confirm(`Delete ${n}?`)) return;
      delete S.files[n]; write(FILES_KEY, S.files);
      $('ps-files').innerHTML = filesHTML(); updateCount();
      return;
    }
    const b = e.target.closest('[data-ps]');
    if (!b) return;
    const ta = $('ps-code');
    switch (b.dataset.ps) {
      case 'run': runProgram(); return;
      case 'arrow': if (ta) { ta.focus(); insert(ta, '← '); } return;
      case 'clear':
        if (S.code.trim() && !EXAMPLES.some(x => x.code === S.code) && !confirm('Start a new program? Your current code will be cleared.')) return;
        setCode(''); S.result = null; S.errLine = 0;
        if (ta) { ta.value = ''; ta.focus(); }
        paintCode(); paintResult(); syncExample();
        return;
      case 'share': {
        if (!S.code.trim()) { notify('Write a program first.'); return; }
        const link = pseudoLink(S.code);
        if (link.length > 30000) { notify('This program is too long to share as a link.'); return; }
        const ask = () => prompt('Copy this link:', link);
        if (navigator.clipboard) navigator.clipboard.writeText(link).then(() => notify('Link copied. Anyone who opens it gets this program.'), ask);
        else ask();
        return;
      }
      case 'copy-py': {
        const text = document.querySelector('.ps-py')?.textContent || '';
        navigator.clipboard?.writeText(text).then(() => notify('Python copied.'), () => notify('Could not copy. Select the code and copy it.'));
        return;
      }
    }
  });
  document.addEventListener('change', e => {
    if (e.target.id !== 'ps-ex' || !e.target.value) return;
    const ex = e.target.value === 'prev' ? {title: 'Your other program', code: read(PREV_KEY, '')} : EXAMPLES.find(x => x.id === e.target.value);
    if (!ex) return;
    if (e.target.value === 'prev') write(PREV_KEY, S.code); // swap, so neither program is lost
    else if (S.code.trim() && S.code !== ex.code && !EXAMPLES.some(x => x.code === S.code) && !confirm(`Replace your program with the example “${ex.title}”?`)) { syncExample(); return; }
    setCode(ex.code); S.result = null; S.errLine = 0;
    const ta = $('ps-code'); if (ta) ta.value = ex.code;
    paintCode(); paintResult(); syncExample();
  });
  document.addEventListener('submit', e => {
    if (e.target.id === 'ps-ask') {
      e.preventDefault();
      if (!S.prog || S.result?.status !== 'input') return;
      S.inputs.push($('ps-in')?.value ?? '');
      execute(true);
      return;
    }
    if (e.target.id === 'ps-newfile') {
      e.preventDefault();
      const name = ($('ps-fname')?.value || '').trim();
      if (!name) return;
      if (!/^[\w .-]{1,40}$/.test(name)) { notify('Use letters, numbers, spaces, dots, dashes or _ in a file name.'); return; }
      if (!(name in S.files)) S.files[name] = '';
      write(FILES_KEY, S.files);
      $('ps-files').innerHTML = filesHTML(); updateCount();
      document.querySelector(`[data-ps-file="${CSS.escape(name)}"]`)?.focus();
    }
  });
}
function syncExample() {
  const sel = $('ps-ex');
  if (!sel) return;
  const ex = EXAMPLES.find(e => e.code === S.code);
  sel.options[0].textContent = ex ? 'Example: ' + ex.title : 'Examples';
  sel.value = '';
}
