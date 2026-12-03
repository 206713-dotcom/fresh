/* EcBiz Business: draws the Business app's one-page revision sheets (data/one-page-sheets.json) as visuals:
   formulas, flows, comparisons, tables, Maslow's pyramid, an organisation chart and more. The words are the
   sheets' own; only the drawing is new. */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const P = {
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
    alert: '<path d="M12 4 21 19.5H3z"/><path d="M12 10v4.5M12 17v.5"/>',
    cycle: '<path d="M19 12a7 7 0 0 1-12.2 4.7M5 12a7 7 0 0 1 12.2-4.7"/><path d="M17.5 3.5v4h-4M6.5 20.5v-4h4"/>',
    users: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5c.6-3.3 2.8-5 5.5-5s4.9 1.7 5.5 5"/><circle cx="16.5" cy="9.5" r="2.5"/><path d="M15.5 14.6c2.6-.3 4.5 1.3 5 4.4"/>',
    mountain: '<path d="M2.5 19.5 9 8l4 6.5 2.5-3.5 6 8.5z"/><path d="m7.4 10.8 1.6 1.4 1.6-1.4"/>',
    factory: '<path d="M3 20V10l5 3V10l5 3V6h3v14z"/><path d="M16 9h4v11h-4M3 20h18"/>',
    spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>',
    layers: '<path d="m12 4 9 4.5-9 4.5-9-4.5z"/><path d="m3 12.5 9 4.5 9-4.5M3 16.5 12 21l9-4.5"/>',
    arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    clipboard: '<rect x="5" y="4.5" width="14" height="16" rx="2"/><path d="M9 4.5h6v3H9zM8.5 12h7M8.5 15.5h5"/>',
    landmark: '<path d="M3 9.5 12 4l9 5.5zM5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20.5h18"/>',
    zap: '<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>',
    lightbulb: '<path d="M9 17.5h6M10 20.5h4"/><path d="M12 3.5a6 6 0 0 0-3.5 10.9V16h7v-1.6A6 6 0 0 0 12 3.5z"/>',
    scale: '<path d="M12 4v16M7 20h10M5 7h14"/><path d="m5 7-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
    shield: '<path d="M12 3.5 19.5 6v6c0 4.5-3.2 7.7-7.5 9-4.3-1.3-7.5-4.5-7.5-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    coins: '<ellipse cx="9" cy="7" rx="5.5" ry="2.5"/><path d="M3.5 7v4c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5V7"/><path d="M9.5 15.7c.9 1 2.9 1.8 5 1.8 3 0 5.5-1.1 5.5-2.5v-4c0-1.2-1.8-2.2-4.3-2.4"/>',
    trending: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    chart: '<path d="M4 4v16h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
    network: '<circle cx="12" cy="5.5" r="2.5"/><circle cx="5.5" cy="18" r="2.5"/><circle cx="18.5" cy="18" r="2.5"/><path d="M12 8v4M12 12l-5 4M12 12l5 4"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.8 9h16.4M3.8 15h16.4M12 3.5c-2.4 2.6-3.6 5.4-3.6 8.5s1.2 5.9 3.6 8.5c2.4-2.6 3.6-5.4 3.6-8.5S14.4 6.1 12 3.5z"/>',
    check: '<circle cx="12" cy="12" r="8.5"/><path d="m8 12.3 2.8 2.7L16 9.5"/>',
    package: '<path d="m12 3.5 8 4.5v8l-8 4.5-8-4.5V8z"/><path d="m4 8 8 4.5L20 8M12 12.5v8M8 5.7l8 4.5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
    megaphone: '<path d="M4 10v4h3l9 5V5L7 10z"/><path d="M7 14l1.5 5.5h2.5L10 15M19 9.5a3 3 0 0 1 0 5"/>',
    tag: '<path d="M3.5 12.5V4h8.5l8.5 8.5-8.5 8.5z"/><circle cx="8" cy="8.5" r="1.4"/>',
    truck: '<path d="M2.5 6.5h11v10h-11zM13.5 10h4l3 3.5v3h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    cash: '<rect x="2.5" y="6.5" width="19" height="11" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/>',
    calculator: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8v3H8zM8.5 13.5h.5M12 13.5h.5M15.5 13.5h.5M8.5 17h.5M12 17h.5M15.5 17h.5"/>',
    recycle: '<path d="m7 19.5-3-5 2.5-4.3M17 19.5h-6M9.5 5.5l3-1.5 3 5.2M6.5 10.2 4 9M18.5 13.5l2 4-3.5 2M14.5 9.2l1.5-2.7"/>',
    message: '<path d="M4 5.5h16v10H10l-4.5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    briefcase: '<rect x="3" y="7.5" width="18" height="12" rx="2"/><path d="M9 7.5V5h6v2.5M3 12.5h18"/>',
    banknote: '<rect x="2.5" y="6.5" width="19" height="11" rx="2"/><path d="M12 9v6M10 10.5c0-1 4-1 4 0s-4 1.5-4 3 4 1 4 0"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    handshake: '<path d="m2.5 11 4-4 4 2 3-2 4 1.5 4 3.5"/><path d="m6.5 13 3.5 3.5a1.4 1.4 0 0 0 2-2l1 1a1.4 1.4 0 0 0 2-2l.5.5a1.4 1.4 0 0 0 2-2l-4-4M2.5 11l4 2"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    leaf: '<path d="M5 19C5 10 10 5 20 4c-1 10-6 15-15 15z"/><path d="M5 19 13 11"/>',
    store: '<path d="M4 9.5 5.5 4.5h13L20 9.5M4 9.5h16v1a2.7 2.7 0 0 1-5.3 0 2.7 2.7 0 0 1-5.4 0 2.7 2.7 0 0 1-5.3 0z"/><path d="M5.5 12.5v8h13v-8M10 20.5v-5h4v5"/>',
  };
  const icon = n => `<svg class="sh-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.spark}</svg>`;
  const tone = t => ` data-tone="${esc(t || 'green')}"`;
  const head = v => `<h4 class="sh-title">${esc(v.title)}</h4>`;
  const note = v => v.note ? `<p class="sh-note">${md(v.note)}</p>` : '';

  function maslowSvg(stages) {
    const n = stages.length, W = 520, H = 300, rows = stages.map((s, i) => { const k = n - 1 - i, top = 20 + k * (H - 30) / n, bot = top + (H - 30) / n - 4, half = u => 30 + (W / 2 - 30) * (u - 20) / (H - 30); return `<g class="mz" data-tone="${esc(s.tone)}"><path pathLength="1" d="M${W / 2 - half(top)} ${top}H${W / 2 + half(top)}L${W / 2 + half(bot)} ${bot}H${W / 2 - half(bot)}Z"/><text x="${W / 2}" y="${(top + bot) / 2 + 5}" text-anchor="middle">${esc(s.title)}</text></g>`; }).join('');
    return `<svg class="sh-svg maslow-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Maslow's hierarchy of needs as a pyramid">${rows}</svg>`;
  }
  function orgSvg() {
    const W = 560, H = 256, box = (x, y, t, k) => `<g class="org" data-k="${k}"><rect x="${x - 62}" y="${y - 17}" width="124" height="34" rx="9"/><text x="${x}" y="${y + 5}" text-anchor="middle">${t}</text></g>`, link = (x1, y1, x2, y2) => `<path pathLength="1" class="org-l" d="M${x1} ${y1 + 17}V${(y1 + y2) / 2}H${x2}V${y2 - 17}"/>`;
    const L1 = [[280, 32, 'Managing director']], L2 = [[110, 112, 'Marketing'], [280, 112, 'Operations'], [450, 112, 'Finance']], L3 = [[140, 192, 'Supervisor'], [280, 192, 'Supervisor'], [420, 192, 'Supervisor']];
    return `<svg class="sh-svg org-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="An organisation chart: a managing director, three department managers, and three supervisors under operations">${L2.map(b => link(280, 32, b[0], b[1])).join('')}${L3.map(b => link(280, 112, b[0], b[1])).join('')}<path class="org-chain" pathLength="1" d="M520 32V192"/><text class="org-cap" x="530" y="112" transform="rotate(90 530 112)" text-anchor="middle">Chain of command</text><path class="org-span" d="M140 226H420"/><text class="org-cap" x="280" y="244" text-anchor="middle">Span of control: 3</text>${L1.map(b => box(...b, 1)).join('')}${L2.map(b => box(...b, 2)).join('')}${L3.map(b => box(...b, 3)).join('')}</svg>`;
  }
  const stagesHtml = st => `<ol class="sh-stages">${st.map((s, i) => `<li${tone(s.tone)}><i>${i + 1}</i><b>${esc(s.title)}</b><span>${md(s.text)}</span>${s.meta ? `<em>${md(s.meta)}</em>` : ''}</li>`).join('')}</ol>`;

  const R = {
    formula: v => `${head(v)}<div class="sh-formula">${v.tokens.map(t => t.kind === 'operator' ? `<span class="op">${esc(t.value)}</span>` : `<span class="tok ${t.kind}"><b>${esc(t.label)}</b><small>${esc(t.text)}</small></span>`).join('')}</div>${note(v)}`,
    quad: v => `${head(v)}<div class="sh-quad">${v.items.map(i => `<div class="sh-card"${tone(i.tone)}>${icon(i.icon)}<b>${esc(i.title)}</b>${i.meta ? `<em>${esc(i.meta)}</em>` : ''}<span>${md(i.text)}</span></div>`).join('')}</div>${note(v)}`,
    pills: v => `${head(v)}<div class="sh-quad" style="--cols:${v.columns || 4}">${v.items.map(i => `<div class="sh-card"${tone(i.tone)}>${icon(i.icon)}<b>${esc(i.title)}</b><span>${md(i.text)}</span></div>`).join('')}</div>${note(v)}`,
    flow: v => `${head(v)}<ol class="sh-flow">${v.steps.map(s => `<li>${icon(s.icon)}<b>${esc(s.title)}</b><span>${md(s.text)}</span></li>`).join('')}</ol>${note(v)}`,
    contrast: v => `${head(v)}<div class="sh-contrast" style="--cols:${v.columns.length}">${v.columns.map(c => `<div class="sh-col"${tone(c.tone)}><header>${icon(c.icon)}<div><b>${esc(c.title)}</b>${c.subtitle ? `<small>${esc(c.subtitle)}</small>` : ''}</div></header><ul>${c.items.map(i => `<li>${md(i)}</li>`).join('')}</ul></div>`).join('')}</div>${note(v)}`,
    table: v => `${head(v)}<div class="sh-table"><table><thead><tr>${v.headers.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${v.rows.map(r => `<tr>${r.map((x, i) => i ? `<td>${md(x)}</td>` : `<th scope="row">${md(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>${note(v)}`,
    metrics: v => `${head(v)}<div class="sh-metrics">${v.items.map(i => `<div class="sh-metric"><b>${esc(i.label)}</b><code>${esc(i.formula)}</code>${i.note ? `<span>${md(i.note)}</span>` : ''}</div>`).join('')}</div>${note(v)}`,
    channels: v => `${head(v)}<div class="sh-channels">${v.channels.map(c => `<div><b>${esc(c.label)}</b><ol>${c.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>`).join('')}</div>${note(v)}`,
    waterfall: v => `${head(v)}<ol class="sh-water">${v.steps.map(s => `<li${tone(s.tone)}><b>${esc(s.label)}</b><span>${esc(s.formula)}</span></li>`).join('')}</ol>${note(v)}`,
    externality: v => `${head(v)}<div class="sh-ext"><div class="sh-col" data-tone="rose"><header>${icon('alert')}<div><b>External costs</b></div></header><ul>${v.costs.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div><div class="sh-ext-mid">${icon('factory')}<b>The business</b></div><div class="sh-col" data-tone="green"><header>${icon('check')}<div><b>External benefits</b></div></header><ul>${v.benefits.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div></div>${note(v)}`,
    chart: v => `${head(v)}${v.chart === 'maslow' ? `<div class="sh-maslow">${maslowSvg(v.stages)}${stagesHtml(v.stages.slice().reverse())}</div>` : v.chart === 'orgChart' ? orgSvg() : v.stages ? stagesHtml(v.stages) : ''}${note(v)}`,
  };
  function visual(v) { const r = R[v.kind]; if (!r) return ''; try { const content = r(v); const isWideChart = v.wide && (v.chart === 'orgChart' || v.chart === 'maslow'); const hint = isWideChart ? `<p class="sh-swipe-hint">Swipe to see the whole chart</p>` : ''; if (isWideChart) { const titleMatch = content.match(/<h4[^>]*>.*?<\/h4>/); const title = titleMatch ? titleMatch[0] : ''; const rest = titleMatch ? content.replace(titleMatch[0], '') : content; return `<figure class="sheet-v wide" data-kind="${esc(v.kind)}">${title}<div class="sh-scroll-wrap">${rest}</div>${hint}</figure>`; } return `<figure class="sheet-v${v.wide ? ' wide' : ''}" data-kind="${esc(v.kind)}">${content}${hint}</figure>`; } catch (e) { return ''; } }
  function points(b) { return (b.points || []).length ? `<div class="sh-points">${b.points.map(p => `<div class="sh-point">${icon(p.icon)}<div><b>${esc(p.title)}</b><span>${md(p.text)}</span></div></div>`).join('')}</div>` : ''; }
  function block(b, label) { return `<section class="sheet-block"><header><span class="sh-code">${esc(label || b.code)}</span><div><p class="sh-eyebrow">${esc(b.eyebrow || '')}</p><h3>${esc(b.title)}</h3></div></header><div class="sh-visuals">${(b.visuals || []).map(visual).join('')}</div>${points(b)}${b.takeaway ? `<p class="sh-take"><span>Takeaway</span>${md(b.takeaway)}</p>` : ''}</section>`; }
  window.Sheets = { block, visual, points, icon, md, esc };
})();
