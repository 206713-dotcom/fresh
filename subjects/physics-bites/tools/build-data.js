#!/usr/bin/env node
/* Physics Bites: builds data/*.js from Twistor's own content (subjects/physics/js), so both sites say the same thing.
   Run from anywhere:  node subjects/physics-bites/tools/build-data.js
   Reads:  curriculum-x.js (order, titles, summaries), topics-*.js (titles of full topics), guide-*.js (key ideas),
           cq-*.js (two questions per topic), svideos.js (20-second clips).
   Writes: data/index.js (every topic, small), data/gcse.js and data/alevel.js (ideas and questions), data/ks3q.js (basics for the level test). */
const fs = require('fs'), path = require('path');
const TW = path.join(__dirname, '../../physics/js'), OUT = path.join(__dirname, '../data');
const read = (f) => fs.readFileSync(path.join(TW, f), 'utf8');

global.window = global;
const WL = (global.WL = { stubs: [], guide: {} });
WL.gd = (id, o) => { WL.guide[id] = o; };
for (const f of ['cq-ks3.js', 'cq-gcse.js', 'cq-alevel.js', 'guide-gcse.js', 'guide-alevel.js', 'svideos.js']) eval(read(f));

/* Order and the outline topics (title, summary) */
const cx = read('curriculum-x.js');
const ORDER = eval('(' + cx.match(/const ORDER = (\{[\s\S]*?\n  \});/)[1] + ')');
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
const FUN = new Set(['sin', 'cos', 'tan', 'ln', 'log', 'max', 'min', 'exp']);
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
    if (name === 'sqrt') { return `√<span class="sq">${group()}</span>`; }
    if (name === 'text' || name === 'mathrm' || name === 'textrm' || name === 'operatorname') { while (s[i] === ' ') i++; if (s[i] !== '{') return esc(s[i++]); let d = 0, j = ++i; for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && d-- === 0) break; } const raw = s.slice(i, j); i = j + 1; return `<span class="up">${esc(raw.replace(/\\ /g, ' '))}</span>`; }
    if (name === 'mathcal' || name === 'mathbf' || name === 'boldsymbol' || name === 'textstyle' || name === 'displaystyle') return name.startsWith('text') || name.startsWith('display') ? '' : group();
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
for (const stage of ['gcse', 'alevel']) {
  for (const id of ORDER[stage]) {
    const m = meta[id];
    if (!m) throw new Error('No title for ' + id);
    const g = WL.guide[id], qs = WL.cq[id];
    if (!g || !qs) throw new Error('Missing guide or questions for ' + id);
    const v = WL.svideos[id];
    index[stage].push({ id, s: m.strand, t: unq(m.title), d: unq(m.summary), v: v ? Math.round(v.dur) : 0, sim: SIM[id] || '' });
    content[stage][id] = {
      ideas: g.s.map(([head, paras, o = {}]) => {
        const it = { h: rich(head), p: paras.map(rich) };
        if (o.e) it.f = tex(o.e);
        if (o.x) it.x = { q: rich(o.x[0]), s: o.x[1].map(rich), a: rich(o.x[2]) };
        return it;
      }),
      qs: qs.map((q) => ({ q: q.q, o: q.o, a: q.a, w: q.w, e: q.e }))
    };
  }
}
const ks3 = [];
for (const id of ORDER.ks3) for (const q of WL.cq[id] || []) ks3.push({ id, q: q.q, o: q.o, a: q.a, w: q.w, e: q.e });

const head = '/* Physics Bites: made by tools/build-data.js from Twistor (subjects/physics/js). Do not edit by hand. */\n';
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'index.js'), head + 'window.PB_INDEX = ' + JSON.stringify(index) + ';\n');
for (const st of ['gcse', 'alevel']) fs.writeFileSync(path.join(OUT, st + '.js'), head + `(window.PB_DATA = window.PB_DATA || {})['${st}'] = ` + JSON.stringify(content[st]) + ';\n');
fs.writeFileSync(path.join(OUT, 'ks3q.js'), head + 'window.PB_KS3 = ' + JSON.stringify(ks3) + ';\n');
for (const f of fs.readdirSync(OUT)) console.log(f.padEnd(12), (fs.statSync(path.join(OUT, f)).size / 1024).toFixed(0) + ' KB');
console.log('Topics:', index.gcse.length, 'IGCSE,', index.alevel.length, 'A Level; KS3 test questions:', ks3.length);
