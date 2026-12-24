// Interactive calculators that show working for 0478 calculation questions.
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const pad = (b, n) => b.padStart(n, '0');
const nib = b => b.replace(/(.{4})(?=.)/g, '$1 ');

export const TOOLS = [
  {id: 'convert', name: 'Number converter', blurb: 'Denary, binary and hex, with the place-value working.'},
  {id: 'add', name: 'Binary addition & shifts', blurb: 'Add two bytes, spot an overflow, shift left and right.'},
  {id: 'twos', name: "Two's complement", blurb: 'Negative numbers in 8 bits, in both directions.'},
  {id: 'filesize', name: 'File size', blurb: 'Image and sound file sizes, with the units worked out.'},
  {id: 'logic', name: 'Truth tables', blurb: 'Type any logic expression and get the full truth table.'},
];

export function mountTool(id, root) {
  ({convert, add, twos, filesize, logic}[id] || convert)(root);
}

/* ---------- Number converter ---------- */
function convert(root) {
  root.innerHTML = `<h2>Denary · binary · hexadecimal</h2>
  <p class="fine">Type in any box. Whole numbers from 0 to 65 535 (16 bits).</p>
  <div class="tool-inputs">
    <label>Denary<input id="c-den" inputmode="numeric" value="181" autocomplete="off"></label>
    <label>Binary<input id="c-bin" inputmode="numeric" autocomplete="off"></label>
    <label>Hexadecimal<input id="c-hex" autocomplete="off" autocapitalize="characters"></label>
  </div>
  <div id="c-out" class="tool-out" aria-live="polite"></div>`;
  const den = root.querySelector('#c-den'), bin = root.querySelector('#c-bin'), hex = root.querySelector('#c-hex'), out = root.querySelector('#c-out');
  function show(n, from) {
    if (n === null) { out.innerHTML = '<p class="feedback hint">Enter a valid whole number between 0 and 65 535 for that base.</p>'; return; }
    const bits = n > 255 ? 16 : 8, b = pad(n.toString(2), bits), h = n.toString(16).toUpperCase();
    if (from !== 'den') den.value = n;
    if (from !== 'bin') bin.value = b;
    if (from !== 'hex') hex.value = h;
    const places = [...Array(bits)].map((_, i) => 2 ** (bits - 1 - i));
    const used = places.filter((p, i) => b[i] === '1');
    out.innerHTML = `<h3>Place-value table</h3>
    <div class="table-wrap"><table class="bits"><thead><tr>${places.map(p => `<th>${p}</th>`).join('')}</tr></thead><tbody><tr>${[...b].map(c => `<td class="${c === '1' ? 'on' : ''}">${c}</td>`).join('')}</tr></tbody></table></div>
    <h3>Working</h3>
    <ol class="steps">
      <li><strong>Denary → binary:</strong> ${used.length ? used.join(' + ') + ' = ' + n : '0'}, so put a 1 under ${used.length ? used.join(', ') : 'no columns'} → <code>${nib(b)}</code></li>
      <li><strong>Binary → hex:</strong> split into nibbles <code>${nib(b)}</code> → ${b.match(/.{4}/g).map(g => `<code>${g}</code>=${parseInt(g, 2).toString(16).toUpperCase()}`).join(', ')} → <code>${pad(h, bits / 4)}</code></li>
      <li><strong>Hex → denary:</strong> ${[...pad(h, bits / 4)].map((d, i, a) => `${parseInt(d, 16)}×16<sup>${a.length - 1 - i}</sup>`).join(' + ')} = ${n}</li>
    </ol>`;
  }
  const parse = (v, base, re) => { v = v.trim(); if (!re.test(v)) return null; const n = parseInt(v, base); return n <= 65535 ? n : null; };
  den.oninput = () => show(parse(den.value, 10, /^\d{1,5}$/), 'den');
  bin.oninput = () => show(parse(bin.value.replace(/\s/g, ''), 2, /^[01]{1,16}$/), 'bin');
  hex.oninput = () => show(parse(hex.value, 16, /^[0-9a-f]{1,4}$/i), 'hex');
  show(181, 'den');
}

