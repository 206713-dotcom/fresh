// Coordinated Science calculators: a Punnett square, a moles and Mr calculator, and a physics equation solver.
// Each shows the working, not just the answer. Handlers live on the tool's own box, so they never clash with app.js.
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const SUP = {'-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹'};
const fmt = n => {
  if (!isFinite(n)) return '—';
  if (Math.abs(n) >= 1e5 || (Math.abs(n) < 1e-3 && n !== 0)) { const [m, e] = n.toExponential(3).split('e'); return `${+m} × 10${[...String(+e)].map(c => SUP[c]).join('')}`; }
  return String(+n.toPrecision(4));
};

import {SIMS, mountSim} from './sims.js?v=2';
export const CALCS = [
  {id: 'punnett', strand: 'bio', icon: '🧬', name: 'Punnett square', blurb: 'Cross two parents and see every genotype, the phenotype ratio and the probability.', topic: 'B16'},
  {id: 'moles', strand: 'chem', icon: '⚖️', name: 'Moles and Mr', blurb: 'Work out Mr from a formula, then convert between mass and moles.', topic: 'C3'},
  {id: 'equations', strand: 'phys', icon: '📐', name: 'Physics equations', blurb: 'Pick an equation from the syllabus, enter two values and get the third with working.', topic: 'P1'},
];
export {SIMS};
export const TOOLS = [...SIMS.map(x => ({...x, sim: true})), ...CALCS];
// which lessons offer which tool ("Try it yourself" in the lesson)
export const TRY = {'C1.1': ['states'], 'B5.1': ['enzyme'], 'B3.2': ['osmosis'], 'B6.1': ['photo'], 'B11.1': ['breathing'], 'C4.1': ['electrolysis'], 'C7.3': ['titration'], 'C12.2': ['titration'], 'P3.2': ['refraction'], 'C6.2': ['rates'], 'P4.3': ['circuit'], 'P5.2': ['halflife'], 'B16.3': ['punnett'], 'C3.2': ['moles'], 'C3.3': ['moles'], 'P1.2': ['motion', 'equations'], 'P1.3': ['equations'], 'P1.4': ['density', 'equations'], 'P1.5': ['equations'], 'P1.6': ['equations'], 'P1.7': ['equations'], 'P3.1': ['waves', 'equations'], 'P4.2': ['equations']};

/* ---------------- Punnett square ---------------- */
const pun = {a: 'Bb', b: 'Bb', dom: 'brown fur', rec: 'white fur'};
function punnett() {
  const g1 = [...pun.a], g2 = [...pun.b];
  const cells = g2.map(y => g1.map(x => [x, y].sort((p, q) => (p === p.toUpperCase() ? 0 : 1) - (q === q.toUpperCase() ? 0 : 1)).join('')));
  const flat = cells.flat(), count = k => flat.filter(c => c === k).length;
  const BB = count('BB'), Bb = count('Bb'), bb = count('bb');
  const sel = (k, v) => `<select data-pg="${k}" aria-label="Parent ${k === 'a' ? 1 : 2} genotype">${['BB', 'Bb', 'bb'].map(o => `<option ${o === v ? 'selected' : ''}>${o}</option>`).join('')}</select>`;
  return `<div class="tool-inputs"><label>Parent 1 ${sel('a', pun.a)}</label><span class="x">×</span><label>Parent 2 ${sel('b', pun.b)}</label>
    <label>B (dominant) gives <input data-pt="dom" value="${esc(pun.dom)}" maxlength="24"></label><label>b (recessive) gives <input data-pt="rec" value="${esc(pun.rec)}" maxlength="24"></label></div>
    <div class="pun">
      <div class="pun-grid"><span></span>${g1.map(x => `<span class="gam">${x}</span>`).join('')}${cells.map((row, j) => `<span class="gam">${g2[j]}</span>${row.map(c => `<span class="off ${c === 'bb' ? 'rec' : 'dom'}">${c}</span>`).join('')}`).join('')}</div>
      <div class="pun-out">
        <p><strong>Genotypes:</strong> ${[['BB', BB], ['Bb', Bb], ['bb', bb]].filter(([, n]) => n).map(([k, n]) => `${n} ${k}`).join(', ')} (out of 4)</p>
        <p><strong>Phenotypes:</strong> ${BB + Bb} ${esc(pun.dom)} : ${bb} ${esc(pun.rec)}</p>
        <p><strong>Probability of ${esc(pun.rec)}:</strong> ${bb}/4 = ${bb * 25}%</p>
        <p class="fine">${pun.a === 'Bb' && pun.b === 'Bb' ? 'Two heterozygous parents give the classic 3 : 1 ratio. Two parents who both show the dominant phenotype can still have a recessive child.' : pun.a === 'bb' || pun.b === 'bb' ? 'Crossing with a homozygous recessive parent is a test cross: any recessive offspring show the other parent is heterozygous.' : 'Each parent passes on one allele in each gamete; every box is one equally likely fertilisation.'}</p>
      </div>
    </div>`;
}

