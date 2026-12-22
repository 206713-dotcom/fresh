/* Fresh A Level: the drawings a lesson can describe in one line of text (graphs, flows, cycles, scales) as inline SVG or
   HTML. Colours come from al.css (--on, --on2, --ink), so they follow the subject and the dark screen. */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const plain = s => String(s).replace(/\*\*/g, '').replace(/_\{([^}]*)\}|\^\{([^}]*)\}/g, '$1$2');
  const r1 = n => Math.round(n * 10) / 10;

  // a smooth curve that never overshoots its points (monotone cubic); vertical runs are drawn straight
  function path(pts) {
    if (pts.length < 3 || pts.some((p, i) => i && p[0] <= pts[i - 1][0])) return 'M' + pts.map(p => p.map(r1).join(' ')).join('L');
    const n = pts.length, d = [], m = [];
    for (let i = 0; i < n - 1; i++) d.push((pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0]));
    m[0] = d[0]; m[n - 1] = d[n - 2];
    for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
    let s = 'M' + r1(pts[0][0]) + ' ' + r1(pts[0][1]);
    for (let i = 0; i < n - 1; i++) { const h = (pts[i + 1][0] - pts[i][0]) / 3; s += 'C' + [pts[i][0] + h, pts[i][1] + m[i] * h, pts[i + 1][0] - h, pts[i + 1][1] - m[i + 1] * h, pts[i + 1][0], pts[i + 1][1]].map(r1).join(' '); }
    return s;
  }
  // splits a label into lines of about n letters
  const wrap = (s, n) => plain(s).split(' ').reduce((a, w) => { const k = a.length - 1; if (a[k] && (a[k] + ' ' + w).length > n) a.push(w); else a[k] = a[k] ? a[k] + ' ' + w : w; return a; }, ['']);

  function plot(title, xl, yl, S) {
    const W = 460, H = 320, L = 46, R = 18, T = 34, B = 46, X = v => L + v / 10 * (W - L - R), Y = v => H - B - v / 10 * (H - T - B);
    const curves = S.filter(s => !s.dot), dots = S.filter(s => s.dot);
    let o = `<path class="ax" d="M${L} ${T - 8}V${H - B}H${W - R}"/>`;
    dots.forEach(s => { const [x, y] = s.pts[0]; o += `<path class="guide" d="M${r1(X(x))} ${H - B}V${r1(Y(y))}H${L}"/>`; });
    curves.forEach((s, i) => { o += `<path class="cv c${i % 4}" d="${path(s.pts.map(p => [X(p[0]), Y(p[1])]))}"/>`; });
    dots.forEach(s => { const [x, y] = s.pts[0], left = x > 7; o += `<circle class="dot" cx="${r1(X(x))}" cy="${r1(Y(y))}" r="4.5"/><text class="halo" x="${r1(X(x) + (left ? -9 : 9))}" y="${r1(Y(y) - 9)}" text-anchor="${left ? 'end' : 'start'}">${esc(plain(s.name))}</text>`; });
    o += `<text class="al" x="${(L + W - R) / 2}" y="${H - 12}" text-anchor="middle">${esc(plain(xl))}</text><text class="al" x="14" y="${T - 18}">${esc(plain(yl))}</text>`;
    const key = curves.map((s, i) => `<li class="c${i % 4}">${esc(plain(s.name))}</li>`).join('');
    return `<figure class="al-fig plot"><figcaption>${esc(plain(title))}</figcaption><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc('Graph: ' + plain(title) + '. ' + plain(yl) + ' against ' + plain(xl) + '.')}">${o}</svg>${key ? `<ul class="al-key">${key}</ul>` : ''}</figure>`;
  }
  const flow = (title, steps, rich) => `<figure class="al-fig"><figcaption>${rich(title)}</figcaption><ol class="al-flow">${steps.map(s => `<li><span>${rich(s)}</span></li>`).join('')}</ol></figure>`;
  function cycle(title, st) {
    const n = st.length, W = 460, H = 360, cx = W / 2, cy = H / 2, rx = 150, ry = 128, at = a => [cx + rx * Math.sin(a), cy - ry * Math.cos(a)];
    let o = '';
    st.forEach((s, i) => {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n, g = Math.PI / n * .42, p = at((a + b) / 2 - g / 3), e = at((a + b) / 2 + g / 3);
      o += `<path class="arc" marker-end="url(#al-ar)" d="M${p.map(r1).join(' ')}A${rx} ${ry} 0 0 1 ${e.map(r1).join(' ')}"/>`;
      const [x, y] = at(a), t = wrap(s, 19), h = t.length * 16 + 14, w = Math.max(...t.map(l => l.length)) * 7.3 + 20, X = Math.max(w / 2 + 2, Math.min(W - w / 2 - 2, x)), Y = Math.max(h / 2 + 2, Math.min(H - h / 2 - 2, y));
      o += `<rect class="box" x="${r1(X - w / 2)}" y="${r1(Y - h / 2)}" width="${r1(w)}" height="${h}" rx="10"/>` + t.map((l, k) => `<text x="${r1(X)}" y="${r1(Y - h / 2 + 20 + k * 16)}" text-anchor="middle">${esc(l)}</text>`).join('');
    });
    return `<figure class="al-fig"><figcaption>${esc(plain(title))}</figcaption><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc('Cycle: ' + st.map(plain).join(', then ') + ', and back to the start.')}"><defs><marker id="al-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="tip" d="M0 0L10 5L0 10z"/></marker></defs>${o}</svg></figure>`;
  }
  const scale = (title, l, r, pts, rich) => `<figure class="al-fig"><figcaption>${rich(title)}</figcaption><div class="al-scale"><p><span>${rich(l)}</span><span>${rich(r)}</span></p><ol>${pts.slice().sort((a, b) => a[1] - b[1]).map(p => `<li style="--at:${p[1]}%"><span>${rich(p[0])}</span></li>`).join('')}</ol></div></figure>`;
  window.ALDraw = { plot, flow, cycle, scale, esc };
})();