/* ---------- Binary addition and shifts ---------- */
function add(root) {
  root.innerHTML = `<h2>8-bit binary addition</h2>
  <div class="tool-inputs">
    <label>First number<input id="a1" value="01101101" maxlength="8" inputmode="numeric" autocomplete="off"></label>
    <label>Second number<input id="a2" value="01011011" maxlength="8" inputmode="numeric" autocomplete="off"></label>
  </div>
  <div id="a-out" class="tool-out" aria-live="polite"></div>
  <h2 class="spaced">Logical shifts</h2>
  <div class="tool-inputs">
    <label>8-bit number<input id="s1" value="00110100" maxlength="8" inputmode="numeric" autocomplete="off"></label>
    <label>Direction<select id="s-dir"><option value="L">Left</option><option value="R">Right</option></select></label>
    <label>Places<input id="s-n" type="number" min="1" max="7" value="2"></label>
  </div>
  <div id="s-out" class="tool-out" aria-live="polite"></div>`;
  const $ = s => root.querySelector(s);
  const ok = v => /^[01]{1,8}$/.test(v);
  function doAdd() {
    const x = $('#a1').value.trim(), y = $('#a2').value.trim(), out = $('#a-out');
    if (!ok(x) || !ok(y)) { out.innerHTML = '<p class="feedback hint">Use up to 8 binary digits (0s and 1s).</p>'; return; }
    const a = pad(x, 8), b = pad(y, 8);
    let carry = 0, sum = '', carries = Array(9).fill('');
    for (let i = 7; i >= 0; i--) {
      const s = +a[i] + +b[i] + carry;
      sum = (s % 2) + sum; carry = s > 1 ? 1 : 0;
      if (carry) carries[i] = '1';
    }
    const total = parseInt(a, 2) + parseInt(b, 2);
    out.innerHTML = `<div class="table-wrap"><table class="bits sum"><tbody>
      <tr class="carry"><th>carry</th><td>${carry ? '1' : ''}</td>${carries.slice(0, 8).map((c, i) => `<td>${carries[i + 1] || ''}</td>`).join('')}</tr>
      <tr><th></th><td></td>${[...a].map(c => `<td>${c}</td>`).join('')}</tr>
      <tr><th>+</th><td></td>${[...b].map(c => `<td>${c}</td>`).join('')}</tr>
      <tr class="res"><th>=</th><td class="${carry ? 'over' : ''}">${carry ? '1' : ''}</td>${[...sum].map(c => `<td>${c}</td>`).join('')}</tr></tbody></table></div>
      <p>${parseInt(a, 2)} + ${parseInt(b, 2)} = ${total}. ${carry
        ? `<strong class="bad">Overflow error:</strong> the answer needs 9 bits but the register only holds 8, so the stored result <code>${sum}</code> (${parseInt(sum, 2)}) is wrong.`
        : `The result fits in 8 bits: <code>${sum}</code>.`}</p>
      <p class="fine">Rules: 0+0=0 · 0+1=1 · 1+1=0 carry 1 · 1+1+1=1 carry 1. Work right to left.</p>`;
  }
  function doShift() {
    const v = $('#s1').value.trim(), out = $('#s-out'), n = Math.max(1, Math.min(7, Number($('#s-n').value) || 1)), left = $('#s-dir').value === 'L';
    if (!ok(v)) { out.innerHTML = '<p class="feedback hint">Use up to 8 binary digits.</p>'; return; }
    const b = pad(v, 8), r = left ? (b.slice(n) + '0'.repeat(n)) : ('0'.repeat(n) + b.slice(0, 8 - n));
    const lost = left ? b.slice(0, n) : b.slice(8 - n);
    const before = parseInt(b, 2), after = parseInt(r, 2), factor = 2 ** n;
    const exact = left ? before * factor === after : Math.floor(before / factor) === after && before % factor === 0;
    out.innerHTML = `<div class="table-wrap"><table class="bits"><tbody>
      <tr><th>before</th>${[...b].map((c, i) => `<td class="${(left ? i < n : i >= 8 - n) ? 'lost' : ''}">${c}</td>`).join('')}</tr>
      <tr><th>after</th>${[...r].map((c, i) => `<td class="${(left ? i >= 8 - n : i < n) ? 'new' : ''}">${c}</td>`).join('')}</tr></tbody></table></div>
      <p>${before} → ${after}. A logical ${left ? 'left' : 'right'} shift of ${n} place${n > 1 ? 's' : ''} ${left ? 'multiplies' : 'divides'} by 2<sup>${n}</sup> = ${factor}
      ${exact ? '— and here the result is exact.' : `— but bits <code>${lost}</code> were lost off the ${left ? 'left' : 'right'}, so the result is ${left ? 'wrong (overflow)' : 'rounded down (precision lost)'}.`}</p>
      <p class="fine">Highlighted: red = bits shifted out, green = zeros shifted in.</p>`;
  }
  ['#a1', '#a2'].forEach(s => $(s).oninput = doAdd);
  ['#s1', '#s-dir', '#s-n'].forEach(s => $(s).oninput = doShift);
  doAdd(); doShift();
}