/* ---------------- moles and Mr ---------------- */
const AR = {H: 1, He: 4, Li: 7, C: 12, N: 14, O: 16, F: 19, Ne: 20, Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, Ar: 40, K: 39, Ca: 40, Cr: 52, Mn: 55, Fe: 56, Cu: 64, Zn: 65, Br: 80, Ag: 108, I: 127, Ba: 137, Pb: 207};
export function mr(formula) {
  const s = formula.replace(/\s+/g, '');
  let i = 0;
  const parts = [];
  function group() {
    const out = {};
    while (i < s.length && s[i] !== ')') {
      let part;
      if (s[i] === '(') { i++; part = group(); if (s[i] !== ')') throw new Error('A bracket is not closed.'); i++; }
      else { const m = s.slice(i).match(/^[A-Z][a-z]?/); if (!m) throw new Error(`Unexpected "${s[i]}". Start each element with a capital letter.`); if (!(m[0] in AR)) throw new Error(`No Ar for ${m[0]} in this calculator.`); i += m[0].length; part = {[m[0]]: 1}; }
      const n = s.slice(i).match(/^\d+/); const k = n ? Number(n[0]) : 1; if (n) i += n[0].length;
      for (const [el, c] of Object.entries(part)) out[el] = (out[el] || 0) + c * k;
    }
    return out;
  }
  const atoms = group();
  if (i < s.length) throw new Error('There is an extra closing bracket.');
  for (const [el, c] of Object.entries(atoms)) parts.push([el, c, AR[el]]);
  if (!parts.length) throw new Error('Type a formula, for example CaCO3.');
  return {parts, total: parts.reduce((n, [, c, a]) => n + c * a, 0)};
}
const mol = {formula: 'CaCO3', mass: '25', moles: ''};
function moles() {
  let r = null, err = '';
  try { r = mr(mol.formula); } catch (e) { err = e.message; }
  const m = parseFloat(mol.mass), n = parseFloat(mol.moles);
  let calc = '';
  if (r && mol.mass !== '' && isFinite(m)) calc = `<p><strong>Moles</strong> = mass ÷ Mr = ${fmt(m)} ÷ ${fmt(r.total)} = <strong>${fmt(m / r.total)} mol</strong></p><p class="fine">Number of particles = moles × 6.02 × 10²³ = ${fmt(m / r.total * 6.02e23)}</p>`;
  else if (r && mol.moles !== '' && isFinite(n)) calc = `<p><strong>Mass</strong> = moles × Mr = ${fmt(n)} × ${fmt(r.total)} = <strong>${fmt(n * r.total)} g</strong></p>`;
  return `<div class="tool-inputs"><label>Formula <input data-mo="formula" value="${esc(mol.formula)}" maxlength="30" spellcheck="false" autocomplete="off"></label>
    <label>Mass (g) <input data-mo="mass" inputmode="decimal" value="${esc(mol.mass)}" placeholder="e.g. 25"></label><span class="x">or</span><label>Moles (mol) <input data-mo="moles" inputmode="decimal" value="${esc(mol.moles)}" placeholder="e.g. 0.5"></label></div>
    ${err ? `<p class="sim-status bad">${esc(err)}</p>` : `<div class="mr-work"><p><strong>Mr of ${esc(mol.formula)}</strong> = ${r.parts.map(([el, c, a]) => `${c > 1 ? c + ' × ' : ''}${a} <small>(${el})</small>`).join(' + ')} = <strong>${fmt(r.total)}</strong></p>${calc || '<p class="fine">Enter a mass or a number of moles to convert.</p>'}</div>`}
    <p class="fine">Ar values used: ${Object.entries(AR).map(([k, v]) => `${k} ${v}`).join(', ')}. Brackets work, for example Ca(OH)2.</p>`;
}

