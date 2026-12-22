#!/usr/bin/env node
/* Physics Bites: builds data/*.js from Twistor's own content (subjects/physics/js), so both sites say the same thing.
   Run from anywhere:  node subjects/physics-bites/tools/build-data.js
   Reads:  curriculum-x.js (order, titles, summaries), topics-*.js (titles of full topics), guide-*.js (key ideas),
           cq-*.js (two questions per topic), svideos.js (20-second clips).
   Writes: data/index.js (every topic, small), data/gcse.js and data/alevel.js (ideas and questions), data/ks3q.js (basics for the level test). */
const fs = require('fs'), path = require('path');
const TW = path.join(__dirname, '../../physics/js'), OUT = process.env.PB_OUT || path.join(__dirname, '../data');   // PB_OUT: build somewhere else to test
const read = (f) => fs.readFileSync(path.join(TW, f), 'utf8');

global.window = global;
const WL = (global.WL = { stubs: [], guide: {} });
WL.gd = (id, o) => { WL.guide[id] = o; };
for (const f of ['cq-ks3.js', 'cq-gcse.js', 'cq-alevel.js', 'guide-gcse.js', 'guide-alevel.js', 'svideos.js']) eval(read(f));
/* For the long videos and Exam prep: school notes, derivations, worked examples and exam-style questions */
WL.xqBank = {}; WL.xqDef = (id, list) => { WL.xqBank[id] = list; };
for (const f of ['notes-school.js', 'derive.js', 'deep-gcse.js', 'deep-alevel.js']) eval(read(f));
for (const f of fs.readdirSync(path.join(TW, 'xq'))) if (f !== 'index.js') eval(read('xq/' + f));
/* Twistor's Cambridge edition: the sections the 0625 and 9702 syllabuses need that the older notes lacked (marked cam),
   the parts that go beyond them (marked beyond), and the IGCSE magnetism topic (0625 4.1) */
eval(read('tw-cambridge.js'));
/* Physics Bites' own additions for the syllabus statements still missing (tools/syllabus/README.md): extra sections
   at the end of a lesson, each with its own "In other words", and corrections to the text */
const SYL = {};
for (const f of fs.readdirSync(path.join(__dirname, 'syllabus')).filter((f) => f.endsWith('.js'))) {
  const m = require(path.join(__dirname, 'syllabus', f));
  for (const id in m) {   // a topic may have additions in more than one file: they are joined in file order
    const a = (SYL[id] = SYL[id] || { sec: [], fix: [], cam: {} }), b = m[id];
    a.sec = a.sec.concat(b.sec || []); a.fix = a.fix.concat(b.fix || []); Object.assign(a.cam, b.cam || {});
  }
}
const swap = (o, fx) => { if (typeof o === 'string') return fx.reduce((a, [x, y]) => a.split(x).join(y), o); if (Array.isArray(o)) return o.map((v) => swap(v, fx)); if (o && typeof o === 'object') { for (const k in o) o[k] = swap(o[k], fx); } return o; };
for (const id in SYL) {
  const fx = SYL[id].fix || []; if (!fx.length) continue;
  for (const [x] of fx) { const all = JSON.stringify([WL.notes[id], WL.guide[id], WL.deep[id], WL.derive[id]]); if (!all.includes(x) && !all.includes(JSON.stringify(x).slice(1, -1))) throw new Error(`tools/syllabus: "${x.slice(0, 60)}" is not in ${id}`); }
  for (const B of [WL.notes, WL.guide, WL.deep, WL.derive]) if (B[id]) B[id] = swap(B[id], fx);
}

