// Hands-on simulations for 0478: sorting and searching, logic gates, the fetch–decode–execute cycle,
// error detection and encryption. Each one is plain HTML/SVG that redraws only when you click.
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

export const SIMS = [
  {id: 'sort', name: 'Sorting & searching', topic: '7', blurb: 'Step through a bubble sort or a linear search and watch the trace table fill in.'},
  {id: 'gates', name: 'Logic gates', topic: '10', blurb: 'Switch the inputs of all six gates and see the output and the truth-table row.'},
  {id: 'fde', name: 'Fetch–decode–execute', topic: '3', blurb: 'Run a tiny program one register transfer at a time.'},
  {id: 'errors', name: 'Error detection', topic: '2', blurb: 'Send a byte with a parity bit, flip a bit on the way and catch it. Check digits too.'},
  {id: 'encrypt', name: 'Encryption', topic: '2', blurb: 'Encrypt with a key, then try every key to see why key length matters.'},
];
export function mountSim(id, root) { ({sort, gates, fde, errors, encrypt}[id] || sort)(root); }

/* ---------- sorting & searching ---------- */
function sort(root) {
  let mode = 'bubble', list = [42, 7, 19, 73, 4, 56, 31, 12], target = 31, st;
  const reset = () => { st = mode === 'bubble' ? {a: [...list], i: 0, end: list.length - 1, swapped: false, pass: 1, done: false, rows: [], act: null} : {a: [...list], i: 0, found: -1, done: false, rows: [], act: null}; };
  function step() {
    if (st.done) return;
    if (mode === 'linear') {
      const i = st.i, hit = st.a[i] === target;
      st.rows.push([i, st.a[i], hit ? 'TRUE' : 'FALSE']); st.act = {i, hit};
      if (hit) { st.found = i; st.done = true; } else if (++st.i >= st.a.length) st.done = true;
      return;
    }
    if (st.i >= st.end) {
      if (!st.swapped || st.end <= 1) { st.done = true; st.act = null; return; }
      st.end--; st.i = 0; st.swapped = false; st.pass++;
    }
    const i = st.i, a = st.a, sw = a[i] > a[i + 1];
    if (sw) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; st.swapped = true; }
    st.rows.push([st.pass, i, `${sw ? a[i + 1] : a[i]} > ${sw ? a[i] : a[i + 1]}?`, sw ? 'Swap' : '–', a.join(', ')]); st.act = {i, sw}; st.i++;
    if (st.i >= st.end && !st.swapped) { st.done = true; st.rows.push([st.pass, '–', 'No swaps this pass', 'Stop', a.join(', ')]); }
  }
  function draw() {
    const max = Math.max(...st.a, 1);
    const bars = st.a.map((v, i) => {
      const act = st.act && (mode === 'bubble' ? (i === st.act.i || i === st.act.i + 1) : i === st.act.i);
      const cls = mode === 'bubble' ? (st.done || i > st.end ? 'ok' : act ? (st.act.sw ? 'swap' : 'cmp') : '') : (st.found === i ? 'ok' : act ? 'cmp' : i < st.i ? 'gone' : '');
      return `<div class="sim-bar ${cls}" style="--h:${Math.round(v / max * 100)}%"><span>${v}</span><small>${i}</small></div>`;
    }).join('');
    const head = mode === 'bubble' ? ['Pass', 'Index', 'Compare', 'Action', 'List after'] : ['Index', 'List[Index]', `= ${target}?`];
    const status = st.done ? (mode === 'bubble' ? `Sorted in ${st.pass} pass${st.pass > 1 ? 'es' : ''}.` : st.found >= 0 ? `Found ${target} at index ${st.found}.` : `${target} is not in the list.`) : 'Press Step, or Run to the end.';
    root.querySelector('#s-bars').innerHTML = bars;
    root.querySelector('#s-status').textContent = status;
    root.querySelector('#s-trace').innerHTML = `<table class="truth"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${st.rows.slice(-12).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    root.querySelector('#s-code').textContent = mode === 'bubble'
      ? 'Last ← LENGTH(List) - 1\nREPEAT\n  Swapped ← FALSE\n  FOR Index ← 0 TO Last - 1\n    IF List[Index] > List[Index + 1] THEN\n      Temp ← List[Index]\n      List[Index] ← List[Index + 1]\n      List[Index + 1] ← Temp\n      Swapped ← TRUE\n    ENDIF\n  NEXT Index\n  Last ← Last - 1\nUNTIL NOT Swapped OR Last = 0'
      : `Found ← FALSE\nIndex ← 0\nWHILE Found = FALSE AND Index < LENGTH(List) DO\n  IF List[Index] = ${target} THEN\n    Found ← TRUE\n  ELSE\n    Index ← Index + 1\n  ENDIF\nENDWHILE`;
  }
  root.innerHTML = `<h2>Sorting &amp; searching</h2>
  <p class="fine">The two standard methods on the 0478 syllabus. Watch which values are compared, then check the trace table against your own.</p>
  <div class="chips"><button type="button" class="chip-btn on" data-mode="bubble">Bubble sort</button><button type="button" class="chip-btn" data-mode="linear">Linear search</button></div>
  <div class="tool-inputs"><label>List (comma separated)<input id="s-list" value="${list.join(', ')}" autocomplete="off"></label><label id="s-tl" hidden>Search for<input id="s-target" value="${target}" inputmode="numeric" autocomplete="off"></label></div>
  <div class="sim-bars" id="s-bars" aria-hidden="true"></div>
  <p class="sim-status" id="s-status" aria-live="polite"></p>
  <div class="row"><button class="btn btn-small" type="button" data-s="step">Step</button><button class="btn btn-small btn-quiet" type="button" data-s="run">Run to the end</button><button class="btn btn-small btn-quiet" type="button" data-s="reset">Reset</button><button class="btn btn-small btn-quiet" type="button" data-s="shuffle">New list</button></div>
  <div class="sim-split"><div><h3>Trace table</h3><div class="table-wrap" id="s-trace"></div></div><figure class="code"><figcaption>pseudocode</figcaption><pre><code id="s-code"></code></pre></figure></div>`;
  const readList = () => { const v = root.querySelector('#s-list').value.split(/[\s,]+/).filter(Boolean).map(Number); if (v.length >= 2 && v.length <= 12 && v.every(n => Number.isInteger(n) && n >= 0 && n < 1000)) { list = v; return true; } return false; };
  root.addEventListener('click', e => {
    const m = e.target.closest('[data-mode]');
    if (m) { mode = m.dataset.mode; root.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('on', b === m)); root.querySelector('#s-tl').hidden = mode !== 'linear'; reset(); draw(); return; }
    const b = e.target.closest('[data-s]'); if (!b) return;
    const a = b.dataset.s;
    if (a === 'step') step();
    if (a === 'run') { let n = 0; while (!st.done && n++ < 400) step(); }
    if (a === 'reset') reset();
    if (a === 'shuffle') { list = Array.from({length: 8}, () => 1 + Math.floor(Math.random() * 99)); root.querySelector('#s-list').value = list.join(', '); if (mode === 'linear') { target = list[Math.floor(Math.random() * list.length)]; root.querySelector('#s-target').value = target; } reset(); }
    draw();
  });
  root.querySelector('#s-list').addEventListener('change', () => { if (readList()) { reset(); draw(); } else root.querySelector('#s-status').textContent = 'Use 2 to 12 whole numbers from 0 to 999, separated by commas.'; });
  root.querySelector('#s-target').addEventListener('change', e => { const n = Number(e.target.value); if (Number.isInteger(n)) { target = n; reset(); draw(); } });
  reset(); draw();
}

/* ---------- logic gates ---------- */
const GATES = {
  AND: [(a, b) => a & b, 'Output is 1 only when both inputs are 1.'],
  OR: [(a, b) => a | b, 'Output is 1 when at least one input is 1.'],
  NOT: [a => 1 - a, 'One input; the output is the opposite of the input.'],
  NAND: [(a, b) => 1 - (a & b), 'NOT AND: output is 0 only when both inputs are 1.'],
  NOR: [(a, b) => 1 - (a | b), 'NOT OR: output is 1 only when both inputs are 0.'],
  XOR: [(a, b) => a ^ b, 'Exclusive OR: output is 1 when the inputs are different.'],
};
function gateSvg(name, a, b, x) {
  const on = v => v ? 'var(--c-mint-ink, #08755a)' : '#b6bfcc', w = v => v ? 4 : 2.5;
  const body = {
    AND: 'M70 30 H110 A40 40 0 0 1 110 110 H70 Z',
    NAND: 'M70 30 H110 A40 40 0 0 1 110 110 H70 Z',
    OR: 'M66 30 Q130 30 156 70 Q130 110 66 110 Q90 70 66 30 Z',
    NOR: 'M66 30 Q130 30 156 70 Q130 110 66 110 Q90 70 66 30 Z',
    XOR: 'M76 30 Q140 30 166 70 Q140 110 76 110 Q100 70 76 30 Z',
    NOT: 'M74 34 L140 70 L74 106 Z',
  }[name];
  const bubble = ['NAND', 'NOR', 'NOT'].includes(name), outX = {AND: 150, NAND: 150, OR: 156, NOR: 156, XOR: 166, NOT: 140}[name] + (bubble ? 12 : 0);
  const one = name === 'NOT';
  return `<svg viewBox="0 0 260 140" class="gate-svg" role="img" aria-label="${name} gate: inputs ${one ? a : a + ' and ' + b}, output ${x}">
    ${one ? `<path d="M10 70 H74" stroke="${on(a)}" stroke-width="${w(a)}" fill="none"/>` : `<path d="M10 50 H${name === 'XOR' || name.includes('OR') ? 86 : 70}" stroke="${on(a)}" stroke-width="${w(a)}" fill="none"/><path d="M10 90 H${name === 'XOR' || name.includes('OR') ? 86 : 70}" stroke="${on(b)}" stroke-width="${w(b)}" fill="none"/>`}
    ${name === 'XOR' ? '<path d="M64 30 Q88 70 64 110" stroke="#1f2a3c" stroke-width="2.5" fill="none"/>' : ''}
    <path d="${body}" fill="${x ? 'rgba(62,240,176,.18)' : '#fff'}" stroke="#1f2a3c" stroke-width="2.5"/>
    ${bubble ? `<circle cx="${outX - 6}" cy="70" r="6" fill="#fff" stroke="#1f2a3c" stroke-width="2.5"/>` : ''}
    <path d="M${outX} 70 H226" stroke="${on(x)}" stroke-width="${w(x)}" fill="none"/>
    <circle cx="238" cy="70" r="13" fill="${x ? '#3ef0b0' : '#e3e7ee'}" stroke="#1f2a3c" stroke-width="2"/>
  </svg>`;
}
function gates(root) {
  let g = 'AND', a = 1, b = 0;
  function draw() {
    const [fn, why] = GATES[g], one = g === 'NOT', x = fn(a, b);
    const rows = one ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]];
    root.querySelector('#g-stage').innerHTML = `<div class="gate-inputs">
        <button type="button" class="bit-btn ${a ? 'on' : ''}" data-in="a" aria-pressed="${!!a}">A = ${a}</button>
        ${one ? '' : `<button type="button" class="bit-btn ${b ? 'on' : ''}" data-in="b" aria-pressed="${!!b}">B = ${b}</button>`}
      </div>${gateSvg(g, a, b, x)}<p class="gate-out">X = <strong>${x}</strong></p>`;
    root.querySelector('#g-why').textContent = why;
    root.querySelector('#g-table').innerHTML = `<table class="truth"><thead><tr><th>A</th>${one ? '' : '<th>B</th>'}<th class="outcol">X</th></tr></thead><tbody>${rows.map(r => `<tr class="${r[0] === a && (one || r[1] === b) ? 'now' : ''}">${r.map(v => `<td>${v}</td>`).join('')}<td class="outcol">${fn(...r)}</td></tr>`).join('')}</tbody></table>`;
    root.querySelector('#g-expr').textContent = one ? 'X = NOT A' : `X = A ${g} B`;
  }
  root.innerHTML = `<h2>Logic gates</h2>
  <p class="fine">Click the inputs to switch them between 0 and 1. The matching truth-table row lights up. Gate shapes follow the symbols used in Cambridge papers.</p>
  <div class="chips">${Object.keys(GATES).map(n => `<button type="button" class="chip-btn ${n === g ? 'on' : ''}" data-gate="${n}">${n}</button>`).join('')}</div>
  <div class="sim-split"><div class="gate-stage" id="g-stage"></div><div><p class="fine"><code id="g-expr"></code></p><div class="table-wrap" id="g-table"></div><p id="g-why"></p></div></div>
  <p class="fine">Build bigger circuits from expressions in <a href="#/tools/logic">Truth tables</a>.</p>`;
  root.addEventListener('click', e => {
    const t = e.target.closest('[data-gate]');
    if (t) { g = t.dataset.gate; root.querySelectorAll('[data-gate]').forEach(x => x.classList.toggle('on', x === t)); draw(); return; }
    const i = e.target.closest('[data-in]');
    if (i) { if (i.dataset.in === 'a') a = 1 - a; else b = 1 - b; draw(); root.querySelector(`[data-in="${i.dataset.in}"]`)?.focus(); }
  });
  draw();
}

/* ---------- fetch–decode–execute ---------- */
function fde(root) {
  const start = () => ({mem: ['LDA 5', 'ADD 6', 'STO 7', 'HLT', '', '12', '30', ''], PC: 0, MAR: '', MDR: '', CIR: '', ACC: 0, k: 0, log: [], halted: false});
  let s = start();
  const STAGES = [
    ['Fetch', 'The address in the PC is copied to the MAR.', 'MAR ← [PC]', s => { s.MAR = s.PC; return ['PC', 'MAR']; }],
    ['Fetch', 'The address is sent along the address bus; the instruction at that address is sent back along the data bus into the MDR.', 'MDR ← [[MAR]]', s => { s.MDR = s.mem[s.MAR]; return ['MDR', 'mem' + s.MAR]; }],
    ['Fetch', 'The instruction is copied from the MDR into the CIR.', 'CIR ← [MDR]', s => { s.CIR = s.MDR; return ['MDR', 'CIR']; }],
    ['Fetch', 'The PC is incremented so it points at the next instruction.', 'PC ← [PC] + 1', s => { s.PC++; return ['PC']; }],
    ['Decode', 'The control unit decodes the instruction in the CIR: it splits it into the opcode and the operand.', 'CU decodes [CIR]', s => ['CIR', 'CU']],
    ['Execute', '', '', s => {
      const [op, arg] = String(s.CIR).split(' '), n = Number(arg);
      if (op === 'LDA') { s.MAR = n; s.MDR = s.mem[n]; s.ACC = Number(s.mem[n]); return ['ACC', 'MAR', 'MDR', 'mem' + n, `Load: the value at address ${n} (${s.mem[n]}) goes into the accumulator.`]; }
      if (op === 'ADD') { s.MAR = n; s.MDR = s.mem[n]; s.ACC += Number(s.mem[n]); return ['ACC', 'ALU', 'MAR', 'MDR', 'mem' + n, `Add: the ALU adds the value at address ${n} (${s.mem[n]}) to the accumulator.`]; }
      if (op === 'STO') { s.MAR = n; s.MDR = s.ACC; s.mem[n] = String(s.ACC); return ['ACC', 'MAR', 'MDR', 'mem' + n, `Store: the accumulator (${s.ACC}) is written to address ${n}.`]; }
      s.halted = true; return ['CU', 'Halt: the program stops.'];
    }],
  ];
  function draw(hot = []) {
    const note = hot.find(h => h.includes(' ')), [stage, text, rtl] = STAGES[(s.k + 5) % 6];
    const reg = n => `<div class="reg ${hot.includes(n) ? 'hot' : ''}"><span>${n}</span><strong>${esc(s[n] === '' ? '–' : s[n])}</strong></div>`;
    root.querySelector('#f-board').innerHTML = `<div class="cpu"><p class="cpu-label">CPU</p><div class="reg-grid">${['PC', 'MAR', 'MDR', 'CIR', 'ACC'].map(reg).join('')}
      <div class="reg unit ${hot.includes('CU') ? 'hot' : ''}"><span>CU</span><strong>control</strong></div><div class="reg unit ${hot.includes('ALU') ? 'hot' : ''}"><span>ALU</span><strong>+ − AND OR</strong></div></div></div>
      <div class="ram"><p class="cpu-label">Memory (RAM)</p>${s.mem.map((v, i) => `<div class="cell ${hot.includes('mem' + i) ? 'hot' : ''}"><span>${i}</span><strong>${esc(v || '–')}</strong></div>`).join('')}</div>`;
    root.querySelector('#f-step').innerHTML = s.k === 0 && !s.log.length ? 'Press <strong>Next step</strong> to fetch the first instruction.' : `<span class="chip">${esc(stage)}</span> ${esc(note || text)}${rtl ? ` <code>${esc(rtl)}</code>` : ''}`;
    root.querySelector('#f-next').disabled = s.halted;
  }
  root.innerHTML = `<h2>Fetch–decode–execute</h2>
  <p class="fine">A three-instruction program: load 12, add 30, store the answer at address 7. Each click is one register transfer.</p>
  <div class="fde-board" id="f-board"></div>
  <p class="sim-status" id="f-step" aria-live="polite"></p>
  <div class="row"><button class="btn btn-small" type="button" id="f-next">Next step</button><button class="btn btn-small btn-quiet" type="button" id="f-reset">Start again</button></div>`;
  root.querySelector('#f-next').onclick = () => { if (s.halted) return; const hot = STAGES[s.k % 6][3](s); s.log.push(s.k); s.k++; draw(hot); };
  root.querySelector('#f-reset').onclick = () => { s = start(); draw(); };
  draw();
}

/* ---------- error detection ---------- */
function errors(root) {
  let data = '1011001', even = true, flip = -1, isbn = '978014103614';
  const parityBit = (bits, ev) => { const ones = [...bits].filter(b => b === '1').length; return ev ? ones % 2 : 1 - ones % 2; };
  function draw() {
    const pb = parityBit(data, even), sent = pb + data, got = flip < 0 ? sent : sent.slice(0, flip) + (sent[flip] === '1' ? '0' : '1') + sent.slice(flip + 1);
    const ones = [...got].filter(b => b === '1').length, ok = even ? ones % 2 === 0 : ones % 2 === 1;
    root.querySelector('#e-par').innerHTML = `<div class="byte-row"><span class="byte-label">Sent</span>${[...sent].map((b, i) => `<span class="bit ${b === '1' ? 'on' : ''} ${i === 0 ? 'pb' : ''}">${b}</span>`).join('')}</div>
      <div class="byte-row"><span class="byte-label">Received</span>${[...got].map((b, i) => `<button type="button" class="bit ${b === '1' ? 'on' : ''} ${i === 0 ? 'pb' : ''} ${i === flip ? 'flipped' : ''}" data-bit="${i}" aria-label="Flip bit ${i}">${b}</button>`).join('')}</div>
      <p class="sim-status ${ok ? 'good' : 'bad'}">${ones} one${ones === 1 ? '' : 's'} received with ${even ? 'even' : 'odd'} parity → ${ok ? (flip < 0 ? 'parity correct: accepted.' : 'parity looks correct, but the data is wrong! A parity check misses some errors.') : 'parity wrong: error detected, ask for the byte again (ARQ).'}</p>`;
    // ISBN-13 check digit
    const d = isbn.replace(/\D/g, '').slice(0, 12);
    const out = root.querySelector('#e-isbn');
    if (d.length < 12) { out.innerHTML = '<p class="fine">Enter the first 12 digits.</p>'; return; }
    const parts = [...d].map((c, i) => Number(c) * (i % 2 ? 3 : 1)), sum = parts.reduce((a, b) => a + b, 0), check = (10 - sum % 10) % 10;
    out.innerHTML = `<ol class="steps"><li>Multiply the digits by 1, 3, 1, 3, …: ${parts.join(' + ')}</li><li>Total = <strong>${sum}</strong>. ${sum} MOD 10 = ${sum % 10}</li><li>Check digit = (10 − ${sum % 10}) MOD 10 = <strong>${check}</strong></li></ol><p>Full ISBN: <code>${d}${check}</code>. If any one digit is typed wrongly, the check digit will (almost always) no longer match.</p>`;
  }
  root.innerHTML = `<h2>Error detection</h2>
  <p class="fine">Data can be changed by interference while it is sent. Add a parity bit, then click any received bit to corrupt it.</p>
  <div class="tool-inputs"><label>7 data bits<input id="e-data" value="${data}" maxlength="7" inputmode="numeric" autocomplete="off"></label></div>
  <div class="chips"><button type="button" class="chip-btn on" data-par="even">Even parity</button><button type="button" class="chip-btn" data-par="odd">Odd parity</button><button type="button" class="chip-btn" data-two>Flip two bits</button><button type="button" class="chip-btn" data-clear>No error</button></div>
  <div id="e-par" aria-live="polite"></div>
  <h3>Check digit (ISBN-13)</h3>
  <div class="tool-inputs"><label>First 12 digits<input id="e-isbn-in" value="${isbn}" maxlength="15" inputmode="numeric" autocomplete="off"></label></div>
  <div id="e-isbn" class="tool-out"></div>`;
  root.addEventListener('click', e => {
    const f = e.target.closest("[data-bit]"); if (f) { const i = Number(f.dataset.bit); flip = flip === i ? -1 : i; draw(); return; }
    const p = e.target.closest('[data-par]'); if (p) { even = p.dataset.par === 'even'; root.querySelectorAll('[data-par]').forEach(x => x.classList.toggle('on', x === p)); flip = -1; draw(); return; }
    if (e.target.closest('[data-clear]')) { flip = -1; draw(); return; }
    if (e.target.closest('[data-two]')) {   // two flipped bits keep the parity right: show why parity can miss errors
      const pb = parityBit(data, even), sent = pb + data, i = 2, j = 5;
      data = sent.slice(1); const t = [...sent]; t[i] = t[i] === '1' ? '0' : '1'; t[j] = t[j] === '1' ? '0' : '1';
      flip = -1; draw();
      root.querySelector('#e-par').innerHTML += `<div class="byte-row"><span class="byte-label">Two flips</span>${t.map((b, k) => `<span class="bit ${b === '1' ? 'on' : ''} ${k === i || k === j ? 'flipped' : ''}">${b}</span>`).join('')}</div><p class="sim-status bad">Bits ${i} and ${j} both changed, so the number of 1s is still ${even ? 'even' : 'odd'}: the parity check accepts wrong data. A checksum or a parity block can catch this.</p>`;
    }
  });
  root.querySelector('#e-data').addEventListener('input', e => { const v = e.target.value.replace(/[^01]/g, '').slice(0, 7); e.target.value = v; if (v.length === 7) { data = v; flip = -1; draw(); } });
  root.querySelector('#e-isbn-in').addEventListener('input', e => { isbn = e.target.value; draw(); });
  draw();
}

/* ---------- encryption ---------- */
function encrypt(root) {
  let text = 'MEET AT THE LAB', key = 3;
  const shift = (s, k) => s.toUpperCase().replace(/[A-Z]/g, c => String.fromCharCode((c.charCodeAt(0) - 65 + k + 2600) % 26 + 65));
  function draw() {
    const cipher = shift(text, key);
    root.querySelector('#x-out').innerHTML = `<div class="cipher-flow"><div><small>Plaintext</small><code>${esc(text.toUpperCase())}</code></div><span aria-hidden="true">→ key ${key} →</span><div><small>Ciphertext</small><code class="hot">${esc(cipher)}</code></div><span aria-hidden="true">→ key ${key} →</span><div><small>Decrypted</small><code>${esc(shift(cipher, -key))}</code></div></div>`;
    root.querySelector('#x-brute').innerHTML = Array.from({length: 25}, (_, i) => i + 1).map(k => `<li class="${k === key ? 'hit' : ''}"><span>${k}</span><code>${esc(shift(cipher, -k))}</code></li>`).join('');
  }
  root.innerHTML = `<h2>Encryption</h2>
  <p class="fine">A Caesar cipher shifts every letter by the key. It is <strong>symmetric</strong>: the same key encrypts and decrypts, so the key itself has to be shared safely.</p>
  <div class="tool-inputs"><label>Message<input id="x-text" value="${esc(text)}" maxlength="40" autocomplete="off"></label><label>Key (1–25)<input id="x-key" type="number" min="1" max="25" value="${key}"></label></div>
  <div id="x-out" class="tool-out" aria-live="polite"></div>
  <h3>An attacker tries every key</h3>
  <p class="fine">There are only 25 keys, so a brute-force attack finds the message in seconds. Real symmetric keys are 128 or 256 bits long: 2<sup>256</sup> possible keys.</p>
  <ol class="brute" id="x-brute"></ol>
  <div class="callout callout-tip"><h3>Asymmetric encryption</h3><ul><li>The receiver makes a <strong>public key</strong> and a <strong>private key</strong> that are mathematically linked.</li><li>The public key is shared with anyone; the sender uses it to encrypt.</li><li>Only the matching private key, which never leaves the receiver, can decrypt the message.</li></ul></div>`;
  root.querySelector('#x-text').addEventListener('input', e => { text = e.target.value || ' '; draw(); });
  root.querySelector('#x-key').addEventListener('input', e => { const k = Number(e.target.value); if (k >= 1 && k <= 25) { key = k; draw(); } });
  draw();
}