/* ---------------- physics equations: every one is A = B × C ---------------- */
const EQ = [
  {id: 'speed', name: 'Speed', sub: 'P1.2', v: [['s', 'distance', 'm'], ['v', 'speed', 'm/s'], ['t', 'time', 's']]},
  {id: 'accel', name: 'Acceleration', sub: 'P1.2', v: [['Δv', 'change in velocity', 'm/s'], ['a', 'acceleration', 'm/s²'], ['Δt', 'time taken', 's']]},
  {id: 'weight', name: 'Weight', sub: 'P1.3', v: [['W', 'weight', 'N'], ['m', 'mass', 'kg'], ['g', 'gravitational field strength', 'N/kg']], preset: {g: '9.8'}},
  {id: 'density', name: 'Density', sub: 'P1.4', v: [['m', 'mass', 'g'], ['ρ', 'density', 'g/cm³'], ['V', 'volume', 'cm³']]},
  {id: 'fma', name: 'Force (F = ma)', sub: 'P1.5', sup: true, v: [['F', 'resultant force', 'N'], ['m', 'mass', 'kg'], ['a', 'acceleration', 'm/s²']]},
  {id: 'moment', name: 'Moment', sub: 'P1.5', sup: true, v: [['M', 'moment', 'N m'], ['F', 'force', 'N'], ['d', 'perpendicular distance', 'm']]},
  {id: 'spring', name: 'Spring constant', sub: 'P1.5', sup: true, v: [['F', 'force', 'N'], ['k', 'spring constant', 'N/m'], ['x', 'extension', 'm']]},
  {id: 'work', name: 'Work done', sub: 'P1.6', sup: true, v: [['W', 'work done', 'J'], ['F', 'force', 'N'], ['d', 'distance moved', 'm']]},
  {id: 'power', name: 'Power', sub: 'P1.6', sup: true, v: [['E', 'energy transferred', 'J'], ['P', 'power', 'W'], ['t', 'time', 's']]},
  {id: 'pressure', name: 'Pressure', sub: 'P1.7', sup: true, v: [['F', 'force', 'N'], ['p', 'pressure', 'Pa'], ['A', 'area', 'm²']]},
  {id: 'wave', name: 'Wave speed', sub: 'P3.1', v: [['v', 'wave speed', 'm/s'], ['f', 'frequency', 'Hz'], ['λ', 'wavelength', 'm']]},
  {id: 'ohm', name: 'Resistance (V = IR)', sub: 'P4.2', v: [['V', 'potential difference', 'V'], ['I', 'current', 'A'], ['R', 'resistance', 'Ω']]},
  {id: 'elpower', name: 'Electrical power', sub: 'P4.2', sup: true, v: [['P', 'power', 'W'], ['I', 'current', 'A'], ['V', 'potential difference', 'V']]},
  {id: 'charge', name: 'Charge', sub: 'P4.2', sup: true, v: [['Q', 'charge', 'C'], ['I', 'current', 'A'], ['t', 'time', 's']]},
];
const eqs = {id: 'speed', unk: 0, vals: {}};
export function presetEquation(sub) { const e = EQ.find(x => x.sub === sub); if (e) { eqs.id = e.id; eqs.unk = 0; eqs.vals = {...(e.preset || {})}; } }
function equations() {
  const e = EQ.find(x => x.id === eqs.id), [A, B, C] = e.v;
  const form = k => k === 0 ? `${A[0]} = ${B[0]} × ${C[0]}` : k === 1 ? `${B[0]} = ${A[0]} ÷ ${C[0]}` : `${C[0]} = ${A[0]} ÷ ${B[0]}`;
  const known = e.v.map((x, i) => i === eqs.unk ? null : parseFloat(eqs.vals[x[0]]));
  let res = null;
  if (known.every((x, i) => i === eqs.unk || isFinite(x))) {
    res = eqs.unk === 0 ? known[1] * known[2] : eqs.unk === 1 ? known[0] / known[2] : known[0] / known[1];
  }
  const U = e.v[eqs.unk];
  const sub = eqs.unk === 0 ? `${fmt(known[1])} × ${fmt(known[2])}` : eqs.unk === 1 ? `${fmt(known[0])} ÷ ${fmt(known[2])}` : `${fmt(known[0])} ÷ ${fmt(known[1])}`;
  return `<div class="eq-pick" role="group" aria-label="Equation">${EQ.map(x => `<button type="button" class="chip-btn ${x.id === e.id ? 'on' : ''}" data-eq="${x.id}">${esc(x.name)}${x.sup ? ' <small>S</small>' : ''}</button>`).join('')}</div>
    <p class="eq-main">${esc(form(0))} <small>(${e.v.map(x => `${x[0]} ${x[1]} in ${x[2]}`).join(' · ')}) · syllabus ${e.sub}${e.sup ? ', Supplement' : ''}</small></p>
    <div class="tool-inputs"><span>Find</span>${e.v.map((x, i) => `<button type="button" class="chip-btn ${i === eqs.unk ? 'on' : ''}" data-unk="${i}">${esc(x[0])} (${esc(x[1])})</button>`).join('')}</div>
    <div class="tool-inputs">${e.v.map((x, i) => i === eqs.unk ? '' : `<label>${esc(x[1])}, ${esc(x[0])} (${esc(x[2])}) <input data-ev="${esc(x[0])}" inputmode="decimal" value="${esc(eqs.vals[x[0]] ?? '')}"></label>`).join('')}</div>
    ${res === null ? '<p class="fine">Enter the two known values.</p>' : `<div class="mr-work"><p>Rearrange: <strong>${esc(form(eqs.unk))}</strong></p><p>Substitute: ${esc(U[0])} = ${sub}</p><p class="eq-ans">${esc(U[0])} = <strong>${fmt(res)} ${esc(U[2])}</strong></p></div>`}
    <p class="fine">Check your units first: convert km to m, g to kg, minutes to seconds and cm² to m² where the equation needs SI units.</p>`;
}