/* Order and the outline topics (title, summary) */
const cx = read('curriculum-x.js');
const ORDER = eval('(' + cx.match(/const ORDER = (\{[\s\S]*?\n  \});/)[1] + ')');
if (!ORDER.gcse.includes('gcse-magnets')) ORDER.gcse.splice(ORDER.gcse.indexOf('gcse-static'), 0, 'gcse-magnets');   // 0625 4.1 comes before static
const meta = {};
for (const m of cx.matchAll(/add\('(gcse|alevel)', '([A-Z])', \[([\s\S]*?)\n  \]\);/g)) {
  for (const r of m[3].matchAll(/\['([a-z0-9-]+)', '((?:[^'\\]|\\.)*)', '((?:[^'\\]|\\.)*)'/g)) meta[r[1]] = { strand: m[2], title: r[2], summary: r[3] };
}
/* Full topics carry their own title and summary in topics-*.js */
for (const f of fs.readdirSync(TW).filter((f) => /^(topics-\d|tw-cambridge|p-[a-z0-9-]+)\.js$/.test(f))) {
  const s = read(f);
  for (const r of s.matchAll(/id: '([a-z0-9-]+)', stage: '(?:gcse|alevel)', strand: '([A-Z])', title: '((?:[^'\\]|\\.)*)',\s*summary: '((?:[^'\\]|\\.)*)'/g)) {
    if (!meta[r[1]]) meta[r[1]] = { strand: r[2], title: r[3], summary: r[4] };
  }
}
const unq = (s) => s.replace(/\\'/g, "'");

/* Which simulation goes with which topic (sims.js) */
const SIM = {
  'gcse-suvat': 'motion', 'gcse-forces': 'spring', 'gcse-moments': 'moments', 'gcse-newton': 'forces', 'gcse-energy': 'ramp',
  'gcse-work-power': 'ramp', 'gcse-particles': 'gas', 'gcse-shc': 'heating', 'gcse-waves': 'waves', 'gcse-reflection-refraction': 'refraction',
  'gcse-lenses': 'lens', 'gcse-em-spectrum': 'refraction', 'gcse-sound': 'waves', 'gcse-magnetism': 'motor', 'gcse-static': 'efield',
  'gcse-current-pd': 'circuit', 'gcse-circuits': 'circuit', 'gcse-power-cost': 'circuit', 'gcse-series-parallel': 'circuit',
  'gcse-motor': 'motor', 'gcse-induction': 'induction', 'gcse-transformer': 'induction', 'gcse-radioactivity': 'decay', 'gcse-radiation': 'decay',
  'gcse-solar-system': 'orbit', 'gcse-orbits': 'doppler', 'gcse-pressure': 'gas',
  'al-kinematics': 'motion', 'al-projectile': 'projectile', 'al-dynamics': 'forces', 'al-momentum': 'collide', 'al-equilibrium': 'moments',
  'al-energy': 'ramp', 'al-materials': 'spring', 'al-waves': 'waves', 'al-doppler': 'doppler', 'al-stationary': 'waves',
  'al-interference': 'interference', 'al-current': 'circuit', 'al-resistivity': 'circuit', 'al-dc-circuits': 'circuit',
  'al-potential-divider': 'circuit', 'al-circular': 'orbit', 'al-gravfields': 'orbit', 'al-temperature': 'heating', 'al-ideal-gas': 'gas',
  'al-thermodynamics': 'gas', 'al-shm': 'spring', 'al-damping': 'spring', 'al-efields': 'efield', 'al-capacitors': 'capacitor',
  'al-bfields': 'motor', 'al-induction': 'induction', 'al-photons': 'photo', 'al-photoelectric': 'photo', 'al-decay': 'decay'
};

/* TeX -> small HTML (sup, sub, stacked fractions, roots). Only what the guides use. */
const SYM = {
  alpha: 'α', beta: 'β', gamma: 'γ', Delta: 'Δ', delta: 'δ', varepsilon: 'ε', epsilon: 'ε', theta: 'θ', lambda: 'λ', mu: 'μ', nu: 'ν',
  pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', phi: 'φ', Phi: 'Φ', omega: 'ω', Omega: 'Ω', pm: '±', mp: '∓', times: '×', cdot: '·',
  approx: '≈', propto: '∝', perp: '⊥', parallel: '∥', circ: '°', to: '→', rightarrow: '→', Rightarrow: '⇒', Longrightarrow: '⟹',
  leftrightarrow: '↔', dots: '…', cdots: '⋯', ldots: '…', langle: '⟨', rangle: '⟩', sum: 'Σ', infty: '∞', le: '≤', ge: '≥', leq: '≤',
  geq: '≥', ne: '≠', neq: '≠', degree: '°', hbar: 'ħ', partial: '∂', int: '∫', quad: '<span class="q1"></span>', qquad: '<span class="q2"></span>'
};
const FUN = new Set(['sin', 'cos', 'tan', 'ln', 'log', 'max', 'min', 'exp', 'lg', 'arcsin', 'arccos', 'arctan']);
Object.assign(SYM, { Longleftrightarrow: '⟺', iff: '⟺', implies: '⟹', Leftarrow: '⇐', leftarrow: '←', uparrow: '↑', downarrow: '↓', mid: '|', lvert: '|', rvert: '|', vert: '|', lbrace: '{', rbrace: '}',
  equiv: '≡', lfloor: '⌊', rfloor: '⌋', lceil: '⌈', rceil: '⌉', sim: '∼', simeq: '≃', gg: '≫', ll: '≪', cdotp: '·', bullet: '•', star: '★', ast: '∗', prime: '′', angle: '∠', triangle: '△', nabla: '∇', in: '∈', notin: '∉', forall: '∀', exists: '∃',
  kappa: 'κ', eta: 'η', zeta: 'ζ', xi: 'ξ', chi: 'χ', psi: 'ψ', Psi: 'Ψ', Lambda: 'Λ', Gamma: 'Γ', Sigma: 'Σ', Theta: 'Θ', Pi: 'Π', varphi: 'φ', vartheta: 'θ', ell: 'ℓ', 'odot': '⊙', otimes: '⊗', oplus: '⊕', div: '÷', 'mathellipsis': '…', hline: '', displaystyle: '', textstyle: '', nolimits: '', limits: '' });
function tex(src) {
  let i = 0;
  const s = src;
  function group() { // read {…} or one token
    while (s[i] === ' ') i++;
    if (s[i] === '{') { i++; const out = seq('}'); i++; return out; }
    if (s[i] === '\\') return token();
    const c = s[i++] || '';
    return /[A-Za-z]/.test(c) ? `<i>${c}</i>` : esc(c);
  }
  function esc(c) { return c.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/-/g, '−'); }
  function token() {
    if (s[i] !== '\\') return null;
    i++;
    if (/[,;:! ]/.test(s[i])) { const c = s[i++]; return c === ' ' || c === ';' ? ' ' : c === '!' ? '' : '<span class="q0"></span>'; }
    if (s[i] === '\\') { i++; return '<br>'; }
    if (s[i] === '{' || s[i] === '}' || s[i] === '%' || s[i] === '_' || s[i] === '$') return s[i++];
    const name = s.slice(i).match(/^[A-Za-z]+/)[0];
    i += name.length;
    if (!['quad', 'qquad'].includes(name)) while (s[i] === ' ') i++;
    if (name === 'frac' || name === 'tfrac' || name === 'dfrac') { const a = group(), b = group(); return `<span class="fr"><span>${a}</span><span>${b}</span></span>`; }
    if (name === 'binom') { const a = group(), b = group(); return `(<span class="fr nb"><span>${a}</span><span>${b}</span></span>)`; }
    if (name === 'sqrt') { return `√<span class="sq">${group()}</span>`; }
    if (name === 'text' || name === 'mathrm' || name === 'textrm' || name === 'operatorname') { while (s[i] === ' ') i++; if (s[i] !== '{') return esc(s[i++]); let d = 0, j = ++i; for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && d-- === 0) break; } const raw = s.slice(i, j); i = j + 1; return `<span class="up">${esc(raw.replace(/\\ /g, ' '))}</span>`; }
    if (name === 'mathcal' || name === 'mathbf' || name === 'boldsymbol' || name === 'textstyle' || name === 'displaystyle') return name.startsWith('text') || name.startsWith('display') ? '' : group();
    if (name === 'underbrace' || name === 'overbrace') { const g = group(); while (s[i] === ' ') i++; if (s[i] === '_' || s[i] === '^') { i++; group(); } return g; }
    if (name === 'cancel' || name === 'mathit' || name === 'boxed' || name === 'mathsf' || name === 'emph') return group();
    if (name === 'hat') return group() + '̂';
    if (name === 'dot') return group() + '̇';
    if (name === 'ddot') return group() + '̈';
    if (name === 'bar' || name === 'overline') return `<span class="ov">${group()}</span>`;
    if (name === 'vec') return `<span class="ov">${group()}</span>`;
    if (name === 'left' || name === 'right' || name === 'big' || name === 'Big' || name === 'bigg') { if (s[i] === '.') { i++; return ''; } return token() || esc(s[i++]); }
    if (FUN.has(name)) return `<span class="up">${name}</span>`;
    if (SYM[name] != null) return SYM[name];
    throw new Error('Unknown TeX \\' + name + ' in ' + src);
  }
  function seq(end) {
    let out = '';
    while (i < s.length && s[i] !== end) {
      const c = s[i];
      if (c === '\\') { out += token(); continue; }
      if (c === '^' || c === '_') { i++; const g = group(); out += c === '^' ? `<sup>${g}</sup>` : `<sub>${g}</sub>`; continue; }
      if (c === '{') { i++; out += seq('}'); i++; continue; }
      if (/[A-Za-z]/.test(c)) { out += `<i>${c}</i>`; i++; continue; }
      if (c === '~') { out += ' '; i++; continue; }
      out += esc(c); i++;
    }
    return out;
  }
  const out = seq(undefined);
  if (/\\/.test(out)) throw new Error('Left a backslash: ' + src);
  return out;
}
/* Plain text with **bold** -> HTML */
const rich = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');

