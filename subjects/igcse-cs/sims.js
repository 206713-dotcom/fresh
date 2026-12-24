// Hands-on simulations for 0478: binary registers, images and sound, compression, packet switching,
// error detection, encryption, the fetch–decode–execute cycle, sorting and searching, trace tables and
// logic gates. Each one is plain HTML/SVG that redraws only when you click (the packet animation runs
// only while packets are moving and stops as soon as the page changes).
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

// `subs` lists the syllabus sub-topics where each sim belongs; `icon` is a fallback icon.
export const SIMS = [
  {id: 'binary', name: 'Binary register', topic: '1', subs: ['1.1'], icon: '01', blurb: 'Toggle the bits of a byte, add two bytes with carries, and shift left and right.'},
  {id: 'images', name: 'Images & sound', topic: '1', subs: ['1.2', '1.3'], icon: '▦', blurb: 'Change resolution and colour depth, sample rate and resolution, and watch the file size.'},
  {id: 'compression', name: 'Run-length encoding', topic: '1', subs: ['1.3'], icon: '⇲', blurb: 'Compress a row of pixels or some text with RLE and see how much space it saves.'},
  {id: 'errors', name: 'Error detection', topic: '2', blurb: 'Send a byte with a parity bit, flip a bit on the way and catch it. Check digits too.'},
  {id: 'encrypt', name: 'Encryption', topic: '2', blurb: 'Encrypt with a key, then try every key to see why key length matters.'},
  {id: 'packets', name: 'Packet switching', topic: '2', subs: ['2.1'], icon: '⇶', blurb: 'Split a file into packets, send them across routers and reassemble them in order.'},
  {id: 'fde', name: 'Fetch–decode–execute', topic: '3', blurb: 'Run a tiny program one register transfer at a time.'},
  {id: 'sort', name: 'Sorting & searching', topic: '7', blurb: 'Step through a bubble sort or a linear search and watch the trace table fill in.'},
  {id: 'search', name: 'Linear vs binary search', topic: '7', subs: ['7.3'], icon: '⌕', blurb: 'Race a linear search against a binary search on the same sorted list.'},
  {id: 'trace', name: 'Trace tables', topic: '8', subs: ['7.6', '8.1b'], icon: '▤', blurb: 'Step through a pseudocode program line by line and fill the trace table.'},
  {id: 'gates', name: 'Logic gates', topic: '10', blurb: 'Switch the inputs of all six gates and see the output and the truth-table row.'},
];
export function mountSim(id, root) { ({sort, gates, fde, errors, encrypt, binary, images, compression, packets, search, trace}[id] || sort)(root); }

/* ---------- shared helpers for the newer sims ---------- */
const MONO = 'var(--c-mono, var(--mono))';
const PV = [128, 64, 32, 16, 8, 4, 2, 1];
const b8 = n => n.toString(2).padStart(8, '0');
const num = (n, dp = 3) => Number(n).toLocaleString('en-GB', {maximumFractionDigits: dp});
const refocus = (root, k) => { if (k) root.querySelector(`[data-k="${k}"]`)?.focus(); };
const tiny = t => `<span style="text-align:center;color:var(--muted);font:700 11px/1.2 ${MONO}">${t}</span>`;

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