/* ---------------- mount ---------------- */
const VIEW = {punnett, moles, equations};
export function mountTool(id, root) {
  const box = root.querySelector('#tool-root');
  if (box && SIMS.some(x => x.id === id)) { mountSim(id, box); return; }
  if (!box || !VIEW[id]) return;
  const paint = (keep) => {
    const f = keep && document.activeElement && box.contains(document.activeElement) ? document.activeElement : null;
    const sel = f && (f.dataset.mo || f.dataset.ev || f.dataset.pt), key = f && (f.dataset.mo ? 'mo' : f.dataset.ev ? 'ev' : f.dataset.pt ? 'pt' : ''), pos = f && f.selectionStart;
    box.innerHTML = VIEW[id]();
    if (sel) { const n = box.querySelector(`[data-${key}="${CSS.escape(sel)}"]`); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch { /* number-like inputs */ } } }
  };
  box.onclick = e => {
    const b = e.target.closest('[data-eq],[data-unk]'); if (!b) return;
    if (b.dataset.eq) { eqs.id = b.dataset.eq; eqs.unk = 0; eqs.vals = {...(EQ.find(x => x.id === eqs.id).preset || {})}; }
    else eqs.unk = Number(b.dataset.unk);
    paint();
  };
  box.onchange = e => { const s = e.target.closest('[data-pg]'); if (s) { pun[s.dataset.pg] = s.value; paint(); } };
  box.oninput = e => {
    const t = e.target;
    if (t.dataset.mo) { mol[t.dataset.mo] = t.value; if (t.dataset.mo === 'mass' && t.value) mol.moles = ''; if (t.dataset.mo === 'moles' && t.value) mol.mass = ''; paint(true); }
    else if (t.dataset.ev) { eqs.vals[t.dataset.ev] = t.value; paint(true); }
    else if (t.dataset.pt) { pun[t.dataset.pt] = t.value || (t.dataset.pt === 'dom' ? 'dominant' : 'recessive'); paint(true); }
  };
  paint();
}