/* ---------- Two's complement ---------- */
function twos(root) {
  root.innerHTML = `<h2>8-bit two's complement</h2>
  <p class="fine">Range: −128 to +127. The most significant bit has place value −128.</p>
  <div class="tool-inputs">
    <label>Denary (−128 to 127)<input id="t-den" value="-37" inputmode="numeric" autocomplete="off"></label>
    <label>Binary (8 bits)<input id="t-bin" maxlength="8" inputmode="numeric" autocomplete="off"></label>
  </div>
  <div id="t-out" class="tool-out" aria-live="polite"></div>`;
  const den = root.querySelector('#t-den'), bin = root.querySelector('#t-bin'), out = root.querySelector('#t-out');
  function show(n, from) {
    if (n === null) { out.innerHTML = '<p class="feedback hint">Enter a whole number from −128 to 127, or exactly 8 binary digits.</p>'; return; }
    const b = pad(((n + 256) % 256).toString(2), 8);
    if (from !== 'den') den.value = n;
    if (from !== 'bin') bin.value = b;
    const places = [-128, 64, 32, 16, 8, 4, 2, 1];
    let steps;
    if (n >= 0) steps = `<li>${n} is positive, so write it in ordinary binary with a leading 0: <code>${b}</code></li>`;
    else {
      const pos = pad((-n).toString(2), 8), flipped = [...pos].map(c => c === '1' ? '0' : '1').join('');
      steps = n === -128 ? `<li>−128 is just the MSB on: <code>10000000</code></li>` :
        `<li>Write +${-n} in binary: <code>${pos}</code></li><li>Flip every bit: <code>${flipped}</code></li><li>Add 1: <code>${flipped}</code> + 1 = <code>${b}</code></li>`;
    }
    const used = places.filter((p, i) => b[i] === '1');
    out.innerHTML = `<div class="table-wrap"><table class="bits"><thead><tr>${places.map(p => `<th>${p}</th>`).join('')}</tr></thead><tbody><tr>${[...b].map(c => `<td class="${c === '1' ? 'on' : ''}">${c}</td>`).join('')}</tr></tbody></table></div>
    <h3>Working</h3><ol class="steps">${steps}<li><strong>Check:</strong> ${used.length ? used.join(' + ').replace(/\+ -/g, '− ') : '0'} = ${n}</li></ol>`;
  }
  den.oninput = () => { const v = den.value.trim().replace('−', '-'); show(/^-?\d{1,3}$/.test(v) && +v >= -128 && +v <= 127 ? +v : null, 'den'); };
  bin.oninput = () => { const v = bin.value.trim(); show(/^[01]{8}$/.test(v) ? (parseInt(v, 2) >= 128 ? parseInt(v, 2) - 256 : parseInt(v, 2)) : null, 'bin'); };
  show(-37, 'den');
}