const index = { gcse: [], alevel: [] }, content = { gcse: {}, alevel: {} };
/* the sections added for the syllabus (Twistor's cam ones and tools/syllabus), also shown as key ideas in Learn */
function addedSecs(id) {
  const n = WL.notes[id] || {}, own = (SYL[id] || {}).sec || [];
  const fromTw = WL.guide[id] ? (n.sec || []).filter((x) => x.cam) : [];
  return fromTw.concat(own);
}
function addedIdeas(id) {
  return addedSecs(id).map((x) => { const it = { h: richTex(x.h), p: [].concat(x.p || [], x.list && x.list.length ? [x.list.join(' ')] : []).map(richTex) }; if (x.eq) it.f = texSafe(x.eq); return it; });
}
for (const stage of ['gcse', 'alevel']) {
  for (const id of ORDER[stage]) {
    const m = meta[id];
    if (!m) throw new Error('No title for ' + id);
    // a topic with notes but no guide of its own (gcse-magnets) takes its key ideas from the notes
    const nt = WL.notes[id];
    const g = WL.guide[id] || (nt && nt.sec ? { s: nt.sec.map((x) => [x.h, [].concat(x.p || [], x.list && x.list.length ? [x.list.join(' ')] : [])]) } : null), qs = WL.cq[id];
    if (!g || !qs) throw new Error('Missing guide or questions for ' + id);
    const v = WL.svideos[id];
    index[stage].push({ id, s: m.strand, t: unq(m.title), d: unq(m.summary), v: v ? Math.round(v.dur) : 0, sim: SIM[id] || '' });
    content[stage][id] = {
      ideas: g.s.map(([head, paras, o = {}]) => {
        const it = { h: rich(head), p: paras.map(rich) };
        if (o.e) it.f = tex(o.e);
        if (o.x) it.x = { q: rich(o.x[0]), s: o.x[1].map(rich), a: rich(o.x[2]) };
        return it;
      }).concat(addedIdeas(id)),
      qs: qs.map((q) => ({ q: q.q, o: q.o, a: q.a, w: q.w, e: q.e }))
    };
  }
}
const ks3 = [];
for (const id of ORDER.ks3) for (const q of WL.cq[id] || []) ks3.push({ id, q: q.q, o: q.o, a: q.a, w: q.w, e: q.e });

