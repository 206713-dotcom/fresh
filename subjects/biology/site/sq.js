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
  if (f.kind === 'art') return `<figure class="sq-fig sq-art">${cap}<div class="sq-artbox" data-sqart="${esc(f.key)}" data-letters="${esc(JSON.stringify(f.letters || {}))}"><p class="hm-note">Loading the diagram…</p></div></figure>`;
  return '';
}
// a graph drawn the way exam papers draw them: black axes, a light grid, marked points joined by ruled lines
export function graphSvg(f) {
  const W = 620, H = 360, L = 74, R = 20, T = 18, B = 62, pw = W - L - R, ph = H - T - B, y = f.y, x = f.x || {};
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
    f.series.forEach((s, k) => s.points.forEach(([ci, v]) => { const cx = L + slot * (ci + .5) - bw * sN / 2 + bw * k; marks += `<rect class="bar s${k}" x="${cx}" y="${Y(v)}" width="${bw - 2}" height="${T + ph - Y(v)}"/>`; }));
  } else {
    const X = v => L + (v - x.min) / (x.max - x.min) * pw;
    for (let v = x.min; v <= x.max + 1e-9; v += x.step) g += `<line y1="${T}" y2="${T + ph}" x1="${X(v)}" x2="${X(v)}" class="gl"/><text x="${X(v)}" y="${T + ph + 20}" text-anchor="middle">${nf(v)}</text>`;
    f.series.forEach((s, k) => { const pts = s.points.slice().sort((a, b) => a[0] - b[0]); lines += `<polyline class="ln" stroke-dasharray="${DASH[k]}" points="${pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}"/>`; marks += `<g class="pt">${pts.map(p => SH[k](X(p[0]), Y(p[1]))).join('')}</g>`; });
  }
  const key = f.series.length > 1 ? `<g class="key">${f.series.map((s, k) => `<g transform="translate(${L + 12 + f.series.slice(0, k).reduce((n, o) => n + Math.max(170, 60 + (o.name || '').length * 7.6), 0)},${T + 10})">${f.type === 'bar' ? `<rect class="bar s${k}" x="0" y="-8" width="16" height="12"/>` : `<line x1="0" x2="26" y1="-2" y2="-2" class="ln" stroke-dasharray="${DASH[k]}"/><g class="pt">${SH[k](13, -2)}</g>`}<text x="${f.type === 'bar' ? 22 : 32}" y="2">${esc(s.name || '')}</text></g>`).join('')}</g>` : '';
  return `<svg class="sq-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(f.caption || f.id)}">${g}<line x1="${L}" x2="${L + pw}" y1="${T + ph}" y2="${T + ph}" class="ax"/><line x1="${L}" x2="${L}" y1="${T}" y2="${T + ph}" class="ax"/>${lines}${marks}${key}<text x="${L + pw / 2}" y="${H - 14}" text-anchor="middle" class="al">${esc(x.label || '')}</text><text transform="translate(18 ${T + ph / 2}) rotate(-90)" text-anchor="middle" class="al">${esc(y.label)}</text></svg>`;
}
// draw the lettered diagrams in a page: the labels named in "letters" become A, B, C…; every other label is hidden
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
    const done = new Set();   // a label drawn twice gets its letter once
    svg.querySelectorAll('text').forEach(t => { const k = want[t.textContent.trim().toLowerCase()]; if (k && !done.has(k)) { done.add(k); t.textContent = k; t.classList.add('sq-letter'); } else t.style.display = 'none'; });
  });
}
