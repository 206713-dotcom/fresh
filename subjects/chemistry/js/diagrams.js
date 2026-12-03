/* Quilio diagram questions: drag-and-drop versions of the diagram questions on Cambridge IGCSE papers.
   Kinds: shells (electrons into shells), dotcross (electron pairs into a covalent molecule), label (labels onto a diagram),
   sort (items into groups), order (items into the right order).
   Each question: { t: kind, q: question, k: marks, y: explanation, ...kind data }. Questions live in window.QDiagrams by lecture id.
   Works by mouse, touch and keyboard-free tapping: drag a token onto a place, or tap a token then tap a place. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const il = s => (window.GC && GC.inline ? GC.inline(s) : esc(s));
  const shuffle = (a, seed) => { a = a.slice(); let x = seed || 7; for (let i = a.length - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; const j = Math.floor(x / 233280 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const hashOf = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 100000; return h || 7; };

  /* ---------------- small pictures ---------------- */
  const COL = ['#1673dc', '#e8590c', '#16935a', '#7c3aed'];
  // particle box: kind = solid | liquid | gas | el1 | el2 | cmp | mix | mixc
  function pic(kind) {
    const W = 84, c = [], dot = (x, y, f, r) => c.push(`<circle cx="${x}" cy="${y}" r="${r || 6}" fill="${f}" stroke="#0a2440" stroke-width="1"/>`);
    const pair = (x, y, a, b, rot) => { const dx = Math.cos(rot) * 5.5, dy = Math.sin(rot) * 5.5; dot(x - dx, y - dy, a); dot(x + dx, y + dy, b); };
    if (kind === 'solid') { for (let r = 0; r < 5; r++) for (let q = 0; q < 6; q++) dot(14 + q * 11.5, 22 + r * 11.5, COL[0], 5.4); }
    else if (kind === 'liquid') { [[16, 70], [28, 72], [40, 70], [52, 72], [64, 70], [22, 60], [34, 60], [46, 61], [58, 60], [70, 62], [28, 50], [41, 50], [55, 49], [67, 51]].forEach(([x, y]) => dot(x, y, COL[0], 5.4)); }
    else if (kind === 'gas') { [[18, 20], [60, 16], [40, 42], [70, 50], [20, 62], [52, 72]].forEach(([x, y]) => dot(x, y, COL[0], 5.4)); }
    else if (kind === 'el1') { [[20, 22], [52, 18], [66, 44], [34, 46], [18, 70], [56, 70]].forEach(([x, y]) => dot(x, y, COL[0])); }
    else if (kind === 'el2') { [[22, 22, .3], [58, 20, 1.2], [40, 46, 2], [70, 52, .7], [22, 66, 1.6], [56, 72, 0]].forEach(([x, y, r]) => pair(x, y, COL[1], COL[1], r)); }
    else if (kind === 'cmp') { [[22, 22, .3], [58, 20, 1.2], [40, 46, 2], [70, 52, .7], [22, 66, 1.6], [56, 72, 0]].forEach(([x, y, r]) => pair(x, y, COL[0], COL[2], r)); }
    else if (kind === 'mix') { [[22, 22], [58, 20], [40, 46]].forEach(([x, y]) => dot(x, y, COL[0])); [[70, 52, .7], [22, 66, 1.6], [56, 72, 0]].forEach(([x, y, r]) => pair(x, y, COL[1], COL[1], r)); }
    else if (kind === 'mixc') { [[22, 22, .3], [58, 20, 1.2]].forEach(([x, y, r]) => pair(x, y, COL[0], COL[2], r)); [[40, 46, 2], [70, 52, .7], [22, 66, 1.6], [56, 72, 0]].forEach(([x, y, r]) => pair(x, y, COL[1], COL[1], r)); }
    return `<svg class="dg-pic" viewBox="0 0 ${W} ${W}" width="${W}" height="${W}" aria-hidden="true"><rect x="2" y="2" width="${W - 4}" height="${W - 4}" rx="4" fill="#fff" stroke="#0a2440" stroke-width="1.5"/>${c.join('')}</svg>`;
  }

  // apparatus and graphs for label questions; spots are given in % of the picture
  const S = 'stroke="#0a2440" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  const LIQ = 'fill="#bfe0ff" stroke="none"';
  const PICS = {
    distil: `<svg viewBox="0 0 400 270"><circle cx="70" cy="195" r="42" ${S}/><path ${S} d="M64 154 V95 M76 154 V95"/><path ${LIQ} d="M31 205 a40 40 0 0 0 78 0 z"/><path ${S} d="M60 95 h20 M70 95 V80"/><path ${S} d="M64 80 h12 v-20 h-12 z"/><path ${S} d="M76 70 L300 150 M84 60 L308 140"/><path ${S} d="M120 72 L276 128 L266 156 L110 100 z"/><path ${S} d="M150 112 l-6 24 M240 140 l6 -24"/><path ${S} d="M300 150 L320 170 M320 170 v30 M300 200 h45 v40 h-45 z"/><path ${LIQ} d="M302 222 h41 v16 h-41 z"/><path d="M62 262 q8 -18 16 0" fill="#ff922b"/></svg>`,
    fracdist: `<svg viewBox="0 0 400 300"><circle cx="80" cy="228" r="40" ${S}/><path ${LIQ} d="M42 238 a38 38 0 0 0 76 0 z"/><path ${S} d="M66 70 V188 M94 70 V188"/><path stroke="#0a2440" stroke-width="1.4" d="M68 90 h24 M68 110 h24 M68 130 h24 M68 150 h24 M68 170 h24"/><path ${S} d="M74 70 h12 v-22 h-12 z M80 48 V36"/><path ${S} d="M94 80 L300 150 M94 96 L296 162"/><path ${S} d="M140 84 L280 132 L272 158 L132 110 z"/><path ${S} d="M300 156 L318 176 v22 M300 200 h40 v40 h-40 z"/><path ${LIQ} d="M302 222 h36 v16 h-36 z"/><path d="M70 294 q10 -18 20 0" fill="#ff922b"/></svg>`,
    elec: `<svg viewBox="0 0 400 260"><path ${S} d="M90 90 v150 h220 v-150"/><path ${LIQ} d="M92 130 h216 v108 h-216 z"/><rect x="130" y="70" width="18" height="120" fill="#555" stroke="#0a2440" stroke-width="2"/><rect x="252" y="70" width="18" height="120" fill="#555" stroke="#0a2440" stroke-width="2"/><path ${S} d="M139 70 V30 h52 M209 30 h52 V70"/><path ${S} d="M191 18 v24 M201 24 v12 M209 18 v24"/><text x="186" y="14" font-size="14" fill="#0a2440">+  −</text></svg>`,
    profileExo: `<svg viewBox="0 0 400 260"><path ${S} d="M40 20 V230 H380"/><path stroke="#1673dc" stroke-width="3" fill="none" d="M60 110 H120 C170 110 170 40 210 40 C250 40 250 170 300 170 H370"/><path stroke="#0a2440" stroke-width="1.5" stroke-dasharray="5 4" d="M60 110 H330"/><path stroke="#e8590c" stroke-width="2" d="M330 112 V166 M324 158 l6 8 l6 -8"/><path stroke="#16935a" stroke-width="2" d="M150 108 V44 M144 52 l6 -8 l6 8"/><text x="12" y="140" font-size="13" fill="#0a2440" transform="rotate(-90 20 130)">energy</text></svg>`,
    profileEndo: `<svg viewBox="0 0 400 260"><path ${S} d="M40 20 V230 H380"/><path stroke="#1673dc" stroke-width="3" fill="none" d="M60 180 H120 C170 180 170 50 210 50 C250 50 250 110 300 110 H370"/><path stroke="#0a2440" stroke-width="1.5" stroke-dasharray="5 4" d="M60 180 H340"/><path stroke="#e8590c" stroke-width="2" d="M340 178 V116 M334 124 l6 -8 l6 8"/><path stroke="#16935a" stroke-width="2" d="M150 178 V56 M144 64 l6 -8 l6 8"/></svg>`,
    chrom: `<svg viewBox="0 0 400 280"><path ${S} d="M120 30 V260 H280 V30"/><path ${LIQ} d="M122 230 h156 v28 h-156 z"/><rect x="150" y="40" width="100" height="210" fill="#fff" stroke="#0a2440" stroke-width="2"/><path stroke="#0a2440" stroke-width="1.5" stroke-dasharray="6 4" d="M150 215 H250"/><path stroke="#1673dc" stroke-width="1.5" d="M150 70 H250"/><circle cx="175" cy="215" r="5" fill="#7c3aed"/><circle cx="225" cy="215" r="5" fill="#e8590c"/><circle cx="175" cy="150" r="6" fill="#7c3aed"/><circle cx="225" cy="120" r="6" fill="#e8590c"/><circle cx="225" cy="180" r="5" fill="#16935a"/></svg>`,
    titration: `<svg viewBox="0 0 400 300"><path ${S} d="M190 20 V200 M210 20 V200 M190 200 L198 222 h4 L210 200"/><path ${LIQ} d="M192 50 h16 v150 h-16 z"/><path stroke="#0a2440" stroke-width="1" d="M192 60 h8 M192 80 h8 M192 100 h8 M192 120 h8 M192 140 h8 M192 160 h8 M192 180 h8"/><path ${S} d="M182 205 h36 M210 205 v-6"/><path ${S} d="M60 40 V280 M40 280 h80 M60 60 h130 M60 160 h130"/><path ${S} d="M170 240 L150 280 h100 L230 240 v-16 h-60 z"/><path fill="#ffc9e6" d="M156 270 L166 252 h68 L244 270 z"/></svg>`,
    furnace: `<svg viewBox="0 0 400 320"><path ${S} d="M150 30 L130 250 L150 300 H250 L270 250 L250 30 Z"/><path fill="#8d6e63" d="M152 40 L248 40 L262 200 L138 200 Z" opacity=".5"/><path fill="#ff6b00" d="M134 250 L266 250 L252 292 H148 Z"/><path fill="#ffd43b" d="M136 230 L264 230 L266 250 L134 250 Z"/><path ${S} d="M200 4 V28 M190 20 l10 8 l10 -8"/><path ${S} d="M84 225 H134 M316 225 H266 M124 219 l10 6 l-10 6 M276 219 l-10 6 l10 6"/><path ${S} d="M150 285 H100 M265 240 H300"/></svg>`,
    atom: `<svg viewBox="0 0 300 300"><circle cx="150" cy="150" r="110" ${S}/><circle cx="150" cy="150" r="70" ${S}/><circle cx="150" cy="150" r="26" fill="#fde2c4" stroke="#0a2440" stroke-width="2"/><circle cx="150" cy="134" r="7.5" fill="#bbb"/><circle cx="160" cy="143" r="7.5" fill="#bbb"/><circle cx="161" cy="161" r="7.5" fill="#bbb"/><circle cx="141" cy="141" r="7.5" fill="#e8590c"/><circle cx="150" cy="152" r="7.5" fill="#e8590c"/><circle cx="139" cy="161" r="7.5" fill="#e8590c"/><g fill="#1673dc"><circle cx="150" cy="80" r="6"/><circle cx="150" cy="220" r="6"/><circle cx="40" cy="150" r="6"/></g></svg>`,
    metal: `<svg viewBox="0 0 400 220"><rect x="20" y="20" width="360" height="180" rx="10" fill="#eef4ff" stroke="#0a2440" stroke-width="2"/><g fill="#ffd8a8" stroke="#0a2440" stroke-width="1.5">${[0, 1, 2].map(r => [0, 1, 2, 3, 4, 5].map(q => `<circle cx="${60 + q * 56}" cy="${60 + r * 50}" r="18"/>`).join('')).join('')}</g><g font-size="13" text-anchor="middle" fill="#0a2440">${[0, 1, 2].map(r => [0, 1, 2, 3, 4, 5].map(q => `<text x="${60 + q * 56}" y="${65 + r * 50}">+</text>`).join('')).join('')}</g><g fill="#1673dc">${[[88, 84], [144, 36], [200, 134], [256, 84], [312, 136], [116, 184], [228, 36], [284, 184], [32, 110], [368, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g></svg>`,
    syringe: `<svg viewBox="0 0 400 220"><path ${LIQ} d="M57 160 H123 L134 194 H46 Z"/><path ${S} d="M70 92 V120 L44 196 H136 L110 120 V92"/><path ${S} d="M64 92 h52 M90 92 V60 H200"/><path ${S} d="M200 45 H340 V75 H200 Z M340 60 H370 M370 50 V70"/><path stroke="#0a2440" stroke-width="1" d="M220 45 v8 M240 45 v8 M260 45 v8 M280 45 v8 M300 45 v8 M320 45 v8"/><path ${S} d="M230 48 V72"/><path fill="#868e96" d="M74 184 h12 v8 h-12 z M90 182 h10 v10 h-10 z M104 185 h11 v7 h-11 z"/></svg>`,
    filter: `<svg viewBox="0 0 300 300"><path ${S} d="M90 60 L210 60 L160 140 V180 H140 V140 Z"/><path stroke="#adb5bd" stroke-width="2" fill="#f8f9fa" d="M100 66 L200 66 L150 140 Z"/><path fill="#c49a6c" d="M128 118 L172 118 L150 140 Z"/><path ${S} d="M110 200 V280 H190 V200"/><path ${LIQ} d="M112 246 h76 v32 h-76 z"/><path stroke="#1673dc" stroke-width="2" d="M150 180 V240"/></svg>`,
    heatcurve: `<svg viewBox="0 0 400 260"><path ${S} d="M40 20 V230 H380"/><path stroke="#1673dc" stroke-width="3" fill="none" d="M50 210 L110 150 H190 L240 90 H320 L370 40"/><text x="200" y="252" font-size="13" fill="#0a2440">time</text><text x="6" y="130" font-size="13" fill="#0a2440">temp</text></svg>`,
    fuelcell: `<svg viewBox="0 0 400 240"><rect x="120" y="40" width="160" height="160" fill="#eef4ff" stroke="#0a2440" stroke-width="2"/><rect x="140" y="40" width="16" height="160" fill="#555"/><rect x="244" y="40" width="16" height="160" fill="#555"/><rect x="160" y="40" width="80" height="160" fill="#e3f6ec"/><path ${S} d="M60 80 H140 M60 160 H140 M260 80 H340 M260 160 H340 M128 74 l12 6 l-12 6 M272 74 l-12 6 l12 6"/><path ${S} d="M148 40 V16 H252 V40"/><circle cx="200" cy="16" r="10" fill="#fff" stroke="#0a2440" stroke-width="2"/></svg>`,
    rust: `<svg viewBox="0 0 420 240">${[0, 1, 2].map(i => `<g transform="translate(${30 + i * 130},0)"><path ${S} d="M30 40 V200 a20 20 0 0 0 40 0 V40"/><path stroke="#868e96" stroke-width="5" d="M50 60 V190"/>${i === 0 ? `<path ${LIQ} d="M32 130 h36 v70 a18 18 0 0 1 -36 0 z"/>` : i === 1 ? `<path ${LIQ} d="M32 110 h36 v90 a18 18 0 0 1 -36 0 z"/><path fill="#ffe066" d="M32 104 h36 v8 h-36 z"/>` : `<path fill="#fff" stroke="#adb5bd" d="M32 170 h36 v30 a18 18 0 0 1 -36 0 z"/><path fill="#dee2e6" d="M36 176 h28 v20 h-28 z"/>`}<path ${S} d="M26 40 h48"/>${i === 2 ? `<path fill="#c9a37a" stroke="#0a2440" stroke-width="1.5" d="M32 24 h36 v16 h-36 z"/>` : ''}</g>`).join('')}</svg>`,
    alu: `<svg viewBox="0 0 400 260"><path ${S} d="M60 70 V220 H340 V70"/><path fill="#ffe8cc" d="M62 100 H338 V218 H62 Z"/><path fill="#adb5bd" d="M62 198 H338 V218 H62 Z"/><rect x="60" y="220" width="280" height="14" fill="#555"/><rect x="120" y="40" width="40" height="100" fill="#444"/><rect x="240" y="40" width="40" height="100" fill="#444"/><path ${S} d="M140 40 V20 H260 V40"/></svg>`,
    graphite: `<svg viewBox="0 0 400 260"><path stroke="#868e96" stroke-width="1.5" stroke-dasharray="5 5" d="M98 78 V112"/><path stroke="#868e96" stroke-width="1.5" stroke-dasharray="5 5" d="M98 148 V182"/><path stroke="#868e96" stroke-width="1.5" stroke-dasharray="5 5" d="M200 78 V112"/><path stroke="#868e96" stroke-width="1.5" stroke-dasharray="5 5" d="M200 148 V182"/><path stroke="#868e96" stroke-width="1.5" stroke-dasharray="5 5" d="M302 78 V112"/><path stroke="#868e96" stroke-width="1.5" stroke-dasharray="5 5" d="M302 148 V182"/><path stroke="#0a2440" stroke-width="2" fill="none" d="M30 50 L64 70 L98 50 L132 70 L166 50 L200 70 L234 50 L268 70 L302 50 L336 70 L370 50"/><circle cx="30" cy="50" r="5" fill="#495057"/><circle cx="64" cy="70" r="5" fill="#495057"/><circle cx="98" cy="50" r="5" fill="#495057"/><circle cx="132" cy="70" r="5" fill="#495057"/><circle cx="166" cy="50" r="5" fill="#495057"/><circle cx="200" cy="70" r="5" fill="#495057"/><circle cx="234" cy="50" r="5" fill="#495057"/><circle cx="268" cy="70" r="5" fill="#495057"/><circle cx="302" cy="50" r="5" fill="#495057"/><circle cx="336" cy="70" r="5" fill="#495057"/><circle cx="370" cy="50" r="5" fill="#495057"/><path stroke="#0a2440" stroke-width="2" fill="none" d="M30 120 L64 140 L98 120 L132 140 L166 120 L200 140 L234 120 L268 140 L302 120 L336 140 L370 120"/><circle cx="30" cy="120" r="5" fill="#495057"/><circle cx="64" cy="140" r="5" fill="#495057"/><circle cx="98" cy="120" r="5" fill="#495057"/><circle cx="132" cy="140" r="5" fill="#495057"/><circle cx="166" cy="120" r="5" fill="#495057"/><circle cx="200" cy="140" r="5" fill="#495057"/><circle cx="234" cy="120" r="5" fill="#495057"/><circle cx="268" cy="140" r="5" fill="#495057"/><circle cx="302" cy="120" r="5" fill="#495057"/><circle cx="336" cy="140" r="5" fill="#495057"/><circle cx="370" cy="120" r="5" fill="#495057"/><path stroke="#0a2440" stroke-width="2" fill="none" d="M30 190 L64 210 L98 190 L132 210 L166 190 L200 210 L234 190 L268 210 L302 190 L336 210 L370 190"/><circle cx="30" cy="190" r="5" fill="#495057"/><circle cx="64" cy="210" r="5" fill="#495057"/><circle cx="98" cy="190" r="5" fill="#495057"/><circle cx="132" cy="210" r="5" fill="#495057"/><circle cx="166" cy="190" r="5" fill="#495057"/><circle cx="200" cy="210" r="5" fill="#495057"/><circle cx="234" cy="190" r="5" fill="#495057"/><circle cx="268" cy="210" r="5" fill="#495057"/><circle cx="302" cy="190" r="5" fill="#495057"/><circle cx="336" cy="210" r="5" fill="#495057"/><circle cx="370" cy="190" r="5" fill="#495057"/></svg>`,
    evap: `<svg viewBox="0 0 400 260"><path ${LIQ} d="M92 78 Q200 150 308 78 Z"/><path ${S} d="M70 60 Q200 170 330 60"/><path ${S} d="M45 120 H355"/><path stroke="#868e96" stroke-width="2" stroke-dasharray="4 4" d="M50 127 H350"/><path ${S} d="M80 120 L55 250 M320 120 L345 250"/><rect x="186" y="182" width="28" height="56" fill="#adb5bd" stroke="#0a2440" stroke-width="2"/><rect x="160" y="238" width="80" height="12" fill="#868e96" stroke="#0a2440" stroke-width="2"/><path fill="#4dabf7" stroke="#1673dc" stroke-width="1.5" d="M200 132 Q184 158 190 180 H210 Q216 158 200 132 Z"/></svg>`,
    rategraph: `<svg viewBox="0 0 400 260"><path ${S} d="M40 20 V230 H380"/><path stroke="#1673dc" stroke-width="3" fill="none" d="M50 210 Q110 60 230 50 H370"/><text x="200" y="252" font-size="13" fill="#0a2440">time</text><text x="4" y="14" font-size="13" fill="#0a2440">volume of gas</text></svg>`,
    column: `<svg viewBox="0 0 400 260"><rect x="170" y="20" width="60" height="215" rx="6" fill="#f1f3f5" stroke="#0a2440" stroke-width="2"/><path ${S} d="M230 30 H290 M230 75 H290 M230 120 H290 M230 165 H290 M230 222 H290"/><path ${S} d="M286 25 l6 5 l-6 5 M286 70 l6 5 l-6 5 M286 115 l6 5 l-6 5 M286 160 l6 5 l-6 5 M286 217 l6 5 l-6 5"/><path ${S} d="M80 222 H170 M162 216 l8 6 l-8 6"/><rect x="60" y="232" width="50" height="16" fill="#ffa94d" stroke="#0a2440" stroke-width="1.5"/><text x="128" y="40" font-size="13" fill="#1673dc">cooler</text><text x="122" y="200" font-size="13" fill="#e8590c">hotter</text></svg>`
  };

  /* ---------------- rendering ---------------- */
  const tok = (txt, extra) => `<span class="dg-tok${extra || ''}" draggable="false" tabindex="0">${txt}</span>`;
  function render(it) {
    const q = it.q, h = hashOf(it.src + it.i + q.q), t = q.t;
    let stage = '', tray = '';
    if (t === 'shells') {
      const n = q.n || q.a.length, R = [0, 24, 37, 50, 63].slice(1, n + 1);
      stage = `<div class="dg-shells" data-n="${n}"><svg viewBox="0 0 100 100" aria-hidden="true">${R.map(r => `<circle cx="50" cy="50" r="${r}" fill="none" stroke="#9fb4cc" stroke-width="1.2"/>`).join('')}<circle cx="50" cy="50" r="11" fill="#fde2c4" stroke="#0a2440" stroke-width=".8"/><text x="50" y="${q.ion ? 52 : 54}" text-anchor="middle" font-size="${q.sym.length > 2 ? 6 : 9}" font-weight="600" fill="#0a2440">${esc(q.sym)}</text></svg>
        ${q.ion ? `<span class="dg-ion">ion · charge ${esc(q.ion)}</span>` : ''}${R.map((r, k) => `<div class="dg-zone dg-ring" data-z="${k}" data-r="${r}" data-cap="${k === 0 ? 2 : 8}" style="--r:${r}"></div>`).join('')}</div>`;
      tray = Array.from({ length: q.e || q.a.reduce((a, b) => a + b, 0) }, () => tok('×', ' dg-e')).join('');
    } else if (t === 'dotcross') {
      stage = `<div class="dg-dc" style="--h:${q.h || 60}">${q.atoms.map((a, k) => `<div class="dg-atom" style="left:${a[1]}%;top:${a[2]}%"><b>${esc(a[0])}</b><div class="dg-zone dg-lone" data-z="L${k}" data-cap="4" title="lone pairs on ${esc(a[0])}"></div></div>`).join('')}
        ${q.bonds.map((b, k) => { const A = q.atoms[b[0]], B = q.atoms[b[1]]; return `<div class="dg-zone dg-bond" data-z="B${k}" data-cap="3" style="left:${(A[1] + B[1]) / 2}%;top:${(A[2] + B[2]) / 2}%" title="shared between ${esc(A[0])} and ${esc(B[0])}"></div>`; }).join('')}</div>`;
      const total = q.bonds.reduce((s, b) => s + b[2], 0) + q.lone.reduce((s, x) => s + x, 0);
      tray = Array.from({ length: total + (q.extra || 0) }, () => tok('••', ' dg-pair')).join('');
    } else if (t === 'label') {
      stage = `<div class="dg-label"><div class="dg-picbox">${PICS[q.pic] || ''}${q.spots.map((s, k) => `<i class="dg-mark" style="left:${s[0]}%;top:${s[1]}%">${k + 1}</i>`).join('')}</div>
        <ol class="dg-slots">${q.spots.map((s, k) => `<li><i>${k + 1}</i><div class="dg-zone dg-slot" data-z="${k}" data-cap="1"></div></li>`).join('')}</ol></div>`;
      tray = shuffle(q.spots.map(s => s[2]).concat(q.extra || []), h).map(x => tok(esc(x), ' dg-word')).join('');
    } else if (t === 'sort') {
      stage = `<div class="dg-bins" style="--n:${q.bins.length}">${q.bins.map((b, k) => `<div class="dg-bin"><b>${il(b)}</b><div class="dg-zone dg-binz" data-z="${k}" data-cap="99"></div></div>`).join('')}</div>`;
      tray = shuffle(q.items.map((x, k) => [x, k]), h).map(([x, k]) => tok(x[2] ? pic(x[2]) + `<small>${il(x[0])}</small>` : il(x[0]), ` dg-item${x[2] ? ' has-pic' : ''}" data-id="${k}`)).join('');
    } else if (t === 'order') {
      stage = `<ol class="dg-order">${q.items.map((_, k) => `<li><i>${k + 1}</i><div class="dg-zone dg-slot" data-z="${k}" data-cap="1"></div></li>`).join('')}</ol>${q.ends ? `<p class="dg-ends"><span>${il(q.ends[0])}</span><span>${il(q.ends[1])}</span></p>` : ''}`;
      tray = shuffle(q.items.map((x, k) => [x, k]), h).map(([x, k]) => tok(il(x), ` dg-word" data-id="${k}`)).join('');
    }
    const hint = t === 'shells' ? 'Drag each electron (×) onto a shell. The first shell holds up to 2.' : t === 'dotcross' ? 'Drag each pair of electrons (••) into a shared space between two atoms, or onto an atom as a lone pair.' : t === 'label' ? 'Drag each label onto the right numbered place.' : t === 'sort' ? 'Drag each card into the right group.' : 'Drag the cards into the right order.';
    return `<div class="dg dg--${t}" data-t="${t}"><p class="dg-how">${hint} <span>Tap a card, then tap a place, works too. Tap a placed card to take it back.</span></p>${stage}<div class="dg-tray" data-tray="1">${tray}</div>
      <div class="q-in"><button type="button" class="btn small" data-rv="dcheck">Check</button><button type="button" class="chip" data-rv="dreset">Start again</button></div></div>`;
  }

  /* ---------------- dragging and tapping ---------------- */
  let drag = null, picked = null;
  const cardOf = el => el.closest('.q[data-src]');
  const locked = el => { const c = cardOf(el); return !c || c.dataset.res != null && c.dataset.res !== '' || c.classList.contains('dg-locked'); };
  function zoneFor(card, x, y) {
    const sh = $('.dg-shells', card);
    if (sh) { const b = sh.getBoundingClientRect(); if (x < b.left || x > b.right || y < b.top || y > b.bottom) return null;
      const d = Math.hypot(x - (b.left + b.width / 2), y - (b.top + b.height / 2)) / b.width * 100; let best = null, bd = 9;
      $$('.dg-ring', sh).forEach(z => { const dd = Math.abs(d - +z.dataset.r); if (dd < bd) { bd = dd; best = z; } }); return best; }
    const hit = document.elementFromPoint(x, y); if (!hit) return null;
    const z = hit.closest('.dg-zone, .dg-tray'); if (z && cardOf(z) === card) return z;
    const sp = hit.closest('.dg-slots li, .dg-bin, .dg-order li, .dg-atom'); if (sp && cardOf(sp) === card) return $('.dg-zone', sp);
    return null;
  }
  function place(t, z) {
    if (!z) return false;
    if (z.classList.contains('dg-tray')) { z.appendChild(t); layout(cardOf(z)); return true; }
    const cap = +z.dataset.cap || 1, inside = $$('.dg-tok', z).filter(x => x !== t);
    if (inside.length >= cap) { if (cap === 1) { $('.dg-tray', cardOf(z)).appendChild(inside[0]); } else { z.classList.add('is-full'); setTimeout(() => z.classList.remove('is-full'), 500); return false; } }
    z.appendChild(t); layout(cardOf(z)); return true;
  }
  // electrons sit evenly around their shell
  function layout(card) {
    if (!card) return; $$('.dg-ring', card).forEach(z => { const ts = $$('.dg-tok', z), n = ts.length, r = +z.dataset.r;
      ts.forEach((t, i) => { const a = -Math.PI / 2 + (i / Math.max(n, 1)) * Math.PI * 2 + (n === 2 && r < 30 ? Math.PI / 2 : 0); t.style.left = (50 + r * Math.cos(a)) + '%'; t.style.top = (50 + r * Math.sin(a)) + '%'; }); });
    $$('.dg-tray .dg-tok', card).forEach(t => { t.style.left = ''; t.style.top = ''; });
  }
  document.addEventListener('pointerdown', e => {
    const t = e.target.closest && e.target.closest('.dg-tok'); if (!t || locked(t)) return; e.preventDefault();
    drag = { t, x: e.clientX, y: e.clientY, moved: false, ghost: null, id: e.pointerId };
  });
  document.addEventListener('pointermove', e => {
    if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    if (!drag.moved) { drag.moved = true; const g = drag.t.cloneNode(true); g.className = drag.t.className + ' dg-ghost'; g.style.left = ''; g.style.top = ''; document.body.appendChild(g); drag.ghost = g; drag.t.classList.add('is-dragging'); }
    drag.ghost.style.transform = `translate(${e.clientX - drag.ghost.offsetWidth / 2}px, ${e.clientY - drag.ghost.offsetHeight / 2}px)`;
  });
  document.addEventListener('pointerup', e => {
    if (!drag) return; const d = drag; drag = null;
    if (d.moved) { d.ghost.remove(); d.t.classList.remove('is-dragging'); const card = cardOf(d.t), z = zoneFor(card, e.clientX, e.clientY); if (z) place(d.t, z); return; }
    // a tap: a placed card goes back; a tray card is picked up
    if (!d.t.closest('.dg-tray')) { place(d.t, $('.dg-tray', cardOf(d.t))); return; }
    if (picked) picked.classList.remove('is-picked'); picked = picked === d.t ? null : d.t; if (picked) picked.classList.add('is-picked');
  });
  // capture on window: the question cards stop clicks at the document
  window.addEventListener('click', e => {
    if (!picked) return; const card = cardOf(picked); if (!card || !card.contains(e.target) || e.target.closest('.dg-tok') || e.target.closest('button')) return;
    const z = zoneFor(card, e.clientX, e.clientY); if (z && !z.classList.contains('dg-tray')) { place(picked, z); picked.classList.remove('is-picked'); picked = null; }
  }, true);

  /* ---------------- marking ---------------- */
  // what each place should hold, in words (for the teacher's report and the feedback)
  function names(q) {
    if (q.t === 'shells') return q.a.map((n, k) => `shell ${k + 1}: ${n}`);
    if (q.t === 'dotcross') return q.bonds.map(b => `${q.atoms[b[0]][0]}–${q.atoms[b[1]][0]}: ${b[2]} shared ${b[2] === 1 ? 'pair' : 'pairs'}`).concat(q.atoms.map((a, k) => `${a[0]}: ${q.lone[k]} lone ${q.lone[k] === 1 ? 'pair' : 'pairs'}`));
    if (q.t === 'label') return q.spots.map((s, k) => `${k + 1} = ${s[2]}`);
    if (q.t === 'sort') return q.items.map(x => `${String(x[0]).replace(/<[^>]+>/g, '')} → ${String(q.bins[x[1]]).replace(/<[^>]+>/g, '')}`);
    if (q.t === 'order') return q.items.map((x, k) => `${k + 1}: ${String(x).replace(/<[^>]+>/g, '')}`);
    return [];
  }
  function grade(card, it) {
    const q = it.q, bits = [];
    if (q.t === 'shells') q.a.forEach((n, k) => { const z = $(`.dg-ring[data-z="${k}"]`, card); bits.push($$('.dg-tok', z).length === n ? 1 : 0); });
    else if (q.t === 'dotcross') { q.bonds.forEach((b, k) => bits.push($$('.dg-tok', $(`[data-z="B${k}"]`, card)).length === b[2] ? 1 : 0)); q.lone.forEach((n, k) => bits.push($$('.dg-tok', $(`[data-z="L${k}"]`, card)).length === n ? 1 : 0)); }
    else if (q.t === 'label') q.spots.forEach((s, k) => { const t = $('.dg-tok', $(`[data-z="${k}"]`, card)); bits.push(t && t.textContent.trim() === s[2] ? 1 : 0); });
    else if (q.t === 'sort') q.items.forEach((x, k) => { const t = $(`.dg-tok[data-id="${k}"]`, card), z = t && t.closest('.dg-binz'); bits.push(z && +z.dataset.z === x[1] ? 1 : 0); });
    else if (q.t === 'order') q.items.forEach((x, k) => { const t = $('.dg-tok', $(`[data-z="${k}"]`, card)); bits.push(t && +t.dataset.id === k ? 1 : 0); });
    const right = bits.reduce((a, b) => a + b, 0), all = bits.length, score = right === all ? q.k : Math.floor(q.k * right / all);
    return { score, max: q.k, bits, ok: right === all };
  }
  // after Check (not in homework): colour each place and say what was expected
  function show(card, it, res) {
    const q = it.q; card.classList.add('dg-locked');
    const zs = q.t === 'shells' ? q.a.map((_, k) => $(`.dg-ring[data-z="${k}"]`, card)) : q.t === 'dotcross' ? q.bonds.map((_, k) => $(`[data-z="B${k}"]`, card)).concat(q.lone.map((_, k) => $(`[data-z="L${k}"]`, card)))
      : q.t === 'sort' ? q.items.map((_, k) => $(`.dg-tok[data-id="${k}"]`, card)) : q.t === 'order' || q.t === 'label' ? res.bits.map((_, k) => $(`[data-z="${k}"]`, card)) : [];
    zs.forEach((z, k) => { if (z) z.classList.add(res.bits[k] ? 'is-ok' : 'is-no'); });
    const miss = names(q).filter((_, k) => !res.bits[k]);
    return `<b>${res.score} out of ${q.k}.</b>${miss.length ? `<ul class="pts">${miss.map(m => `<li class="miss">${il(m)}</li>`).join('')}</ul>` : ''}${q.y ? `<p style="margin-top:6px">${il(q.y)}</p>` : ''}`;
  }
  function reset(card, it) { const tray = $('.dg-tray', card); $$('.dg-zone .dg-tok', card).forEach(t => tray.appendChild(t)); card.classList.remove('dg-locked'); $$('.is-ok, .is-no', card).forEach(z => z.classList.remove('is-ok', 'is-no')); layout(card); }
  const placed = card => $$('.dg-zone .dg-tok', card).length;

  window.QDiagram = { render, grade, show, reset, names, placed, pic };
})();