/* $…$ inside text, **bold** around it */
var texFails = 0;
function richTex(t) {
  if (t == null) return '';
  return String(t).split(/(\$[^$]+\$)/).map((part) => {
    if (/^\$[^$]+\$$/.test(part)) { try { return '<span class="m">' + tex(part.slice(1, -1)) + '</span>'; } catch (e) { texFails++; if (texFails < 15) console.warn('TeX:', e.message.slice(0, 120)); return rich(part.slice(1, -1).replace(/\\[a-zA-Z]+/g, ' ')); } }
    return rich(part);
  }).join('');
}
function texSafe(src) { try { return tex(src); } catch (e) { texFails++; if (texFails < 15) console.warn('TeX:', e.message.slice(0, 120)); return rich(src.replace(/\\[a-zA-Z]+/g, ' ')); } }
const lessons = {}, bank = { gcse: {}, alevel: {} };
for (const stage of ['gcse', 'alevel']) for (const id of ORDER[stage]) {
  const n = WL.notes[id] || {}, dv = WL.derive[id], dp = WL.deep[id] || {};
  lessons[id] = {
    big: richTex(n.big),
    sec: (n.sec || []).concat(((SYL[id] || {}).sec || []).map((x) => Object.assign({ own: true }, x))).map((s) => {
      // a section's list (rules, steps) and any text after it are part of its notes too
      const o = { h: richTex(s.h), p: [].concat(s.p || [], s.list && s.list.length ? [s.list.join(' ')] : [], s.after || []).map(richTex) };
      if (s.eq) o.eq = texSafe(s.eq);
      if (s.box) o.box = richTex(s.box);
      if (s.warn) o.warn = richTex(s.warn);
      if (s.beyond) o.beyond = s.beyond;
      // added for the syllabus: not in data/ex (its own ex and leg, if any, come with it)
      if (s.cam || s.own) { const c = s.cam ? ((SYL[id] || {}).cam || {})[s.h] || {} : s; o.add = 1; if (c.ex) o.ex = c.ex; if (c.leg) o.leg = c.leg; }
      return o;
    }),
    derive: dv ? dv.steps.map((x) => ({ say: richTex(x.say), eq: x.tex ? texSafe(x.tex) : '', why: richTex(x.why) })) : [],
    keys: (dp.keys || []).map(richTex),
    worked: (dp.worked || []).map((w) => ({ q: richTex(w.q), steps: (w.steps || []).map(richTex), ans: richTex(w.ans) })),
    mistakes: (dp.mistakes || []).map(([a, b]) => [richTex(a), richTex(b)]),
    exam: (dp.exam || []).map((e) => ({ q: richTex(e.q), m: e.marks, sol: (e.sol || []).map(richTex) }))
  };
  /* exam-style questions: mcq { t:'mc', q, o, k, w } and structured { t:'sq', q, p: [{ q, m, n?, u?, ord?, ms: [...], a?, w? }] } */
  bank[stage][id] = (WL.xqBank[id] || []).map((x) => {
    // f: the question's own graph or diagram (an SVG drawn in currentColor), shown with it
    if (x.t === 'mcq') return Object.assign({ t: 'mc', d: x.d, q: richTex(x.q), o: x.o.map(richTex), k: x.k, w: richTex(x.w) }, x.f ? { f: x.f } : {});
    return Object.assign({ t: 'sq', d: x.d, q: richTex(x.q) }, x.f ? { f: x.f } : {}, { p: (x.p || []).map((p) => {
      const o = { q: richTex(p.q), m: p.m || 1, ms: (p.ms || []).map(richTex) };
      if (p.n) { o.n = p.n; o.u = p.u || ''; if (p.ord) o.ord = 1; }
      if (p.a) o.a = richTex(p.a);
      if (p.w) o.w = richTex(p.w);
      return o;
    }) });
  });
}