/* ---------- binary register, addition and shifts ---------- */
function binary(root) {
  let mode = 'reg', v = {r: 181, a: 109, b: 91, s: 52}, last = null, log = [];
  const grid = n => `display:grid;grid-template-columns:${n};gap:5px;align-items:center;justify-content:start;margin:8px 0`;
  const COLS8 = 'repeat(8,minmax(0,40px))', COLS10 = 'repeat(10,minmax(0,40px))', COLSADD = '44px repeat(9,minmax(0,40px))';
  const tog = (k, i, name) => { const c = b8(v[k])[i]; return `<button type="button" class="bit ${c === '1' ? 'on' : ''}" style="width:auto" data-tog="${k}" data-i="${i}" data-k="${k}${i}" aria-pressed="${c === '1'}" aria-label="${name}: bit worth ${PV[i]} is ${c}">${c}</button>`; };
  const cell = (c, cls = '', st = '') => `<span class="bit ${c === '1' ? 'on' : ''} ${cls}" style="width:auto;${st}">${c}</span>`;
  const lab = t => `<span style="color:var(--muted);font:700 14px/1 ${MONO}">${t}</span>`;
  const act = (k, t, quiet = true) => `<button class="btn btn-small ${quiet ? 'btn-quiet' : ''}" type="button" data-act="${k}" data-k="act-${k}">${t}</button>`;
  const working = n => { const bits = b8(n), used = PV.filter((p, i) => bits[i] === '1'), hex = n.toString(16).toUpperCase().padStart(2, '0');
    return `<ol class="steps"><li><strong>Denary:</strong> ${used.length ? used.join(' + ') : '0'} = <strong>${n}</strong></li><li><strong>Hex:</strong> split into nibbles: ${[bits.slice(0, 4), bits.slice(4)].map(g => `<code>${g}</code> = ${parseInt(g, 2)} = ${parseInt(g, 2).toString(16).toUpperCase()}`).join(', ')} → <strong>${hex}</strong></li></ol>`; };
  function draw(k) {
    let h = '';
    if (mode === 'reg') {
      h = `<div style="${grid(COLS8)}">${PV.map(p => tiny(p)).join('')}${PV.map((_, i) => tog('r', i, 'Register')).join('')}</div>
        <div class="row" style="margin-top:8px">${act('clear', 'All 0s')}${act('inc', 'Add 1')}${act('rand', 'Random byte')}</div>
        ${working(v.r)}<p class="fine">8 bits can hold 2<sup>8</sup> = 256 values: 0 (00000000) to 255 (11111111, FF in hex).</p>`;
    } else if (mode === 'add') {
      const A = b8(v.a), B = b8(v.b), carry = Array(9).fill(''); let c = 0, sum = '';
      for (let i = 7; i >= 0; i--) { const s = +A[i] + +B[i] + c; sum = (s % 2) + sum; c = s > 1 ? 1 : 0; if (c) carry[i] = '1'; }
      const total = v.a + v.b, over = total > 255;
      h = `<div style="${grid(COLSADD)}">
          ${lab('')}${tiny('')}${PV.map(p => tiny(p)).join('')}
          ${lab('carry')}${carry.map(x => `<span style="text-align:center;color:#b7791f;font:800 13px/1 ${MONO}">${x}</span>`).join('')}
          ${lab('A')}<span></span>${PV.map((_, i) => tog('a', i, 'First byte A')).join('')}
          ${lab('B')}<span style="text-align:center;font:800 17px/1 ${MONO}">+</span>${PV.map((_, i) => tog('b', i, 'Second byte B')).join('')}
          ${lab('sum')}${over ? cell('1', 'flipped') : '<span></span>'}${[...sum].map(x => cell(x, '', 'border-style:double;border-width:3px')).join('')}
        </div>
        <p class="sim-status ${over ? 'bad' : 'good'}" aria-live="polite">${v.a} + ${v.b} = ${total}. ${over
          ? `<strong>Overflow error:</strong> the answer needs 9 bits, but the register only holds 8. The 9th bit is lost, so the register stores ${sum} (${total - 256}), which is wrong.`
          : `The answer fits in 8 bits: ${sum}.`}</p>
        <div class="row" style="margin-top:8px">${act('rand2', 'Random pair')}${act('over', 'Show an overflow')}</div>
        <p class="fine">Work right to left. 0 + 0 = 0 · 0 + 1 = 1 · 1 + 1 = 0 carry 1 · 1 + 1 + 1 = 1 carry 1. The largest number 8 bits can hold is 255.</p>`;
    } else {
      const lostCell = side => !last || last.dir !== side ? '<span></span>' : cell(last.lost, last.lost === '1' ? 'flipped' : '', last.lost === '1' ? '' : 'opacity:.55;border-style:dashed');
      const newAt = last ? (last.dir === 'L' ? 7 : 0) : -1;
      h = `<div style="${grid(COLS10)}">
          ${tiny(last?.dir === 'L' ? 'lost' : '')}${PV.map(p => tiny(p)).join('')}${tiny(last?.dir === 'R' ? 'lost' : '')}
          ${last ? `<span></span>${[...b8(last.before)].map(x => cell(x, '', 'opacity:.55')).join('')}<span></span>` : ''}
          ${lostCell('L')}${PV.map((_, i) => i === newAt ? tog('s', i, 'Register').replace('style="width:auto"', 'style="width:auto;outline:3px dashed #14b8a6;outline-offset:1px"') : tog('s', i, 'Register')).join('')}${lostCell('R')}
        </div>
        <p class="fine">${last ? 'Faded row: before the shift. Bottom row: after it. Dashed outline: the 0 that moved in.' : 'Set the bits, then shift. Every bit moves one place and a 0 fills the gap.'}</p>
        <div class="row" style="margin-top:8px">${act('L', '← Shift left', false)}${act('R', 'Shift right →', false)}${act('rand3', 'Random byte')}</div>
        <p class="sim-status ${!last ? '' : last.lost === '1' ? 'bad' : 'good'}" aria-live="polite">${!last ? `Register holds ${v.s}.` : last.dir === 'L'
          ? (last.lost === '1' ? `A 1 was shifted off the left. ${last.before} × 2 = ${last.before * 2} does not fit in 8 bits, so the register now holds ${last.after}: overflow, the answer is wrong.` : `Left shift multiplies by 2: ${last.before} × 2 = ${last.after}.`)
          : (last.lost === '1' ? `A 1 was shifted off the right, so ${last.before} ÷ 2 = ${last.before / 2} is rounded down to ${last.after}: precision is lost.` : `Right shift divides by 2: ${last.before} ÷ 2 = ${last.after}.`)}</p>
        ${log.length ? `<div class="table-wrap"><table class="truth"><thead><tr><th>Shift</th><th>Before</th><th>After</th><th>Effect</th></tr></thead><tbody>${log.map(r => `<tr><td>${r.dir === 'L' ? 'Left' : 'Right'}</td><td>${b8(r.before)} (${r.before})</td><td>${b8(r.after)} (${r.after})</td><td>${r.dir === 'L' ? '×2' : '÷2'}${r.lost === '1' ? ' – bit lost' : ''}</td></tr>`).join('')}</tbody></table></div>` : ''}
        <p class="fine">A logical shift of <em>n</em> places multiplies or divides by 2<sup><em>n</em></sup>, as long as no 1s are lost.</p>`;
    }
    root.querySelector('#b-stage').innerHTML = h;
    refocus(root, k);
  }
  root.innerHTML = `<h2>Binary register</h2>
  <p class="fine">A register is a group of 8 bits (one byte). Click any bit to switch it between 0 and 1.</p>
  <div class="chips"><button type="button" class="chip-btn on" data-mode="reg">Byte</button><button type="button" class="chip-btn" data-mode="add">Add two bytes</button><button type="button" class="chip-btn" data-mode="shift">Logical shift</button></div>
  <div id="b-stage"></div>`;
  const rnd = () => Math.floor(Math.random() * 256);
  root.addEventListener('click', e => {
    const m = e.target.closest('[data-mode]');
    if (m) { mode = m.dataset.mode; root.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('on', b === m)); draw(); return; }
    const t = e.target.closest('[data-tog]');
    if (t) { v[t.dataset.tog] ^= 1 << (7 - Number(t.dataset.i)); if (t.dataset.tog === 's') last = null; draw(t.dataset.k); return; }
    const a = e.target.closest('[data-act]'); if (!a) return;
    const k = a.dataset.act;
    if (k === 'clear') v.r = 0;
    if (k === 'inc') v.r = (v.r + 1) % 256;
    if (k === 'rand') v.r = rnd();
    if (k === 'rand2') { v.a = rnd() >> 1; v.b = rnd() >> 1; }
    if (k === 'over') { v.a = 150 + Math.floor(Math.random() * 100); v.b = 256 - v.a + 1 + Math.floor(Math.random() * 60); }
    if (k === 'rand3') { v.s = rnd(); last = null; log = []; }
    if (k === 'L' || k === 'R') {
      const bits = b8(v.s), before = v.s, after = k === 'L' ? (v.s << 1) & 255 : v.s >> 1;
      last = {dir: k, before, after, lost: k === 'L' ? bits[0] : bits[7]}; v.s = after;
      log = [last, ...log].slice(0, 5);
    }
    draw(a.dataset.k);
  });
  draw();
}

