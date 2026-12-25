/* Fresh Biology · drawing the subtopic lessons (site/sub/tNN.json, format in site/sub/FORMAT.md):
   the notes, in the Chemistry site's small format, and the exam-style structured questions, with their tables,
   graphs and lettered diagrams, set out the way a Cambridge 0610 paper sets them out. */
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// **bold** is the only inline mark
export const inline = s => esc(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
const EXT = /\s*\[Extended\]\s*$/;
const extChip = '<span class="code-chip ext">Extended</span>';

// notes lines -> [{h, tier, html}] sections (each "## " starts one); Core readers do not get [Extended] sections or points
export function notesSections(lines, ext) {
  const out = []; let cur = null, i = 0; const L = lines || [];
  const push = h => { cur = { h, html: '', tier: 'core' }; out.push(cur); };
  while (i < L.length) {
    const s = String(L[i]);
    if (s.startsWith('## ')) { const h = s.slice(3).trim(), x = EXT.test(h); push(h.replace(EXT, '')); if (x) cur.tier = 'supplement'; i++; continue; }
    if (!cur) push('');
    if (s.startsWith('### ')) {
      const h = s.slice(4).trim(), x = EXT.test(h); i++;
      // an Extended sub-section runs to the next heading
      const body = []; while (i < L.length && !/^#{2,3} /.test(L[i])) body.push(L[i++]);
      if (x && !ext) continue;
      cur.html += `<h3>${inline(h.replace(EXT, ''))}${x ? ' ' + extChip : ''}</h3>` + blocks(body, ext); continue;
    }
    const body = []; while (i < L.length && !/^#{2,3} /.test(L[i])) body.push(L[i++]);
    cur.html += blocks(body, ext);
  }
  return out.filter(s => (s.tier !== 'supplement' || ext) && (s.h || s.html));
}
function blocks(L, ext) {
  let h = '', i = 0;
  while (i < L.length) {
    const s = String(L[i]);
    if (!s.trim()) { i++; continue; }
    if (s.startsWith('- ')) {
      const items = []; while (i < L.length && String(L[i]).startsWith('- ')) items.push(String(L[i++]).slice(2));
      const shown = items.filter(x => ext || !EXT.test(x)); if (shown.length) h += `<ul>${shown.map(x => `<li>${inline(x.replace(EXT, ''))}${EXT.test(x) ? ' ' + extChip : ''}</li>`).join('')}</ul>`; continue;
    }
    if (s.startsWith('|')) {
      const rows = []; while (i < L.length && String(L[i]).startsWith('|')) rows.push(String(L[i++]).trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim()));
      const [head, ...body] = rows;
      h += `<div class="scroll nt-table"><table><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map((c, k) => k ? `<td data-th="${esc(head[k] || '')}">${inline(c)}</td>` : `<th scope="row">${inline(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`; continue;
    }
    i++;
    if (s.startsWith('!def ')) { const k = s.indexOf('|'); h += `<div class="call def"><span class="lbl">Definition</span><b>${inline(s.slice(5, k).trim())}</b><p>${inline(s.slice(k + 1).trim())}</p></div>`; continue; }
    if (s.startsWith('!eq ')) { h += `<p class="nt-eq">${inline(s.slice(4).trim()).replace(/\s*-&gt;\s*/g, ' <span aria-label="gives">→</span> ')}</p>`; continue; }
    const m = /^!(key|warn|exam)\s+(.*)$/.exec(s);
    if (m) { const lab = { key: 'Remember', warn: 'Watch out', exam: 'In the exam' }[m[1]]; h += `<div class="call ${m[1] === 'key' ? 'key' : m[1]}"><span class="lbl">${lab}</span><p>${inline(m[2])}</p></div>`; continue; }
    if (EXT.test(s) && !ext) continue;
    h += `<p>${inline(s.replace(EXT, ''))}${EXT.test(s) ? ' ' + extChip : ''}</p>`;
  }
  return h;
}

/* ---------- structured questions ---------- */
const slug = s => String(s).replace(/[()]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
// each part is a question of its own (marked, saved and logged as a mistake by the usual code), tied to its question
export function sqParts(q, lessonId) {
  const tid = q.id.split('-')[1];
  return (q.parts || []).map(p => {
    const base = { id: `${q.id}-${slug(p.label)}`, sq: q.id, label: p.label, topicId: tid, lessonId, tier: q.tier, stem: p.stem, max: p.max, explanation: p.explanation || '', fig: p.fig || '', lead: p.lead || '' };
    if (p.type === 'mcq') return { ...base, type: 'mcq', options: p.options.map((t, i) => ({ id: String(i), text: t })), correct: String(p.correct) };
    return { ...base, type: 'written', rubric: p.rubric || [], ...(p.levels ? { levels: p.levels } : {}) };   // a part marked by levels keeps them
  });
}
export const sqMarks = q => (q.parts || []).reduce((a, p) => a + (p.max || 0), 0);
// the whole question: context, figures (each just before the first part that uses it), then the parts
export function sqHtml(q, n, parts, qHtml, meta) {
  const figs = q.figs || [], placed = new Set(), used = new Set(parts.map(p => p.fig).filter(Boolean));
  const early = figs.filter(f => !used.has(f.id) || parts[0].fig === f.id);
  early.forEach(f => placed.add(f.id));
  let h = `<article class="sq panel" data-sq="${esc(q.id)}"><header class="sq-head"><b class="sq-n">${n}</b><span>${meta || ''}</span><i>${sqMarks(q)} marks</i></header><div class="sq-body"><p class="sq-intro">${inline(q.intro)}</p>${early.map(figHtml).join('')}`;
  for (const p of parts) {
    if (p.lead) h += `<p class="sq-lead">${inline(p.lead)}</p>`;
    if (p.fig && !placed.has(p.fig)) { const f = figs.find(x => x.id === p.fig); if (f) { h += figHtml(f); placed.add(f.id); } }
    h += qHtml(p);
  }
  return h + `<p class="sq-total">[Total: ${sqMarks(q)}]</p></div></article>`;
}
export function figHtml(f) {
  const cap = `<figcaption><b>${esc(f.id)}</b> ${inline(String(f.caption || '').replace(new RegExp('^' + f.id.replace(/\./g, '\\.') + '\\s*'), ''))}</figcaption>`;
  if (f.kind === 'table') return `<figure class="sq-fig sq-table">${cap}<div class="scroll"><table><thead><tr>${f.headers.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${f.rows.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></figure>`;
  if (f.kind === 'graph') return `<figure class="sq-fig sq-graph">${cap}<div class="sq-gw">${graphSvg(f)}</div></figure>`;
  if (f.kind === 'art') return `<figure class="sq-fig sq-art">${cap}<div class="sq-artbox" data-sqart="${esc(f.key)}" data-letters="${esc(JSON.stringify(f.letters || {}))}"${f.keep ? ` data-keep="${esc(JSON.stringify(f.keep))}"` : ''}${f.crop ? ` data-crop="${esc(f.crop.join(' '))}"` : ''}><p class="hm-note">Loading the diagram…</p></div></figure>`;
  return '';
}
// a graph drawn the way exam papers draw them: black axes, a light grid, marked points joined by ruled lines
export function graphSvg(f) {
  const many = f.series.length > 1, W = 620, H = many ? 386 : 360, L = 74, R = 20, T = many ? 44 : 18, B = 62, pw = W - L - R, ph = H - T - B, y = f.y, x = f.x || {};
  const Y = v => T + ph - (v - y.min) / (y.max - y.min) * ph;
  const nf = v => +v.toFixed(6) + '';
  let g = '';
  for (let v = y.min; v <= y.max + 1e-9; v += y.step) g += `<line x1="${L}" x2="${L + pw}" y1="${Y(v)}" y2="${Y(v)}" class="gl"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end">${nf(v)}</text>`;
  let marks = '', lines = '';
  const SH = [(cx, cy) => `<circle cx="${cx}" cy="${cy}" r="4.2"/>`, (cx, cy) => `<rect x="${cx - 4}" y="${cy - 4}" width="8" height="8"/>`, (cx, cy) => `<path d="M${cx} ${cy - 5}L${cx + 5} ${cy + 4}H${cx - 5}Z"/>`];
  const DASH = ['', '7 5', '2 4'];
  if (f.type === 'bar') {
    const cats = x.categories || [], n = cats.length, sN = f.series.length, slot = pw / Math.max(1, n), bw = Math.min(46, slot * 0.7 / sN);
    cats.forEach((c, i) => { g += `<text x="${L + slot * (i + .5)}" y="${T + ph + 20}" text-anchor="middle">${esc(c)}</text>`; });
    f.series.forEach((s, k) => s.points.forEach(([ci, v]) => { const cx = L + slot * (ci + .5) - bw * sN / 2 + bw * k; marks += `<rect class="sq-bar s${k}" x="${cx}" y="${Y(v)}" width="${bw - 2}" height="${T + ph - Y(v)}"/>`; }));
  } else {
    const X = v => L + (v - x.min) / (x.max - x.min) * pw;
    for (let v = x.min; v <= x.max + 1e-9; v += x.step) g += `<line y1="${T}" y2="${T + ph}" x1="${X(v)}" x2="${X(v)}" class="gl"/><text x="${X(v)}" y="${T + ph + 20}" text-anchor="middle">${nf(v)}</text>`;
    f.series.forEach((s, k) => { const pts = s.points.slice().sort((a, b) => a[0] - b[0]); lines += `<polyline class="ln" stroke-dasharray="${DASH[k]}" points="${pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}"/>`; marks += `<g class="sq-pt">${pts.map(p => SH[k](X(p[0]), Y(p[1]))).join('')}</g>`; });
  }
  const key = many ? `<g class="key">${f.series.map((s, k) => `<g transform="translate(${L + 12 + f.series.slice(0, k).reduce((n, o) => n + Math.max(170, 60 + (o.name || '').length * 7.6), 0)},20)">${f.type === 'bar' ? `<rect class="sq-bar s${k}" x="0" y="-8" width="16" height="12"/>` : `<line x1="0" x2="26" y1="-2" y2="-2" class="ln" stroke-dasharray="${DASH[k]}"/><g class="sq-pt">${SH[k](13, -2)}</g>`}<text x="${f.type === 'bar' ? 22 : 32}" y="2">${esc(s.name || '')}</text></g>`).join('')}</g>` : '';
  return `<svg class="sq-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(f.caption || f.id)}">${g}<line x1="${L}" x2="${L + pw}" y1="${T + ph}" y2="${T + ph}" class="ax"/><line x1="${L}" x2="${L}" y1="${T}" y2="${T + ph}" class="ax"/>${lines}${marks}${key}<text x="${L + pw / 2}" y="${H - 14}" text-anchor="middle" class="al">${esc(x.label || '')}</text><text transform="translate(18 ${T + ph / 2}) rotate(-90)" text-anchor="middle" class="al">${esc(y.label)}</text></svg>`;
}
// draw the lettered diagrams in a page: the labels named in "letters" become A, B, C…, those in "keep" stay, every other label is
// hidden with its line and its empty box, and "crop" shows one part of the drawing
export async function fillArt(root, getArt) {
  const boxes = [...root.querySelectorAll('[data-sqart]')]; if (!boxes.length) return;
  const keys = [...new Set(boxes.map(b => b.dataset.sqart))], list = await getArt(keys), by = {}; list.forEach(a => { by[a.key] = a; });
  boxes.forEach((b, n) => {
    const a = by[b.dataset.sqart]; if (!a) { b.innerHTML = ''; return; }
    let letters = {}; try { letters = JSON.parse(b.dataset.letters || '{}'); } catch (e) { }
    const want = {}; for (const [k, v] of Object.entries(letters)) want[String(v).trim().toLowerCase()] = k;
    // the same drawing can be on the page twice (in the lesson and in a question), so its ids get a suffix
    const ids = [...String(a.svg).matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
    let s = String(a.svg); for (const id of ids) { const e = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); s = s.replace(new RegExp(`(\\sid=")${e}"`, 'g'), `$1${id}-q${n}"`).replace(new RegExp(`#${e}([")])`, 'g'), `#${id}-q${n}$1`); }
    b.innerHTML = s;
    const svg = b.querySelector('svg'); if (!svg) return;
    if (b.dataset.crop) svg.setAttribute('viewBox', b.dataset.crop);
    const keep = new Set(JSON.parse(b.dataset.keep || '[]').map(x => x.toLowerCase())), done = new Set();   // a label drawn twice gets its letter once
    const labels = [...svg.querySelectorAll('text')].map(el => { const z = el.textContent.trim().toLowerCase(), k = done.has(want[z]) ? '' : want[z] || ''; if (k) done.add(k); return { el, k, on: !!k || keep.has(z), at: el.getBoundingClientRect() }; });
    const lines = tidyArt(svg, labels);   // measured before any word changes
    for (const l of labels) {
      if (!l.on) { l.el.style.display = 'none'; continue; }
      if (!l.k) continue;
      l.el.classList.add('sq-letter');
      // one label with a line to each of two drawings: its letter stands at the end of both
      const spots = (lines.get(l) || []).map(p => letterSpot(l.el, p)).filter((z, j, a) => a.findIndex(o => o.x === z.x) === j);
      (spots.length ? spots : [null]).forEach((z, j) => { const t = j ? l.el.cloneNode() : l.el; t.textContent = l.k; if (z) { t.setAttribute('text-anchor', z.anchor); t.setAttribute('x', z.x); } if (j) l.el.after(t); });
    }
  });
}
const off = (p, r) => Math.hypot(Math.max(r.left - p.x, 0, p.x - r.right), Math.max(r.top - p.y, 0, p.y - r.bottom));
const inside = (r, o) => { const x = (r.left + r.right) / 2, y = (r.top + r.bottom) / 2; return x > o.left && x < o.right && y > o.top && y < o.bottom; };
// hides what a hidden label leaves behind: its line and dot (kit.js draws them all alike) and a box that held only words.
// Gives, for each shown label, where its lines end.
function tidyArt(svg, labels) {
  const ends = new Map(), own = new Set(); if (!labels.length || !labels.some(l => l.at.width)) return ends;   // not on the screen: nothing to measure
  const dots = [...svg.querySelectorAll('circle[fill="#5b7568"]')].map(el => ({ el, at: el.getBoundingClientRect() }));
  const by = new Map(labels.map(l => [l.el, l])), unit = Math.hypot(svg.getScreenCTM().a, svg.getScreenCTM().b);
  svg.querySelectorAll('path[stroke="#5b7568"][stroke-width="1.2"]:not([stroke-dasharray])').forEach(el => {
    const m = el.getScreenCTM();
    // one path can be two lines, to the same part of two drawings ("M… L… M… L…"): the ends of each
    const pairs = (el.getAttribute('d').match(/M[^M]+/g) || []).map(d => { const n = d.match(/-?[\d.]+/g).map(Number); return [[n[0], n[1]], n.slice(-2)].map(([x, y]) => new DOMPoint(x, y).matrixTransform(m)); }), tips = pairs.flat();
    let best = null; for (const l of labels) for (const p of tips) { const d = off(p, l.at); if (!best || d < best.d) best = { d, l }; }
    // the words are drawn straight after their line, one <text> a row, and any of the rows can be the one with the letter
    const back = []; for (let x = el.previousElementSibling; x && by.has(x); x = x.previousElementSibling) back.push(by.get(x));
    const row = l => l.el.getAttribute('text-anchor') === 'middle' && l.el.getAttribute('x');
    if (!best.l.on && (back.includes(best.l) || row(best.l))) { const l = back.find(o => o.on && (back.includes(best.l) || row(o) === row(best.l)) && tips.some(t => off(t, o.at) < 40 * unit)); if (l) best = { l }; }   // or just before it
    let x = el.nextElementSibling; while (x && (x.tagName === 'circle' || (x.tagName === 'path' && x.getAttribute('stroke') === '#5b7568'))) x = x.nextElementSibling;
    for (; x && by.has(x); x = x.nextElementSibling) { const l = by.get(x); if (!tips.some(t => off(t, l.at) < 40 * unit)) break; if (l.on) { best = { l }; break; } }
    own.add(el); const its = dots.filter(o => tips.some(p => off(p, o.at) < 1.5)); its.forEach(o => own.add(o.el));
    if (best.l.on) ends.set(best.l, [...(ends.get(best.l) || []), ...pairs.map(z => z.sort((a, b2) => off(a, best.l.at) - off(b2, best.l.at))[0]).filter(t => off(t, best.l.at) < 40 * unit)]); else [el, ...its.map(o => o.el)].forEach(x => { x.style.display = 'none'; });
  });
  const shapes = [...svg.querySelectorAll('path, circle, ellipse, polygon, polyline, line, rect')].filter(x => !own.has(x) && !x.closest('defs, clipPath, mask'));
  svg.querySelectorAll('rect').forEach(box => {
    if (box.closest('defs, clipPath, mask')) return; const at = box.getBoundingClientRect(), words = labels.filter(l => inside(l.at, at));
    if (at.width < 100 * unit || !words.length || words.some(l => l.on)) return;
    const held = shapes.filter(x => x !== box && inside(x.getBoundingClientRect(), at)), rules = held.filter(x => /^[MLHV\d\s.,-]+$/.test(x.getAttribute('d') || (x.tagName === 'line' ? 'M' : '?')));
    if (held.length === rules.length) [box, ...rules].forEach(x => { x.style.display = 'none'; });
  });
  return ends;
}
// a letter is much shorter than the words it stands for: put it at the end of them that its line comes to
function letterSpot(el, end) {
  const p = new DOMPoint(end.x, end.y).matrixTransform(el.getScreenCTM().inverse()), b = el.getBBox();
  return [['start', b.x], ['middle', b.x + b.width / 2], ['end', b.x + b.width]].map(([anchor, x]) => ({ anchor, x })).sort((m, n) => Math.abs(m.x - p.x) - Math.abs(n.x - p.x))[0];
}
