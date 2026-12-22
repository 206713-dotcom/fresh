/* Fresh IELTS: the pictures the lessons (subjects/ielts) and the Test Room (subjects/ielts-test) share.
   window.IELTSDraw = { chart(c), plan(p), ICONS, KINDS }: each returns html. The look is in ../draw.css.
   chart c: { type: 'line' | 'bar' | 'pie' | 'table', title, unit, x: [labels], series: [{ name, data: [numbers] }] }
            { type: 'process', title, steps: [{ i: icon, t: 'what happens', n: 'detail' (optional), out: ['what comes out', …] (optional) }] }
            { type: 'maps', title, plans: [PLAN, PLAN] }
   PLAN:    { w, h, title, compass: [x, y] (optional), areas: [{ shape: 'rect' | 'ellipse' | 'path', x, y, w, h | rx, ry | d, kind, t (label, \n for a new line), at: [x, y] (label place) }],
              paths: ['M…'] (walking paths and roads), thin: ['M…'] (a footpath, dashed), start: { x, y, t }, spots: [['A', x, y], …] (the letters to choose from) }
   Text is drawn large, because a plan 640 wide is shown about 330 wide on a phone. */
(function (root) {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PAL = ['#0f766e', '#c2571a', '#3b5ba9', '#8a4fb5', '#8a6a12', '#b03a5b'];

  /* ---------- processes: a numbered card for each stage ---------- */
  const ICONS = {
    tree: '<path d="M12 21v-7M12 14c-4.5 0-7-2.4-7-5.5S8 3 12 3s7 2.4 7 5.5-2.5 5.5-7 5.5zM12 17l3-2.5"/><path d="M9 8.5h.01M12 6.5h.01M14.5 9.5h.01"/>',
    truck: '<path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3.5 3.5v2.5h-7.5z"/><circle cx="7" cy="17" r="1.9"/><circle cx="17.5" cy="17" r="1.9"/>',
    wash: '<path d="M3 13h18l-2 7H5z"/><path d="M7.5 3.5c1.3 1.7 2 2.7 2 3.6a2 2 0 0 1-4 0c0-.9.7-1.9 2-3.6zM16.5 3.5c1.3 1.7 2 2.7 2 3.6a2 2 0 0 1-4 0c0-.9.7-1.9 2-3.6z"/>',
    crush: '<circle cx="8" cy="9" r="5"/><circle cx="16.5" cy="10.5" r="3.5"/><path d="M3 17.5h18M5 20.5h14"/>',
    press: '<path d="M12 3v8M8.5 7.5 12 11l3.5-3.5M4 13h16v3H4zM6 16v4.5h12V16"/>',
    stir: '<path d="M4 9h16l-1.5 9a2.5 2.5 0 0 1-2.5 2.5H8A2.5 2.5 0 0 1 5.5 18z"/><path d="M13 16 17.5 3M8.5 13.5c1.5 1 5.5 1 7 0"/>',
    spin: '<circle cx="12" cy="12" r="3"/><path d="M4 12a8 8 0 0 1 13.5-5.8M20 12a8 8 0 0 1-13.5 5.8"/><path d="M17.8 2.8v3.7h-3.7M6.2 21.2v-3.7h3.7"/>',
    filter: '<path d="M4 4h16l-6 7.5V17l-4 2.5v-8z"/><path d="M12 21.5h.01"/>',
    heat: '<path d="M12 3c3.5 3.5 5.5 6 5.5 9.5a5.5 5.5 0 0 1-11 0c0-1.8.8-3.2 2-4.5.4 1.3 1 2 2 2.5C10.3 7.8 10.8 5.5 12 3z"/>',
    tank: '<path d="M6 6c0-1.7 2.7-3 6-3s6 1.3 6 3v12c0 1.7-2.7 3-6 3s-6-1.3-6-3z"/><path d="M6 6c0 1.7 2.7 3 6 3s6-1.3 6-3M12 14v3"/>',
    bottle: '<path d="M10 2.5h4V7c0 1.5 2.5 2.5 2.5 5v7.5a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2V12c0-2.5 2.5-3.5 2.5-5z"/><path d="M7.5 13.5h9M7.5 17.5h9"/>',
    shop: '<path d="M3.5 9.5 5 4h14l1.5 5.5M5 10v10.5h14V10M3.5 9.5c0 3 4.2 3 4.2 0 0 3 4.3 3 4.3 0 0 3 4.3 3 4.3 0 0 3 4.2 3 4.2 0"/><path d="M10 20.5v-5h4v5"/>'
  };
  function process(c, cap) {
    return `<figure class="chart">${cap}<ol class="proc">${c.steps.map((s, i) => `<li><span class="proc-top"><b>${i + 1}</b><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[s.i] || ''}</svg></span><span class="proc-t">${esc(s.t)}</span>${s.n ? `<small>${esc(s.n)}</small>` : ''}${s.out ? `<ul>${s.out.map(o => `<li>${esc(o)}</li>`).join('')}</ul>` : ''}</li>`).join('')}</ol></figure>`;
  }

  /* ---------- plans and maps, seen from above ---------- */
  const KINDS = { water: ['#d3e8f1', '#7fb0c6'], wood: ['#dcebd3', '#94b581'], field: ['#f4efd6', '#cfc490'], room: ['#ffffff', '#35585a'], built: ['#e6e2dc', '#8d8377'], ground: ['#f7faf5', '#35585a'] };
  const words = (t, x, y, size, w) => { const L = String(t).split('\n'); return `<text x="${x}" y="${y - (L.length - 1) * size * 0.56 + size * 0.35}" text-anchor="middle" font-size="${size}"${w ? ` font-weight="${w}"` : ''} fill="#0c2b2a">${L.map((l, i) => `<tspan x="${x}"${i ? ` dy="${size * 1.12}"` : ''}>${esc(l)}</tspan>`).join('')}</text>`; };
  function plan(p, plain) {
    const areas = (p.areas || []).map(a => { const [f, s] = KINDS[a.kind] || KINDS.room, st = `fill="${f}" stroke="${s}" stroke-width="2"`;
      const box = a.shape === 'ellipse' ? `<ellipse cx="${a.x}" cy="${a.y}" rx="${a.rx}" ry="${a.ry}" ${st}/>` : a.shape === 'path' ? `<path d="${a.d}" ${st}/>` : `<rect x="${a.x}" y="${a.y}" width="${a.w}" height="${a.h}" rx="3" ${st}/>`;
      const at = a.at || (a.shape === 'ellipse' ? [a.x, a.y] : [a.x + (a.w || 0) / 2, a.y + (a.h || 0) / 2]);
      return { box, label: a.t ? words(a.t, at[0], at[1], a.size || 19) : '' }; });
    const paths = (p.paths || []).map(d => `<path d="${d}" fill="none" stroke="#b9c9c2" stroke-width="15" stroke-linecap="butt"/>`).join('') + (p.paths || []).map(d => `<path d="${d}" fill="none" stroke="#fdfdf8" stroke-width="11" stroke-linecap="butt"/>`).join('') + (p.thin || []).map(d => `<path d="${d}" fill="none" stroke="#0c2b2a" stroke-width="4" stroke-dasharray="9 6"/>`).join('');
    const spots = (p.spots || []).map(([k, x, y]) => `<circle cx="${x}" cy="${y}" r="19" fill="#0c2b2a"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-size="21" font-weight="500" fill="#fff">${esc(k)}</text>`).join('');
    const S = p.start, start = S ? `<path d="M${S.x - 11} ${S.y + 2}h22l-11 -17z" fill="#c2571a"/>` + words(S.t, S.tx || S.x, S.ty || S.y + 20, 19, 500) : '';
    const C = p.compass, comp = C ? `<g stroke="#0c2b2a" stroke-width="2" fill="none"><path d="M${C[0]} ${C[1] + 20}v-34M${C[0] - 6} ${C[1] - 5}l6 -9 6 9"/></g>` + words('N', C[0], C[1] - 25, 18, 500) : '';
    const svg = `<svg class="plan" viewBox="0 0 ${p.w} ${p.h + (S && !S.ty ? 34 : 0)}" role="img" aria-label="${esc((p.title || 'Plan') + (p.alt ? '. ' + p.alt : ''))}"><rect x="8" y="8" width="${p.w - 16}" height="${p.h - 16}" rx="4" fill="${KINDS.ground[0]}" stroke="${KINDS.ground[1]}" stroke-width="2.5"/>${areas.map(a => a.box).join('')}${paths}${areas.map(a => a.label).join('')}${start}${comp}${spots}</svg>`;
    return plain ? svg : `<figure class="chart">${p.title ? `<figcaption>${esc(p.title)}</figcaption>` : ''}${svg}</figure>`;
  }

  /* ---------- charts ---------- */
  function chart(c) {
    const cap = `<figcaption>${esc(c.title)}${c.unit ? ` <span>(${esc(c.unit)})</span>` : ''}</figcaption>`;
    if (c.type === 'process') return process(c, cap);
    if (c.type === 'maps') return `<figure class="chart">${cap}<div class="maps">${c.plans.map(p => `<div><b>${esc(p.title)}</b>${plan(p, true)}</div>`).join('')}</div></figure>`;
    const grid = `<div class="tb"><table><thead><tr><th></th>${c.x.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${c.series.map(s => `<tr><th>${esc(s.name)}</th>${s.data.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    if (c.type === 'table') return `<figure class="chart">${cap}${grid}</figure>`;
    const legend = names => `<ul class="legend">${names.map((n, i) => `<li><i style="background:${PAL[i % PAL.length]}"></i>${esc(n)}</li>`).join('')}</ul>`;
    if (c.type === 'pie') {
      const pies = c.series.map(s => { const tot = s.data.reduce((a, b) => a + b, 0) || 1; let a0 = -Math.PI / 2;
        const segs = s.data.map((v, i) => { const a1 = a0 + v / tot * Math.PI * 2, big = a1 - a0 > Math.PI ? 1 : 0, p = (a, r) => [(60 + r * Math.cos(a)).toFixed(2), (60 + r * Math.sin(a)).toFixed(2)].join(' '), mid = (a0 + a1) / 2;
          const out = `<path d="M60 60 L${p(a0, 54)} A54 54 0 ${big} 1 ${p(a1, 54)} Z" fill="${PAL[i % PAL.length]}" stroke="#fff" stroke-width="1"/>${v / tot > 0.06 ? `<text x="${(60 + 38 * Math.cos(mid)).toFixed(1)}" y="${(60 + 38 * Math.sin(mid) + 3).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="500" fill="#fff">${v}</text>` : ''}`; a0 = a1; return out; }).join('');
        return `<div class="pie"><svg viewBox="0 0 120 120" role="img" aria-label="${esc(s.name + ': ' + s.data.map((v, i) => c.x[i] + ' ' + v).join(', '))}">${segs}</svg><b>${esc(s.name)}</b></div>`; }).join('');
      return `<figure class="chart">${cap}<div class="pies">${pies}</div>${legend(c.x)}</figure>`;
    }
    const W = 640, H = 340, L = 46, R = 14, Tp = 14, B = 44, all = c.series.flatMap(s => s.data), max = Math.max(...all, 1);
    const step = (() => { const raw = max / 5, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p; })(), top = Math.ceil(max / step) * step;
    const y = v => Tp + (H - Tp - B) * (1 - v / top), n = c.x.length, bw = (W - L - R) / n;
    let g = ''; for (let v = 0; v <= top + 1e-9; v += step) g += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#dfe7e5"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#5b6f6d">${+v.toFixed(2)}</text>`;
    const xl = c.x.map((x, i) => `<text x="${L + bw * (i + 0.5)}" y="${H - B + 18}" text-anchor="middle" font-size="12" fill="#35585a">${esc(x)}</text>`).join('');
    let marks = '';
    if (c.type === 'bar') { const k = c.series.length, w = Math.min(34, bw * 0.8 / k); c.series.forEach((s, si) => s.data.forEach((v, i) => { const x = L + bw * (i + 0.5) - w * k / 2 + w * si; marks += `<rect x="${x.toFixed(1)}" y="${y(v).toFixed(1)}" width="${(w - 2).toFixed(1)}" height="${(H - B - y(v)).toFixed(1)}" fill="${PAL[si % PAL.length]}"><title>${esc(s.name)}, ${esc(c.x[i])}: ${v}</title></rect>`; })); }
    else c.series.forEach((s, si) => { const pts = s.data.map((v, i) => [L + bw * (i + 0.5), y(v)]); marks += `<polyline points="${pts.map(p => p.map(z => z.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${PAL[si % PAL.length]}" stroke-width="2.5"/>` + pts.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="${PAL[si % PAL.length]}"><title>${esc(s.name)}, ${esc(c.x[i])}: ${s.data[i]}</title></circle>`).join(''); });
    const tb = `<details class="chart-data"><summary>The figures as a table</summary><div class="tb"><table><thead><tr><th></th>${c.x.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${c.series.map(s => `<tr><th>${esc(s.name)}</th>${s.data.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`;
    return `<figure class="chart">${cap}<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(c.title)}">${g}<line x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}" stroke="#35585a"/>${marks}${xl}</svg>${legend(c.series.map(s => s.name))}${tb}</figure>`;
  }

  root.IELTSDraw = { chart, plan, ICONS, KINDS };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.IELTSDraw;
})(typeof window !== 'undefined' ? window : globalThis);