/* ---------- images and sound ---------- */
const PAL = {
  1: [[0, 0, 0], [255, 255, 255]],
  2: [[70, 140, 230], [60, 160, 80], [255, 204, 60], [255, 255, 255]],
  4: ['000000', '0000AA', '00AA00', '00AAAA', 'AA0000', 'AA00AA', 'AA5500', 'AAAAAA', '555555', '5555FF', '55FF55', '55FFFF', 'FF5555', 'FF55FF', 'FFFF55', 'FFFFFF'].map(h => [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16))),
};
function scene(u, v) {
  if ((u - .72) ** 2 + (v - .28) ** 2 < .022) return [255, 204, 60];
  if (v > .62 + .1 * Math.sin(u * 5 + 1)) return v > .86 ? [30, 140, 50] : [80, 175, 85];
  if (((u - .28) / 1.8) ** 2 + (v - .25) ** 2 < .006) return [255, 255, 255];
  const t = Math.min(1, v / .7); return [70 + 70 * t, 140 + 55 * t, 235 + 15 * t].map(Math.round);
}
function quantise(c, d) {
  if (d >= 24) return c;
  if (d === 8) return [7, 7, 3].map((m, i) => Math.round(Math.round(c[i] / 255 * m) * 255 / m));
  let best = PAL[d][0], bd = Infinity;
  for (const p of PAL[d]) { const dd = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2; if (dd < bd) { bd = dd; best = p; } }
  return best;
}
function images(root) {
  let res = 8, depth = 2, rate = 22050, sres = 8, secs = 10;
  const chips = (key, list, cur, fmt) => list.map(x => `<button type="button" class="chip-btn ${x === cur ? 'on' : ''}" data-${key}="${x}" aria-pressed="${x === cur}">${fmt(x)}</button>`).join('');
  const sizeSteps = bits => `<li>÷ 8 = <strong>${num(bits / 8)} bytes</strong></li><li>÷ 1024 = <strong>${num(bits / 8 / 1024)} KiB</strong></li>`;
  function drawImage() {
    const cv = root.querySelector('#i-cv'), g = cv.getContext('2d'), s = cv.width / res;
    for (let y = 0; y < res; y++) for (let x = 0; x < res; x++) {
      const c = quantise(scene((x + .5) / res, (y + .5) / res), depth);
      g.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`; g.fillRect(Math.floor(x * s), Math.floor(y * s), Math.ceil(s), Math.ceil(s));
    }
    if (res <= 16) { g.strokeStyle = 'rgba(15,26,43,.35)'; g.lineWidth = 1; g.beginPath(); for (let i = 1; i < res; i++) { const p = Math.round(i * s) + .5; g.moveTo(p, 0); g.lineTo(p, cv.height); g.moveTo(0, p); g.lineTo(cv.width, p); } g.stroke(); }
    cv.setAttribute('aria-label', `A landscape drawn with ${res} by ${res} pixels and ${2 ** depth} possible colours`);
    const px = res * res, bits = px * depth, hd = 1920 * 1080 * depth / 8 / 1024 / 1024;
    root.querySelector('#i-out').innerHTML = `<ol class="steps"><li>Pixels = ${res} × ${res} = ${px}</li><li>${px} × ${depth} bit${depth > 1 ? 's' : ''} = <strong>${num(bits)} bits</strong></li>${sizeSteps(bits)}</ol>
      <p class="fine">${depth}-bit colour: each pixel can be one of 2<sup>${depth}</sup> = ${num(2 ** depth)} colours. The same colour depth on a 1920 × 1080 screen would need ${num(hd, 2)} MiB.</p>`;
  }
  function drawSound() {
    const n = Math.round(rate / 1000), L = 2 ** sres, W = 320, H = 120, mid = 60, A = 48;
    const wave = t => .75 * Math.sin(2 * Math.PI * 2 * t) + .25 * Math.sin(2 * Math.PI * 5 * t);
    const q = y => Math.round((y + 1) / 2 * (L - 1)) / (L - 1) * 2 - 1;
    const X = t => 10 + t * (W - 20), Y = y => mid - y * A;
    let smooth = ''; for (let i = 0; i <= 80; i++) smooth += `${i ? 'L' : 'M'}${X(i / 80).toFixed(1)} ${Y(wave(i / 80)).toFixed(1)}`;
    const pts = Array.from({length: n + 1}, (_, i) => [X(i / n), Y(q(wave(i / n)))]);
    const step = pts.map(([x, y], i) => i ? `H${x.toFixed(1)}V${y.toFixed(1)}` : `M${x.toFixed(1)} ${y.toFixed(1)}`).join('');
    const levels = L <= 16 ? Array.from({length: L}, (_, i) => `<path d="M10 ${Y(i / (L - 1) * 2 - 1).toFixed(1)}H310" stroke="rgba(238,242,248,.12)"/>`).join('') : '';
    root.querySelector('#snd-svg').innerHTML = `${levels}<path d="${smooth}" fill="none" stroke="rgba(238,242,248,.35)" stroke-width="2"/><path d="${step}" fill="none" stroke="#3ef0b0" stroke-width="2"/>${pts.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${n > 30 ? 1.8 : 2.8}" fill="#ffcb6b"/>`).join('')}`;
    const bits = rate * sres * secs;
    root.querySelector('#snd-out').innerHTML = `<ol class="steps"><li>${num(rate)} × ${sres} × ${num(secs)} = <strong>${num(bits)} bits</strong></li>${sizeSteps(bits)}<li>÷ 1024 = <strong>${num(bits / 8 / 1024 / 1024)} MiB</strong></li></ol>
      <p class="fine">${num(rate)} samples every second, each stored as one of 2<sup>${sres}</sup> = ${num(L)} levels. A higher sample rate or resolution sounds closer to the original but makes a bigger file. Stereo would be × 2.</p>`;
  }
  root.innerHTML = `<h2>Images &amp; sound</h2>
  <p class="fine">A bitmap image is a grid of pixels, and each pixel's colour is stored as a binary number.</p>
  <h3>Resolution</h3><div class="chips" id="i-res">${chips('res', [4, 8, 16, 32], res, x => `${x} × ${x}`)}</div>
  <h3>Colour depth</h3><div class="chips" id="i-depth">${chips('depth', [1, 2, 4, 8, 24], depth, x => `${x}-bit`)}</div>
  <div class="sim-split"><canvas id="i-cv" width="256" height="256" role="img" style="display:block;width:100%;max-width:280px;height:auto;aspect-ratio:1;border-radius:14px;image-rendering:pixelated;background:#0b1020"></canvas>
    <div><h3>Image file size</h3><p><code>width × height × colour depth</code></p><div id="i-out" class="tool-out" aria-live="polite"></div></div></div>
  <h2 class="spaced">Sound</h2>
  <p class="fine">The sound wave (grey) is measured at regular intervals. Each sample (dot) is rounded to the nearest level the sample resolution allows.</p>
  <h3>Sample rate</h3><div class="chips" id="snd-rate">${chips('rate', [8000, 11025, 22050, 44100], rate, x => `${num(x)} Hz`)}</div>
  <h3>Sample resolution</h3><div class="chips" id="snd-res">${chips('sres', [4, 8, 16, 24], sres, x => `${x}-bit`)}</div>
  <div class="sim-split"><div><svg id="snd-svg" viewBox="0 0 320 120" role="img" aria-label="A sound wave and its samples" style="display:block;width:100%;height:auto;border-radius:14px;background:var(--c-editor, #0b1020)"></svg>
    <div class="tool-inputs"><label>Length (seconds)<input id="snd-secs" type="number" min="1" max="3600" value="${secs}"></label></div></div>
    <div><h3>Sound file size</h3><p><code>sample rate × resolution × seconds</code></p><div id="snd-out" class="tool-out" aria-live="polite"></div></div></div>
  <p class="fine">Cambridge 0478 uses 1 KiB = 1024 bytes and 1 MiB = 1024 KiB. Read the question: some say to use 1000.</p>`;
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-res],[data-depth],[data-rate],[data-sres]'); if (!b) return;
    const key = Object.keys(b.dataset)[0], val = Number(b.dataset[key]);
    if (key === 'res') res = val; else if (key === 'depth') depth = val; else if (key === 'rate') rate = val; else sres = val;
    b.parentElement.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    if (key === 'res' || key === 'depth') drawImage(); else drawSound();
  });
  root.querySelector('#snd-secs').addEventListener('input', e => { const s = Number(e.target.value); if (s >= 1 && s <= 3600) { secs = s; drawSound(); } });
  drawImage(); drawSound();
}

