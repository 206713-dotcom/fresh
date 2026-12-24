/* Fresh Practical: exam questions on the practicals, in the style of Cambridge Paper 6 (Alternative to Practical).
   Every question is written for Fresh; none is copied from a real paper. The questions are in each lab's exam.js.
   A set: {id, t, d, lab: guide id, ctx: html, parts}
   A part: {q, m: marks, fig?: html, w: explanation} and one way to answer:
     nums: [[label, answer, tolerance, unit]]     typed readings, marked by the page
     pick: [options], r: index                    one choice, marked by the page
     plot: {x:[min,max,step,name], y:[…], pts, curve}   points put on a grid, marked by the page
     a: [mark-scheme points], any?: true          written answer, the student ticks the points they made */
(function () {
  'use strict';
  const D = document, $ = s => D.querySelector(s), esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const INK = '#22332b', GRID = '#c5d3c4', KEY = 'fresh:lab3d:exam';

  /* ---------------- diagrams ---------------- */
  const svg = (w, h, inner, alt) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-label="${esc(alt)}">${inner}</svg>`;
  const text = (x, y, t, o) => `<text x="${x}" y="${y}" ${o || 'text-anchor="middle"'}>${t}</text>`;
  const X = {
    svg, text, INK,
    table: (rows, o) => { o = o || {}; return `<div class="x-tab"><table>${rows.map((r, i) => `<tr>${r.map((c, j) => (i === 0 || (o.side && j === 0) ? `<th scope="${i ? 'row' : 'col'}">${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`).join('')}</table></div>`; },
    row: (...f) => `<div class="x-row">${f.join('')}</div>`,
    fig: (f, cap) => `<figure>${f}<figcaption>${cap}</figcaption></figure>`,
    // part of a burette: numbers get bigger going down; read the bottom of the meniscus
    burette: (v, cap, col) => {
      const top = Math.floor(v - 0.4), n = 2, S = 78, y0 = 26, Y = q => y0 + (q - top) * S; let g = `<rect x="34" y="6" width="52" height="${n * S + 40}" fill="#fff"/><path d="M34 ${Y(v) - 6} Q60 ${Y(v) + 6} 86 ${Y(v) - 6} V${n * S + 46} H34 Z" fill="${col || '#cfe6ef'}"/><path d="M34 ${Y(v) - 6} Q60 ${Y(v) + 6} 86 ${Y(v) - 6}" fill="none" stroke="${INK}" stroke-width="1.6"/><path d="M34 6 V${n * S + 46} M86 6 V${n * S + 46}" stroke="${INK}" stroke-width="2"/>`;
      for (let i = 0; i <= n * 10; i++) { const y = Y(top + i / 10), l = i % 10 ? i % 5 ? 12 : 18 : 26; g += `<path d="M86 ${y} h${-l}" stroke="${INK}" stroke-width="${i % 10 ? 1 : 1.8}"/>`; if (i % 10 === 0) g += text(95, y + 5, top + i / 10, 'text-anchor="start"'); }
      return X.fig(svg(126, n * S + 50, g, 'Part of a burette with a scale and the liquid level'), cap);
    },
    // measuring cylinder: numbers get bigger going up
    cyl: (v, max, step, small, cap, col) => {
      const H = 170, Y = q => 190 - q / max * H; let g = `<path d="M30 ${Y(v) - 4} Q58 ${Y(v) + 5} 86 ${Y(v) - 4} V190 H30 Z" fill="${col || '#cfe6ef'}"/><path d="M30 ${Y(v) - 4} Q58 ${Y(v) + 5} 86 ${Y(v) - 4}" fill="none" stroke="${INK}" stroke-width="1.6"/><path d="M30 8 V190 H86 V8 M18 196 H98" fill="none" stroke="${INK}" stroke-width="2"/>`;
      for (let q = small; q <= max + 1e-6; q += small) { const big = Math.abs(q / step - Math.round(q / step)) < 1e-6; g += `<path d="M86 ${Y(q)} h${big ? -24 : -11}" stroke="${INK}" stroke-width="${big ? 1.7 : 1}"/>`; if (big) g += text(94, Y(q) + 5, Math.round(q * 100) / 100, 'text-anchor="start"'); }
      return X.fig(svg(130, 204, g, 'A measuring cylinder with a scale and the liquid level'), cap);
    },
    therm: (t, cap) => {
      const lo = Math.floor((t - 2) / 5) * 5, S = 13, Y = q => 176 - (q - lo) * S; let g = `<rect x="42" y="4" width="22" height="190" rx="9" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M53 192 V${Y(t)}" stroke="#c9372c" stroke-width="6"/>`;
      for (let q = lo; q <= lo + 12; q++) { const big = q % 5 === 0; g += `<path d="M64 ${Y(q)} h${big ? 13 : 7}" stroke="${INK}" stroke-width="${big ? 1.7 : 1}"/>`; if (big) g += text(82, Y(q) + 5, q, 'text-anchor="start"'); }
      return X.fig(svg(112, 200, g, 'Part of a thermometer with a scale in degrees Celsius'), cap);
    },
    // wells of a spotting tile, tested one after another
    tile: (n, gone, every) => { let g = `<rect x="4" y="4" width="${n * 46 + 8}" height="84" rx="8" fill="#fdfdf9" stroke="${INK}" stroke-width="1.6"/>`; for (let i = 0; i < n; i++) g += `<circle cx="${31 + i * 46}" cy="38" r="16" fill="${i * every < gone ? '#1b1a38' : '#c98634'}" stroke="${INK}"/>` + text(31 + i * 46, 76, i * every); return svg(n * 46 + 16, 92, g, `A row of ${n} wells. The first ones are blue-black and the later ones are orange-brown`); },
    graph: (p, o) => {
      o = o || {}; const w = 520, h = 360, l = 62, b = 52, r = 14, t = 14, [x0, x1, xs, xn] = p.x, [y0, y1, ys, yn] = p.y, PX = v => l + (v - x0) / (x1 - x0) * (w - l - r), PY = v => h - b - (v - y0) / (y1 - y0) * (h - b - t); let g = `<rect x="${l}" y="${t}" width="${w - l - r}" height="${h - b - t}" fill="#fff"/>`; const f = v => Math.round(v * 1000) / 1000, m = v => String(f(v)).replace('-', '−');
      for (let v = x0; v <= x1 + 1e-6; v += xs / 5) g += `<path d="M${PX(v)} ${t} V${h - b}" stroke="${GRID}" stroke-width=".6"/>`; for (let v = y0; v <= y1 + 1e-6; v += ys / 5) g += `<path d="M${l} ${PY(v)} H${w - r}" stroke="${GRID}" stroke-width=".6"/>`;
      for (let v = x0; v <= x1 + 1e-6; v += xs) g += `<path d="M${PX(v)} ${t} V${h - b}" stroke="#93ab97" stroke-width="1"/>` + text(PX(v), h - b + 20, m(v)); for (let v = y0; v <= y1 + 1e-6; v += ys) g += `<path d="M${l} ${PY(v)} H${w - r}" stroke="#93ab97" stroke-width="1"/>` + text(l - 8, PY(v) + 5, m(v), 'text-anchor="end"');
      if (y0 < 0) g += `<path d="M${l} ${PY(0)} H${w - r}" stroke="${INK}" stroke-width="1.6"/>`; g += `<path d="M${l} ${t} V${h - b} H${w - r}" fill="none" stroke="${INK}" stroke-width="2"/>` + text((l + w - r) / 2, h - 9, esc(xn)) + `<text transform="translate(17 ${(h - b + t) / 2}) rotate(-90)" text-anchor="middle">${esc(yn)}</text>`;
      const line = (c, k) => { const q = c.map(([a, d]) => [PX(a), PY(d)]); let s = `M${q[0]}`; for (let i = 0; i < q.length - 1; i++) { const A = q[i - 1] || q[i], B = q[i], C = q[i + 1], E = q[i + 2] || C; s += ` C${B[0] + (C[0] - A[0]) / 6} ${B[1] + (C[1] - A[1]) / 6} ${C[0] - (E[0] - B[0]) / 6} ${C[1] - (E[1] - B[1]) / 6} ${C}`; } return `<path d="${s}" fill="none" stroke="${k}" stroke-width="2.4"/>`; };
      if (o.curve) g += line(o.curve, '#2f7a4c'); (o.pts || []).forEach(([a, d]) => { g += `<path d="M${PX(a) - 6} ${PY(d) - 6} l12 12 m0 -12 l-12 12" stroke="${o.col || INK}" stroke-width="2.4"/>`; });
      return svg(w, h, g + '<g class="mine"></g>', `Graph grid: ${yn} against ${xn}`) + '';
    },
    // turn a click on the grid into numbers, snapped to half a small square
    at: (p, el, e) => { const q = el.getBoundingClientRect(), w = 520, h = 360, l = 62, b = 52, r = 14, t = 14, sx = (e.clientX - q.left) / q.width * w, sy = (e.clientY - q.top) / q.height * h, [x0, x1, xs] = p.x, [y0, y1, ys] = p.y, sn = (v, s) => Math.round(v / (s / 10)) * (s / 10); return [sn(x0 + (sx - l) / (w - l - r) * (x1 - x0), xs), sn(y0 + (h - b - sy) / (h - b - t) * (y1 - y0), ys)]; }
  };

  /* ---------------- the question sheet ---------------- */
  const dlg = D.createElement('dialog'); dlg.id = 'exam'; dlg.setAttribute('aria-labelledby', 'examT');
  dlg.innerHTML = '<div class="d-in"><div class="d-top"><button type="button" class="back" hidden>All questions</button><h2 id="examT">Exam questions</h2><button type="button" class="x" aria-label="Close">×</button></div><div id="examL"></div></div>'; D.body.appendChild(dlg);
  const box = $('#examL'), L = window.LAB; let sets = [], paper = '', set = null, got = [], mine = [];
  const best = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
  const total = s => s.parts.reduce((n, p) => n + p.m, 0);
  function list() {
    set = null; const b = best(); $('#examT').textContent = 'Exam questions'; dlg.querySelector('.back').hidden = true;
    box.innerHTML = `<p class="x-note">Written for Fresh in the style of ${esc(paper)}. They are not real past paper questions.</p><div class="x-list">${sets.map(s => `<button type="button" data-set="${s.id}"><b>${esc(s.t)}</b><span>${s.d}</span><i${b[s.id] != null ? ' class="has"' : ''}>${b[s.id] != null ? `best ${b[s.id]} / ${total(s)}` : `${total(s)} marks`}</i></button>`).join('')}</div>`; dlg.scrollTop = 0;
  }
  const letter = i => `(${'abcdefghij'[i]})`;
  function ask(p, i) {
    let a = '';
    if (p.nums) a = `<div class="x-nums">${p.nums.map(([l, , , u], j) => `<label>${l ? `<span>${l}</span>` : ''}<input type="text" inputmode="${p.nums.some(q => q[1] < 0) ? 'text' : 'decimal'}" autocomplete="off" data-n="${j}" aria-label="${esc(String(l || 'Answer').replace(/<[^>]+>/g, ''))}">${u ? `<span>${u}</span>` : ''}</label>`).join('')}</div>`;
    else if (p.pick) a = `<div class="x-pick">${p.pick.map((o, j) => `<button type="button" data-pick="${j}" aria-pressed="false">${o}</button>`).join('')}</div>`;
    else if (p.plot) a = `<p class="x-tip">Click the grid to put a cross on it. Click a cross to take it away.</p><div class="x-plot" data-plot>${X.graph(p.plot, {})}</div>`;
    else a = `<textarea rows="${Math.min(7, Math.max(2, p.m + 1))}" aria-label="Your answer to part ${letter(i)}"></textarea>`;
    return `<section class="x-q" data-i="${i}"><div class="x-h"><b>${letter(i)}</b><div>${p.q}</div><em>[${p.m}]</em></div>${p.fig ? `<div class="x-fig">${p.fig}</div>` : ''}${a}<button type="button" class="x-go" data-show>${p.a ? 'Show the mark scheme' : 'Check my answer'}</button><div class="x-ms" aria-live="polite" hidden></div></section>`;
  }
  function open(id) {
    if (L && L.unlock) L.unlock(); if (!dlg.open) dlg.showModal(); set = sets.find(s => s.id === id); if (!set) return list(); got = set.parts.map(() => null); mine = set.parts.map(() => []); $('#examT').textContent = set.t; dlg.querySelector('.back').hidden = false;
    box.innerHTML = `<div class="x-ctx">${set.ctx}</div>${set.parts.map(ask).join('')}<footer class="x-end"><strong></strong><div>${set.lab ? '<button type="button" class="pri" data-lab>Do it in the lab</button>' : ''}<button type="button" data-next>Next question</button></div></footer>`; dlg.scrollTop = 0; tally();
  }
  function tally() { const s = got.reduce((n, g) => n + (g || 0), 0), left = got.filter(g => g == null).length, m = total(set); box.querySelector('.x-end strong').textContent = `${s} / ${m} marks`; if (!left) { const b = best(); if (b[set.id] == null || s > b[set.id]) { b[set.id] = s; try { localStorage.setItem(KEY, JSON.stringify(b)); } catch (e) { /* private window */ } } } }
  // a number, with its unit after it if you typed one
  const num = (s, u) => { const flat = q => String(q || '').replace(/<[^>]+>/g, '').replace(/\s/g, '').replace('²', '2').replace('³', '3').toLowerCase(); let t = String(s).trim().replace(/[−–]/g, '-').replace(',', '.').replace(/^\+/, ''); const m = /^(-?\d*\.?\d+)\.?\s*(\D.*)?$/.exec(t); if (m && (!m[2] || flat(m[2]) === flat(u))) t = m[1]; return /^-?\d*\.?\d+$/.test(t) ? parseFloat(t) : NaN; }, near = (a, b, t) => Math.abs(a - b) <= t + 1e-9;
  function drawMine(q, p, i) { const g = q.querySelector('.mine'), [x0, x1] = p.plot.x, [y0, y1] = p.plot.y; g.innerHTML = mine[i].map(([a, b]) => { const x = 62 + (a - x0) / (x1 - x0) * 444, y = 308 - (b - y0) / (y1 - y0) * 294; return `<path d="M${x - 6} ${y - 6} l12 12 m0 -12 l-12 12" stroke="#1b3fa0" stroke-width="2.6"/>`; }).join(''); }
  function show(q, i) {
    const p = set.parts[i], ms = q.querySelector('.x-ms'); let h = '', g = 0;
    if (p.nums) {
      const inp = [...q.querySelectorAll('input')]; if (inp.every(e => !e.value.trim())) { ms.hidden = false; ms.innerHTML = '<p>Type your answer first.</p>'; return; }
      const ok = p.nums.map(([, v, t, u], j) => near(num(inp[j].value, u), v, t)); inp.forEach((e, j) => { e.disabled = true; e.className = ok[j] ? 'yes' : 'no'; }); g = Math.round(p.m * ok.filter(Boolean).length / ok.length - 0.001); if (ok.every(Boolean)) g = p.m;
      h = `<p><b>${ok.every(Boolean) ? 'Correct.' : 'Answer:'}</b> ${ok.every(Boolean) ? '' : p.nums.map(([l, v, , u, s]) => `${l ? l + ' ' : ''}${s || String(v).replace('-', '−')}${u ? ' ' + u : ''}`).join('; ')}</p>${p.m === 2 && p.nums.length === 1 && !ok[0] ? '<p>In the exam, correct working can still score 1 mark.</p>' : ''}`;
    } else if (p.pick) {
      const s = q.querySelector('[data-pick][aria-pressed="true"]'); if (!s) { ms.hidden = false; ms.innerHTML = '<p>Choose an answer first.</p>'; return; } const k = +s.dataset.pick; q.querySelectorAll('[data-pick]').forEach((b, j) => { b.disabled = true; if (j === p.r) b.classList.add('yes'); else if (j === k) b.classList.add('no'); }); g = k === p.r ? p.m : 0; h = `<p><b>${g ? 'Correct.' : `Answer: ${p.pick[p.r]}`}</b></p>`;
    } else if (p.plot) {
      const m = mine[i]; if (!m.length) { ms.hidden = false; ms.innerHTML = '<p>Put your crosses on the grid first.</p>'; return; } const tx = p.plot.x[2] / 10, ty = p.plot.y[2] / 10, left = m.slice(); let ok = 0; p.plot.pts.forEach(([a, b]) => { const j = left.findIndex(([c, d]) => near(c, a, tx) && near(d, b, ty)); if (j >= 0) { left.splice(j, 1); ok++; } }); const bad = p.plot.pts.length - ok + left.length; g = bad === 0 ? p.m : bad === 1 ? Math.max(0, p.m - 1) : 0;
      h = `<p><b>${bad ? `${ok} of ${p.plot.pts.length} points are right.` : 'All the points are right.'}</b> The green line is the best line.</p>`; q.querySelector('.x-plot').outerHTML = `<div class="x-plot">${X.graph(p.plot, { curve: p.plot.curve, pts: p.plot.pts.concat(p.plot.odd || []) })}</div>`; drawMine(q, p, i);
    } else h = `<p><b>Mark scheme.</b> ${p.any ? `Any ${p.m} of these. ` : ''}Tick each point you wrote.</p><ul>${p.a.map((a, j) => `<li><label><input type="checkbox" data-pt="${j}"><span>${a}</span></label></li>`).join('')}</ul>`;
    got[i] = g; ms.innerHTML = `${h}<p class="x-why">${p.w}</p><p class="x-m">${g} / ${p.m}</p>`; ms.hidden = false; const go = q.querySelector('[data-show]'); if (go) { go.remove(); ms.tabIndex = -1; ms.focus({ preventScroll: true }); } const ta = q.querySelector('textarea'); if (ta) ta.readOnly = true; tally();
  }
  let pressed = null; dlg.addEventListener('pointerdown', e => { pressed = e.target; });      // selecting text and letting go outside must not close it
  dlg.addEventListener('click', e => {
    if (e.target === dlg) { if (pressed === dlg) dlg.close(); return; } const b = e.target.closest('button'); const q = e.target.closest('.x-q'), i = q ? +q.dataset.i : 0;
    if (!b) { const pl = e.target.closest('[data-plot]'); if (!pl) return; const p = set.parts[i], v = X.at(p.plot, pl.querySelector('svg'), e), [x0, x1, xs] = p.plot.x, [y0, y1, ys] = p.plot.y; if (v[0] < x0 - xs / 9 || v[0] > x1 + xs / 9 || v[1] < y0 - ys / 9 || v[1] > y1 + ys / 9) return; const k = mine[i].findIndex(m => near(m[0], v[0], xs * 0.16) && near(m[1], v[1], ys * 0.2)); if (k >= 0) mine[i].splice(k, 1); else mine[i].push(v); return drawMine(q, p, i); }
    if (b.classList.contains('x')) return dlg.close(); if (b.classList.contains('back')) return list(); if (b.dataset.set) return open(b.dataset.set); if (b.dataset.show != null) return show(q, i);
    if (b.dataset.pick != null) { q.querySelectorAll('[data-pick]').forEach(o => o.setAttribute('aria-pressed', String(o === b))); return; }
    if (b.dataset.next != null) return open(sets[(sets.indexOf(set) + 1) % sets.length].id); if (b.dataset.lab != null) { dlg.close(); const s = $('#start'); if (s) s.hidden = true; D.body.classList.add('in'); L.start(set.lab); }
  });
  dlg.addEventListener('change', e => { if (e.target.dataset.pt == null) return; const q = e.target.closest('.x-q'), i = +q.dataset.i, p = set.parts[i]; got[i] = Math.min(p.m, q.querySelectorAll('[data-pt]:checked').length); q.querySelector('.x-m').textContent = `${got[i]} / ${p.m}`; tally(); });
  // the room must not hear what is typed here
  ['keydown', 'keyup'].forEach(k => dlg.addEventListener(k, e => e.stopPropagation()));

  const btn = $('#bExam'), sb = $('#sExam'); [btn, sb].forEach(b => b && b.addEventListener('click', () => open())); function hash() { const h = /^#exam(?:-(\w+))?$/.exec(location.hash); if (h) open(h[1]); }
  window.EXAM = { X, open, list, for: g => sets.find(s => s.lab === g || (s.also || []).includes(g)), add(p, s) { paper = p; sets = s; hash(); }, sets: () => sets }; window.addEventListener('hashchange', hash);
})();