/* ---------- File size ---------- */
function filesize(root) {
  root.innerHTML = `<h2>File size calculator</h2>
  <div class="tool-split">
    <section><h3>Image</h3><div class="tool-inputs">
      <label>Width (pixels)<input id="i-w" type="number" min="1" value="1920"></label>
      <label>Height (pixels)<input id="i-h" type="number" min="1" value="1080"></label>
      <label>Colour depth (bits)<input id="i-d" type="number" min="1" value="24"></label></div>
      <div id="i-out" class="tool-out" aria-live="polite"></div></section>
    <section><h3>Sound</h3><div class="tool-inputs">
      <label>Sample rate (Hz)<input id="s-r" type="number" min="1" value="44100"></label>
      <label>Sample resolution (bits)<input id="s-b" type="number" min="1" value="16"></label>
      <label>Length (seconds)<input id="s-t" type="number" min="1" value="10"></label>
      <label>Channels<select id="s-c"><option value="1">1 (mono)</option><option value="2">2 (stereo)</option></select></label></div>
      <div id="s-out" class="tool-out" aria-live="polite"></div></section>
  </div>
  <p class="fine">Cambridge 0478 uses binary prefixes: 1 KiB = 1024 bytes, 1 MiB = 1024 KiB, 1 GiB = 1024 MiB. Always read the question — some say "use 1000".</p>`;
  const $ = s => root.querySelector(s), num = s => Math.max(0, Number($(s).value) || 0);
  const units = bits => {
    const B = bits / 8, K = B / 1024, M = K / 1024;
    const r = v => Number.isInteger(v) ? v.toLocaleString() : v.toLocaleString(undefined, {maximumFractionDigits: 2});
    return `<ol class="steps"><li>${r(bits)} bits ÷ 8 = <strong>${r(B)} bytes</strong></li><li>÷ 1024 = <strong>${r(K)} KiB</strong></li><li>÷ 1024 = <strong>${r(M)} MiB</strong></li></ol>`;
  };
  function img() { const w = num('#i-w'), h = num('#i-h'), d = num('#i-d'), bits = w * h * d;
    $('#i-out').innerHTML = `<p><code>width × height × colour depth</code> = ${w.toLocaleString()} × ${h.toLocaleString()} × ${d} = <strong>${bits.toLocaleString()} bits</strong></p>${units(bits)}<p class="fine">${d}-bit colour gives 2<sup>${d}</sup> = ${(2 ** Math.min(d, 52)).toLocaleString()} possible colours.</p>`; }
  function snd() { const r = num('#s-r'), b = num('#s-b'), t = num('#s-t'), c = num('#s-c'), bits = r * b * t * c;
    $('#s-out').innerHTML = `<p><code>sample rate × resolution × seconds${c > 1 ? ' × channels' : ''}</code> = ${r.toLocaleString()} × ${b} × ${t}${c > 1 ? ' × ' + c : ''} = <strong>${bits.toLocaleString()} bits</strong></p>${units(bits)}`; }
  ['#i-w', '#i-h', '#i-d'].forEach(s => $(s).oninput = img);
  ['#s-r', '#s-b', '#s-t', '#s-c'].forEach(s => $(s).oninput = snd);
  img(); snd();
}

/* ---------- Logic expression → truth table ---------- */
const OPS = ['NAND', 'NOR', 'XOR', 'AND', 'OR', 'NOT'];
function tokenize(src) {
  const toks = [], re = /\s*(\(|\)|[A-Za-z]+|=)/y;
  let m, i = 0;
  while (i < src.length) {
    re.lastIndex = i; m = re.exec(src);
    if (!m) { if (/\s/.test(src[i])) { i++; continue; } throw new Error(`Unexpected "${src[i]}"`); }
    i = re.lastIndex;
    const w = m[1].toUpperCase();
    if (w === '=') toks.push({t: '='});
    else if (w === '(' || w === ')') toks.push({t: w});
    else if (OPS.includes(w)) toks.push({t: 'op', v: w});
    else if (/^[A-Z]$/.test(w)) toks.push({t: 'var', v: w});
    else throw new Error(`"${m[1]}" is not a gate or a single-letter input`);
  }
  return toks;
}
// Precedence: NOT > AND/NAND > XOR > OR/NOR. Cambridge questions bracket everything, but we stay safe.
function parseExpr(toks) {
  let p = 0;
  const peek = () => toks[p], take = () => toks[p++];
  const level = (ops, next) => () => {
    let node = next();
    while (peek()?.t === 'op' && ops.includes(peek().v)) { const op = take().v; node = {op, a: node, b: next()}; }
    return node;
  };
  const unary = () => {
    const k = peek();
    if (!k) throw new Error('Expression ends too early');
    if (k.t === 'op' && k.v === 'NOT') { take(); return {op: 'NOT', a: unary()}; }
    if (k.t === 'var') { take(); return {v: k.v}; }
    if (k.t === '(') { take(); const n = or(); if (take()?.t !== ')') throw new Error('Missing a closing bracket'); return n; }
    throw new Error(`Unexpected ${k.v || k.t}`);
  };
  const and = level(['AND', 'NAND'], unary), xor = level(['XOR'], and), or = level(['OR', 'NOR'], xor);
  const tree = or();
  if (p < toks.length) throw new Error('Check your brackets and gate names');
  return tree;
}
const evalNode = (n, env) => {
  if (n.v) return env[n.v];
  const a = evalNode(n.a, env);
  if (n.op === 'NOT') return a ? 0 : 1;
  const b = evalNode(n.b, env);
  return {AND: a & b, OR: a | b, XOR: a ^ b, NAND: (a & b) ^ 1, NOR: (a | b) ^ 1}[n.op];
};
const vars = (n, s = new Set()) => { if (n.v) s.add(n.v); else { vars(n.a, s); if (n.b) vars(n.b, s); } return s; };
const show = n => n.v || (n.op === 'NOT' ? `NOT ${n.a.v ? show(n.a) : '(' + show(n.a) + ')'}` : `(${show(n.a)} ${n.op} ${show(n.b)})`);
const subterms = (n, list = []) => { if (!n.v) { subterms(n.a, list); if (n.b) subterms(n.b, list); list.push(n); } return list; };