/* ---------- run-length encoding ---------- */
function compression(root) {
  const COL = {W: ['#ffffff', 'white'], B: ['#1f2a3c', 'black'], R: ['#e5484d', 'red'], G: ['#3ef0b0', 'green']}, ORDER = 'WBRG';
  let mode = 'px', px = [...'WWWWWBBBBWWW'], text = 'AAAAAABBBCCCCCCCCD';
  const runs = arr => arr.reduce((r, c) => { if (r.length && r[r.length - 1][1] === c) r[r.length - 1][0]++; else r.push([1, c]); return r; }, []);
  const show = c => c === ' ' ? '␣' : c;
  function draw(k) {
    const data = mode === 'px' ? px : [...text], rs = runs(data), orig = data.length, rle = rs.length * 2, saved = orig - rle;
    const decoded = rs.map(([n, c]) => c.repeat(n)).join(''), same = decoded === data.join('');
    const pair = ([n, c]) => mode === 'px'
      ? `<span class="chip" style="gap:6px;padding:5px 12px;font-size:14px;background:#f5f7fb;color:var(--ink);font-family:${MONO}">${n} <i aria-hidden="true" style="display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid #8fa0bb;background:${COL[c][0]}"></i> ${c}</span>`
      : `<span class="chip" style="padding:5px 12px;font-size:14px;background:#f5f7fb;color:var(--ink);font-family:${MONO};white-space:pre">${n} ${esc(show(c))}</span>`;
    root.querySelector('#r-data').innerHTML = mode === 'px'
      ? `<div style="display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:3px;max-width:480px">${px.map((c, i) => `<button type="button" data-px="${i}" data-k="px${i}" aria-label="Pixel ${i + 1}: ${COL[c][1]}. Click to change colour" style="aspect-ratio:1;min-width:0;padding:0;border-radius:6px;border:1px solid #8fa0bb;background:${COL[c][0]};cursor:pointer"></button>`).join('')}</div>
         <p class="fine">Click a pixel to change its colour (white → black → red → green). Each pixel is stored as 1 byte.</p>`
      : '';
    root.querySelector('#r-out').innerHTML = `<h3>Encoded (count, value)</h3><div class="chips" style="margin-top:6px">${rs.map(pair).join('')}</div>
      <ol class="steps"><li>Original: ${orig} ${mode === 'px' ? 'pixels' : 'characters'} × 1 byte = <strong>${orig} bytes</strong></li>
        <li>RLE: ${rs.length} pair${rs.length === 1 ? '' : 's'} × 2 bytes (count + value) = <strong>${rle} bytes</strong></li></ol>
      <p class="sim-status ${saved > 0 ? 'good' : 'bad'}">${saved > 0 ? `Saved ${saved} byte${saved === 1 ? '' : 's'} (${Math.round(saved / orig * 100)}% smaller).` : saved === 0 ? 'No saving: the runs are too short.' : `RLE made it ${-saved} byte${saved === -1 ? '' : 's'} bigger: there are not enough repeated values in a row.`}</p>
      <p class="fine">Decoding the pairs gives back ${same ? 'exactly the original data' : 'different data'}: RLE is <strong>lossless</strong>, so no data is lost.</p>`;
    refocus(root, k);
  }
  root.innerHTML = `<h2>Run-length encoding (RLE)</h2>
  <p class="fine">RLE replaces a run of the same value with one pair: how many times it repeats, then the value. It works best on data with long runs, such as simple images.</p>
  <div class="chips"><button type="button" class="chip-btn on" data-mode="px">Pixel row</button><button type="button" class="chip-btn" data-mode="text">Text</button></div>
  <div class="tool-inputs wide" id="r-tl" hidden><label>Text (up to 40 characters)<input id="r-text" value="${esc(text)}" maxlength="40" autocomplete="off" spellcheck="false"></label></div>
  <div id="r-data"></div>
  <div class="row"><button class="btn btn-small btn-quiet" type="button" data-ex="long" data-k="ex-long">Long runs</button><button class="btn btn-small btn-quiet" type="button" data-ex="none" data-k="ex-none">No runs</button><button class="btn btn-small btn-quiet" type="button" data-ex="rand" data-k="ex-rand">Random</button></div>
  <div id="r-out" class="tool-out" aria-live="polite"></div>
  <div class="callout callout-tip"><h3>Lossless or lossy?</h3><ul><li><strong>Lossless</strong> (like RLE): the original file can be rebuilt exactly. Needed for text and program files.</li><li><strong>Lossy</strong>: some data is removed for good, for example by reducing resolution or colour depth, or cutting sounds people cannot hear. Files get much smaller, as in JPEG and MP3.</li></ul></div>`;
  const EX = {px: {long: 'WWWWWWBBBBBB', none: 'WBWBWBWBWBWB'}, text: {long: 'AAAAAAAAAABBBBBBBBBB', none: 'COMPUTER'}};
  root.addEventListener('click', e => {
    const m = e.target.closest('[data-mode]');
    if (m) { mode = m.dataset.mode; root.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('on', b === m)); root.querySelector('#r-tl').hidden = mode !== 'text'; draw(); return; }
    const p = e.target.closest('[data-px]');
    if (p) { const i = Number(p.dataset.px); px[i] = ORDER[(ORDER.indexOf(px[i]) + 1) % 4]; draw(p.dataset.k); return; }
    const x = e.target.closest('[data-ex]'); if (!x) return;
    const ex = x.dataset.ex;
    if (mode === 'px') { if (ex === 'rand') { px = []; while (px.length < 12) px.push(...Array(1 + Math.floor(Math.random() * 5)).fill(ORDER[Math.floor(Math.random() * 4)])); } else px = [...EX.px[ex]]; }
    else { text = ex === 'rand' ? Array.from({length: 5}, () => 'ABC'[Math.floor(Math.random() * 3)].repeat(1 + Math.floor(Math.random() * 6))).join('') : EX.text[ex]; root.querySelector('#r-text').value = text; }
    if (px.length !== 12) px = [...px, ...Array(12).fill('W')].slice(0, 12);
    draw(x.dataset.k);
  });
  root.querySelector('#r-text').addEventListener('input', e => { text = e.target.value.slice(0, 40) || ' '; draw(); });
  draw();
}