const head = '/* Physics Bites: made by tools/build-data.js from Twistor (subjects/physics/js). Do not edit by hand. */\n';
fs.mkdirSync(OUT, { recursive: true });
// slips in the source text, put right here (Twistor itself is left as it is)
const FIXES = [[/× 10\^([−-]?\d+)/g, '× 10<sup>$1</sup>'],   // powers of ten written plainly (c = 3.0 × 10^8 m/s)
  [/mains electricity in the UK reverses 50 times a second \(50 Hz\)/g, 'mains electricity in the UK goes through 50 cycles a second (50 Hz), so it reverses direction 100 times a second'],
  [/mains electricity in the UK reverses 50 times a second, a frequency of 50 Hz/g, 'mains electricity in the UK goes through 50 cycles a second, a frequency of 50 Hz, so it reverses direction 100 times a second']];
{ const write = fs.writeFileSync; fs.writeFileSync = (f, d, ...r) => write(f, typeof d === 'string' ? FIXES.reduce((a, [x, y]) => a.replace(x, y), d) : d, ...r); }
fs.writeFileSync(path.join(OUT, 'index.js'), head + 'window.PB_INDEX = ' + JSON.stringify(index) + ';\n');
for (const st of ['gcse', 'alevel']) fs.writeFileSync(path.join(OUT, st + '.js'), head + `(window.PB_DATA = window.PB_DATA || {})['${st}'] = ` + JSON.stringify(content[st]) + ';\n');
// questions are drawn one at a time, so none may lean on the one before it
ks3.forEach((x) => { x.q = x.q.replace(/^When that second identical bulb is added in parallel,/, 'A cell lights one bulb. When a second identical bulb is added in parallel to it,'); });
fs.writeFileSync(path.join(OUT, 'ks3q.js'), head + 'window.PB_KS3 = ' + JSON.stringify(ks3) + ';\n');
fs.mkdirSync(path.join(OUT, 'l'), { recursive: true });
for (const id in lessons) fs.writeFileSync(path.join(OUT, 'l', id + '.js'), head + `(window.PB_L = window.PB_L || {})['${id}'] = ` + JSON.stringify(lessons[id]) + ';\n');
for (const st of ['gcse', 'alevel']) fs.writeFileSync(path.join(OUT, 'bank-' + st + '.js'), head + `(window.PB_BANK = window.PB_BANK || {})['${st}'] = ` + JSON.stringify(bank[st]) + ';\n');
console.log('TeX fallbacks:', texFails, '; lesson files:', Object.keys(lessons).length);
for (const f of fs.readdirSync(OUT)) console.log(f.padEnd(12), (fs.statSync(path.join(OUT, f)).size / 1024).toFixed(0) + ' KB');
console.log('Topics:', index.gcse.length, 'IGCSE,', index.alevel.length, 'A Level; KS3 test questions:', ks3.length);