function logic(root) {
  const examples = ['X = (A AND B) OR (NOT C)', 'X = (A XOR B) AND C', 'X = NOT (A OR B) NAND C', 'X = (A AND NOT B) OR (B AND C)'];
  root.innerHTML = `<h2>Logic expression → truth table</h2>
  <p class="fine">Gates: AND, OR, NOT, NAND, NOR, XOR. Inputs are single letters. Use brackets the way the exam does.</p>
  <div class="tool-inputs wide"><label>Expression<input id="l-in" value="${esc(examples[0])}" autocomplete="off" spellcheck="false"></label></div>
  <div class="chips">${examples.map(x => `<button type="button" class="chip-btn" data-ex="${esc(x)}">${esc(x)}</button>`).join('')}</div>
  <label class="check"><input type="checkbox" id="l-work" checked> Show working columns</label>
  <div id="l-out" class="tool-out" aria-live="polite"></div>`;
  const input = root.querySelector('#l-in'), out = root.querySelector('#l-out'), work = root.querySelector('#l-work');
  function run() {
    try {
      let toks = tokenize(input.value), outName = 'X';
      if (toks[1]?.t === '=' && toks[0]?.t === 'var') { outName = toks[0].v; toks = toks.slice(2); }
      if (toks.some(t => t.t === '=')) throw new Error('Only one "=" is allowed');
      const tree = parseExpr(toks), names = [...vars(tree)].sort();
      if (names.length > 4) throw new Error('Use at most 4 inputs');
      const cols = work.checked ? subterms(tree).slice(0, -1) : [];
      const rows = [...Array(2 ** names.length)].map((_, r) => {
        const env = Object.fromEntries(names.map((v, i) => [v, (r >> (names.length - 1 - i)) & 1]));
        return [...names.map(v => env[v]), ...cols.map(c => evalNode(c, env)), evalNode(tree, env)];
      });
      out.innerHTML = `<p>Parsed as <code>${esc(outName)} = ${esc(show(tree).replace(/^\((.*)\)$/, '$1'))}</code> · ${rows.length} rows</p>
      <div class="table-wrap"><table class="truth"><thead><tr>${names.map(v => `<th>${v}</th>`).join('')}${cols.map(c => `<th class="work">${esc(show(c))}</th>`).join('')}<th class="outcol">${esc(outName)}</th></tr></thead>
      <tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td class="${i >= names.length && i < r.length - 1 ? 'work' : i === r.length - 1 ? 'outcol' : ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <p class="fine">Inputs count up in binary (000, 001, 010…) — the order examiners expect.</p>`;
    } catch (err) { out.innerHTML = `<p class="feedback hint">${esc(err.message)}</p>`; }
  }
  input.oninput = run; work.onchange = run;
  root.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => { input.value = b.dataset.ex; run(); });
  run();
}