/* ---------- packet switching ---------- */
function packets(root) {
  const N = {S: [38, 115], R1: [120, 45], R2: [120, 185], R3: [205, 115], R4: [290, 45], R5: [290, 185], D: [362, 115]};
  const EDGES = [['S', 'R1'], ['S', 'R2'], ['R1', 'R3'], ['R2', 'R3'], ['R1', 'R4'], ['R2', 'R5'], ['R3', 'R4'], ['R3', 'R5'], ['R4', 'D'], ['R5', 'D']];
  const ROUTES = [['S', 'R1', 'R4', 'D'], ['S', 'R2', 'R5', 'D'], ['S', 'R1', 'R3', 'R5', 'D'], ['S', 'R2', 'R3', 'R4', 'D'], ['S', 'R1', 'R3', 'R4', 'D'], ['S', 'R2', 'R3', 'R5', 'D']];
  const COLS = ['#5ad8ff', '#ffcb6b', '#c792ea', '#3ef0b0', '#ff8a80', '#82aaff'];
  const fast = matchMedia('(prefers-reduced-motion: reduce)').matches ? 3 : 1;
  let msg = 'SEE YOU AT THE LAB!', drop = false, run = null, raf = 0;
  const $ = s => root.querySelector(s);
  const chunk = s => s.match(/[\s\S]{1,4}/g) || [' '];
  const dist = (a, b) => Math.hypot(N[b][0] - N[a][0], N[b][1] - N[a][1]);
  const lenTo = (r, k) => { let d = 0; for (let i = 0; i < k; i++) d += dist(r[i], r[i + 1]); return d; };
  const pos = (r, d) => { for (let i = 0; i < r.length - 1; i++) { const l = dist(r[i], r[i + 1]); if (d <= l) { const a = N[r[i]], b = N[r[i + 1]], f = d / l; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; } d -= l; } return N[r[r.length - 1]]; };
  const tag = p => `<span class="chip" style="background:${COLS[(p.no - 1) % 6]};color:#0b1020;font-family:${MONO};white-space:pre">#${p.no} “${esc(p.d)}”</span>`;
  const status = (t, cls = '') => { const s = $('#p-status'); s.className = `sim-status ${cls}`; s.textContent = t; };
  const box = (h, body, bg, bd, flex) => `<div style="flex:${flex};padding:8px 10px;border-radius:10px;background:${bg};border:1px solid ${bd};font-size:13px;line-height:1.4"><strong style="display:block;font-size:14px">${h}</strong>${body}</div>`;
  const node = (k, [x, y]) => k === 'S' || k === 'D'
    ? `<rect x="${x - 22}" y="${y - 16}" width="44" height="32" rx="6" fill="#24324f" stroke="#5ad8ff" stroke-width="2"/><path d="M${x - 10} ${y + 20}H${x + 10}" stroke="#5ad8ff" stroke-width="3"/><text x="${k === 'S' ? x : x - 6}" y="${y + 41}" text-anchor="middle" fill="#c6cfdf" stroke="var(--code, #0b2230)" stroke-width="7" stroke-linejoin="round" paint-order="stroke" style="font:700 16.5px ${MONO}">${k === 'S' ? 'Sender' : 'Receiver'}</text>`
    : `<circle cx="${x}" cy="${y}" r="18" fill="#1b2540" stroke="#8fa0bb" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" fill="#c6cfdf" style="font:700 16px ${MONO}">${k}</text>`;
  root.innerHTML = `<h2>Packet switching</h2>
  <p class="fine">A file is split into small packets. Each packet is sent on its own, and the routers choose a route for each one, so packets can arrive out of order.</p>
  <div class="tool-inputs wide"><label>Message to send (up to 24 characters)<input id="p-in" value="${esc(msg)}" maxlength="24" autocomplete="off" spellcheck="false"></label></div>
  <h3>The packets</h3><div class="chips" id="p-list"></div>
  <div id="p-anat" style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0"></div>
  <div style="max-width:560px;margin:14px auto 0;padding:8px;border-radius:16px;background:var(--c-editor, #0b1020)">
    <svg viewBox="0 0 400 230" role="img" aria-label="Network: the sender is linked to the receiver through five routers, R1 to R5" style="display:block;width:100%;height:auto">
      ${EDGES.map(([a, b]) => `<path d="M${N[a]}L${N[b]}" stroke="rgba(238,242,248,.22)" stroke-width="3"/>`).join('')}
      ${Object.entries(N).map(([k, p]) => node(k, p)).join('')}<g id="p-x"></g><g id="p-dots"></g>
    </svg>
  </div>
  <p class="sim-status" id="p-status" aria-live="polite"></p>
  <div class="row"><button class="btn btn-small" type="button" id="p-send">Send</button><button type="button" class="chip-btn" id="p-drop" aria-pressed="false">Lose a packet on the way</button><button class="btn btn-small btn-quiet" type="button" id="p-reset">Reset</button></div>
  <h3>At the receiver</h3><div id="p-buf" aria-live="polite"></div><p id="p-msg"></p>`;
  const dots = $('#p-dots');
  function setup() {
    cancelAnimationFrame(raf); raf = 0; run = null;
    const parts = chunk(msg);
    $('#p-list').innerHTML = parts.map((d, i) => tag({no: i + 1, d})).join('');
    $('#p-anat').innerHTML = box('Header', `To ${'203.0.113.9'} · From ${'192.168.1.20'} · Packet 1 of ${parts.length}`, '#e8f4ff', '#b5d6f5', '3 1 200px')
      + box('Payload', `“${esc(parts[0])}” (the data)`, '#e9fdf5', '#b9e8cb', '1 1 110px')
      + box('Trailer', 'End of packet · error check', '#fff4e0', '#ffd89b', '1 1 130px');
    dots.innerHTML = ''; $('#p-x').innerHTML = ''; $('#p-msg').innerHTML = '';
    $('#p-buf').innerHTML = '<p class="fine">Nothing has arrived yet.</p>';
    status(`Packet 1 is shown above. Press Send to send all ${parts.length} packet${parts.length > 1 ? 's' : ''}.`);
    $('#p-send').disabled = false;
  }
  function send() {
    setup();
    const order = [...ROUTES.keys()].sort(() => Math.random() - .5);
    const pk = chunk(msg).map((d, i) => ({no: i + 1, d, route: ROUTES[order[i % ROUTES.length]], start: i * 220 / fast, speed: (.11 + Math.random() * .06) * fast, state: 'wait', dropAt: null}));
    const eta = p => p.start + lenTo(p.route, p.route.length - 1) / p.speed;
    if (pk.length > 1 && pk.every((p, i) => !i || eta(pk[i - 1]) < eta(p))) pk[0].speed *= .5;   // make sure some arrive out of order
    const lost = drop ? pk[Math.floor(Math.random() * pk.length)] : null;
    if (lost) lost.dropAt = 2;
    dots.innerHTML = pk.map(p => `<g style="display:none"><circle r="13" fill="${COLS[(p.no - 1) % 6]}" stroke="#0b1020" stroke-width="2"/><text text-anchor="middle" y="5" fill="#0b1020" style="font:800 14px ${MONO}">${p.no}</text></g>`).join('');
    pk.forEach((p, i) => { p.el = dots.children[i]; });
    run = {pk, lost, got: [], t0: performance.now(), waitFrom: 0};
    $('#p-send').disabled = true;
    status('The packets are on their way. Each router sends a packet on along whichever route is best at that moment.');
    raf = requestAnimationFrame(frame);
  }
  function lose(p) {
    p.state = 'lost'; p.el.style.display = 'none';
    const [x, y] = N[p.route[p.dropAt]];
    $('#p-x').innerHTML += `<text x="${x}" y="${y - 24}" text-anchor="middle" fill="#ff8a80" style="font:800 14px ${MONO}">✕ ${p.no}</text>`;
    status(`Packet ${p.no} was lost at router ${p.route[p.dropAt]} (for example, the router was overloaded).`, 'bad');
  }
  function arrive(p) {
    p.state = 'in'; p.el.style.display = 'none'; run.got.push(p);
    $('#p-buf').innerHTML = `<p class="fine">Arrived, in this order:</p><div class="chips">${run.got.map(tag).join('')}</div>`;
    if (!run.lost || run.lost.state !== 'lost') status(`Packet ${p.no} arrived (${run.got.length} of ${run.pk.length}).`);
  }
  function frame(now) {
    if (!dots.isConnected || !run) { raf = 0; return; }
    const t = now - run.t0; let busy = false;
    for (const p of run.pk) {
      if (p.state === 'in' || p.state === 'lost') continue;
      const d = (t - p.start) * p.speed;
      if (d < 0) { busy = true; continue; }
      if (d >= lenTo(p.route, p.dropAt ?? p.route.length - 1)) { if (p.dropAt != null) lose(p); else arrive(p); continue; }
      const [x, y] = pos(p.route, d);
      p.el.style.display = ''; p.el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); busy = true;
    }
    const l = run.lost;
    if (l && l.state === 'lost' && run.got.length === run.pk.length - 1) {
      if (!run.waitFrom) { run.waitFrom = t; status(`Packet ${l.no} is missing, so the receiver asks for it to be sent again.`, 'bad'); }
      if (t - run.waitFrom > 1100 / fast) { Object.assign(l, {state: 'wait', dropAt: null, route: ROUTES[Math.random() < .5 ? 0 : 1], start: t, resent: true}); status(`Packet ${l.no} is sent again.`); }
      busy = true;
    }
    if (busy) raf = requestAnimationFrame(frame); else finish();
  }
  function finish() {
    raf = 0;
    const got = run.got, sorted = [...got].sort((a, b) => a.no - b.no), mixed = got.some((p, i) => p.no !== i + 1);
    $('#p-buf').innerHTML += `<p class="fine">Put back in order using the packet numbers:</p><div class="chips">${sorted.map(tag).join('')}</div>`;
    $('#p-msg').innerHTML = `Reassembled message: <code>${esc(sorted.map(p => p.d).join(''))}</code>`;
    status(`All ${got.length} packets arrived${mixed ? ' out of order' : ''}${run.lost ? `, including packet ${run.lost.no}, which was sent again` : ''}. The receiver reassembles them in packet-number order.`, 'good');
    $('#p-send').disabled = false; run = null;
  }
  $('#p-send').onclick = send;
  $('#p-reset').onclick = setup;
  $('#p-drop').onclick = e => { drop = !drop; e.currentTarget.classList.toggle('on', drop); e.currentTarget.setAttribute('aria-pressed', drop); };
  $('#p-in').addEventListener('input', e => { msg = e.target.value || ' '; setup(); });
  setup();
}

/* ---------- linear vs binary search ---------- */
function search(root) {
  let list = [3, 8, 12, 17, 21, 26, 30, 35, 41, 47, 52, 58, 64, 73, 89], target = 58, L, B;
  const reset = () => { L = {i: 0, cur: -1, comps: 0, done: false, found: -1, log: []}; B = {lo: 0, hi: list.length - 1, mid: -1, comps: 0, done: false, found: -1, log: []}; };
  function stepL() {
    if (L.done) return;
    const i = L.i, hit = list[i] === target; L.cur = i; L.comps++;
    L.log.push(`List[${i}] = ${list[i]}: ${hit ? 'found it' : 'no, move on'}`);
    if (hit) { L.found = i; L.done = true; } else if (++L.i >= list.length) { L.done = true; L.log.push('End of the list: not found'); }
  }
  function stepB() {
    if (B.done) return;
    const lo = B.lo, hi = B.hi, mid = Math.floor((lo + hi) / 2), v = list[mid]; B.mid = mid; B.comps++;
    if (v === target) { B.found = mid; B.done = true; B.log.push(`Mid = (${lo} + ${hi}) DIV 2 = ${mid}. List[${mid}] = ${v}: found it`); return; }
    if (v < target) B.lo = mid + 1; else B.hi = mid - 1;
    B.log.push(`Mid = (${lo} + ${hi}) DIV 2 = ${mid}. ${v} is ${v < target ? `less than ${target}, so Low ← ${mid + 1}` : `more than ${target}, so High ← ${mid - 1}`}`);
    if (B.lo > B.hi) { B.done = true; B.log.push('Low has passed High: not found'); }
  }
  const CELL = `text-align:center;padding:9px 0;border-radius:6px;font:700 13.5px/1 ${MONO};border:1px solid #cfd6e1;background:#fff;min-width:0;overflow:hidden`;
  const ST = {cmp: 'background:#5ad8ff;border-color:#0b1020', ok: 'background:#3ef0b0;border-color:#08755a', gone: 'opacity:.3'};
  const row = (cells, extra = '') => `<div style="display:grid;grid-template-columns:repeat(${list.length},minmax(0,1fr));gap:2px;${extra}">${cells.join('')}</div>`;
  function panel(title, S, cls, marks) {
    return `<div><h3 style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">${title}<span style="font:700 13px/1.6 ${MONO};color:var(--muted)">Comparisons: <strong style="color:var(--ink);font-size:16px">${S.comps}</strong></span></h3>
      ${row(list.map((v, i) => `<span style="${CELL};${ST[cls(i)] || ''}">${v}</span>`))}
      ${row(list.map((_, i) => `<span style="text-align:center;color:var(--muted);font:600 13px/1.6 ${MONO}">${i}</span>`))}
      ${marks ? row(list.map((_, i) => `<span style="text-align:center;color:var(--teal-deep, #0f766e);font:800 13px/1.2 ${MONO}">${marks(i)}</span>`), 'min-height:14px') : ''}
      <ol class="steps" style="margin-top:10px;font-size:13.5px">${S.log.map(x => `<li>${esc(x)}</li>`).join('') || '<li style="list-style:none;color:var(--muted)">Not started.</li>'}</ol></div>`;
  }
  function draw() {
    root.querySelector('#q-panels').innerHTML = panel('Linear search', L, i => L.found === i ? 'ok' : i === L.cur ? 'cmp' : i < L.cur ? 'gone' : '')
      + panel('Binary search', B, i => B.found === i ? 'ok' : i === B.mid ? 'cmp' : i < B.lo || i > B.hi ? 'gone' : '',
        i => B.done && B.found < 0 ? '' : [i === B.lo ? 'L' : '', i === B.mid && !B.done ? 'M' : '', i === B.hi ? 'H' : ''].join(''));
    const s = root.querySelector('#q-status'), both = L.done && B.done, inList = list.includes(target);
    s.className = `sim-status ${both ? 'good' : ''}`;
    s.textContent = both ? `${inList ? `Found ${target}` : `${target} is not in the list`}. Linear search: ${L.comps} comparison${L.comps === 1 ? '' : 's'}. Binary search: ${B.comps}. For ${list.length} items, linear search can need up to ${list.length}; binary search never needs more than ${Math.floor(Math.log2(list.length)) + 1}.`
      : L.comps ? 'Each Step makes one comparison in each search.' : `Searching for ${target}. Press Step to make the first comparison in each search.`;
  }
  root.innerHTML = `<h2>Linear vs binary search</h2>
  <p class="fine">A <strong>linear search</strong> checks every item in turn. A <strong>binary search</strong> checks the middle item of a <em>sorted</em> list and throws away the half that cannot hold the target. Only linear search is on the 0478 syllabus; binary search shows why sorted data can be searched faster.</p>
  <div class="tool-inputs"><label>Search for<input id="q-target" value="${target}" inputmode="numeric" autocomplete="off"></label></div>
  <div class="row"><button class="btn btn-small" type="button" data-q="step">Step</button><button class="btn btn-small btn-quiet" type="button" data-q="run">Run to the end</button><button class="btn btn-small btn-quiet" type="button" data-q="reset">Reset</button><button class="btn btn-small btn-quiet" type="button" data-q="new">New list</button></div>
  <p class="sim-status" id="q-status" aria-live="polite"></p>
  <div class="sim-split" id="q-panels"></div>
  <p class="fine">L = Low, M = Mid, H = High. Mid = (Low + High) DIV 2. Faded items can no longer hold the target.</p>`;
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-q]'); if (!b) return;
    const a = b.dataset.q;
    if (a === 'step') { stepL(); stepB(); }
    if (a === 'run') { let n = 0; while (!(L.done && B.done) && n++ < 100) { stepL(); stepB(); } }
    if (a === 'reset') reset();
    if (a === 'new') {
      const s = new Set(); while (s.size < 15) s.add(2 + Math.floor(Math.random() * 97));
      list = [...s].sort((x, y) => x - y);
      if (Math.random() < .8) target = list[Math.floor(Math.random() * list.length)]; else { do target = 2 + Math.floor(Math.random() * 97); while (s.has(target)); }
      root.querySelector('#q-target').value = target; reset();
    }
    draw();
  });
  root.querySelector('#q-target').addEventListener('change', e => { const n = Number(e.target.value); if (Number.isInteger(n) && n >= 0 && n < 1000) { target = n; reset(); draw(); } else root.querySelector('#q-status').textContent = 'Enter a whole number from 0 to 999.'; });
  reset(); draw();
}

/* ---------- trace tables ---------- */
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const PROGS = {
  total: {name: 'Total and average', cols: ['Count', 'Mark', 'Total', 'Average', 'OUTPUT'], first: [12, 7, 15, 10],
    code: ['Total ← 0', 'FOR Count ← 1 TO 4', '    INPUT Mark', '    Total ← Total + Mark', 'NEXT Count', 'Average ← Total / 4', 'OUTPUT "Average: ", Average'],
    data: () => Array.from({length: 4}, () => rnd(4, 20)),
    show: d => `<p class="fine">Input data: <code>${d.join(', ')}</code></p>`,
    run(d) {
      const s = []; let total = 0;
      s.push({l: 0, set: [['Total', 0]], note: 'Total starts at 0 (it is initialised).'});
      d.forEach((m, i) => {
        s.push({l: 1, set: [['Count', i + 1]], note: i ? `Count ← ${i + 1}.` : 'The loop starts with Count ← 1.'});
        s.push({l: 2, set: [['Mark', m]], note: `INPUT: the user types ${m}.`});
        s.push({l: 3, set: [['Total', total + m]], note: `Total ← ${total} + ${m} = ${total + m}.`}); total += m;
        s.push({l: 4, set: [], note: i < 3 ? `Count is ${i + 1}, not yet 4, so go back to the FOR line.` : 'Count has reached 4, so the loop ends.'});
      });
      const avg = num(total / 4, 2);
      s.push({l: 5, set: [['Average', avg]], note: `Average ← ${total} / 4 = ${avg}.`});
      s.push({l: 6, set: [['OUTPUT', `Average: ${avg}`]], note: 'The average is output.'});
      return s;
    }},
  max: {name: 'Finding the largest', cols: ['Index', 'Max', 'OUTPUT'], first: [17, 42, 8, 56, 31],
    code: ['Max ← Num[1]', 'FOR Index ← 2 TO 5', '    IF Num[Index] > Max', '      THEN', '        Max ← Num[Index]', '    ENDIF', 'NEXT Index', 'OUTPUT "Largest: ", Max'],
    data: () => Array.from({length: 5}, () => rnd(1, 99)),
    show: (d, cur) => `<div class="table-wrap" style="margin:8px 0"><table class="truth"><thead><tr><th>Index</th>${d.map((_, i) => `<th>${i + 1}</th>`).join('')}</tr></thead><tbody><tr><th>Num</th>${d.map((v, i) => `<td style="${cur.Index === i + 1 ? 'background:rgba(62,240,176,.3);font-weight:800' : ''}">${v}</td>`).join('')}</tr></tbody></table></div>`,
    run(d) {
      const s = []; let max = d[0];
      s.push({l: 0, set: [['Max', max]], note: `Max ← Num[1], which is ${max}.`});
      for (let i = 2; i <= 5; i++) {
        const v = d[i - 1], t = v > max;
        s.push({l: 1, set: [['Index', i]], note: i === 2 ? 'The loop starts with Index ← 2 (Num[1] is already in Max).' : `Index ← ${i}.`});
        s.push({l: 2, set: [], note: `Is Num[${i}] > Max? ${v} > ${max} is ${t ? 'TRUE' : 'FALSE, so skip to ENDIF'}.`});
        if (t) { max = v; s.push({l: 4, set: [['Max', v]], note: `Max ← Num[${i}], which is ${v}.`}); }
        s.push({l: 6, set: [], note: i < 5 ? `Index is ${i}, not yet 5, so go back to the FOR line.` : 'Index has reached 5, so the loop ends.'});
      }
      s.push({l: 7, set: [['OUTPUT', `Largest: ${max}`]], note: 'The largest value is output.'});
      return s;
    }},
  count: {name: 'Counting with REPEAT', cols: ['Number', 'Count', 'OUTPUT'], first: [63, 20, 75, -1],
    code: ['Count ← 0', 'REPEAT', '    INPUT Number', '    IF Number > 50', '      THEN', '        Count ← Count + 1', '    ENDIF', 'UNTIL Number = -1', 'OUTPUT Count'],
    data: () => [...Array.from({length: rnd(3, 4)}, () => rnd(1, 99)), -1],
    show: d => `<p class="fine">Input data: <code>${d.join(', ')}</code> (−1 is the rogue value that stops the loop)</p>`,
    run(d) {
      const s = []; let c = 0;
      s.push({l: 0, set: [['Count', 0]], note: 'Count starts at 0 (it is initialised).'});
      d.forEach(n => {
        const t = n > 50;
        s.push({l: 2, set: [['Number', n]], note: `INPUT: the user types ${n}.`});
        s.push({l: 3, set: [], note: `Is ${n} > 50? ${t ? 'TRUE' : 'FALSE, so skip to ENDIF'}.`});
        if (t) { c++; s.push({l: 5, set: [['Count', c]], note: `Count ← ${c - 1} + 1 = ${c}.`}); }
        s.push({l: 7, set: [], note: n === -1 ? 'Number = -1 is TRUE, so the loop stops.' : 'Number = -1 is FALSE, so go back to REPEAT.'});
      });
      s.push({l: 8, set: [['OUTPUT', c]], note: `${c} number${c === 1 ? ' was' : 's were'} more than 50.`});
      return s;
    }},
};
function trace(root) {
  let id = 'total', data = PROGS.total.first, steps, at;
  const load = () => { steps = PROGS[id].run(data); at = -1; };
  function draw() {
    const P = PROGS[id], line = at >= 0 ? steps[at].l : -1, rows = [], cur = {}; let last = -1, changed = [];
    for (let k = 0; k <= at; k++) {
      changed = [];
      for (const [col, val] of steps[k].set) {
        const ci = P.cols.indexOf(col);
        if (!rows.length || ci <= last) rows.push(Array(P.cols.length).fill(''));
        rows[rows.length - 1][ci] = val; last = ci; cur[col] = val; changed.push(ci);
      }
    }
    root.querySelector('#t-code').innerHTML = P.code.map((ln, i) => `<span style="display:block;padding:0 6px;border-radius:4px;${i === line ? 'background:rgba(62,240,176,.22);box-shadow:inset 3px 0 #3ef0b0' : ''}"><span aria-hidden="true" style="display:inline-block;width:2.4ch;color:#5d6b85;user-select:none">${i + 1}</span>${esc(ln)}</span>`).join('');
    root.querySelector('#t-data').innerHTML = P.show(data, cur);
    root.querySelector('#t-table').innerHTML = `<table class="truth"><thead><tr>${P.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.map((r, ri) => `<tr class="${ri === rows.length - 1 ? 'now' : ''}">${r.map((c, ci) => `<td style="${ri === rows.length - 1 && changed.includes(ci) ? 'color:var(--teal-deep, #0f766e)' : ''}">${esc(c)}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${P.cols.length}" style="color:var(--muted)">Empty: press Step.</td></tr>`}</tbody></table>`;
    const s = root.querySelector('#t-status'), done = at === steps.length - 1;
    s.className = `sim-status ${done ? 'good' : ''}`;
    s.textContent = at < 0 ? 'Press Step to run the first line.' : `Line ${line + 1}: ${steps[at].note}${done ? ' The program has finished.' : ''}`;
    root.querySelector('[data-t="step"]').disabled = done;
  }
  root.innerHTML = `<h2>Trace tables</h2>
  <p class="fine">Run the program one line at a time. Each time a variable changes, its new value goes in the trace table. A new row starts when a value has to go in a column to the left of (or the same as) the last one filled.</p>
  <div class="chips">${Object.entries(PROGS).map(([k, p]) => `<button type="button" class="chip-btn ${k === id ? 'on' : ''}" data-prog="${k}">${esc(p.name)}</button>`).join('')}</div>
  <div class="row"><button class="btn btn-small" type="button" data-t="step">Step</button><button class="btn btn-small btn-quiet" type="button" data-t="run">Run to the end</button><button class="btn btn-small btn-quiet" type="button" data-t="reset">Start again</button><button class="btn btn-small btn-quiet" type="button" data-t="new">New data</button></div>
  <p class="sim-status" id="t-status" aria-live="polite"></p>
  <div class="sim-split"><div><figure class="code"><figcaption>pseudocode</figcaption><pre><code id="t-code"></code></pre></figure><div id="t-data"></div></div>
    <div><h3>Trace table</h3><div class="table-wrap" id="t-table"></div></div></div>`;
  root.addEventListener('click', e => {
    const p = e.target.closest('[data-prog]');
    if (p) { id = p.dataset.prog; data = PROGS[id].first; root.querySelectorAll('[data-prog]').forEach(b => b.classList.toggle('on', b === p)); load(); draw(); return; }
    const b = e.target.closest('[data-t]'); if (!b) return;
    const a = b.dataset.t;
    if (a === 'step' && at < steps.length - 1) at++;
    if (a === 'run') at = steps.length - 1;
    if (a === 'reset') at = -1;
    if (a === 'new') { data = PROGS[id].data(); load(); }
    draw();
    if (a === 'step' && at === steps.length - 1) root.querySelector('[data-t="reset"]').focus();
  });
  load(); draw();
}
