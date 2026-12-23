// Redrawn "Picture it" diagrams for Coordinated Science chem lessons. Each entry replaces the older one in diagrams.js.
// {title, caption, svg}: svg is a full <svg class="dg dg2" viewBox="0 0 720 H"> string. Self-contained: small drawing kit below.

/* ---------- drawing kit ---------- */
const INK = '#0c2a1a', LEAD = '#5b7568', NOTE = '#4f6a5c', ACC = '#d9772b', GE = '#8fbad2', EB = '#2f6bd8', EX = '#d9483b';
const COL = {C: '#555c66', H: '#eef1f4', O: '#e0483e', N: '#3f6fd8', Cl: '#5cb84f', Na: '#8f72d9', Br: '#a8432f', I: '#5b2a6e', Cu: '#c8743a', Fe: '#8a9098', Mg: '#c4cad1', Zn: '#a7b7c4', Pb: '#7a8190', Al: '#c0c7cf', S: '#e6c13a', K: '#b28be0', Li: '#d6a7e8', Ca: '#d9d3c4', metal: '#9aa6b4'};
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const r1 = n => Math.round(n * 10) / 10;
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return hex(A.map((v, i) => v + (B[i] - v) * t)); };
const lt = (c, t) => mix(c, '#ffffff', t), dk = (c, t) => mix(c, '#000000', t);
const lum = c => { const [r, g, b] = rgb(c); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };
const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const tw = (s, sz = 15) => [...String(s)].length * sz * 0.52;

// text: o = {s size, w weight, a anchor, c colour, it, raw, op}
function T(x, y, s, o = {}) {
  const sz = o.s || 15;
  return `<text x="${r1(x)}" y="${r1(y)}" font-size="${sz}" font-weight="${o.w || 500}" text-anchor="${o.a || 'middle'}"${o.it ? ' font-style="italic"' : ''}${o.op ? ` opacity="${o.op}"` : ''} style="fill:${o.c || INK}">${o.raw ? s : esc(s)}</text>`;
}
const N = (x, y, s, o = {}) => T(x, y, s, {s: 13, c: NOTE, ...o});
const Hd = (x, y, s, o = {}) => T(x, y, s, {s: 16, w: 600, ...o});
function TL(x, y, lines, o = {}) { const lh = o.lh || (o.s || 15) * 1.3; return lines.map((l, i) => T(x, y + i * lh, l, o)).join(''); }
function NL(x, y, lines, o = {}) { return TL(x, y, lines, {s: 13, c: NOTE, lh: 17, ...o}); }
// label with leader line ending in a dot on the part (px,py)
function L(tx, ty, s, px, py, o = {}) {
  const a = o.a || (px < tx ? 'start' : px > tx ? 'end' : 'middle'), sz = o.s || 15;
  let lx = tx, ly = ty - sz * 0.33;
  const wd = Math.max(...[].concat(s).map(l => tw(l, sz)));
  if (a === 'start') lx = px > tx ? tx + wd + 6 : tx - 5; else if (a === 'end') lx = px < tx ? tx - wd - 6 : tx + 5; else ly = py > ty ? ty + 5 : ty - sz - 1;
  if (o.lx != null) lx = o.lx;
  if (o.ly != null) ly = o.ly;
  const txt = Array.isArray(s) ? TL(tx, ty, s, {...o, a}) : T(tx, ty, s, {...o, a});
  return `<line x1="${r1(lx)}" y1="${r1(ly)}" x2="${r1(px)}" y2="${r1(py)}" stroke="${LEAD}" stroke-width="1.2"/><circle cx="${r1(px)}" cy="${r1(py)}" r="2.5" fill="${LEAD}"/>` + txt;
}
// straight arrow
function A(x1, y1, x2, y2, o = {}) {
  const c = o.c || LEAD, w = o.w || 2, h = o.h || 7 + w * 2, an = Math.atan2(y2 - y1, x2 - x1);
  const bx = x2 - h * 0.75 * Math.cos(an), by = y2 - h * 0.75 * Math.sin(an);
  const p = [[x2, y2], [x2 - h * Math.cos(an - 0.42), y2 - h * Math.sin(an - 0.42)], [x2 - h * Math.cos(an + 0.42), y2 - h * Math.sin(an + 0.42)]].map(q => q.map(r1).join(',')).join(' ');
  return `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(bx)}" y2="${r1(by)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/><polygon points="${p}" fill="${c}"/>`;
}
// curved arrow (quadratic)
function CA(x1, y1, qx, qy, x2, y2, o = {}) {
  const c = o.c || LEAD, w = o.w || 2, h = o.h || 7 + w * 2, an = Math.atan2(y2 - qy, x2 - qx);
  const p = [[x2, y2], [x2 - h * Math.cos(an - 0.42), y2 - h * Math.sin(an - 0.42)], [x2 - h * Math.cos(an + 0.42), y2 - h * Math.sin(an + 0.42)]].map(q => q.map(r1).join(',')).join(' ');
  const ex = x2 - h * 0.7 * Math.cos(an), ey = y2 - h * 0.7 * Math.sin(an);
  return `<path d="M${r1(x1)},${r1(y1)} Q${r1(qx)},${r1(qy)} ${r1(ex)},${r1(ey)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/><polygon points="${p}" fill="${c}"/>`;
}
// key-fact pill
function P(cx, cy, s, o = {}) {
  const sz = o.s || 15, w = o.wd || tw(s, sz) + 36, h = sz + 17;
  return `<rect x="${r1(cx - w / 2)}" y="${r1(cy - h / 2)}" width="${r1(w)}" height="${h}" rx="${h / 2}" fill="#fdf0e2" stroke="#efc39b" stroke-width="1.5"/>` + T(cx, cy + sz * 0.36, s, {s: sz, w: 600, raw: o.raw});
}
const line = (x1, y1, x2, y2, c = LEAD, w = 1.5, ex = '') => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${ex}/>`;
const rect = (x, y, w, h, fill, stroke = 'none', sw = 1.5, rx = 0, ex = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${rx ? ` rx="${rx}"` : ''} fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${ex}/>`;
const circ = (x, y, r, fill, stroke = 'none', sw = 1.5, ex = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${ex}/>`;
const path = (d, fill, stroke = 'none', sw = 1.5, ex = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"${ex}/>`;
const ell = (x, y, rx, ry, fill, stroke = 'none', sw = 1.5, ex = '') => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${ex}/>`;

// one figure = one svg with its own prefixed gradient ids
function fig(id) {
  const p = id.replace(/\./g, '-'), defs = [], seen = new Set();
  const add = (k, s) => { if (!seen.has(k)) { seen.add(k); defs.push(s.replace('ID', `${p}-${k}`)); } return `url(#${p}-${k})`; };
  const F = {
    p,
    def: add,
    sg: c => add('s' + c.slice(1), `<radialGradient id="ID" cx="0.42" cy="0.38" r="0.68" fx="0.32" fy="0.27"><stop offset="0" stop-color="${lt(c, 0.75)}"/><stop offset="0.48" stop-color="${c}"/><stop offset="1" stop-color="${dk(c, 0.32)}"/></radialGradient>`),
    lg: c => add('l' + c.slice(1), `<linearGradient id="ID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lt(c, 0.3)}"/><stop offset="1" stop-color="${dk(c, 0.06)}"/></linearGradient>`),
    hg: c => add('h' + c.slice(1), `<linearGradient id="ID" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${dk(c, 0.28)}"/><stop offset="0.32" stop-color="${lt(c, 0.5)}"/><stop offset="0.6" stop-color="${c}"/><stop offset="1" stop-color="${dk(c, 0.36)}"/></linearGradient>`),
    vg: (c1, c2, k) => add('v' + k, `<linearGradient id="ID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`),
    xg: (c1, c2, k) => add('x' + k, `<linearGradient id="ID" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`),
    glass: () => add('glass', `<linearGradient id="ID" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfe7f4"/><stop offset="0.2" stop-color="#f7fcfe"/><stop offset="0.55" stop-color="#e3f2fa"/><stop offset="1" stop-color="#c3dfef"/></linearGradient>`),
    glow: c => add('g' + c.slice(1), `<radialGradient id="ID"><stop offset="0" stop-color="${c}" stop-opacity="0.85"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`),
    ball(x, y, r, c, lab, o = {}) {
      let s = circ(x, y, r, F.sg(c), dk(c, 0.42), r > 9 ? 1.2 : 1, o.op ? ` opacity="${o.op}"` : '');
      if (lab) { const sz = o.ls || Math.max(12, Math.round(r * 0.95)); s += T(x, y + sz * 0.36, lab, {s: sz, w: 600, c: o.lc || (lum(c) > 0.62 ? INK : '#fff')}); }
      return s;
    },
    svg: (h, label, body) => `<svg class="dg dg2" viewBox="0 0 720 ${h}" role="img" aria-label="${esc(label)}">${defs.length ? `<defs>${defs.join('')}</defs>` : ''}<g font-family="Jost, system-ui, sans-serif">${body}</g></svg>`
  };
  return F;
}

// ---- apparatus ----
// beaker: top-left (x,y), size w×h; o.lv liquid depth, o.c liquid colour, o.inner drawn over liquid
function beaker(F, x, y, w, h, o = {}) {
  const b = y + h, r = 9;
  const d = `M${x - 5},${y} Q${x},${y} ${x},${y + 7} L${x},${b - r} Q${x},${b} ${x + r},${b} L${x + w - r},${b} Q${x + w},${b} ${x + w},${b - r} L${x + w},${y + 7} Q${x + w},${y} ${x + w + 5},${y}`;
  let s = path(d + 'Z', F.glass(), 'none', 0, ' opacity="0.6"');
  if (o.lv) {
    const ly = b - o.lv, c = o.c || '#bfe0f5';
    s += path(`M${x + 1.5},${ly - 4} Q${x + 2},${ly} ${x + 9},${ly} L${x + w - 9},${ly} Q${x + w - 2},${ly} ${x + w - 1.5},${ly - 4} L${x + w - 1.5},${b - r} Q${x + w - 1.5},${b - 1.5} ${x + w - r},${b - 1.5} L${x + r},${b - 1.5} Q${x + 1.5},${b - 1.5} ${x + 1.5},${b - r}Z`, F.lg(c), 'none', 0, o.lop ? ` opacity="${o.lop}"` : '');
    s += path(`M${x + 1.5},${ly - 4} Q${x + 2},${ly} ${x + 9},${ly} L${x + w - 9},${ly} Q${x + w - 2},${ly} ${x + w - 1.5},${ly - 4}`, 'none', dk(c, 0.22), 1.4);
  }
  s += o.inner || '';
  if (o.grad) for (let i = 1; i <= 4; i++) s += line(x + w - 14, b - i * h / 5.2, x + w - 4, b - i * h / 5.2, '#9cc4da', 1.2);
  s += line(x + 6, y + 14, x + 6, b - 14, '#ffffff', 3, ' opacity="0.8"');
  return s + path(d, 'none', GE, 2);
}
// test tube: top-left (x,y), width w, height h (incl. round bottom)
function tube(F, x, y, w, h, o = {}) {
  const b = y + h, rr = w / 2;
  const d = `M${x - 3},${y} L${x},${y + 3} L${x},${b - rr} A${rr},${rr} 0 0 0 ${x + w},${b - rr} L${x + w},${y + 3} L${x + w + 3},${y}`;
  let s = path(d + 'Z', F.glass(), 'none', 0, ' opacity="0.6"');
  if (o.lv) {
    const ly = b - o.lv, c = o.c || '#bfe0f5', q = rr - 1.5;
    s += path(`M${x + 1.5},${ly - 3} Q${x + 2},${ly} ${x + 6},${ly} L${x + w - 6},${ly} Q${x + w - 2},${ly} ${x + w - 1.5},${ly - 3} L${x + w - 1.5},${b - rr} A${q},${q} 0 0 1 ${x + 1.5},${b - rr}Z`, F.lg(c), 'none', 0, o.lop ? ` opacity="${o.lop}"` : '');
    s += path(`M${x + 1.5},${ly - 3} Q${x + 2},${ly} ${x + 6},${ly} L${x + w - 6},${ly} Q${x + w - 2},${ly} ${x + w - 1.5},${ly - 3}`, 'none', dk(c, 0.22), 1.2);
  }
  s += o.inner || '';
  s += line(x + 4.5, y + 10, x + 4.5, b - rr - 4, '#ffffff', 2.5, ' opacity="0.8"');
  return s + path(d, 'none', GE, 2);
}
// conical flask: centre cx, neck top y, height h, base width bw, neck width nw
function flask(F, cx, y, h, bw, nw, o = {}) {
  const nh = h * 0.3, b = y + h, xl = cx - nw / 2, xr = cx + nw / 2;
  const side = yy => (yy - (y + nh)) / (b - (y + nh));
  const d = `M${xl - 4},${y} L${xl},${y + 4} L${xl},${y + nh} L${cx - bw / 2 + 3},${b - 7} Q${cx - bw / 2},${b} ${cx - bw / 2 + 9},${b} L${cx + bw / 2 - 9},${b} Q${cx + bw / 2},${b} ${cx + bw / 2 - 3},${b - 7} L${xr},${y + nh} L${xr},${y + 4} L${xr + 4},${y}`;
  let s = path(d + 'Z', F.glass(), 'none', 0, ' opacity="0.6"');
  if (o.lv) {
    const ly = b - o.lv, k = side(ly), hw = nw / 2 + (bw / 2 - 3 - nw / 2) * k - 1.5, c = o.c || '#bfe0f5';
    s += path(`M${r1(cx - hw)},${ly} L${r1(cx + hw)},${ly} L${cx + bw / 2 - 4.5},${b - 7} Q${cx + bw / 2 - 2},${b - 1.5} ${cx + bw / 2 - 9},${b - 1.5} L${cx - bw / 2 + 9},${b - 1.5} Q${cx - bw / 2 + 2},${b - 1.5} ${cx - bw / 2 + 4.5},${b - 7}Z`, F.lg(c), 'none', 0, o.lop ? ` opacity="${o.lop}"` : '');
    s += line(cx - hw, ly, cx + hw, ly, dk(c, 0.22), 1.3);
  }
  s += o.inner || '';
  s += line(xl + 4, y + 10, xl + 4, y + nh - 4, '#ffffff', 2.5, ' opacity="0.8"');
  return s + path(d, 'none', GE, 2);
}
// Bunsen burner: centre cx, bottom by; o.flame 'blue' | 'yellow' | 'none'
function bunsen(F, cx, by, o = {}) {
  const top = by - (o.h || 64);
  let s = path(`M${cx - 26},${by} L${cx - 20},${by - 9} L${cx + 20},${by - 9} L${cx + 26},${by}Z`, F.hg('#7d8794'), dk('#7d8794', 0.35), 1.2);
  s += rect(cx - 7, top, 14, by - 9 - top, F.hg('#a9b3bd'), dk('#a9b3bd', 0.4), 1.2);
  s += rect(cx - 9, by - 30, 18, 9, F.hg('#8b95a0'), dk('#8b95a0', 0.4), 1.2, 2);
  s += rect(cx + 7, by - 22, 14, 5, F.hg('#8b95a0'), dk('#8b95a0', 0.4), 1);
  const fl = o.flame || 'blue', fh = o.fh || 46;
  if (fl === 'blue') {
    s += path(`M${cx - 9},${top} C${cx - 13},${top - fh * 0.5} ${cx - 3},${top - fh * 0.8} ${cx},${top - fh} C${cx + 3},${top - fh * 0.8} ${cx + 13},${top - fh * 0.5} ${cx + 9},${top}Z`, '#8fb3f5', '#5f86e0', 1, ' opacity="0.85"');
    s += path(`M${cx - 5},${top} C${cx - 6},${top - fh * 0.3} ${cx - 1},${top - fh * 0.45} ${cx},${top - fh * 0.5} C${cx + 1},${top - fh * 0.45} ${cx + 6},${top - fh * 0.3} ${cx + 5},${top}Z`, '#d6e6ff', '#7aa0ee', 1);
  } else if (fl === 'yellow') {
    s += path(`M${cx - 10},${top} C${cx - 16},${top - fh * 0.5} ${cx - 4},${top - fh * 0.8} ${cx + 2},${top - fh * 1.1} C${cx + 4},${top - fh * 0.7} ${cx + 15},${top - fh * 0.5} ${cx + 10},${top}Z`, F.vg('#ffe27a', '#ff9d2e', 'flame'), '#e88a1c', 1);
  }
  return s;
}
// small flame (splints, burning)
function flame(F, x, y, h, w = 0.5) {
  return path(`M${x - h * w * 0.5},${y} C${x - h * w * 0.8},${y - h * 0.5} ${x - h * 0.1},${y - h * 0.7} ${x + h * 0.05},${y - h} C${x + h * 0.12},${y - h * 0.62} ${x + h * w * 0.8},${y - h * 0.45} ${x + h * w * 0.5},${y}Z`, F.vg('#ffe680', '#ff8a2a', 'flame2'), '#e2801c', 1);
}
// tripod and gauze: gauze at y, centre cx, width w, legs down to by
function tripod(cx, y, w, by) {
  let s = line(cx - w / 2 + 6, y + 3, cx - w / 2 - 6, by, '#5f6873', 3) + line(cx + w / 2 - 6, y + 3, cx + w / 2 + 6, by, '#5f6873', 3) + line(cx, y + 3, cx, by - 4, '#7c8590', 2.5);
  s += rect(cx - w / 2, y - 3, w, 6, '#c5ccd3', '#6b747e', 1.2, 1.5);
  for (let i = 1; i < w / 8; i++) s += line(cx - w / 2 + i * 8, y - 3, cx - w / 2 + i * 8, y + 3, '#8c959f', 0.8);
  return s;
}
// clamp stand: base at (x,by), rod height h
function stand(F, x, by, h, o = {}) {
  let s = rect(x - 18, by - 10, o.bw || 110, 10, F.vg('#8a929c', '#5f6771', 'base'), '#4d545d', 1.2, 3);
  s += rect(x - 3, by - 10 - h, 7, h, F.hg('#a4adb7'), '#6b747e', 1);
  return s;
}
// clamp: boss on rod at (x,y), arm to (x2)
function clamp(x, y, x2) {
  return rect(x - 6, y - 7, 13, 14, '#6b747e', '#4d545d', 1, 2) + rect(x + 7, y - 3, x2 - x - 12, 6, '#8d96a0', '#5d656f', 1) + rect(x2 - 6, y - 9, 12, 18, '#b27b48', '#7d5530', 1.2, 3);
}
// axes for a graph: origin (x0,y0), x to x1, y up to y1
function axes(x0, y0, x1, y1, xl, yl) {
  let s = A(x0, y0, x1, y0, {c: '#3e5247', w: 1.8, h: 9}) + A(x0, y0, x0, y1, {c: '#3e5247', w: 1.8, h: 9});
  s += T((x0 + x1) / 2, y0 + 24, xl, {s: 14, c: NOTE});
  s += `<text transform="translate(${x0 - 12},${(y0 + y1) / 2}) rotate(-90)" font-size="14" font-weight="500" text-anchor="middle" style="fill:${NOTE}">${esc(yl)}</text>`;
  return s;
}
// electrons
const eDot = (x, y, c = EB) => circ(x, y, 4.3, c, dk(c, 0.3), 1);
const eX = (x, y, c = EX) => line(x - 4, y - 4, x + 4, y + 4, c, 2.4) + line(x - 4, y + 4, x + 4, y - 4, c, 2.4);
// positions of k electrons on a shell of radius r, paired textbook style (top, right, bottom, left)
function ePos(cx, cy, r, k, first) {
  const out = [];
  if (first) { const an = k === 1 ? [-90] : [180, 0]; an.forEach(a => out.push([cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)])); return out; }
  const slots = [-90, 0, 90, 180], cnt = [0, 0, 0, 0];
  for (let j = 0; j < k; j++) cnt[j % 4]++;
  const d = 10.5 / r;
  slots.forEach((a, i) => {
    const ar = a * Math.PI / 180;
    if (cnt[i] === 1) out.push([cx + r * Math.cos(ar), cy + r * Math.sin(ar), i]);
    if (cnt[i] === 2) [-d, d].forEach(e => out.push([cx + r * Math.cos(ar + e), cy + r * Math.sin(ar + e), i]));
  });
  return out;
}
// shell atom: radii [], counts [], o.mark(si, j) => 'x'|'o'|'xa'|'oa', o.core string drawn at centre, o.hl shell to highlight
function shellAtom(cx, cy, radii, counts, o = {}) {
  let s = '';
  radii.forEach((r, i) => { s += circ(cx, cy, r, 'none', o.hl === i ? '#e7a46d' : '#b8c6bd', o.hl === i ? 2 : 1.5); });
  s += o.core || '';
  radii.forEach((r, i) => {
    ePos(cx, cy, r, counts[i], i === 0 && !o.noFirst).forEach((p, j) => {
      const m = o.mark ? o.mark(i, j) : 'o';
      s += m[0] === 'x' ? eX(p[0], p[1], m[1] === 'a' ? ACC : EX) : eDot(p[0], p[1], m[1] === 'a' ? ACC : EB);
    });
  });
  return s;
}
// nucleus cluster of protons (red) and neutrons (grey)
function nucleus(F, cx, cy, np, nn, r = 6) {
  const n = np + nn, pts = [];
  let pc = 0;
  for (let i = 0; i < n; i++) {
    const rr = r * 1.02 * Math.sqrt(i + 0.3), an = i * 2.39996;
    const isP = (pc + 0.5) / np <= (i + 1) / n && pc < np;
    if (isP) pc++;
    pts.push([cx + rr * Math.cos(an), cy + rr * Math.sin(an), isP]);
  }
  return pts.reverse().map(q => F.ball(q[0], q[1], r, q[2] ? '#e0524a' : '#a3adb8')).join('');
}
// stick between balls (ball-and-stick models)
function stick(x1, y1, x2, y2, n = 1) {
  const an = Math.atan2(y2 - y1, x2 - x1), px = -Math.sin(an), py = Math.cos(an);
  const one = (ox, oy, w) => line(x1 + ox, y1 + oy, x2 + ox, y2 + oy, '#6d7781', w) + line(x1 + ox, y1 + oy, x2 + ox, y2 + oy, '#cdd4da', w - 3);
  if (n === 1) return one(0, 0, 7);
  return one(px * 4.5, py * 4.5, 5.5) + one(-px * 4.5, -py * 4.5, 5.5);
}
// displayed-formula bond (text symbols at both ends, shortened)
function dbond(x1, y1, x2, y2, n = 1, c = INK, cut = 11) {
  const an = Math.atan2(y2 - y1, x2 - x1), dx = Math.cos(an) * cut, dy = Math.sin(an) * cut, px = -Math.sin(an) * 3.2, py = Math.cos(an) * 3.2;
  if (n === 1) return line(x1 + dx, y1 + dy, x2 - dx, y2 - dy, c, 2);
  return line(x1 + dx + px, y1 + dy + py, x2 - dx + px, y2 - dy + py, c, 2) + line(x1 + dx - px, y1 + dy - py, x2 - dx - px, y2 - dy - py, c, 2);
}
const sym = (x, y, s, c = INK, sz = 17) => T(x, y + sz * 0.36, s, {s: sz, w: 600, c});
// displayed formula from atoms [[x,y,sym,colour?]] and bonds [[i,j,n,colour?]]
function displayed(atoms, bonds, o = {}) {
  return bonds.map(b => dbond(atoms[b[0]][0], atoms[b[0]][1], atoms[b[1]][0], atoms[b[1]][1], b[2] || 1, b[3] || INK, o.cut || 11)).join('') + atoms.map(a => sym(a[0], a[1], a[2], a[3] || INK, o.sz || 17)).join('');
}
// nuclide symbol: mass number above, proton number below, left of the symbol
function nuclide(x, y, Am, Z, s, sz = 34, c = INK) {
  return T(x, y, s, {s: sz, w: 600, a: 'start', c}) + T(x - 3, y - sz * 0.62, Am, {s: sz * 0.48, w: 600, a: 'end', c}) + T(x - 3, y + 2, Z, {s: sz * 0.48, w: 600, a: 'end', c});
}
// space-filling diatomic molecule
function di(F, x, y, ang, c1, c2, r = 11) {
  const dx = Math.cos(ang) * r * 0.68, dy = Math.sin(ang) * r * 0.68;
  return F.ball(x - dx, y - dy, r, c1) + F.ball(x + dx, y + dy, r, c2 || c1);
}
// space-filling water molecule (O with two H), ang = direction the H atoms point
function h2o(F, x, y, ang = Math.PI / 2, r = 12) {
  const h = r * 0.66, d = r * 0.95, a1 = ang - 0.92, a2 = ang + 0.92;
  const hs = [[x + d * Math.cos(a1), y + d * Math.sin(a1)], [x + d * Math.cos(a2), y + d * Math.sin(a2)]];
  const back = hs.filter(q => q[1] < y), front = hs.filter(q => q[1] >= y);
  return back.map(q => F.ball(q[0], q[1], h, COL.H)).join('') + F.ball(x, y, r, COL.O) + front.map(q => F.ball(q[0], q[1], h, COL.H)).join('');
}
// a soft rounded panel
const panel = (x, y, w, h, fill = '#f6faf7', stroke = '#d3e0d8') => rect(x, y, w, h, fill, stroke, 1.3, 14);
const num = (x, y, n) => circ(x, y, 12, ACC) + T(x, y + 5, n, {s: 14, w: 700, c: '#fff'});

const DG = {};

/* ================= C1 States of matter ================= */
DG['C1.1'] = (() => {
  const F = fig('C1.1'), R = rng(11);
  const box = x => rect(x, 52, 150, 160, '#f5fafc', '#a9cbe0', 2, 12);
  let s = box(30) + box(285) + box(540);
  // solid: regular lattice at the bottom
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) s += F.ball(55 + c * 25, 197 - r * 25, 12, ACC);
  // liquid: touching, random, fills the bottom
  [197, 175, 153].forEach((y, ri) => { for (let c = 0; c < 6; c++) { if (ri === 2 && (c === 1 || c === 4)) continue; const x = Math.min(299 + c * 24.4 + (ri % 2 ? 6 : 0) + (R() - 0.5) * 5, 421); s += F.ball(x, y + (R() - 0.5) * 5, 12, ACC); } });
  // gas: far apart with motion arrows
  [[566, 80, 1, 0.4], [654, 90, -1, 0.7], [612, 134, 0.6, -1], [562, 168, 1, 0.9], [664, 178, -0.8, -0.6], [612, 196, 1, -0.2]].forEach(([x, y, dx, dy]) => {
    const m = Math.hypot(dx, dy);
    s += F.ball(x, y, 12, ACC) + A(x + 15 * dx / m, y + 15 * dy / m, x + 34 * dx / m, y + 34 * dy / m, {c: LEAD, w: 1.6, h: 8});
  });
  s += Hd(105, 38, 'Solid') + Hd(360, 38, 'Liquid') + Hd(615, 38, 'Gas');
  // state changes
  s += A(190, 112, 275, 112, {c: ACC, w: 2.4}) + A(275, 150, 190, 150, {c: '#4a7fc0', w: 2.4}) + T(232, 102, 'melting', {s: 14}) + T(232, 170, 'freezing', {s: 14});
  s += A(445, 112, 530, 112, {c: ACC, w: 2.4}) + A(530, 150, 445, 150, {c: '#4a7fc0', w: 2.4}) + T(487, 86, 'boiling or', {s: 14}) + T(487, 102, 'evaporating', {s: 14}) + T(487, 170, 'condensing', {s: 14});
  // properties
  [[105, 'fixed shape and volume', 'close together, regular', 'vibrate about fixed positions'], [360, 'fixed volume, any shape', 'close together, random', 'slide past each other'], [615, 'fills its container', 'far apart, random', 'move fast in all directions']].forEach(([x, a, b, c]) => { s += T(x, 236, a) + N(x, 256, b) + N(x, 273, c); });
  s += `<rect x="30" y="294" width="650" height="8" rx="4" fill="${F.xg('#9ec3e6', '#f0a25e', 'en')}"/>` + A(670, 298, 694, 298, {c: '#f0a25e', w: 3, h: 13});
  s += N(360, 322, 'heating: particles gain energy, move faster and further apart; cooling reverses each change');
  return {title: 'Solids, liquids and gases', caption: 'In a solid the particles are close together in a regular arrangement and vibrate about fixed positions. In a liquid they are close together but random and slide past each other. In a gas they are far apart, random and move quickly in all directions; heating gives the particles more kinetic energy.', svg: F.svg(334, 'Particle diagrams of a solid, a liquid and a gas with the changes of state between them', s)};
})();

DG['C1.2'] = (() => {
  const F = fig('C1.2'), R = rng(7);
  let s = rect(60, 120, 600, 44, F.glass(), 'none', 0, 22, ' opacity="0.7"');
  for (let i = 0; i < 26; i++) { const x = 112 + Math.pow(R(), 1.5) * 288, y = 128 + R() * 28; s += F.ball(x, y, 4.6, COL.N); }
  for (let i = 0; i < 16; i++) { const x = 606 - Math.pow(R(), 1.5) * 186, y = 129 + R() * 26; s += F.ball(x, y, 6.6, COL.Cl); }
  s += ell(410, 142, 13, 21, F.glow('#ffffff')) + ell(410, 142, 7, 20.5, '#fbfbfb', '#b9c2c9', 1.2);
  const wool = x => [0, 1, 2, 3, 4, 5].map(i => circ(x + (i % 3) * 9, 130 + Math.floor(i / 3) * 14 + (i % 2) * 3, 9, '#fbfaf5', '#cfccbf', 1)).join('');
  s += wool(76) + wool(626);
  s += path('M40,114 L64,120 L64,164 L40,170Z', F.vg('#5d646d', '#3c424a', 'bung'), '#2f343a', 1.2) + path('M680,114 L656,120 L656,164 L680,170Z', F.vg('#5d646d', '#3c424a', 'bung'), '#2f343a', 1.2);
  s += rect(60, 120, 600, 44, 'none', GE, 2, 22) + line(84, 126, 636, 126, '#fff', 2.5, ' opacity="0.8"');
  s += L(24, 52, ['cotton wool soaked in', 'concentrated ammonia'], 88, 130, {a: 'start', lx: 70, ly: 76});
  s += L(696, 52, ['cotton wool soaked in concentrated', 'hydrochloric acid'], 636, 130, {a: 'end', lx: 650, ly: 76});
  s += L(410, 98, 'white ring of ammonium chloride', 410, 120, {a: 'middle'});
  s += A(100, 196, 402, 196, {c: COL.N, w: 2.4}) + A(620, 196, 418, 196, {c: COL.Cl, w: 2.4});
  s += T(250, 222, 'NH₃, Mr = 17: travels further') + N(250, 240, 'lighter molecules diffuse faster');
  s += T(520, 222, 'HCl, Mr = 36.5') + N(520, 240, 'heavier, so diffuses more slowly');
  s += P(360, 278, 'NH₃(g) + HCl(g) → NH₄Cl(s)');
  return {title: 'Gases diffuse at different rates (Extended)', caption: 'Ammonia and hydrogen chloride particles diffuse along the tube by random movement and react where they meet, forming a white ring of ammonium chloride. The ring forms nearer the hydrochloric acid end because ammonia has a lower relative molecular mass (17) than hydrogen chloride (36.5), so it diffuses faster.', svg: F.svg(300, 'Glass tube with ammonia at one end and hydrochloric acid at the other, and a white ring of ammonium chloride nearer the acid end', s)};
})();

/* ================= C2 Atoms, elements and compounds ================= */
DG['C2.1'] = (() => {
  const F = fig('C2.1'), X = [18, 194, 370, 546];
  let s = X.map(x => panel(x, 50, 156, 150, '#f4f9fb', '#c4d9e4')).join('');
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) s += F.ball(X[0] + 31 + c * 31, 176 - r * 30, 15, COL.Cu);
  [[40, 82, 0.4], [104, 76, -0.7], [128, 128, 1.3], [56, 138, 2.6], [96, 172, 0.1], [36, 180, 1.9]].forEach(([x, y, a]) => { s += di(F, X[1] + x, y, a, COL.O); });
  [[40, 80, 1.6], [114, 78, 0.6], [80, 126, 2.2], [36, 168, 1.1], [124, 168, 2.8]].forEach(([x, y, a]) => { s += h2o(F, X[2] + x, y, a, 13); });
  [[40, 76, 0.3, 'N'], [108, 82, -0.8, 'N'], [74, 124, 1.2, 'O'], [130, 140, 2.2, 'N'], [36, 164, 2.7, 'O'], [94, 180, 0.1, 'N']].forEach(([x, y, a, e]) => { s += di(F, X[3] + x, y, a, COL[e]); });
  s += Hd(X[0] + 78, 38, 'Element: atoms') + Hd(X[1] + 78, 38, 'Element: molecules') + Hd(X[2] + 78, 38, 'Compound') + Hd(X[3] + 78, 38, 'Mixture');
  [['copper, Cu', 'only one type of atom'], ['oxygen, O₂', 'one type of atom, in pairs'], ['water, H₂O', 'elements bonded, fixed ratio'], ['air: N₂ and O₂', 'substances not joined']].forEach(([a, b], i) => { s += T(X[i] + 78, 224, a) + N(X[i] + 78, 243, b); });
  s += P(360, 276, 'a mixture can be separated by physical methods; a compound cannot');
  return {title: 'Elements, compounds and mixtures', caption: 'An element contains only one type of atom. A compound contains two or more elements chemically bonded in fixed proportions. A mixture contains substances that are not chemically joined, so it can be separated by physical methods.', svg: F.svg(298, 'Particle pictures of an element made of atoms, an element made of molecules, a compound and a mixture', s)};
})();

DG['C2.2'] = (() => {
  const F = fig('C2.2'), cx = 165, cy = 166;
  let s = circ(cx, cy, 36, F.glow('#f3b0a4'));
  s += shellAtom(cx, cy, [54, 96, 138], [2, 8, 1], {core: nucleus(F, cx, cy, 11, 12, 5.8), mark: i => i === 2 ? 'oa' : 'o', hl: 2});
  s += L(330, 34, 'electron (−)', cx + 5, cy - 137);
  s += L(330, 110, 'nucleus', cx + 22, cy - 8) + N(330, 128, '11 protons + 12 neutrons', {a: 'start'});
  s += L(330, 184, 'electron shells', cx + 134, cy + 30) + N(330, 202, 'arrangement 2,8,1', {a: 'start'});
  s += rect(496, 22, 210, 120, '#f6faf8', '#d3e0d8', 1.3, 12);
  s += T(520, 46, 'particle', {s: 14, w: 600, a: 'start', c: NOTE}) + T(626, 46, 'charge', {s: 14, w: 600, c: NOTE}) + T(678, 46, 'mass', {s: 14, w: 600, c: NOTE}) + line(506, 55, 696, 55, '#d3e0d8', 1.2);
  [['proton', '#e0524a', '+1', '1'], ['neutron', '#a3adb8', '0', '1'], ['electron', EB, '−1', '1/1840']].forEach(([n, c, q, m], i) => { const y = 78 + i * 25; s += F.ball(510, y - 5, 6, c) + T(522, y, n, {a: 'start'}) + T(626, y, q) + T(678, y, m); });
  s += nuclide(594, 270, '23', '11', 'Na', 54);
  s += L(512, 240, 'mass number', 562, 236, {a: 'end'}) + L(512, 292, 'proton number', 562, 268, {a: 'end'});
  s += N(704, 306, 'neutrons = 23 − 11 = 12', {a: 'end'});
  return {title: 'Inside an atom', caption: 'A sodium atom has 11 protons and 12 neutrons in its nucleus, and 11 electrons in shells: 2,8,1. The proton number is 11 and the mass (nucleon) number is 23. Sodium has 1 outer electron, so it is in Group I, and 3 occupied shells, so it is in Period 3.', svg: F.svg(316, 'A sodium atom with a nucleus of protons and neutrons and electrons in shells 2,8,1, a table of particle charges and masses, and the nuclide symbol', s)};
})();

DG['C2.3'] = (() => {
  const F = fig('C2.3');
  let s = '';
  [[118, 35, 18], [602, 37, 20]].forEach(([cx, A0, nn]) => {
    s += circ(cx, 170, 28, F.glow('#f3b0a4')) + shellAtom(cx, 170, [42, 66, 90], [2, 8, 7], {core: nucleus(F, cx, 170, 17, nn, 4.3)});
    s += nuclide(cx - 8, 58, String(A0), '17', 'Cl', 34);
    s += T(cx, 288, `17 protons, ${nn} neutrons`) + N(cx, 306, '17 electrons: 2,8,7');
  });
  s += T(360, 112, 'chlorine-35 and chlorine-37', {w: 600}) + line(250, 126, 470, 126, '#d3e0d8', 1.2);
  s += T(360, 152, 'same: 17 protons, 17 electrons') + T(360, 178, 'different: 18 or 20 neutrons');
  s += NL(360, 206, ['same electronic configuration', 'so the same chemical properties']);
  s += P(360, 262, 'Ar of chlorine = 35.5');
  return {title: 'Isotopes of chlorine', caption: 'Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons. Chlorine-35 and chlorine-37 both have 17 protons and 17 electrons (2,8,7), so they have the same chemical properties; the mixture of isotopes gives chlorine an Ar of 35.5.', svg: F.svg(318, 'Atoms of chlorine-35 and chlorine-37 with the same electrons but different numbers of neutrons', s)};
})();

DG['C2.4'] = (() => {
  const F = fig('C2.4'), cy = 140;
  let s = '';
  s += shellAtom(84, cy, [22, 40, 58], [2, 8, 1], {mark: i => i === 2 ? 'xa' : 'x', core: sym(84, cy, 'Na')});
  s += shellAtom(246, cy, [22, 40, 58], [2, 8, 7], {core: sym(246, cy, 'Cl')});
  s += CA(88, cy - 66, 160, cy - 118, 192, cy - 20, {c: ACC, w: 2});
  s += A(316, cy, 368, cy, {c: INK, w: 2.4}) + N(342, cy - 14, 'transfer');
  const br = (x1, x2, y1, y2) => path(`M${x1 + 9},${y1} L${x1},${y1} L${x1},${y2} L${x1 + 9},${y2} M${x2 - 9},${y1} L${x2},${y1} L${x2},${y2} L${x2 - 9},${y2}`, 'none', INK, 2);
  s += shellAtom(440, cy, [22, 40], [2, 8], {mark: () => 'x', core: sym(440, cy, 'Na')}) + br(392, 488, cy - 52, cy + 52) + T(500, cy - 46, '+', {s: 24, w: 700});
  s += shellAtom(604, cy, [22, 40, 58], [2, 8, 8], {mark: (i, j) => i === 2 && j === 7 ? 'xa' : 'o', core: sym(604, cy, 'Cl')}) + br(538, 670, cy - 70, cy + 70) + T(684, cy - 62, '−', {s: 24, w: 700});
  [[84, 'Na  2,8,1', 'loses one electron'], [246, 'Cl  2,8,7', 'gains one electron'], [440, 'Na⁺  2,8', 'positive ion (cation)'], [604, 'Cl⁻  2,8,8', 'negative ion (anion)']].forEach(([x, a, b]) => { s += T(x, 236, a, {w: 600}) + N(x, 255, b); });
  s += eX(28, 288) + N(38, 293, 'sodium electron', {a: 'start'}) + eDot(150, 288) + N(160, 293, 'chlorine electron', {a: 'start'});
  s += P(480, 290, 'ionic bond: strong attraction between Na⁺ and Cl⁻');
  return {title: 'Forming an ionic bond', caption: 'Sodium loses its single outer electron to become Na⁺ (2,8). Chlorine gains one electron to become Cl⁻ (2,8,8). Both ions now have a noble gas configuration, and the strong electrostatic attraction between the oppositely charged ions is the ionic bond.', svg: F.svg(314, 'Dot-and-cross diagram: sodium transfers an electron to chlorine, forming Na+ and Cl- ions', s)};
})();

DG['C2.5'] = (() => {
  const F = fig('C2.5'), ox = 150, oy = 132, hr = 36;
  const H1 = [ox - 58, oy + 48], H2 = [ox + 58, oy + 48];
  let s = Hd(150, 30, 'Dot-and-cross: water, H₂O');
  s += circ(H1[0], H1[1], hr, '#eef2f6', '#8a99a6', 1.6, ' fill-opacity="0.8"') + circ(H2[0], H2[1], hr, '#eef2f6', '#8a99a6', 1.6, ' fill-opacity="0.8"');
  s += circ(ox, oy, 60, '#fde7e3', '#d9483b', 1.8, ' fill-opacity="0.6"');
  s += sym(ox, oy, 'O', INK, 22) + sym(H1[0] - 8, H1[1] + 6, 'H', INK, 19) + sym(H2[0] + 8, H2[1] + 6, 'H', INK, 19);
  [H1, H2].forEach(h => { const an = Math.atan2(h[1] - oy, h[0] - ox), mx = ox + 49 * Math.cos(an), my = oy + 49 * Math.sin(an), px = -Math.sin(an) * 7, py = Math.cos(an) * 7; s += eDot(mx + px, my + py) + eX(mx - px, my - py); });
  [-125, -55].forEach(a => { const ar = a * Math.PI / 180, mx = ox + 46 * Math.cos(ar), my = oy + 46 * Math.sin(ar), px = -Math.sin(ar) * 7, py = Math.cos(ar) * 7; s += eDot(mx + px, my + py) + eDot(mx - px, my - py); });
  s += L(20, 262, 'shared pair of electrons', 104, 176, {a: 'start', lx: 60, ly: 248});
  s += eDot(26, 290) + N(36, 295, 'oxygen electron', {a: 'start'}) + eX(156, 290) + N(166, 295, 'hydrogen electron', {a: 'start'});
  s += rect(318, 18, 1.2, 290, '#dfe8e2');
  s += Hd(520, 30, 'A simple molecular substance');
  const M = [[384, 84, 0.9], [478, 136, 2.6], [590, 80, 1.7], [410, 200, 0.2], [552, 194, 1.2], [664, 138, 2.4]];
  const ballstick = (x, y, a) => { const h = [[x + 26 * Math.cos(a - 0.91), y + 26 * Math.sin(a - 0.91)], [x + 26 * Math.cos(a + 0.91), y + 26 * Math.sin(a + 0.91)]]; return h.map(q => stick(x, y, q[0], q[1])).join('') + F.ball(x, y, 14, COL.O) + h.map(q => F.ball(q[0], q[1], 9, COL.H)).join(''); };
  [[0, 1], [1, 2], [1, 3], [1, 4], [2, 5], [4, 5], [3, 4]].forEach(([i, j]) => { s += line(M[i][0], M[i][1], M[j][0], M[j][1], '#c58c5d', 2, ' stroke-dasharray="3 5"'); });
  M.forEach(m => { s += ballstick(...m); });
  s += L(340, 262, ['weak forces', 'between molecules'], 515, 165, {a: 'start', lx: 400, ly: 248});
  s += L(704, 262, ['strong covalent bond', 'inside a molecule'], 565, 198, {a: 'end', lx: 640, ly: 248});
  s += N(522, 304, 'little energy separates the molecules: low melting and boiling points');
  return {title: 'A covalent bond: water', caption: 'In a covalent bond two atoms share a pair of electrons. In water the oxygen atom shares one pair with each hydrogen atom, so oxygen has 8 outer electrons and each hydrogen has 2. The bonds inside each molecule are strong but the forces between molecules are weak, so simple molecular substances have low melting and boiling points.', svg: F.svg(318, 'Dot-and-cross diagram of water and a picture of water molecules with weak forces between them', s)};
})();

DG['C2.6'] = (() => {
  const F = fig('C2.6');
  let s = Hd(168, 30, 'Diamond') + Hd(500, 30, 'Graphite');
  // diamond: every lattice atom within 3.4 units of a central atom
  const pts = [];
  for (let x = -4; x <= 4; x++) for (let y = -4; y <= 4; y++) for (let z = -4; z <= 4; z++) {
    const ev = !(x & 1) && !(y & 1) && !(z & 1) && (((x + y + z) % 4) + 4) % 4 === 0, od = (x & 1) && (y & 1) && (z & 1) && ((((x + y + z) - 3) % 4) + 4) % 4 === 0;
    if ((ev || od) && Math.hypot(x - 1, y - 1, z - 1) <= 3.4) pts.push([x - 1, y - 1, z - 1]);
  }
  const ya = 0.5, pa = 0.42, sc = 33;
  const pr = ([x, y, z]) => { const x1 = x * Math.cos(ya) + z * Math.sin(ya), z1 = -x * Math.sin(ya) + z * Math.cos(ya); const y1 = y * Math.cos(pa) - z1 * Math.sin(pa), z2 = y * Math.sin(pa) + z1 * Math.cos(pa); return [170 + x1 * sc, 166 + y1 * sc, z2]; };
  const P2 = pts.map(pr), bonds = [];
  pts.forEach((a, i) => pts.forEach((b, j) => { if (j > i && Math.abs((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2 - 3) < 0.01) bonds.push([i, j]); }));
  const centre = pts.findIndex(p => !p[0] && !p[1] && !p[2]);
  const zs = P2.map(q => q[2]), zmin = Math.min(...zs), zmax = Math.max(...zs), depth = z => (z - zmin) / (zmax - zmin);
  bonds.sort((a, b) => (P2[a[0]][2] + P2[a[1]][2]) - (P2[b[0]][2] + P2[b[1]][2])).forEach(([i, j]) => { const hl = i === centre || j === centre, d = depth((P2[i][2] + P2[j][2]) / 2); s += line(P2[i][0], P2[i][1], P2[j][0], P2[j][1], hl ? ACC : mix('#c3cad1', '#5f6973', d), hl ? 4.5 : 2 + d * 1.6); });
  P2.map((q, i) => [q, i]).sort((a, b) => a[0][2] - b[0][2]).forEach(([q, i]) => { const d = depth(q[2]); s += F.ball(q[0], q[1], i === centre ? 11 : 6 + d * 4, i === centre ? '#4a5059' : mix('#9aa2ab', COL.C, d)); });
  const c0 = P2[centre], far = P2.reduce((m, q, i) => (q[0] < P2[m][0] ? i : m), 0);
  s += L(20, 60, 'carbon atom', P2[far][0], P2[far][1], {a: 'start', lx: 40, ly: 66});
  s += L(20, 306, 'each carbon atom bonded to 4 others', c0[0] - 4, c0[1] + 10, {a: 'start', lx: 90, ly: 292});
  s += NL(318, 250, ['very hard:', 'cutting tools'], {a: 'end'});
  s += rect(330, 18, 1.2, 310, '#dfe8e2');
  // graphite: three layers of hexagons in perspective
  const hexAtoms = new Map(), hexBonds = new Set(), h3 = Math.sqrt(3);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) {
    const cx0 = i * 1.5, cz0 = j * h3 + (i % 2) * h3 / 2, vs = [];
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3, vx = Math.round((cx0 + Math.cos(a)) * 100) / 100, vz = Math.round((cz0 + Math.sin(a)) * 100) / 100, key = vx + ',' + vz; hexAtoms.set(key, [vx, vz]); vs.push(key); }
    for (let k = 0; k < 6; k++) hexBonds.add([vs[k], vs[(k + 1) % 6]].sort().join('|'));
  }
  const proj = (vx, vz, ly, sh) => [384 + (vx + sh) * 30 + vz * 17, ly - vz * 11];
  [[110, 0.75], [196, 0], [282, 0.75]].forEach(([ly, sh]) => {
    const c = [[-1.4, -1.2], [6, -1.2], [6, 4.7], [-1.4, 4.7]].map(q => proj(q[0], q[1], ly, sh).map(r1).join(','));
    s += path(`M${c.join(' L')}Z`, '#eef3f8', '#d4dfe8', 1, ' opacity="0.8"');
    hexBonds.forEach(e => { const [a, b] = e.split('|').map(k => hexAtoms.get(k)); const p1 = proj(a[0], a[1], ly, sh), p2 = proj(b[0], b[1], ly, sh); s += line(p1[0], p1[1], p2[0], p2[1], '#6f7984', 2.2); });
    hexAtoms.forEach(([vx, vz]) => { const q = proj(vx, vz, ly, sh); s += F.ball(q[0], q[1], 4.6, COL.C); });
  });
  [[430, 124, 430, 172], [560, 124, 560, 172], [430, 210, 430, 258], [560, 210, 560, 258]].forEach(([x1, y1, x2, y2]) => { s += line(x1, y1, x2, y2, ACC, 2, ' stroke-dasharray="4 4"'); });
  s += L(704, 114, ['layer of', 'hexagons'], 594, 98, {a: 'end', lx: 632, ly: 112});
  s += L(704, 192, ['weak forces', 'between layers'], 561, 222, {a: 'end', lx: 600, ly: 208});
  s += L(704, 278, ['each carbon', 'bonded to 3'], 586, 272, {a: 'end', lx: 617, ly: 276});
  s += N(520, 318, 'layers slide: lubricant · free electrons: electrodes');
  return {title: 'Diamond and graphite', caption: 'Both are giant covalent structures of carbon. In diamond each carbon atom is strongly bonded to four others, so it is very hard and is used in cutting tools. In graphite each carbon is bonded to three others in layers with weak forces between them, so the layers slide (a lubricant), and there are free electrons, so it conducts (electrodes) (Extended).', svg: F.svg(330, 'The giant covalent structures of diamond, a tetrahedral network, and graphite, layers of hexagons', s)};
})();

DG['C2.7'] = (() => {
  const F = fig('C2.7'), R = rng(5), MC = '#8d9cb0';
  let s = rect(20, 46, 334, 196, '#e8f0fb', '#c4d4ec', 1.3, 16);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) s += F.ball(62 + c * 42, 82 + r * 42, 17, MC, '+', {ls: 18});
  for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) { if (R() < 0.45) continue; s += eDot(41 + c * 42 + (R() - 0.5) * 12, 61 + r * 42 + (R() - 0.5) * 10); }
  s += Hd(187, 32, 'Giant metallic lattice');
  s += L(26, 266, 'positive metal ion', 97, 215, {a: 'start', lx: 70, ly: 252});
  s += L(350, 266, 'delocalised electron', 233, 227, {a: 'end', lx: 300, ly: 252});
  s += Hd(546, 32, 'Layers can slide');
  for (let c = 0; c < 6; c++) s += F.ball(430 + c * 42, 196, 17, MC, '+', {ls: 18});
  for (let c = 0; c < 6; c++) s += circ(430 + c * 42, 154, 17, 'none', '#9aa6b4', 1.2, ' stroke-dasharray="3 3"');
  for (let c = 0; c < 6; c++) s += F.ball(464 + c * 42, 154, 17, MC, '+', {ls: 18});
  s += A(400, 106, 476, 106, {c: ACC, w: 3}) + T(438, 94, 'force', {s: 14});
  s += NL(546, 238, ['layers of ions slide over each other but', 'the bonding is not broken: malleable'], {a: 'middle'});
  s += P(360, 300, 'metallic bond: attraction between positive ions and delocalised electrons');
  return {title: 'Metallic bonding (Extended)', caption: 'A metal is a giant lattice of positive ions in a “sea” of delocalised electrons. The attraction between the ions and the electrons is the metallic bond. The electrons can move through the lattice, so metals conduct electricity; the layers of ions can slide, so metals are malleable and ductile.', svg: F.svg(320, 'A lattice of positive metal ions in a sea of delocalised electrons, and layers of ions sliding', s)};
})();

/* ================= C3 Stoichiometry ================= */
DG['C3.1'] = (() => {
  const F = fig('C3.1'), cy = 78;
  const h2 = (x, y) => F.ball(x - 9, y, 15, COL.H) + F.ball(x + 9, y, 15, COL.H);
  let s = h2(80, cy - 22) + h2(80, cy + 24) + T(160, cy + 9, '+', {s: 28, w: 600}) + F.ball(226, cy, 20, COL.O) + F.ball(252, cy, 20, COL.O);
  s += A(312, cy, 392, cy, {c: INK, w: 2.6});
  s += h2o(F, 466, cy - 6, Math.PI / 2, 22) + h2o(F, 566, cy - 6, Math.PI / 2, 22);
  s += T(80, 152, `<tspan style="fill:${ACC}">2</tspan>H₂`, {s: 24, w: 600, raw: 1}) + T(239, 152, 'O₂', {s: 24, w: 600}) + T(516, 152, `<tspan style="fill:${ACC}">2</tspan>H₂O`, {s: 24, w: 600, raw: 1});
  s += N(360, 182, 'big numbers in front = how many molecules; small numbers = atoms in one molecule');
  const chip = (x, lab) => panel(x, 204, 300, 44, '#f4f9fb', '#c4d9e4') + T(x + 16, 232, lab, {a: 'start', w: 600}) + F.ball(x + 150, 226, 8, COL.H) + T(x + 164, 232, '× 4', {a: 'start'}) + F.ball(x + 220, 226, 8, COL.O) + T(x + 234, 232, '× 2', {a: 'start'});
  s += chip(24, 'left side') + chip(396, 'right side') + T(360, 234, '=', {s: 24, w: 700, c: ACC});
  s += P(360, 280, '2H₂(g) + O₂(g) → 2H₂O(l)');
  return {title: 'Balancing an equation', caption: 'Atoms are not made or destroyed in a reaction, so a balanced equation has the same number of each type of atom on both sides: here 4 hydrogen atoms and 2 oxygen atoms. Change only the big numbers in front of formulas, never the small ones inside them, and add state symbols.', svg: F.svg(300, 'Molecule models for 2H2 + O2 → 2H2O showing 4 hydrogen and 2 oxygen atoms on each side', s)};
})();

DG['C3.2'] = (() => {
  const F = fig('C3.2');
  const tag = (x, y, t) => rect(x - 26, y - 13, 52, 26, '#fff', '#c4d9e4', 1.3, 13) + T(x, y + 5, t, {s: 14, w: 600});
  let s = Hd(170, 30, 'Carbon dioxide, CO₂') + Hd(540, 30, 'Water, H₂O');
  s += stick(80, 110, 170, 110, 2) + stick(170, 110, 260, 110, 2) + F.ball(80, 110, 30, COL.O, 'O') + F.ball(170, 110, 26, COL.C, 'C') + F.ball(260, 110, 30, COL.O, 'O');
  s += tag(80, 168, '16') + tag(170, 168, '12') + tag(260, 168, '16');
  s += T(170, 216, 'Mr = 16 + 12 + 16 = 44', {s: 20, w: 600});
  s += rect(352, 18, 1.2, 216, '#dfe8e2');
  s += stick(540, 96, 478, 142) + stick(540, 96, 602, 142) + F.ball(540, 96, 30, COL.O, 'O') + F.ball(478, 142, 20, COL.H, 'H') + F.ball(602, 142, 20, COL.H, 'H');
  s += tag(478, 184, '1') + tag(540, 150, '16') + tag(602, 184, '1');
  s += T(540, 216, 'Mr = 1 + 16 + 1 = 18', {s: 20, w: 600});
  s += P(360, 258, 'Mr = sum of the relative atomic masses (Ar) of all the atoms in the formula');
  s += N(360, 294, 'for ionic compounds it is the relative formula mass, e.g. NaCl: 23 + 35.5 = 58.5');
  return {title: 'Working out Mr', caption: 'Relative molecular mass Mr is the sum of the relative atomic masses of all the atoms in the formula. For carbon dioxide, CO₂: Mr = 12 + (2 × 16) = 44; for water, H₂O: Mr = (2 × 1) + 16 = 18. For ionic compounds it is called the relative formula mass.', svg: F.svg(310, 'Ball models of carbon dioxide and water with the relative atomic mass of each atom added to give Mr', s)};
})();

DG['C3.3'] = (() => {
  const F = fig('C3.3');
  let s = path('M120,44 L214,214 L26,214Z', '#fdf0e2', '#e0a46c', 2) + line(73, 129, 167, 129, '#e0a46c', 2) + line(120, 129, 120, 214, '#e0a46c', 2);
  s += T(120, 106, 'mass', {s: 18, w: 600}) + N(120, 122, '(g)') + T(86, 182, 'moles', {s: 17, w: 600}) + T(154, 182, 'Mr', {s: 17, w: 600}) + N(86, 200, '(mol)') + N(154, 200, '(g/mol)');
  s += N(120, 240, 'cover what you want:') + T(120, 260, 'moles = mass ÷ Mr', {s: 14, w: 600});
  s += rect(238, 18, 1.2, 252, '#dfe8e2');
  s += Hd(470, 30, 'One mole of each');
  // carbon heap on a watch glass
  s += path('M262,190 Q314,212 366,190', '#e6f2f8', GE, 1.8) + path('M276,192 Q292,150 314,148 Q338,150 354,192 Q314,202 276,192Z', F.vg('#5b6068', '#26292e', 'coal'), '#1f2226', 1.2) + [[296, 176], [310, 164], [326, 172], [318, 186], [338, 182], [302, 188]].map(([x, y]) => circ(x, y, 1.6, '#9aa2ab')).join('');
  s += T(314, 232, 'carbon, C') + N(314, 251, '12 g');
  // water in a beaker
  s += beaker(F, 424, 120, 86, 86, {lv: 40, c: '#a9d4f2', grad: true});
  s += T(467, 232, 'water, H₂O') + N(467, 251, '18 g (18 cm³)');
  // gas in a 24 dm3 box
  const R = rng(3);
  s += path('M582,104 L646,104 L676,84 L612,84Z', '#eef6fb', '#9cc4da', 1.5) + path('M646,104 L676,84 L676,180 L646,200Z', '#dcebf5', '#9cc4da', 1.5) + rect(582, 104, 64, 96, '#f2f8fc', '#9cc4da', 1.5);
  for (let i = 0; i < 9; i++) s += F.ball(592 + R() * 46, 116 + R() * 74, 4, '#6aa6d8');
  s += T(630, 232, 'any gas') + N(630, 251, '24 dm³ at r.t.p.');
  s += P(470, 294, '1 mole = 6.02 × 10²³ particles (the Avogadro constant)');
  return {title: 'Moles, mass and Mr', caption: 'Number of moles = mass ÷ Mr, so mass = moles × Mr. One mole of any substance contains 6.02 × 10²³ particles (the Avogadro constant): 12 g of carbon, 18 g of water, and 24 dm³ of any gas at room temperature and pressure.', svg: F.svg(316, 'The mass, moles and Mr triangle and one mole each of carbon, water and a gas', s)};
})();

/* ================= C4 Electrochemistry ================= */
DG['C4.1'] = (() => {
  const F = fig('C4.1'), R = rng(9);
  let s = '';
  // circuit
  s += path('M300,92 L300,46 L350,46 M372,46 L420,46 L420,92', 'none', '#4b5560', 2.4);
  s += line(368, 30, 368, 62, '#2b333b', 2.4) + line(352, 38, 352, 54, '#2b333b', 5);
  s += T(378, 28, '+', {s: 16, w: 700}) + T(342, 30, '−', {s: 16, w: 700});
  s += A(432, 82, 432, 60, {c: EB, w: 2}) + A(312, 60, 312, 82, {c: EB, w: 2});
  // tripod and burner
  s += tripod(360, 272, 220, 368) + bunsen(F, 360, 372, {fh: 30, h: 70});
  // crucible with molten lead(II) bromide
  const cr = 'M248,150 L472,150 L452,266 L268,266Z';
  s += path(cr, F.hg('#c9cfd6'), '#6b747e', 2);
  s += path('M253,176 L467,176 L451,262 L269,262Z', F.lg('#f6dc9c'), 'none');
  s += path('M272,262 Q300,248 336,262Z', F.hg('#9ba3ad'), '#6b747e', 1.2);
  // ions
  [[350, 196], [372, 222], [338, 240], [396, 204], [360, 252]].forEach(([x, y]) => { s += F.ball(x, y, 9, '#8a93a3', '2+', {ls: 12}) + A(x - 12, y, x - 28, y, {c: '#6b747e', w: 1.5, h: 7}); });
  [[438, 200], [416, 232], [448, 248], [404, 186]].forEach(([x, y]) => { s += F.ball(x, y, 8, COL.Br, '−', {ls: 14}) + A(x + 11, y, x + 25, y, {c: '#8a4a3a', w: 1.5, h: 7}); });
  // electrodes
  s += rect(292, 86, 16, 166, F.hg('#4a4f57'), '#2a2e33', 1.2, 3) + rect(412, 86, 16, 120, F.hg('#4a4f57'), '#2a2e33', 1.2, 3);
  // bromine vapour
  s += ell(452, 160, 22, 15, F.glow('#b2552e')) + ell(462, 136, 18, 14, F.glow('#b2552e')) + ell(454, 114, 14, 11, F.glow('#b2552e'));
  s += path(cr, 'none', '#6b747e', 2);
  s += L(24, 104, 'cathode (−)', 292, 112, {a: 'start'}) + N(24, 122, 'Pb²⁺ + 2e⁻ → Pb', {a: 'start'});
  s += L(24, 214, 'molten lead(II) bromide', 300, 214, {a: 'start'}) + N(24, 232, 'electrolyte: ions free to move', {a: 'start'});
  s += L(24, 290, 'grey molten lead', 296, 258, {a: 'start'});
  s += L(696, 104, 'anode (+)', 428, 104, {a: 'end'}) + N(696, 122, '2Br⁻ → Br₂ + 2e⁻', {a: 'end'});
  s += L(696, 172, 'red-brown bromine gas', 466, 140, {a: 'end'});
  s += L(696, 300, 'heat to melt', 368, 318, {a: 'end'});
  s += N(470, 62, 'electrons flow to the cathode', {a: 'start'});
  return {title: 'Electrolysis of molten lead(II) bromide', caption: 'Lead(II) bromide must be molten so its ions are free to move. Positive lead ions move to the cathode (negative) and gain electrons, forming grey molten lead; negative bromide ions move to the anode (positive) and lose electrons, forming red-brown bromine gas.', svg: F.svg(380, 'Crucible of molten lead(II) bromide being heated, with graphite electrodes connected to a cell; lead forms at the cathode and bromine at the anode', s)};
})();

DG['C4.2'] = (() => {
  const F = fig('C4.2');
  let s = '';
  // external circuit and lamp
  s += path('M286,124 L286,60 L340,60 M380,60 L434,60 L434,124', 'none', '#4b5560', 2.4);
  s += circ(360, 60, 18, F.glow('#ffe48a')) + circ(360, 60, 13, '#fff6cf', '#6b747e', 2) + path('M351,51 L369,69 M369,51 L351,69', 'none', '#6b747e', 1.8);
  s += A(300, 46, 330, 46, {c: EB, w: 2}) + A(390, 46, 420, 46, {c: EB, w: 2}) + N(360, 30, 'electrons (electricity)');
  // housing
  s += rect(214, 124, 292, 150, '#eef2f5', '#7c8792', 2, 14);
  s += rect(230, 136, 50, 126, '#f7f9fb', '#c9d1d8', 1);
  s += rect(440, 136, 50, 126, '#f7f9fb', '#c9d1d8', 1);
  s += rect(280, 136, 12, 126, F.hg('#555c66'), '#33383e', 1) + rect(428, 136, 12, 126, F.hg('#555c66'), '#33383e', 1);
  s += rect(292, 136, 136, 126, F.lg('#cfe6f5'), 'none');
  [[246, 160, 1.3], [262, 196, 0.4], [248, 234, 2.1]].forEach(([x, y, a]) => { s += di(F, x, y, a, COL.H, COL.H, 8); });
  [[462, 160, 0.8], [474, 200, 2.0]].forEach(([x, y, a]) => { s += di(F, x, y, a, COL.O, COL.O, 9); });
  s += h2o(F, 470, 244, Math.PI / 2, 10);
  s += A(150, 172, 226, 172, {c: INK, w: 2.4}) + A(570, 172, 494, 172, {c: INK, w: 2.4}) + A(466, 276, 466, 312, {c: EB, w: 2.4});
  s += T(24, 168, 'hydrogen in', {a: 'start', w: 600}) + N(24, 186, 'fuel: H₂', {a: 'start'});
  s += T(696, 168, 'oxygen in', {a: 'end', w: 600}) + N(696, 186, 'from the air: O₂', {a: 'end'});
  s += T(482, 330, 'water out', {a: 'start', w: 600});
  s += L(150, 236, 'electrode', 280, 236, {a: 'end'}) + L(150, 112, 'electrolyte', 300, 140, {a: 'end', lx: 156, ly: 108});
  s += P(176, 312, 'hydrogen + oxygen → water');
  s += NL(696, 232, ['only product: water,', 'no CO₂ from the car', '(hydrogen is hard to store)'], {a: 'end'});
  return {title: 'A hydrogen–oxygen fuel cell', caption: 'A fuel cell uses hydrogen and oxygen to produce electricity, with water as the only chemical product, so there is no carbon dioxide from the vehicle itself. Extended: compared with petrol engines, hydrogen is difficult to store and is often made using fossil fuels.', svg: F.svg(344, 'A fuel cell with hydrogen entering one side and oxygen the other, electricity lighting a lamp and water leaving', s)};
})();

/* ================= C5 Chemical energetics ================= */
DG['C5.1'] = (() => {
  const F = fig('C5.1');
  const plot = (ox, exo) => {
    const yR = exo ? 156 : 236, yP = exo ? 236 : 150, pk = exo ? 84 : 78;
    let s = axes(ox + 40, 276, ox + 330, 52, 'progress of reaction', 'energy');
    s += path(`M${ox + 52},${yR} L${ox + 110},${yR} C${ox + 146},${yR} ${ox + 152},${pk} ${ox + 178},${pk} C${ox + 206},${pk} ${ox + 212},${yP} ${ox + 248},${yP} L${ox + 318},${yP}`, 'none', exo ? ACC : '#4a7fc0', 3.4);
    s += line(ox + 110, yR, ox + 300, yR, '#9aa79f', 1.4, ' stroke-dasharray="5 4"') + line(ox + 128, pk, ox + 178, pk, '#9aa79f', 1.4, ' stroke-dasharray="5 4"');
    s += A(ox + 134, yR - 2, ox + 134, pk + 2, {c: INK, w: 1.8, h: 9}) + T(ox + 124, (yR + pk) / 2 + 5, 'Ea', {a: 'end', w: 600});
    s += A(ox + 296, yR, ox + 296, yP + (exo ? -2 : 2), {c: exo ? ACC : '#4a7fc0', w: 2.4, h: 11}) + T(ox + 304, (yR + yP) / 2 + 5, 'ΔH', {a: 'start', w: 600});
    s += T(ox + 80, yR - 10, 'reactants', {s: 14}) + T(ox + (exo ? 262 : 282), exo ? yP + 22 : yP - 10, 'products', {s: 14});
    return s;
  };
  let s = plot(0, true) + plot(360, false) + rect(359, 20, 1.2, 300, '#dfe8e2');
  s += Hd(186, 30, 'Exothermic') + Hd(546, 30, 'Endothermic');
  s += T(186, 328, 'ΔH negative: temperature rises', {w: 600, c: '#b45f1e'}) + T(546, 328, 'ΔH positive: temperature falls', {w: 600, c: '#2f63a3'});
  s += N(186, 348, 'energy given out to the surroundings') + N(546, 348, 'energy taken in from the surroundings');
  return {title: 'Reaction pathway diagrams', caption: 'Exothermic: the products have less energy than the reactants, thermal energy is transferred to the surroundings and the temperature rises; ΔH is negative. Endothermic: the products have more energy, energy is taken in and the temperature falls; ΔH is positive. The activation energy, Ea, is the minimum energy colliding particles need to react.', svg: F.svg(360, 'Reaction pathway diagrams for an exothermic and an endothermic reaction showing activation energy and enthalpy change', s)};
})();

/* ================= C6 Chemical reactions ================= */
DG['C6.1'] = (() => {
  const F = fig('C6.1');
  let s = Hd(184, 30, 'Physical change') + Hd(544, 30, 'Chemical change') + rect(359, 20, 1.2, 270, '#dfe8e2');
  // ice cube melting
  const ice = (x, y, a) => path(`M${x},${y} L${x + a},${y - a * 0.5} L${x + 2 * a},${y} L${x + a},${y + a * 0.5}Z`, '#eaf6fd', '#8fbad2', 1.5) + path(`M${x},${y} L${x + a},${y + a * 0.5} L${x + a},${y + a * 1.6} L${x},${y + a * 1.1}Z`, F.vg('#cde8f8', '#a8d2ee', 'ice1'), '#8fbad2', 1.5) + path(`M${x + a},${y + a * 0.5} L${x + 2 * a},${y} L${x + 2 * a},${y + a * 1.1} L${x + a},${y + a * 1.6}Z`, F.vg('#b8dcf3', '#93c4e6', 'ice2'), '#8fbad2', 1.5) + line(x + 8, y + 6, x + 8, y + a * 0.9, '#fff', 2.5, ' opacity="0.8"');
  s += ell(80, 194, 62, 14, '#e9eef2', '#b9c3cb', 1.5) + ice(44, 112, 36);
  s += A(156, 128, 208, 128, {c: ACC, w: 2.4}) + A(208, 152, 156, 152, {c: '#4a7fc0', w: 2.4}) + N(182, 118, 'melting') + N(182, 172, 'freezing');
  s += ell(282, 194, 62, 14, '#e9eef2', '#b9c3cb', 1.5) + ell(282, 190, 50, 10, F.lg('#a9d4f2'), '#7fb3d9', 1.2) + ell(270, 187, 14, 3, '#ffffff', 'none', 0, ' opacity="0.7"');
  s += T(80, 232, 'ice, H₂O(s)') + T(282, 232, 'water, H₂O(l)');
  s += NL(184, 262, ['no new substance; easy to reverse', 'e.g. melting, boiling, dissolving']);
  // magnesium burning
  s += circ(458, 104, 58, F.glow('#ffe98a')) + circ(458, 104, 30, F.glow('#ffffff'));
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s += line(458 + 22 * Math.cos(a), 104 + 22 * Math.sin(a), 458 + 40 * Math.cos(a), 104 + 40 * Math.sin(a), '#f5c842', 2, ' opacity="0.7"'); }
  s += path('M396,186 L446,122', 'none', '#7b8590', 4) + path('M408,192 L452,128', 'none', '#7b8590', 4);
  s += line(446, 122, 458, 104, '#b8c0c8', 3.5) + circ(458, 104, 15, '#ffffff', '#f6dc6a', 1.5);
  s += A(512, 140, 566, 140, {c: INK, w: 2.4});
  s += path('M590,186 Q640,214 690,186 Z', F.hg('#e8e4dc'), '#a9a294', 1.5) + path('M604,188 Q622,166 640,166 Q660,168 676,188 Q640,198 604,188Z', '#fbfbf8', '#c9c5ba', 1.2);
  s += T(452, 232, 'magnesium burns') + T(640, 232, 'magnesium oxide');
  s += NL(544, 262, ['a new substance is made, with an energy', 'change; hard to reverse, e.g. burning']);
  s += P(626, 82, '2Mg + O₂ → 2MgO', {s: 14});
  return {title: 'Physical or chemical change?', caption: 'In a physical change no new substance is made and the change is usually easy to reverse, such as melting or dissolving. In a chemical change a new substance is made, there is usually an energy change, and it is hard to reverse, such as magnesium burning to form magnesium oxide.', svg: F.svg(300, 'Ice melting and freezing as a physical change, and magnesium burning to form white magnesium oxide as a chemical change', s)};
})();

DG['C6.2'] = (() => {
  const F = fig('C6.2'), R = rng(21);
  let s = '';
  // flask with marble chips and acid
  let chips = '';
  for (let i = 0; i < 7; i++) { const x = 64 + i * 13 + R() * 4, y = 240 - (i % 2) * 7; chips += path(`M${x - 8},${y + 5} L${x - 6},${y - 5} L${x + 3},${y - 8} L${x + 9},${y} L${x + 4},${y + 6}Z`, '#f1efe9', '#a9a49a', 1.2); }
  for (let i = 0; i < 9; i++) chips += circ(70 + R() * 80, 190 + R() * 40, 2.5 + R() * 2, 'none', '#ffffff', 1.4);
  s += flask(F, 110, 110, 142, 120, 30, {lv: 60, c: '#d6ecf8', inner: chips});
  s += rect(92, 100, 36, 20, F.vg('#6b7480', '#454c55', 'bung'), '#333a42', 1.2, 3);
  s += path('M110,100 L110,70 L196,70', 'none', '#8fbad2', 5) + path('M110,100 L110,70 L196,70', 'none', '#eaf6fc', 2.4);
  // gas syringe
  s += rect(196, 56, 140, 28, F.glass(), GE, 2, 4) + rect(196, 58, 64, 24, '#f3f9fc', 'none');
  for (let i = 1; i < 9; i++) s += line(196 + i * 15, 56, 196 + i * 15, i % 2 ? 63 : 67, '#7fa9c2', 1.2);
  s += rect(258, 58, 8, 24, '#8d96a0', '#5d656f', 1) + rect(266, 66, 96, 8, '#c3cad1', '#7d8690', 1) + rect(360, 56, 8, 28, '#8d96a0', '#5d656f', 1, 2);
  s += L(24, 36, 'gas syringe', 220, 56, {a: 'start'});
  s += L(24, 290, 'marble chips, CaCO₃', 70, 236, {a: 'start', lx: 60, ly: 276});
  s += L(196, 178, ['dilute hydrochloric', 'acid'], 136, 214, {a: 'start', lx: 191, ly: 178});
  s += N(196, 108, 'read the volume of', {a: 'start'}) + N(196, 125, 'CO₂ every 30 s', {a: 'start'});
  // graph
  const ox = 420, oy = 268, w = 270;
  s += axes(ox, oy, ox + w + 12, 44, 'time', 'volume of gas');
  const curve = (k, vm) => { let d = ''; for (let i = 0; i <= 54; i++) { const x = i * w / 54, y = vm * (1 - Math.exp(-x / k)); d += (i ? 'L' : 'M') + r1(ox + x) + ',' + r1(oy - y); } return d; };
  s += path(curve(80, 170), 'none', '#4a7fc0', 3) + path(curve(34, 170), 'none', ACC, 3.4);
  s += line(ox, oy - 170, ox + w, oy - 170, '#9aa79f', 1.2, ' stroke-dasharray="5 4"');
  s += line(ox + 120, 206, ox + 146, 206, ACC, 3.4) + T(ox + 154, 211, 'higher concentration', {s: 14, a: 'start'});
  s += line(ox + 120, 232, ox + 146, 232, '#4a7fc0', 3) + T(ox + 154, 237, 'lower concentration', {s: 14, a: 'start'});
  s += N(ox + w, 88, 'flat: reaction over', {a: 'end'});
  s += P(ox + 128, 316, 'rate = gradient: steepest at the start');
  return {title: 'Following a rate of reaction', caption: 'The volume of carbon dioxide is measured with a gas syringe at regular times. The gradient of the graph is the rate: it is steepest at the start and becomes zero when a reactant is used up. A higher concentration, a higher temperature, smaller pieces or a catalyst give a steeper start.', svg: F.svg(336, 'Marble chips reacting with acid in a flask connected to a gas syringe, and a graph of volume of gas against time for two concentrations', s)};
})();

DG['C6.3'] = (() => {
  const F = fig('C6.3');
  let s = '';
  // combustion tube with boat, heated
  s += bunsen(F, 340, 176, {fh: 30, h: 70});
  s += rect(120, 64, 470, 34, F.glass(), 'none', 0, 6, ' opacity="0.7"');
  s += path('M278,86 L402,86 L396,96 L284,96Z', '#f2efe9', '#a9a294', 1.2);
  s += path('M284,86 Q300,76 330,78 L340,86Z', '#2d2f33', '#16181a', 1) + path('M340,86 L344,78 Q372,76 396,86Z', '#c26a3d', '#8e4a26', 1);
  s += rect(120, 64, 470, 34, 'none', GE, 2, 6) + line(130, 70, 580, 70, '#fff', 2.5, ' opacity="0.8"');
  s += rect(100, 70, 22, 22, '#5d646d', '#33383e', 1.2, 3) + A(24, 81, 98, 81, {c: INK, w: 2.4}) + T(24, 60, 'hydrogen in', {a: 'start', w: 600});
  s += path('M590,72 L620,76 L620,86 L590,90Z', '#e3f1f8', GE, 1.5) + flame(F, 632, 86, 26);
  s += L(704, 36, 'excess hydrogen burns', 634, 64, {a: 'end'});
  s += L(250, 140, ['black copper(II) oxide turns', 'to pink-brown copper'], 330, 82, {a: 'end', lx: 256, ly: 134});
  s += L(470, 140, 'heat', 352, 128, {a: 'start'});
  // equation with brackets
  const y = 252;
  s += T(150, y, 'CuO', {s: 28, w: 600}) + T(232, y, '+', {s: 28, w: 600}) + T(300, y, 'H₂', {s: 28, w: 600}) + T(380, y, '→', {s: 28, w: 600}) + T(462, y, 'Cu', {s: 28, w: 600}) + T(540, y, '+', {s: 28, w: 600}) + T(610, y, 'H₂O', {s: 28, w: 600});
  s += path(`M150,${y - 32} L150,${y - 50} L462,${y - 50} L462,${y - 34}`, 'none', '#4a7fc0', 2.2) + A(462, y - 46, 462, y - 32, {c: '#4a7fc0', w: 2.2, h: 9});
  s += T(306, y - 58, 'reduction: copper(II) oxide loses oxygen', {s: 14, w: 600, c: '#2f63a3'});
  s += path(`M300,${y + 12} L300,${y + 30} L610,${y + 30} L610,${y + 16}`, 'none', ACC, 2.2) + A(610, y + 26, 610, y + 12, {c: ACC, w: 2.2, h: 9});
  s += T(455, y + 50, 'oxidation: hydrogen gains oxygen', {s: 14, w: 600, c: '#b45f1e'});
  s += P(360, 334, 'Extended: oxidation is loss of electrons, reduction is gain (OIL RIG)');
  return {title: 'Redox: oxidation and reduction together', caption: 'When hydrogen is passed over heated copper(II) oxide, the black copper(II) oxide loses oxygen and is reduced to pink-brown copper, while the hydrogen gains oxygen and is oxidised to water. Both happen at once, so it is a redox reaction. Extended: oxidation is loss of electrons and reduction is gain of electrons.', svg: F.svg(356, 'Hydrogen passed over heated copper(II) oxide in a tube, and the equation with the reduction and oxidation marked', s)};
})();

/* ================= C7 Acids, bases and salts ================= */
DG['C7.1'] = (() => {
  const F = fig('C7.1');
  const UI = ['#d7263d', '#e8412c', '#f05a28', '#f7831f', '#fba61a', '#f2c11c', '#cfd127', '#6fbb44', '#2fa25a', '#1f9a8a', '#2a7fc0', '#2f5fb0', '#43449b', '#5a3790', '#6b2b82'];
  const cw = 640 / 15, X = p => 40 + (p + 0.5) * cw;
  let s = '';
  [[1, 'hydrochloric acid'], [3, 'vinegar'], [7, 'pure water'], [10, 'soap solution'], [13, 'sodium hydroxide']].forEach(([p, n]) => {
    s += tube(F, X(p) - 14, 36, 28, 96, {lv: 62, c: UI[p]});
    s += line(X(p), 136, X(p), 146, '#9aa79f', 1.2) + N(X(p), 22, n);
  });
  UI.forEach((c, i) => { s += rect(40 + i * cw, 150, cw, 40, F.lg(c), 'none') + T(X(i), 176, String(i), {s: 15, w: 600, c: i >= 5 && i <= 8 ? INK : '#fff'}); });
  s += rect(40, 150, 640, 40, 'none', '#ffffff', 1, 6, ' opacity="0"') + rect(40, 150, 640, 40, 'none', '#5d7266', 1.5, 6);
  const br = (x1, x2, lab, c) => path(`M${x1},204 L${x1},212 L${x2},212 L${x2},204`, 'none', c, 2) + T((x1 + x2) / 2, 234, lab, {w: 600, c});
  s += br(44, X(6) + cw / 2 - 4, 'acidic: pH below 7', '#c23a2b') + T(X(7), 234, 'neutral', {w: 600, c: '#3f8a2c'}) + line(X(7), 204, X(7), 212, '#3f8a2c', 2) + br(X(8) - cw / 2 + 4, 676, 'alkaline: pH above 7', '#4a3a92');
  s += N(X(3), 252, '← more strongly acidic') + N(X(11), 252, 'more strongly alkaline →');
  // indicators
  const sw = (x, c) => rect(x, 278, 26, 18, c, dk(c, 0.25), 1, 4);
  s += T(40, 292, 'litmus', {a: 'start', w: 600}) + sw(100, '#d23a3a') + N(132, 292, 'acid', {a: 'start'}) + sw(170, '#3a62c8') + N(202, 292, 'alkali', {a: 'start'});
  s += T(330, 292, 'methyl orange', {a: 'start', w: 600}) + sw(442, '#d23a3a') + N(474, 292, 'acid', {a: 'start'}) + sw(512, '#f2c52c') + N(544, 292, 'alkali', {a: 'start'});
  return {title: 'The pH scale', caption: 'Acids have a pH below 7, neutral solutions pH 7 and alkalis above 7. Universal indicator turns red for strong acids, green for neutral and purple for strong alkalis. Litmus is red in acid and blue in alkali; methyl orange is red in acid and yellow in alkali.', svg: F.svg(312, 'Test tubes of universal indicator above a pH scale from 0 to 14, with litmus and methyl orange colours', s)};
})();

DG['C7.2'] = (() => {
  const F = fig('C7.2');
  const heap = (cx, by, w, h, c, k) => path(`M${cx - w / 2 - 14},${by - 4} Q${cx},${by + 18} ${cx + w / 2 + 14},${by - 4}`, '#e6f2f8', GE, 1.6) + path(`M${cx - w / 2},${by} Q${cx - w / 4},${by - h} ${cx},${by - h} Q${cx + w / 4},${by - h} ${cx + w / 2},${by} Q${cx},${by + 8} ${cx - w / 2},${by}Z`, F.vg(lt(c, 0.25), dk(c, 0.15), k), dk(c, 0.35), 1.2);
  const X = [124, 360, 596];
  let s = rect(240, 20, 1.2, 248, '#dfe8e2') + rect(478, 20, 1.2, 248, '#dfe8e2');
  s += Hd(X[0], 32, 'Acidic oxides') + Hd(X[1], 32, 'Basic oxides') + Hd(X[2], 32, 'Amphoteric oxides');
  // CO2 and SO2 models
  s += stick(42, 108, 76, 108, 2) + stick(76, 108, 110, 108, 2) + F.ball(42, 108, 16, COL.O) + F.ball(76, 108, 14, COL.C) + F.ball(110, 108, 16, COL.O) + T(76, 150, 'CO₂');
  s += stick(172, 96, 146, 124, 2) + stick(172, 96, 198, 124, 2) + F.ball(146, 124, 16, COL.O) + F.ball(198, 124, 16, COL.O) + F.ball(172, 96, 18, COL.S) + T(172, 150, 'SO₂');
  s += NL(X[0], 192, ['oxides of non-metals', 'react with bases and alkalis']);
  // CuO and CaO powders
  s += heap(300, 128, 74, 36, '#2b2d31', 'cuo') + T(300, 160, 'CuO') + N(300, 176, 'black');
  s += heap(420, 128, 74, 32, '#f3f1ea', 'cao') + T(420, 160, 'CaO') + N(420, 176, 'white');
  s += NL(X[1], 192, ['oxides of metals', 'react with acids']);
  // amphoteric
  s += heap(536, 128, 74, 30, '#f1f0ec', 'al') + T(536, 160, 'Al₂O₃') + heap(656, 128, 74, 30, '#f5f4ee', 'zn') + T(656, 160, 'ZnO');
  s += NL(X[2], 192, ['react with acids', 'and with bases (Extended)']);
  s += P(360, 254, 'oxide + acid (or base) → salt + water');
  return {title: 'Acidic, basic and amphoteric oxides', caption: 'Non-metal oxides such as carbon dioxide and sulfur dioxide are acidic: they react with bases. Metal oxides such as copper(II) oxide and calcium oxide are basic: they react with acids. Extended: aluminium oxide and zinc oxide are amphoteric, reacting with both acids and bases to form a salt and water.', svg: F.svg(282, 'Models of carbon dioxide and sulfur dioxide, and powders of copper(II) oxide, calcium oxide, aluminium oxide and zinc oxide', s)};
})();

DG['C7.3'] = (() => {
  const F = fig('C7.3'), R = rng(4), X = [16, 190, 364, 538], CUS = '#4f9fe0';
  let s = '';
  // 1 beaker with acid and excess black solid
  let pw = '';
  for (let i = 0; i < 22; i++) pw += circ(X[0] + 52 + R() * 70, 206 - R() * 6, 2.6, '#26282c');
  s += beaker(F, X[0] + 44, 100, 92, 112, {lv: 70, c: '#9fcdf0', inner: pw + line(X[0] + 112, 74, X[0] + 84, 200, '#bcd9ea', 6) + line(X[0] + 112, 74, X[0] + 84, 200, '#eef7fc', 3)});
  // 2 filtration
  s += flask(F, X[1] + 87, 150, 80, 84, 22, {lv: 34, c: CUS});
  s += path(`M${X[1] + 47},72 L${X[1] + 127},72 L${X[1] + 93},120 L${X[1] + 93},162 L${X[1] + 81},162 L${X[1] + 81},120Z`, F.glass(), GE, 2, ' fill-opacity="0.7"');
  s += path(`M${X[1] + 54},76 L${X[1] + 120},76 L${X[1] + 87},116Z`, '#ffffff', '#c9ced3', 1.2) + path(`M${X[1] + 76},104 L${X[1] + 98},104 L${X[1] + 87},116Z`, '#2b2d31');
  s += line(X[1] + 87, 166, X[1] + 87, 186, CUS, 2, ' stroke-dasharray="2 4"');
  // 3 evaporating basin on tripod
  s += tripod(X[2] + 87, 140, 96, 232) + bunsen(F, X[2] + 87, 236, {fh: 26, h: 62});
  s += path(`M${X[2] + 47},112 Q${X[2] + 87},162 ${X[2] + 127},112Z`, F.hg('#ece8e0'), '#a9a294', 1.6) + path(`M${X[2] + 55},120 Q${X[2] + 87},148 ${X[2] + 119},120Z`, F.lg(CUS));
  s += path(`M${X[2] + 70},104 q-6,-12 0,-22 M${X[2] + 90},102 q6,-12 0,-24 M${X[2] + 108},104 q-6,-12 0,-20`, 'none', '#b7c4cc', 2);
  // 4 crystals on filter paper
  s += ell(X[3] + 87, 196, 70, 16, '#f4f2ec', '#c9c5ba', 1.4);
  [[60, 186, 1], [86, 190, 1.2], [112, 186, 0.9], [72, 202, 1], [100, 204, 1.1], [124, 198, 0.8], [48, 198, 0.8]].forEach(([dx, y, k]) => { const x = X[3] + dx; s += path(`M${x - 13 * k},${y} L${x - 4 * k},${y - 10 * k} L${x + 13 * k},${y - 6 * k} L${x + 5 * k},${y + 5 * k}Z`, F.vg('#7cc0f2', '#2c78c8', 'cry'), '#1f5f9e', 1.2) + line(x - 4 * k, y - 10 * k, x + 5 * k, y + 5 * k, '#cfe8fb', 1, ' opacity="0.8"'); });
  const steps = [['add excess base', 'to warm acid; stir'], ['filter', 'removes the excess solid'], ['heat the filtrate', 'to the crystallising point'], ['cool and crystallise', 'filter, wash and dry']];
  steps.forEach(([a, b], i) => { s += num(X[i] + 20, 34, i + 1) + T(X[i] + 40, 39, a, {a: 'start', w: 600, s: 14}) + N(X[i] + 87, 264, b); });
  s += T(X[0] + 87, 244, 'black CuO in dilute acid', {s: 14}) + T(X[1] + 87, 244, 'blue filtrate', {s: 14}) + T(X[3] + 87, 244, 'blue crystals', {s: 14});
  s += A(X[0] + 150, 150, X[1] + 18, 150, {c: '#b9c6be', w: 2}) + A(X[1] + 150, 150, X[2] + 18, 150, {c: '#b9c6be', w: 2}) + A(X[2] + 160, 150, X[3] + 16, 150, {c: '#b9c6be', w: 2});
  s += P(360, 300, 'copper(II) oxide + sulfuric acid → copper(II) sulfate + water');
  return {title: 'Making a soluble salt', caption: 'Add an excess of an insoluble base (or metal or carbonate) to warm acid so that all the acid reacts. Filter off the excess solid, heat the filtrate until crystals start to form, then leave it to cool and crystallise. Filter, wash and dry the crystals.', svg: F.svg(322, 'Four steps to make copper(II) sulfate crystals: react, filter, evaporate and crystallise', s)};
})();

/* ================= C8 The Periodic Table ================= */
DG['C8.1'] = (() => {
  const F = fig('C8.1');
  const rows = [['H', 1, 1], ['He', 18, 2], ['Li', 1, 3], ['Be', 2, 4], ['B', 13, 5], ['C', 14, 6], ['N', 15, 7], ['O', 16, 8], ['F', 17, 9], ['Ne', 18, 10], ['Na', 1, 11], ['Mg', 2, 12], ['Al', 13, 13], ['Si', 14, 14], ['P', 15, 15], ['S', 16, 16], ['Cl', 17, 17], ['Ar', 18, 18]];
  'K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' ').forEach((e, i) => rows.push([e, i + 1, 19 + i]));
  const per = z => z <= 2 ? 1 : z <= 10 ? 2 : z <= 18 ? 3 : 4;
  const metal = new Set('Li Be Na Mg Al K Ca Ga Ge'.split(' ')), noble = new Set('He Ne Ar Kr'.split(' '));
  const cw = 36, ch = 42, x0 = 48, y0 = 58;
  let s = '';
  rows.forEach(([e, g, z]) => {
    const x = x0 + (g - 1) * cw, y = y0 + (per(z) - 1) * ch;
    const kind = e === 'H' ? 'h' : noble.has(e) ? 'n' : metal.has(e) ? 'm' : z >= 21 && z <= 30 ? 't' : 'x';
    const fill = {h: '#f3f4f6', n: '#ebe7fb', m: '#e3e9f1', t: '#d7e5f6', x: '#e2f2e1'}[kind], st = {h: '#c5cbd2', n: '#b9b0e6', m: '#b6c3d3', t: '#a9c1e2', x: '#a8d0a5'}[kind];
    s += rect(x + 1, y + 1, cw - 2, ch - 2, fill, st, 1.2, 4) + T(x + 4, y + 14, String(z), {s: 12, a: 'start', c: NOTE}) + T(x + cw / 2, y + 34, e, {s: 16, w: 600});
  });
  // staircase between metals and non-metals
  const sx = g => x0 + (g - 1) * cw, sy = p => y0 + (p - 1) * ch;
  s += path(`M${sx(13)},${sy(2)} L${sx(13)},${sy(3)} L${sx(14)},${sy(3)} L${sx(14)},${sy(4)} L${sx(15)},${sy(4)} L${sx(15)},${sy(5)}`, 'none', INK, 3);
  // group and period labels
  [['I', 1, 1], ['II', 2, 2], ['III', 13, 2], ['IV', 14, 2], ['V', 15, 2], ['VI', 16, 2], ['VII', 17, 2], ['VIII', 18, 1]].forEach(([n, g, p]) => { s += T(sx(g) + cw / 2, sy(p) - 7, n, {s: 13, w: 600, c: NOTE}); });
  [1, 2, 3, 4].forEach(p => { s += T(x0 - 10, sy(p) + 27, String(p), {s: 13, w: 600, c: NOTE, a: 'end'}); });
  s += T(sx(3) + 5 * cw, sy(3) + 26, 'transition elements', {s: 14, c: '#3c6aa8'});
  s += rect(sx(1) - 2, sy(2) - 2, cw + 4, 3 * ch + 4, 'none', ACC, 2.4, 6);
  s += N(sx(2) + 8, 76, 'Group I (outlined): same number of outer electrons, similar reactions', {a: 'start'});
  s += T(x0 - 26, sy(2) + 14, 'period', {s: 12, c: NOTE, a: 'middle'}).replace(/<text /, `<text transform="rotate(-90 ${x0 - 26} ${sy(2) + 14})" `);
  // trends and legend
  s += `<rect x="${x0}" y="246" width="${18 * cw}" height="8" rx="4" fill="${F.xg('#9fb3cb', '#7cc08a', 'tr')}"/>` + A(x0 + 18 * cw - 6, 250, x0 + 18 * cw + 10, 250, {c: '#7cc08a', w: 2, h: 12});
  s += N(360, 274, 'across a period: metallic → non-metallic character');
  const leg = [['metals', '#e3e9f1', '#b6c3d3'], ['transition elements', '#d7e5f6', '#a9c1e2'], ['non-metals', '#e2f2e1', '#a8d0a5'], ['noble gases', '#ebe7fb', '#b9b0e6']];
  let lx = 96;
  leg.forEach(([n, f, st]) => { s += rect(lx, 292, 18, 18, f, st, 1.2, 4) + T(lx + 26, 306, n, {s: 14, a: 'start'}); lx += 34 + tw(n, 14) + 20; });
  return {title: 'The Periodic Table at a glance', caption: 'Elements are arranged in order of increasing proton number, in periods (rows) and groups (columns). Elements in the same group have the same number of outer electrons and similar chemical properties. Across a period the elements change from metals on the left to non-metals on the right.', svg: F.svg(324, 'The first four periods of the Periodic Table coloured into metals, transition elements, non-metals and noble gases', s)};
})();

DG['C8.2'] = (() => {
  const F = fig('C8.2'), R = rng(8);
  const X = [126, 360, 594];
  let s = '';
  const metalBits = [
    (x, y) => rect(x - 9, y - 7, 18, 11, F.vg('#e9ecef', '#aeb5bd', 'li'), '#7f8891', 1, 2),
    (x, y) => F.ball(x, y - 2, 9, '#cfd5db'),
    (x, y) => F.ball(x, y - 2, 9, '#cfd5db')
  ];
  [3, 7, 12].forEach((nb, i) => {
    const x = X[i], wl = 132, cx = x + (i === 1 ? 20 : 0);
    let inner = ell(cx, wl + 14, 40 + i * 6, 16, F.glow('#9b6bd6'));
    for (let b = 0; b < nb; b++) inner += circ(cx + (R() - 0.5) * (30 + i * 18), wl + 6 + R() * 50, 2 + R() * 2.5, 'none', '#ffffff', 1.4);
    s += beaker(F, x - 100, 96, 200, 120, {lv: 84, c: '#cfe6f6', inner});
    if (i === 1) s += path(`M${cx - 18},${wl - 1} q-14,-4 -30,2 q-14,5 -28,0`, 'none', '#9fb7c9', 1.6);
    if (i === 2) s += circ(cx, wl - 26, 30, F.glow('#c9a2ff')) + path(`M${cx - 12},${wl - 4} C${cx - 18},${wl - 24} ${cx - 4},${wl - 34} ${cx + 2},${wl - 52} C${cx + 6},${wl - 34} ${cx + 18},${wl - 24} ${cx + 12},${wl - 4}Z`, F.vg('#f2e4ff', '#b07ef0', 'lil'), '#9a66df', 1.2);
    s += metalBits[i](cx, wl);
    for (let k = 0; k < 3 + i * 2; k++) s += circ(cx + (R() - 0.5) * 24, wl - 8 - R() * (14 + i * 8), 1.8, 'none', '#9fb7c9', 1.2);
  });
  [['lithium, Li', 'floats and fizzes steadily'], ['sodium, Na', 'melts into a ball, darts about'], ['potassium, K', 'lilac flame, very fast']].forEach(([a, b], i) => { s += Hd(X[i], 40, a) + N(X[i], 62, b); });
  s += N(X[0] - 92, 236, 'water + universal indicator turns purple: an alkali forms', {a: 'start'});
  s += `<rect x="40" y="256" width="640" height="8" rx="4" fill="${F.xg('#e8d6f7', '#8b4fd0', 'rx')}"/>` + A(674, 260, 694, 260, {c: '#8b4fd0', w: 2, h: 12});
  s += N(360, 282, 'down Group I: reactivity increases, density increases, melting point decreases');
  s += P(360, 314, '2Na + 2H₂O → 2NaOH + H₂');
  return {title: 'The alkali metals', caption: 'Lithium, sodium and potassium are soft metals that react with cold water to form an alkaline hydroxide and hydrogen. Down Group I the melting point decreases, the density increases and the reactivity with water increases: lithium fizzes, sodium melts into a ball and potassium burns with a lilac flame.', svg: F.svg(336, 'Lithium, sodium and potassium reacting with water in three troughs, increasingly vigorously', s)};
})();

DG['C8.3'] = (() => {
  const F = fig('C8.3');
  const X = [124, 360, 596];
  let s = '';
  // molecules
  s += di(F, X[0], 52, 0, COL.Cl, COL.Cl, 14) + di(F, X[1], 52, 0, COL.Br, COL.Br, 16) + di(F, X[2], 52, 0, COL.I, COL.I, 18);
  // chlorine gas jar
  s += rect(X[0] - 40, 96, 80, 136, F.vg('#eef5c4', '#d6e98a', 'cl'), 'none', 0, 6) + rect(X[0] - 40, 96, 80, 136, 'none', GE, 2, 6) + rect(X[0] - 48, 88, 96, 8, '#e8f3f9', GE, 1.5, 2) + line(X[0] - 34, 104, X[0] - 34, 224, '#ffffff', 2.5, ' opacity="0.8"');
  // bromine in a stoppered bottle
  s += path(`M${X[1] - 14},92 L${X[1] - 14},118 Q${X[1] - 48},124 ${X[1] - 48},150 L${X[1] - 48},224 Q${X[1] - 48},232 ${X[1] - 40},232 L${X[1] + 40},232 Q${X[1] + 48},232 ${X[1] + 48},224 L${X[1] + 48},150 Q${X[1] + 48},124 ${X[1] + 14},118 L${X[1] + 14},92Z`, F.vg('#f0b48a', '#d9753f', 'brv'), 'none', 0, ' opacity="0.55"');
  s += path(`M${X[1] - 46},196 L${X[1] + 46},196 L${X[1] + 46},224 Q${X[1] + 46},230 ${X[1] + 40},230 L${X[1] - 40},230 Q${X[1] - 46},230 ${X[1] - 46},224Z`, F.lg('#9a2c14'));
  s += path(`M${X[1] - 14},92 L${X[1] - 14},118 Q${X[1] - 48},124 ${X[1] - 48},150 L${X[1] - 48},224 Q${X[1] - 48},232 ${X[1] - 40},232 L${X[1] + 40},232 Q${X[1] + 48},232 ${X[1] + 48},224 L${X[1] + 48},150 Q${X[1] + 48},124 ${X[1] + 14},118 L${X[1] + 14},92`, 'none', GE, 2);
  s += rect(X[1] - 17, 78, 34, 18, F.vg('#eef6fa', '#c3dbe8', 'stp'), GE, 1.5, 4);
  // iodine crystals on a watch glass
  s += circ(X[2], 170, 46, F.glow('#b07ad6'));
  s += path(`M${X[2] - 70},214 Q${X[2]},246 ${X[2] + 70},214`, '#e6f2f8', GE, 1.6);
  [[-36, 220], [-14, 214], [10, 220], [32, 216], [-24, 228], [2, 230], [24, 228]].forEach(([dx, y], i) => { const x = X[2] + dx, k = 1 + (i % 3) * 0.15; s += path(`M${x - 11 * k},${y} L${x - 4 * k},${y - 9 * k} L${x + 10 * k},${y - 6 * k} L${x + 6 * k},${y + 4 * k}Z`, F.vg('#6b6577', '#25222b', 'i2'), '#17151b', 1) + line(x - 4 * k, y - 9 * k, x + 2 * k, y - 2 * k, '#b9a9d6', 1.2, ' opacity="0.8"'); });
  [['chlorine, Cl₂', 'pale yellow-green gas'], ['bromine, Br₂', 'red-brown liquid'], ['iodine, I₂', 'grey-black solid']].forEach(([a, b], i) => { s += T(X[i], 258, a, {w: 600}) + N(X[i], 276, b); });
  s += `<rect x="40" y="294" width="300" height="8" rx="4" fill="${F.xg('#d6e98a', '#5b2a6e', 'hx')}"/>` + A(334, 298, 354, 298, {c: '#5b2a6e', w: 2, h: 12});
  s += N(40, 322, 'down Group VII: density increases, reactivity decreases', {a: 'start'});
  s += P(550, 306, 'Cl₂ + 2KBr → 2KCl + Br₂ (Extended)');
  return {title: 'The halogens', caption: 'At room temperature chlorine is a pale yellow-green gas, bromine a red-brown liquid and iodine a grey-black solid. All exist as diatomic molecules. Down Group VII the density increases and the reactivity decreases, so a more reactive halogen displaces a less reactive one from its halide (Extended).', svg: F.svg(336, 'Chlorine gas in a gas jar, bromine liquid in a bottle and iodine crystals on a watch glass, with diatomic molecule models', s)};
})();

DG['C8.4'] = (() => {
  const F = fig('C8.4');
  const T5 = [['Cu²⁺', 'blue', '#3a8fdc'], ['Fe²⁺', 'pale green', '#a6d38f'], ['Fe³⁺', 'yellow-brown', '#c8792c'], ['Co²⁺', 'pink', '#e48fb0'], ['MnO₄⁻', 'purple', '#7b3aa6']];
  let s = Hd(176, 30, 'Coloured compounds') + Hd(540, 30, 'Typical properties');
  // rack
  s += rect(26, 84, 300, 14, F.vg('#d9b48a', '#b88a5a', 'wood'), '#8f6740', 1.2, 3) + rect(26, 214, 300, 12, F.vg('#d9b48a', '#b88a5a', 'wood'), '#8f6740', 1.2, 3) + rect(32, 98, 8, 116, '#c49a6c', '#8f6740', 1) + rect(312, 98, 8, 116, '#c49a6c', '#8f6740', 1);
  T5.forEach(([ion, col, c], i) => {
    const x = 58 + i * 56;
    s += tube(F, x, 56, 26, 150, {lv: 78, c});
    s += T(x + 13, 250, ion, {w: 600}) + N(x + 13, i % 2 ? 286 : 268, col);
  });
  s += rect(26, 84, 300, 14, F.vg('#d9b48a', '#b88a5a', 'wood'), '#8f6740', 1.2, 3).replace('<rect', '<rect opacity="0.35"');
  s += rect(352, 20, 1.2, 266, '#dfe8e2');
  // properties with small pictures
  const row = (y, icon, a, b) => icon + T(452, y - 4, a, {a: 'start', w: 600}) + N(452, y + 14, b, {a: 'start'});
  const cube = (x, y) => path(`M${x},${y - 10} L${x + 18},${y - 20} L${x + 36},${y - 10} L${x + 18},${y}Z`, '#c7ccd2', '#6b747e', 1.2) + path(`M${x},${y - 10} L${x + 18},${y} L${x + 18},${y + 22} L${x},${y + 12}Z`, '#9aa2ab', '#6b747e', 1.2) + path(`M${x + 18},${y} L${x + 36},${y - 10} L${x + 36},${y + 12} L${x + 18},${y + 22}Z`, '#7d858f', '#6b747e', 1.2);
  const therm = (x, y) => rect(x - 5, y - 26, 10, 40, '#fff', '#8d969f', 1.4, 5) + rect(x - 2, y - 20, 4, 30, '#d9483b') + circ(x, y + 16, 8, '#d9483b', '#a8342a', 1.2);
  const cat = (x, y) => [[0, 0], [14, -4], [8, 10], [22, 8], [-6, 12]].map(([dx, dy]) => F.ball(x + dx, y + dy, 7, COL.Fe)).join('');
  s += row(84, cube(394, 84), 'high density', 'iron: 7.9 g/cm³');
  s += row(160, therm(412, 160), 'high melting point', 'iron melts at 1538 °C');
  s += row(236, cat(406, 232), 'often act as catalysts', 'iron in the Haber process');
  return {title: 'Transition elements', caption: 'The transition elements are metals with high densities and high melting points. They form coloured compounds, such as blue copper(II) and pale green iron(II) compounds, and they and their compounds often act as catalysts.', svg: F.svg(300, 'A rack of coloured solutions of transition metal ions beside pictures of their high density, high melting point and use as catalysts', s)};
})();

DG['C8.5'] = (() => {
  const F = fig('C8.5');
  let s = '';
  [[112, 'He', [34], [2], 'helium, He', '2'], [330, 'Ne', [30, 56], [2, 8], 'neon, Ne', '2,8'], [584, 'Ar', [28, 52, 78], [2, 8, 8], 'argon, Ar', '2,8,8']].forEach(([cx, e, rr, cc, n, cfg]) => {
    const cy = 128, o = rr[rr.length - 1];
    s += circ(cx, cy, o + 8, F.glow('#fde3c8'));
    s += shellAtom(cx, cy, rr, cc, {hl: rr.length - 1, core: F.ball(cx, cy, 15, '#e0524a', e, {ls: 14}), mark: (i) => i === rr.length - 1 ? 'oa' : 'o'});
    s += T(cx, 234, n, {w: 600}) + N(cx, 252, cfg);
  });
  s += L(704, 38, ['full outer', 'shell'], 642, 72, {a: 'end', lx: 690, ly: 64});
  s += P(360, 290, 'full outer shell: no need to gain, lose or share electrons, so unreactive and monatomic');
  return {title: 'The noble gases', caption: 'The noble gases (Group VIII) are unreactive, monatomic gases. Their atoms have a full outer shell of electrons, so they do not need to gain, lose or share electrons.', svg: F.svg(312, 'Electron shell diagrams of helium, neon and argon with full outer shells', s)};
})();

/* ================= C9 Metals ================= */
DG['C9.1'] = (() => {
  const F = fig('C9.1'), R = rng(12);
  let s = Hd(124, 32, 'Conducts electricity') + Hd(360, 32, 'Malleable, not brittle') + Hd(596, 32, 'Reacts with dilute acid');
  s += rect(240, 20, 1.2, 250, '#dfe8e2') + rect(478, 20, 1.2, 250, '#dfe8e2');
  // circuit
  s += path('M44,150 L44,78 L104,78 M144,78 L204,78 L204,196 L164,196 M84,196 L44,196 L44,166', 'none', '#4b5560', 2.4);
  s += line(30, 150, 58, 150, '#2b333b', 2.4) + line(36, 158, 52, 158, '#2b333b', 5);
  s += circ(124, 78, 30, F.glow('#ffe48a')) + circ(124, 78, 14, '#fff6cf', '#6b747e', 2) + path('M114,68 L134,88 M134,68 L114,88', 'none', '#6b747e', 1.8);
  s += rect(84, 189, 80, 14, F.vg('#e7a36e', '#b0612f', 'cu'), '#8e4a26', 1.2, 2);
  s += path('M78,186 l12,0 l0,20 l-12,0Z M158,186 l12,0 l0,20 l-12,0Z', '#c43b2e', '#8a2a20', 1);
  s += T(124, 232, 'copper: the lamp lights') + N(124, 250, 'most non-metals do not conduct');
  // hammer on metal vs brittle sulfur
  s += rect(266, 196, 88, 30, F.vg('#7d858f', '#4d545d', 'anvil'), '#3c424a', 1.2, 3);
  s += path('M262,196 Q310,186 358,196', 'none', F.hg('#c8743a'), 6);
  s += rect(294, 96, 40, 22, F.vg('#a9b1ba', '#666e78', 'ham'), '#4d545d', 1.2, 3) + rect(310, 48, 8, 50, F.vg('#c99a62', '#9a6b38', 'hdl'), '#7d5530', 1, 2);
  s += path('M286,128 l-10,8 M314,132 l0,12 M342,128 l10,8', 'none', LEAD, 1.6);
  [[392, 190, 0], [416, 176, 1], [440, 194, 2], [428, 208, 3], [404, 210, 4], [452, 178, 5]].forEach(([x, y, k]) => { s += path(`M${x - 9},${y + 4} L${x - 5},${y - 7} L${x + 6},${y - 9} L${x + 10},${y + 2} L${x + 1},${y + 8}Z`, F.vg('#f8e27a', '#d8b42a', 's'), '#b8931c', 1.2); void k; });
  s += path('M398,166 l-8,-10 M422,160 l2,-12 M446,164 l8,-10', 'none', LEAD, 1.6);
  s += T(310, 252, 'metal flattens') + T(422, 252, 'sulfur shatters');
  // magnesium in acid
  let bub = '';
  for (let i = 0; i < 14; i++) bub += circ(548 + R() * 34, 112 + R() * 100, 2 + R() * 2.4, 'none', '#ffffff', 1.4);
  s += tube(F, 542, 52, 48, 186, {lv: 140, c: '#d9edf8', inner: rect(558, 168, 16, 52, F.hg('#c8ced5'), '#8d969f', 1, 2) + bub});
  s += L(704, 82, ['hydrogen', 'bubbles'], 576, 116, {a: 'end', lx: 640, ly: 78});
  s += L(704, 180, ['magnesium', 'ribbon'], 574, 196, {a: 'end', lx: 630, ly: 176});
  s += T(596, 262, 'metal + acid → salt + hydrogen', {s: 14});
  s += P(360, 300, 'metals: good conductors of heat and electricity, malleable, ductile, high melting points');
  return {title: 'Metals and non-metals', caption: 'Metals are good conductors of heat and electricity, malleable and ductile, and usually have high melting and boiling points. Non-metals are usually poor conductors, brittle when solid, and have low melting and boiling points. Many metals react with dilute acids to give a salt and hydrogen.', svg: F.svg(320, 'A circuit lit through a copper strip, a hammer flattening metal while sulfur shatters, and magnesium fizzing in acid', s)};
})();

DG['C9.2'] = (() => {
  const F = fig('C9.2'), X = [92, 270, 450, 628], AL = '#c3cbd3';
  let s = '';
  // aircraft (top view)
  const cx = X[0], cy = 118;
  s += path(`M${cx + 4},${cy - 6} L${cx - 22},${cy - 62} L${cx - 36},${cy - 62} L${cx - 22},${cy - 6}Z M${cx + 4},${cy + 6} L${cx - 22},${cy + 62} L${cx - 36},${cy + 62} L${cx - 22},${cy + 6}Z`, F.vg('#dfe4ea', '#9aa4ae', 'wing'), '#7b858f', 1.2);
  s += path(`M${cx - 50},${cy - 4} L${cx - 62},${cy - 24} L${cx - 70},${cy - 24} L${cx - 64},${cy - 4}Z M${cx - 50},${cy + 4} L${cx - 62},${cy + 24} L${cx - 70},${cy + 24} L${cx - 64},${cy + 4}Z`, '#b9c2cb', '#7b858f', 1.2);
  s += path(`M${cx - 72},${cy - 5} L${cx + 52},${cy - 8} Q${cx + 74},${cy} ${cx + 52},${cy + 8} L${cx - 72},${cy + 5}Z`, F.vg('#f1f4f7', '#a9b2bc', 'fus'), '#7b858f', 1.2);
  s += path(`M${cx + 52},${cy - 5} Q${cx + 64},${cy} ${cx + 52},${cy + 5}`, 'none', '#5d8bb8', 2);
  // pylon and cables
  const px = X[1];
  s += path(`M${px - 30},210 L${px - 6},60 L${px + 6},60 L${px + 30},210 M${px - 24},172 L${px + 18},132 L${px - 14},100 L${px + 10},74 M${px + 24},172 L${px - 18},132 L${px + 14},100 L${px - 10},74 M${px - 24},172 L${px + 24},172 M${px - 18},132 L${px + 18},132 M${px - 14},100 L${px + 14},100`, 'none', '#6f7984', 2);
  s += path(`M${px - 50},84 L${px + 50},84 M${px - 38},112 L${px + 38},112`, 'none', '#6f7984', 3);
  [[84, 50], [112, 38]].forEach(([y, w]) => { s += path(`M${px - w},${y + 4} Q${px - w - 34},${y + 30} ${px - 86},${y + 14} M${px + w},${y + 4} Q${px + w + 34},${y + 30} ${px + 86},${y + 14}`, 'none', '#3b4450', 1.8) + circ(px - w, y + 4, 3, '#a9c7e0') + circ(px + w, y + 4, 3, '#a9c7e0'); });
  // food can
  const kx = X[2];
  s += rect(kx - 40, 76, 80, 120, F.hg('#c9d0d7'), '#7b858f', 1.4) + ell(kx, 196, 40, 9, '#aab3bc', '#7b858f', 1.4) + rect(kx - 40, 76, 80, 120, 'none', '#7b858f', 1.4);
  s += rect(kx - 40, 110, 80, 52, F.vg('#f0b04a', '#d98a2b', 'lab'), 'none') + T(kx, 142, 'beans', {s: 14, w: 600, c: '#7a3f0c'});
  for (let i = 0; i < 3; i++) s += path(`M${kx - 40},${86 + i * 7} Q${kx},${92 + i * 7} ${kx + 40},${86 + i * 7}`, 'none', '#9aa4ae', 1);
  s += ell(kx, 76, 40, 9, F.vg('#eef1f4', '#b9c2cb', 'lid'), '#7b858f', 1.4) + ell(kx, 76, 30, 6, 'none', '#9aa4ae', 1);
  // copper cable cut-away
  const wx = X[3];
  s += rect(wx - 74, 100, 70, 40, F.vg('#f3f4f6', '#c9ced3', 'pvc'), '#8d969f', 1.2, 8);
  [['#8a5a32', -12], ['#3d74c8', 0], ['#5aa84a', 12]].forEach(([c, dy]) => { s += rect(wx - 6, 120 + dy - 5, 44, 10, c, dk(c, 0.3), 1, 4) + path(`M${wx + 38},${120 + dy - 3} l26,${-3 + dy * 0.6} M${wx + 38},${120 + dy} l28,${dy * 0.7} M${wx + 38},${120 + dy + 3} l26,${3 + dy * 0.8}`, 'none', '#c8743a', 1.8); });
  s += rect(wx - 6, 99, 10, 42, '#e9ebee', '#8d969f', 1.2, 3);
  const lab = [['aircraft', 'Al: low density'], ['overhead cables', 'Al: low density, conducts'], ['food containers', 'Al: resists corrosion'], ['electrical wiring', 'Cu: good conductor, ductile']];
  lab.forEach(([a, b], i) => { s += T(X[i], 238, a, {w: 600}) + N(X[i], 257, b); });
  s += P(360, 296, 'a metal is chosen for the properties the job needs');
  return {title: 'Choosing a metal for the job', caption: 'Metals are chosen for their properties: aluminium for aircraft (low density), for overhead electrical cables (low density and good electrical conductivity) and for food containers (resists corrosion); copper for electrical wiring (good electrical conductor and ductile).', svg: F.svg(316, 'An aircraft, an electricity pylon with cables, a food can and a cut copper cable, each with the property that makes the metal suitable', s)};
})();

DG['C9.3'] = (() => {
  const F = fig('C9.3');
  let s = Hd(176, 30, 'Pure metal') + Hd(536, 30, 'Alloy') + rect(356, 20, 1.2, 250, '#dfe8e2');
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) s += F.ball(72 + c * 40 + (r < 2 ? 22 : 0), 82 + r * 40, 20, COL.Cu);
  s += A(56, 52, 136, 52, {c: ACC, w: 3}) + N(146, 57, 'force', {a: 'start'});
  s += path('M40,142 L330,142', 'none', ACC, 1.6, ' stroke-dasharray="6 5"');
  s += NL(176, 252, ['layers of identical atoms', 'slide over each other easily']);
  // alloy
  const big = new Set(['1,2', '2,4', '0,4', '3,1']);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
    const k = r + ',' + c, x = 432 + c * 40, y = 82 + r * 40;
    if (big.has(k)) s += F.ball(x, y, 27, '#8f9aa6'); else s += F.ball(x + (big.has(r + ',' + (c - 1)) ? 5 : big.has(r + ',' + (c + 1)) ? -5 : 0), y + (big.has((r - 1) + ',' + c) ? 4 : big.has((r + 1) + ',' + c) ? -4 : 0), 20, COL.Cu);
  }
  s += A(416, 52, 496, 52, {c: ACC, w: 3}) + path('M520,44 l14,14 M534,44 l-14,14', 'none', '#c23a2b', 3);
  s += NL(536, 252, ['different-sized atoms disrupt the layers,', 'so they cannot slide: harder and stronger']);
  s += L(704, 116, ['larger', 'atom'], 606, 150, {a: 'end', lx: 652, ly: 120});
  s += P(360, 300, 'brass = copper + zinc;  stainless steel = iron + chromium, nickel, carbon');
  return {title: 'Why alloys are harder', caption: 'An alloy is a mixture of a metal with other elements, such as brass (copper and zinc) and stainless steel (iron with chromium, nickel and carbon). In a pure metal the layers of identical atoms slide easily; in an alloy the different-sized atoms disrupt the layers so they cannot slide, making it harder and stronger (Extended).', svg: F.svg(320, 'Layers of identical atoms sliding in a pure metal, and an alloy where larger atoms stop the layers sliding', s)};
})();

DG['C9.4'] = (() => {
  const F = fig('C9.4');
  const M = [['potassium', 'K', COL.K], ['sodium', 'Na', COL.Na], ['calcium', 'Ca', COL.Ca], ['magnesium', 'Mg', COL.Mg], ['aluminium', 'Al', COL.Al], ['carbon', 'C', COL.C], ['zinc', 'Zn', COL.Zn], ['iron', 'Fe', COL.Fe], ['hydrogen', 'H', COL.H], ['copper', 'Cu', COL.Cu], ['silver', 'Ag', '#d5dade'], ['gold', 'Au', '#e8c14a']];
  const Y = i => 42 + i * 27;
  let s = rect(48, Y(0) - 14, 196, 5 * 27, '#efeafa', 'none', 0, 8) + rect(48, Y(6) - 14, 196, 6 * 27, '#fcf1e2', 'none', 0, 8);
  M.forEach(([n, sy, c], i) => {
    const ref = sy === 'C' || sy === 'H';
    s += F.ball(70, Y(i) - 1, 10, c) + T(88, Y(i) + 5, n, {a: 'start', w: ref ? 500 : 600, it: ref, c: ref ? NOTE : INK}) + T(236, Y(i) + 5, sy, {a: 'end', s: 14, c: NOTE});
  });
  s += line(48, Y(5) - 14, 244, Y(5) - 14, '#9a8fc4', 1.2, ' stroke-dasharray="4 3"') + line(48, Y(6) - 14, 244, Y(6) - 14, '#d8a873', 1.2, ' stroke-dasharray="4 3"');
  s += `<rect x="22" y="${Y(0) - 12}" width="10" height="${Y(11) - Y(0) + 20}" rx="5" fill="${F.vg('#c23a2b', '#f3d8a8', 'rx')}"/>`;
  s += `<text transform="translate(16,${(Y(0) + Y(11)) / 2}) rotate(-90)" font-size="13" font-weight="600" text-anchor="middle" style="fill:${NOTE}">more reactive ↑</text>`;
  const br = (i1, i2, a, b) => path(`M252,${Y(i1) - 10} L260,${Y(i1) - 10} L260,${Y(i2) + 8} L252,${Y(i2) + 8}`, 'none', '#7d9184', 1.6) + T(270, (Y(i1) + Y(i2)) / 2 + (b ? -2 : 5), a, {a: 'start', s: 14}) + (b ? N(270, (Y(i1) + Y(i2)) / 2 + 15, b, {a: 'start'}) : '');
  s += br(0, 2, 'react with cold water') + br(3, 7, 'react with dilute acid', 'Mg also reacts with steam') + br(9, 11, 'no reaction with dilute acid');
  s += T(146, Y(11) + 34, 'purple: extracted by electrolysis', {s: 13, c: '#6b5aa8'}) + T(146, Y(11) + 51, 'amber: reduced by heating with carbon', {s: 13, c: '#a8692a'});
  // displacement
  s += rect(470, 20, 1.2, 350, '#dfe8e2');
  s += Hd(590, 40, 'Displacement');
  let nail = rect(560, 76, 10, 150, F.hg('#9aa2ab'), '#5d656f', 1) + rect(550, 70, 30, 8, '#8d959e', '#5d656f', 1, 2) + path('M560,226 L565,240 L570,226Z', '#8d959e', '#5d656f', 1);
  for (let i = 0; i < 9; i++) nail += rect(558 + (i % 2) * 6, 150 + i * 9, 7, 6, '#c26a3d', '#8e4a26', 0.8, 2);
  s += beaker(F, 500, 90, 130, 160, {lv: 112, c: '#7fbbe8', inner: nail});
  s += L(704, 112, ['iron', 'nail'], 570, 112, {a: 'end', lx: 662, ly: 108}) + L(704, 186, ['copper', 'forms'], 572, 186, {a: 'end', lx: 650, ly: 182});
  s += N(590, 278, 'blue colour fades as copper forms');
  s += P(590, 314, 'Fe + CuSO₄ → FeSO₄ + Cu', {s: 14});
  s += NL(590, 350, ['a more reactive metal displaces', 'a less reactive metal from its compound']);
  return {title: 'The reactivity series', caption: 'Potassium, sodium and calcium react with cold water; magnesium reacts with steam; magnesium, zinc and iron react with dilute acids; copper, silver and gold do not. A more reactive metal displaces a less reactive metal from its compounds. Metals above carbon are extracted by electrolysis; metals below carbon by heating their oxides with carbon.', svg: F.svg(404, 'The reactivity series from potassium to gold with their reactions, and an iron nail displacing copper from copper(II) sulfate solution', s)};
})();

DG['C9.5'] = (() => {
  const F = fig('C9.5'), X = [120, 360, 600], R = rng(6);
  const nail = (x, y, h, rust) => { let n = rect(x - 4, y, 8, h, F.hg('#9aa2ab'), '#5d656f', 1) + rect(x - 11, y - 6, 22, 7, '#8d959e', '#5d656f', 1, 2) + path(`M${x - 4},${y + h} L${x},${y + h + 12} L${x + 4},${y + h}Z`, '#8d959e', '#5d656f', 1); if (rust) for (let i = 0; i < 10; i++) n += ell(x + (R() - 0.5) * 6, y + 20 + R() * (h - 20), 4 + R() * 3, 3 + R() * 2, '#b5542a', '#8a3b1c', 0.6, ' opacity="0.9"'); return n; };
  const bung = x => path(`M${x - 30},62 L${x + 30},62 L${x + 26},84 L${x - 26},84Z`, F.vg('#6b7480', '#454c55', 'bung'), '#333a42', 1.2);
  let s = '';
  s += tube(F, X[0] - 26, 70, 52, 196, {lv: 100, c: '#cfe6f6', inner: nail(X[0], 96, 140, true)});
  s += tube(F, X[1] - 26, 80, 52, 186, {lv: 104, c: '#cfe6f6', inner: rect(X[1] - 24.5, 162, 49, 12, F.vg('#f7e08a', '#e4c04a', 'oil'), 'none') + nail(X[1], 106, 130, false)}) + bung(X[1]);
  let cacl = '';
  for (let i = 0; i < 12; i++) cacl += circ(X[2] - 18 + (i % 6) * 7.5, 250 - Math.floor(i / 6) * 8 - (i % 2) * 2, 4.5, '#fbfbf8', '#b9b6ad', 1);
  s += tube(F, X[2] - 26, 80, 52, 186, {inner: cacl + rect(X[2] - 24, 222, 48, 12, '#f4f1e6', '#cfcabd', 1, 4) + nail(X[2], 106, 104, false)}) + bung(X[2]);
  s += L(24, 120, 'air', X[0] - 10, 120, {a: 'start'}) + L(24, 214, 'water', X[0] - 10, 214, {a: 'start'});
  s += L(456, 130, ['layer of oil', 'keeps air out'], X[1] + 18, 168, {a: 'start', lx: 452, ly: 126});
  s += L(456, 200, ['boiled water', '(no dissolved air)'], X[1] + 18, 214, {a: 'start', lx: 452, ly: 196});
  s += L(704, 190, ['anhydrous', 'calcium', 'chloride', 'dries the air'], X[2] + 14, 244, {a: 'end', s: 14, lx: 634, ly: 222});
  [['air and water', 'rusts'], ['water, no air', 'no rust'], ['air, no water', 'no rust']].forEach(([a, b], i) => { s += T(X[i], 296, a, {w: 600}) + T(X[i], 316, b, {c: i ? '#3f7a55' : '#a8481f', w: 600}); });
  s += P(360, 350, 'iron + water + oxygen → hydrated iron(III) oxide (rust)');
  return {title: 'What iron needs to rust', caption: 'Iron rusts only when both oxygen (from the air) and water are present. Barrier methods such as painting, greasing and coating with plastic stop rusting by keeping out oxygen and water. Extended: galvanising with zinc also gives sacrificial protection, because zinc is more reactive and loses electrons in preference to iron.', svg: F.svg(372, 'Three test tubes with iron nails: in air and water the nail rusts; under oil in boiled water and in dry air it does not', s)};
})();

DG['C9.6'] = (() => {
  const F = fig('C9.6');
  const cx = 210;
  let s = '';
  // furnace body (brick lining) and hot interior
  const outer = `M${cx - 56},52 L${cx + 56},52 L${cx + 104},248 L${cx + 88},330 L${cx + 88},380 L${cx - 88},380 L${cx - 88},330 L${cx - 104},248Z`;
  const inner = `M${cx - 40},60 L${cx + 40},60 L${cx + 86},248 L${cx + 72},326 L${cx + 72},368 L${cx - 72},368 L${cx - 72},326 L${cx - 86},248Z`;
  s += path(outer, F.vg('#b5654a', '#8a4433', 'brick'), '#5e2e22', 2);
  const hwO = y => y < 248 ? 56 + (y - 52) / 196 * 48 : y < 330 ? 104 - (y - 248) / 82 * 16 : 88;
  const hwI = y => y < 248 ? 40 + (y - 60) / 188 * 46 : y < 326 ? 86 - (y - 248) / 78 * 14 : 72;
  for (let y = 66; y < 376; y += 14) { const o = hwO(y) - 1.5, i = y > 368 ? 0 : hwI(y); s += line(cx - o, y, cx - i, y, '#7a3a2c', 0.9, ' opacity="0.5"') + line(cx + i, y, cx + o, y, '#7a3a2c', 0.9, ' opacity="0.5"'); }
  s += path(inner, F.vg('#f7d27a', '#e2562a', 'hot'), 'none');
  // charge particles in the stack
  const R = rng(17);
  for (let i = 0; i < 70; i++) { const y = 74 + R() * 210, hw = 40 + (y - 60) / 188 * 44 - 8, x = cx + (R() * 2 - 1) * Math.min(hw, 74); s += circ(x, y, 3 + R() * 3, ['#3a3532', '#8a3c2a', '#e9e2d6'][i % 3], 'none', 0, ' opacity="0.85"'); }
  s += path(`M${cx - 72},326 L${cx + 72},326 L${cx + 72},344 L${cx - 72},344Z`, F.vg('#d7cdb6', '#a89a7b', 'slag'), 'none');
  s += path(`M${cx - 72},344 L${cx + 72},344 L${cx + 72},368 L${cx - 72},368Z`, F.vg('#ffb347', '#e0491f', 'iron'), 'none');
  s += path(outer, 'none', '#5e2e22', 2);
  // hopper, tuyeres, taps, gas outlet
  s += path(`M${cx - 44},22 L${cx + 44},22 L${cx + 22},52 L${cx - 22},52Z`, '#9aa2ab', '#5d656f', 1.4);
  s += A(cx, 4, cx, 26, {c: INK, w: 2.4});
  s += rect(cx + 56, 60, 60, 12, '#9aa2ab', '#5d656f', 1.2) + A(cx + 112, 66, cx + 150, 66, {c: '#7d8690', w: 2.4});
  s += A(cx - 168, 290, cx - 96, 290, {c: '#e0491f', w: 3}) + A(cx + 168, 290, cx + 96, 290, {c: '#e0491f', w: 3});
  s += rect(cx + 88, 330, 34, 9, '#7d8690', '#4d545d', 1) + rect(cx - 122, 356, 34, 9, '#7d8690', '#4d545d', 1);
  s += path(`M${cx + 122},339 q10,6 10,22`, 'none', '#c9b98f', 5) + path(`M${cx - 122},365 q-10,6 -10,22`, 'none', '#ff8a2a', 5);
  s += T(cx - 8, 14, 'coke, hematite, limestone', {s: 14, a: 'end'});
  s += T(cx - 136, 280, 'hot air', {s: 14});
  s += T(cx + 160, 86, 'waste gases', {s: 13, c: NOTE, a: 'end'});
  s += T(cx - 140, 404, 'molten iron', {s: 14, w: 600, a: 'start'}) + T(cx + 142, 362, 'molten slag', {s: 14, w: 600, a: 'start'});
  // reactions column
  const eq = (y, py, a, b) => L(420, y, a, cx + 60, py, {a: 'start', s: 15, lx: 414, ly: y - 5}) + N(420, y + 18, b, {a: 'start'});
  s += eq(122, 120, 'Fe₂O₃ + 3CO → 2Fe + 3CO₂', 'iron(III) oxide reduced to iron');
  s += eq(188, 190, 'CaCO₃ → CaO + CO₂', 'then CaO + SiO₂ → CaSiO₃ (slag)');
  s += eq(254, 248, 'C + CO₂ → 2CO', 'carbon dioxide reduced to carbon monoxide');
  s += eq(320, 300, 'C + O₂ → CO₂', 'coke burns: heats the furnace');
  s += N(420, 386, 'metals above carbon, e.g. aluminium from', {a: 'start'}) + N(420, 403, 'bauxite, are extracted by electrolysis instead', {a: 'start'});
  return {title: 'Extracting iron in the blast furnace', caption: 'Iron is less reactive than carbon, so it is extracted from hematite by reduction with carbon in a blast furnace. Coke burns to heat the furnace, carbon dioxide is reduced to carbon monoxide, and carbon monoxide reduces iron(III) oxide to molten iron. Limestone removes impurities as slag. Metals more reactive than carbon, such as aluminium from bauxite, are extracted by electrolysis.', svg: F.svg(414, 'Cross-section of a blast furnace with the raw materials going in at the top, hot air blown in near the bottom and molten iron and slag tapped off, with the reactions at each level', s)};
})();

/* ================= C10 Chemistry of the environment ================= */
DG['C10.1'] = (() => {
  const F = fig('C10.1'), R = rng(14), X = [24, 172, 320, 468];
  let s = '';
  const tank = (x, inner) => rect(x, 84, 120, 100, '#f5fafc', 'none') + inner + path(`M${x},72 L${x},184 L${x + 120},184 L${x + 120},72`, 'none', '#6f7f8a', 3);
  // sedimentation
  let sed = rect(x0(0), 100, 120, 84, F.lg('#b7d4c4'), 'none');
  function x0(i) { return X[i]; }
  for (let i = 0; i < 26; i++) sed += circ(X[0] + 6 + R() * 108, 176 - R() * 8, 2 + R() * 2.5, '#8a7355');
  for (let i = 0; i < 6; i++) sed += circ(X[0] + 10 + R() * 100, 112 + R() * 40, 2, '#8a7355', 'none', 0, ' opacity="0.7"');
  s += tank(X[0], sed);
  // filtration through sand and gravel
  let fil = rect(X[1], 92, 120, 28, F.lg('#c6e2f3'), 'none');
  for (let i = 0; i < 70; i++) fil += circ(X[1] + 4 + R() * 112, 124 + R() * 26, 2 + R() * 1.4, ['#e3c98f', '#d7b878'][i % 2]);
  for (let i = 0; i < 16; i++) fil += circ(X[1] + 8 + R() * 104, 160 + R() * 18, 5 + R() * 3, ['#a9a39a', '#8f8a82'][i % 2], '#6f6a63', 0.8);
  s += tank(X[1], fil);
  // carbon
  let car = rect(X[2], 92, 120, 40, F.lg('#c6e2f3'), 'none');
  for (let i = 0; i < 46; i++) car += circ(X[2] + 5 + R() * 110, 138 + R() * 40, 3 + R() * 2.5, ['#2b2d31', '#45484e'][i % 2]);
  s += tank(X[2], car);
  // chlorination
  let chl = rect(X[3], 92, 120, 92, F.lg('#c6e2f3'), 'none');
  for (let i = 0; i < 12; i++) chl += circ(X[3] + 70 + R() * 40, 110 + R() * 66, 2 + R() * 2, 'none', '#ffffff', 1.3);
  s += tank(X[3], chl);
  s += rect(X[3] + 84, 50, 26, 40, F.hg('#b8d86a'), '#6a8a2a', 1.2, 8) + rect(X[3] + 92, 43, 10, 9, '#7d8690', '#4d545d', 1, 2) + line(X[3] + 97, 82, X[3] + 97, 150, '#6a8a2a', 2.4);
  s += N(X[3] + 78, 70, 'chlorine', {a: 'end'});
  // pipes and tap
  [0, 1, 2].forEach(i => { s += path(`M${X[i] + 120},104 L${X[i + 1]},104`, 'none', '#8fa3b0', 7) + A(X[i] + 124, 104, X[i + 1] - 2, 104, {c: '#3d7fb8', w: 2, h: 8}); });
  s += path(`M${X[3] + 120},104 L${X[3] + 172},104 L${X[3] + 172},126`, 'none', '#8fa3b0', 7) + rect(X[3] + 160, 92, 24, 12, '#7d8690', '#4d545d', 1, 3) + rect(X[3] + 164, 126, 16, 10, '#7d8690', '#4d545d', 1, 2);
  s += path(`M${X[3] + 172},140 q-5,10 0,16 q5,-6 0,-16Z`, '#6fb2e6', '#3d7fb8', 1);
  s += T(X[3] + 192, 180, 'to homes', {s: 14, a: 'middle'});
  const lab = [['sedimentation', 'large solids settle'], ['filtration', 'sand traps fine solids'], ['carbon', 'removes tastes, smells'], ['chlorination', 'kills microbes']];
  lab.forEach(([a, b], i) => { s += num(X[i] + 14, 22, i + 1) + T(X[i] + 30, 27, a, {a: 'start', w: 600, s: 14}) + N(X[i] + 60, 206, b); });
  // tests for water
  s += rect(16, 230, 688, 1.2, '#dfe8e2');
  s += Hd(24, 262, 'Tests for water', {a: 'start'});
  const sw = (x, c) => rect(x, 248, 30, 20, c, dk(c, 0.2), 1, 4);
  s += T(170, 262, 'anhydrous cobalt(II) chloride', {s: 14, a: 'start'}) + sw(372, '#3d6fd6') + A(408, 258, 432, 258, {c: LEAD, w: 1.8, h: 8}) + sw(438, '#f2a0bf') + N(476, 263, 'blue → pink', {a: 'start'});
  s += T(170, 294, 'anhydrous copper(II) sulfate', {s: 14, a: 'start'}) + rect(372, 280, 30, 20, '#f6f6f3', '#c9c6bd', 1, 4) + A(408, 290, 432, 290, {c: LEAD, w: 1.8, h: 8}) + sw(438, '#3f8fdc').replace('y="248"', 'y="280"') + N(476, 295, 'white → blue', {a: 'start'});
  s += NL(704, 324, ['pure water: melts at 0 °C, boils at 100 °C'], {a: 'end'});
  return {title: 'Treating drinking water', caption: 'Domestic water is treated by sedimentation and filtration to remove solids, by carbon to remove tastes and odours, and by chlorination to kill microbes (pathogens). Water turns anhydrous cobalt(II) chloride from blue to pink and anhydrous copper(II) sulfate from white to blue.', svg: F.svg(334, 'Water treatment tanks for sedimentation, filtration, carbon and chlorination, and the colour changes of the chemical tests for water', s)};
})();

DG['C10.2'] = (() => {
  const F = fig('C10.2'), cx = 128, cy = 158, r0 = 92, r1_ = 54;
  const seg = (a0, a1, c) => { const p = (a, r) => [cx + r * Math.cos(a), cy + r * Math.sin(a)].map(r1).join(','); const lg = a1 - a0 > Math.PI ? 1 : 0; return path(`M${p(a0, r0)} A${r0},${r0} 0 ${lg} 1 ${p(a1, r0)} L${p(a1, r1_)} A${r1_},${r1_} 0 ${lg} 0 ${p(a0, r1_)}Z`, c, '#ffffff', 2); };
  const st = -Math.PI / 2, a1 = st + 0.78 * 2 * Math.PI, a2 = a1 + 0.21 * 2 * Math.PI;
  let s = Hd(cx, 30, 'Clean, dry air');
  s += seg(st, a1, F.vg('#7fa6e6', '#3f6fd8', 'n2')) + seg(a1, a2, F.vg('#f08a7e', '#d9483b', 'o2')) + seg(a2, st + 2 * Math.PI, '#9aa5ae');
  s += T(cx, cy - 2, '78%', {s: 22, w: 700, c: '#2f5cb8'}) + N(cx, cy + 16, 'nitrogen');
  s += L(24, 64, 'oxygen 21%', cx - 48, cy - 55, {a: 'start'});
  s += L(180, 62, ['noble gases', 'and CO₂: ~1%'], cx - 2, cy - 73, {a: 'start', s: 13, c: NOTE});
  // pollutants table
  s += rect(262, 20, 1.2, 300, '#dfe8e2');
  s += T(280, 40, 'pollutant', {s: 13, w: 600, a: 'start', c: NOTE}) + T(366, 40, 'main source', {s: 13, w: 600, a: 'start', c: NOTE}) + T(566, 40, 'effect', {s: 13, w: 600, a: 'start', c: NOTE});
  const rows = [['CO₂', '#8a96a3', 'complete combustion of fuels', 'global warming'], ['CO', '#5b6470', 'incomplete combustion', 'toxic'], ['soot', '#2f3237', 'incomplete combustion', 'breathing problems'], ['CH₄', '#5aa84a', 'cattle, rotting vegetation', 'global warming'], ['NOₓ', '#c87a2c', 'car engines', 'acid rain, smog'], ['SO₂', '#d8b02a', 'fuels containing sulfur', 'acid rain']];
  rows.forEach(([f, c, src, eff], i) => {
    const y = 74 + i * 42;
    s += rect(278, y - 15, 66, 28, F.vg(lt(c, 0.25), c, 'p' + i), dk(c, 0.3), 1, 14) + T(311, y + 5, f, {s: 15, w: 600, c: lum(c) > 0.6 ? INK : '#fff'});
    s += T(366, y + 5, src, {s: 14, a: 'start'}) + T(566, y + 5, eff, {s: 14, a: 'start', w: 600, c: eff.includes('acid') ? '#a8481f' : eff.includes('warming') ? '#b45f1e' : INK});
    if (i) s += line(278, y - 21, 704, y - 21, '#e6ece8', 1);
  });
  return {title: 'Clean air and pollutants', caption: 'Clean, dry air is about 78% nitrogen and 21% oxygen; the rest is noble gases and carbon dioxide. Carbon dioxide and methane cause increased global warming; carbon monoxide is toxic; particulates cause breathing problems; oxides of nitrogen and sulfur dioxide cause acid rain.', svg: F.svg(330, 'A ring chart of the gases in clean air and a table of air pollutants with their sources and effects', s)};
})();

/* ================= C11 Organic chemistry ================= */
// ball-and-stick ethanol at an origin (ox, oy)
function ethanolModel(F, ox, oy, hl) {
  const A = {C1: [0, 16], C2: [46, 0], O: [90, 20], HO: [122, 6], H1: [-26, -2], H2: [-20, 46], H3: [22, 44], H4: [36, -30], H5: [70, -26]};
  const P2 = k => [ox + A[k][0], oy + A[k][1]];
  let s = hl ? circ(...P2('O'), 34, F.glow('#f6b37a')) : '';
  [['C1', 'C2'], ['C2', 'O'], ['O', 'HO'], ['C1', 'H1'], ['C1', 'H2'], ['C1', 'H3'], ['C2', 'H4'], ['C2', 'H5']].forEach(([a, b]) => { s += stick(...P2(a), ...P2(b)); });
  ['H4', 'H5', 'H1', 'C1', 'C2', 'O', 'HO', 'H2', 'H3'].forEach(k => { s += F.ball(...P2(k), k[0] === 'H' ? 9 : k === 'O' ? 15 : 14, k[0] === 'H' ? COL.H : k === 'O' ? COL.O : COL.C); });
  return s;
}
// displayed formulas on a grid: d = bond length
const dEthane = (cx, cy, d = 30, sz = 16) => displayed([[cx - d / 2, cy, 'C'], [cx + d / 2, cy, 'C'], [cx - d * 1.5, cy, 'H'], [cx + d * 1.5, cy, 'H'], [cx - d / 2, cy - d, 'H'], [cx - d / 2, cy + d, 'H'], [cx + d / 2, cy - d, 'H'], [cx + d / 2, cy + d, 'H']], [[0, 1], [0, 2], [1, 3], [0, 4], [0, 5], [1, 6], [1, 7]], {sz, cut: sz * 0.6});
const dEthene = (cx, cy, d = 30, sz = 16, c = INK) => displayed([[cx - d / 2, cy, 'C'], [cx + d / 2, cy, 'C'], [cx - d * 1.25, cy - d * 0.75, 'H'], [cx - d * 1.25, cy + d * 0.75, 'H'], [cx + d * 1.25, cy - d * 0.75, 'H'], [cx + d * 1.25, cy + d * 0.75, 'H']], [[0, 1, 2, c], [0, 2], [0, 3], [1, 4], [1, 5]], {sz, cut: sz * 0.6});
const dEthanol = (cx, cy, d = 30, sz = 16, c = INK) => displayed([[cx - d, cy, 'C'], [cx, cy, 'C'], [cx + d, cy, 'O', c], [cx + d * 2, cy, 'H', c], [cx - d * 2, cy, 'H'], [cx - d, cy - d, 'H'], [cx - d, cy + d, 'H'], [cx, cy - d, 'H'], [cx, cy + d, 'H']], [[0, 1], [1, 2], [2, 3, 1, c], [0, 4], [0, 5], [0, 6], [1, 7], [1, 8]], {sz, cut: sz * 0.6});

DG['C11.1'] = (() => {
  const F = fig('C11.1');
  let s = '';
  s += T(78, 116, 'C₂H₆O', {s: 28, w: 600}) + T(78, 176, 'molecular formula', {w: 600, s: 14}) + NL(78, 194, ['number of each', 'type of atom']);
  s += T(232, 116, 'CH₃CH₂OH', {s: 26, w: 600}) + T(232, 176, 'structural formula', {w: 600, s: 14}) + NL(232, 194, ['atoms on each', 'carbon in turn']);
  s += dEthanol(420, 106, 34, 18, ACC) + T(420, 176, 'displayed formula', {w: 600, s: 14}) + NL(420, 194, ['every atom and', 'every bond']);
  s += ethanolModel(F, 580, 92) + T(620, 176, 'model', {w: 600, s: 14}) + NL(620, 194, ['the shape in', '3D']);
  [154, 310, 530].forEach(x => { s += rect(x, 40, 1.2, 186, '#dfe8e2'); });
  s += rect(16, 240, 688, 1.2, '#dfe8e2');
  s += dEthane(110, 290, 26, 14) + T(190, 286, 'saturated', {a: 'start', w: 600}) + N(190, 304, 'only single C–C bonds', {a: 'start'});
  s += dEthene(470, 290, 26, 14, ACC) + T(540, 286, 'unsaturated', {a: 'start', w: 600}) + N(540, 304, 'at least one C=C bond', {a: 'start'});
  return {title: 'Ways to show a molecule: ethanol', caption: 'A molecular formula gives the number of each type of atom (C₂H₆O). A displayed formula shows every atom and every bond. A saturated compound has only single carbon–carbon bonds; an unsaturated compound has at least one C=C double bond.', svg: F.svg(330, 'Ethanol as a molecular formula, a structural formula, a displayed formula and a ball-and-stick model, with ethane and ethene as saturated and unsaturated examples', s)};
})();

DG['C11.2'] = (() => {
  const F = fig('C11.2');
  let s = Hd(150, 30, 'Start: number of carbons') + Hd(528, 30, 'End: type of compound');
  [['meth-', 1], ['eth-', 2], ['prop-', 3], ['but-', 4]].forEach(([p, n], i) => {
    const y = 72 + i * 46;
    s += T(30, y + 6, p, {a: 'start', s: 18, w: 600});
    for (let k = 0; k < n; k++) { if (k) s += stick(104 + (k - 1) * 34, y, 104 + k * 34, y); }
    for (let k = 0; k < n; k++) s += F.ball(104 + k * 34, y, 13, COL.C);
    s += N(290, y + 5, `${n} carbon${n > 1 ? 's' : ''}`, {a: 'end'});
  });
  s += rect(310, 20, 1.2, 238, '#dfe8e2');
  const cards = [[386, '-ane', 'alkane', 'ethane', c => dEthane(386, 140, 28, 15)], [516, '-ene', 'alkene', 'ethene', () => dEthene(516, 140, 28, 15, ACC)], [640, '-ol', 'alcohol', 'ethanol', () => dEthanol(640, 140, 26, 14, ACC)]];
  cards.forEach(([x, end, fam, name, draw]) => { s += T(x, 74, end, {s: 22, w: 700, c: '#b45f1e'}) + draw() + T(x, 214, name, {w: 600}) + N(x, 232, fam); });
  s += rect(452, 54, 1, 186, '#e3eae5') + rect(578, 54, 1, 186, '#e3eae5');
  s += P(360, 284, 'prop + ene = propene: 3 carbons and a C=C bond');
  return {title: 'Naming organic compounds', caption: 'The start of the name gives the number of carbon atoms in the chain: meth- 1, eth- 2, prop- 3, but- 4. The ending gives the type of compound: -ane for alkanes, -ene for alkenes (with a C=C bond) and -ol for alcohols (with an –OH group).', svg: F.svg(306, 'Carbon chains of one to four atoms for the prefixes meth-, eth-, prop- and but-, and displayed formulas of ethane, ethene and ethanol for the endings -ane, -ene and -ol', s)};
})();

DG['C11.3'] = (() => {
  const F = fig('C11.3');
  const x0 = 270, x1 = 370;
  let s = '';
  // furnace
  s += rect(60, 318, 120, 64, F.vg('#7d858f', '#4d545d', 'fur'), '#3c424a', 1.4, 6) + flame(F, 100, 382, 34) + flame(F, 140, 382, 30);
  s += rect(72, 330, 96, 18, '#2b2f35', 'none', 0, 3);
  s += path(`M168,340 L${x0},340`, 'none', '#6b747e', 8) + A(176, 340, x0 - 4, 340, {c: '#e0491f', w: 2.4});
  s += A(20, 350, 58, 350, {c: INK, w: 2.4}) + T(20, 312, 'crude oil', {a: 'start', w: 600});
  // column
  s += rect(x0, 34, x1 - x0, 360, F.vg('#cfe3f5', '#f6b48a', 'col'), '#5d656f', 2, 10);
  const F5 = [['refinery gas', 'heating and cooking', 64], ['gasoline (petrol)', 'fuel for cars', 128], ['naphtha', 'chemical feedstock', 192], ['diesel oil (gas oil)', 'fuel for diesel engines', 256]];
  F5.forEach(([n, u, y]) => {
    s += line(x0 + 6, y + 14, x1 - 6, y + 14, '#7d8690', 2) + [0, 1, 2].map(k => path(`M${x0 + 22 + k * 28},${y + 14} q8,-10 16,0`, 'none', '#7d8690', 1.6)).join('');
    s += rect(x1, y - 5, 34, 10, '#9aa2ab', '#5d656f', 1) + A(x1 + 34, y, x1 + 64, y, {c: INK, w: 2.2});
    s += T(x1 + 72, y + 2, n, {a: 'start', w: 600}) + N(x1 + 72, y + 20, u, {a: 'start'});
  });
  s += rect(x0 + 40, 394, 20, 14, '#9aa2ab', '#5d656f', 1) + path(`M${x0 + 50},408 q0,8 20,8 L${x1 + 50},416`, 'none', '#2b2f35', 6);
  s += T(x1 + 72, 412, 'bitumen', {a: 'start', w: 600}) + N(x1 + 72, 430, 'making roads', {a: 'start'});
  s += T(x0 + 50, 26, 'cool', {s: 14, c: '#2f63a3'}) + T(x0 - 14, 300, 'hot', {s: 14, c: '#c23a2b', a: 'end'});
  // trend arrow
  s += A(206, 300, 206, 70, {c: '#5b7568', w: 2.6, h: 12});
  s += TL(196, 130, ['going up:', 'shorter chains', 'lower boiling points', 'less viscous'], {a: 'end', s: 14, lh: 20, c: NOTE});
  return {title: 'Fractional distillation of petroleum', caption: 'Petroleum (crude oil) is heated and its vapour enters near the bottom of the fractionating column. The column is hotter at the bottom and cooler at the top, so each fraction condenses at a different height. Going up the column the molecules have shorter chains, lower boiling points and lower viscosity (Extended).', svg: F.svg(438, 'A fractionating column with crude oil vapour entering at the bottom and refinery gas, gasoline, naphtha, diesel oil and bitumen leaving at different heights', s)};
})();

DG['C11.4'] = (() => {
  const F = fig('C11.4');
  const methane = (x, y) => stick(x, y, x, y - 26) + stick(x, y, x - 24, y + 14) + stick(x, y, x + 24, y + 14) + F.ball(x + 8, y + 8, 8, COL.H) + F.ball(x, y, 15, COL.C) + F.ball(x, y - 26, 9, COL.H) + F.ball(x - 24, y + 14, 9, COL.H) + F.ball(x + 24, y + 14, 9, COL.H);
  const co2 = (x, y) => F.ball(x - 20, y, 12, COL.O) + F.ball(x + 20, y, 12, COL.O) + F.ball(x, y, 12, COL.C);
  let s = bunsen(F, 76, 250, {fh: 70, h: 72});
  s += L(24, 46, ['natural gas:', 'mainly methane'], 76, 140, {a: 'start', lx: 60, ly: 80});
  const y = 112;
  s += methane(196, y) + T(250, y + 8, '+', {s: 26, w: 600}) + di(F, 300, y - 18, 0, COL.O, COL.O, 12) + di(F, 300, y + 18, 0, COL.O, COL.O, 12);
  s += A(342, y, 392, y, {c: INK, w: 2.4}) + co2(440, y) + T(490, y + 8, '+', {s: 26, w: 600}) + h2o(F, 540, y - 16, Math.PI / 2, 13) + h2o(F, 540, y + 22, Math.PI / 2, 13);
  s += T(196, 176, 'CH₄', {s: 20, w: 600}) + T(300, 176, '2O₂', {s: 20, w: 600}) + T(440, 176, 'CO₂', {s: 20, w: 600}) + T(540, 176, '2H₂O', {s: 20, w: 600});
  s += P(380, 222, 'methane + oxygen → carbon dioxide + water');
  s += NL(380, 262, ['complete combustion in plenty of oxygen; with too little oxygen,', 'toxic carbon monoxide and soot form (incomplete combustion)']);
  s += NL(380, 304, ['alkanes: single bonds only (saturated), unreactive except that they burn']);
  s += rect(160, 20, 1.2, 290, '#dfe8e2');
  return {title: 'Alkanes burn', caption: 'Alkanes are saturated hydrocarbons with only single covalent bonds. They are generally unreactive except that they burn. Complete combustion in plenty of oxygen gives carbon dioxide and water; with too little oxygen, poisonous carbon monoxide and soot can form.', svg: F.svg(320, 'A Bunsen burner burning methane, and ball models for methane + oxygen → carbon dioxide + water', s)};
})();

DG['C11.5'] = (() => {
  const F = fig('C11.5');
  let s = Hd(180, 30, 'Alkane: ethane') + Hd(540, 30, 'Alkene: ethene') + rect(359, 20, 1.2, 270, '#dfe8e2');
  s += dEthane(180, 82, 28, 15) + dEthene(540, 82, 28, 15, ACC);
  const pair = (cx, after) => tube(F, cx - 74, 150, 34, 110, {lv: 64, c: '#f0a43a'}) + A(cx - 26, 210, cx + 26, 210, {c: LEAD, w: 2}) + tube(F, cx + 40, 150, 34, 110, {lv: 64, c: after});
  s += pair(180, '#f0a43a') + pair(540, '#eef5f9');
  s += T(180, 284, 'stays orange', {w: 600, c: '#b45f1e'}) + T(540, 284, 'orange → colourless', {w: 600, c: '#2f63a3'});
  s += N(180, 140, 'shake with bromine water') + N(540, 140, 'shake with bromine water');
  s += P(360, 320, 'Extended: alkenes add bromine, hydrogen (Ni catalyst) and steam (acid catalyst)');
  return {title: 'Alkane or alkene?', caption: 'Alkanes such as ethane have only single C–C bonds: they are saturated and do not decolourise bromine water. Alkenes such as ethene have a C=C double bond: they are unsaturated and turn bromine water from orange to colourless. Extended: alkenes are made by cracking larger alkanes and undergo addition reactions.', svg: F.svg(340, 'Displayed formulas of ethane and ethene above test tubes of bromine water: it stays orange with ethane and turns colourless with ethene', s)};
})();

DG['C11.6'] = (() => {
  const F = fig('C11.6');
  let s = ethanolModel(F, 70, 132, true);
  s += L(24, 52, 'ethanol, C₂H₅OH', 84, 116, {a: 'start', lx: 80, ly: 60, w: 600});
  s += L(240, 228, ['–OH group:', 'an alcohol'], 160, 152, {a: 'end', lx: 196, ly: 210});
  s += rect(264, 20, 1.2, 230, '#dfe8e2');
  // spirit burner
  s += path('M316,236 Q316,182 344,178 L392,178 Q420,182 420,236Z', F.glass(), GE, 2) + path('M320,232 Q320,204 340,200 L396,200 Q416,204 416,232Z', F.lg('#e9f3fa'), 'none') + path('M316,236 Q316,182 344,178 L392,178 Q420,182 420,236Z', 'none', GE, 2);
  s += rect(358, 164, 20, 16, '#9aa2ab', '#5d656f', 1.2, 2) + rect(364, 150, 8, 16, '#f1ead8', '#b8ad8f', 1);
  s += path('M368,150 C356,128 362,108 368,84 C374,108 382,128 368,150Z', F.vg('#ffe680', '#ff8a2a', 'fl'), '#e2801c', 1.2) + path('M368,150 C362,136 365,126 368,116 C371,126 374,136 368,150Z', '#8fb3f5', 'none', 0, ' opacity="0.8"');
  s += T(368, 270, 'used as a fuel', {w: 600}) + N(368, 288, 'spirit burner');
  // solvent bottle
  s += rect(468, 20, 1.2, 230, '#dfe8e2');
  s += path('M540,236 L540,140 Q540,126 556,122 L556,104 L584,104 L584,122 Q600,126 600,140 L600,236Z', F.glass(), GE, 2) + rect(542, 160, 56, 74, F.lg('#e9f3fa'), 'none') + rect(546, 178, 48, 34, '#fff', '#c9d3da', 1, 3) + T(570, 199, 'ethanol', {s: 12, w: 600}) + rect(552, 92, 36, 14, '#5d656f', '#3c424a', 1, 3);
  s += path('M540,236 L540,140 Q540,126 556,122 L556,104 L584,104 L584,122 Q600,126 600,140 L600,236Z', 'none', GE, 2);
  s += T(570, 270, 'used as a solvent', {w: 600}) + N(570, 288, 'dissolves many substances');
  s += P(360, 324, 'C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O  (complete combustion)');
  return {title: 'Ethanol', caption: 'Ethanol, C₂H₅OH, is an alcohol: it has an –OH group. It is used as a solvent and as a fuel. Complete combustion of ethanol gives carbon dioxide and water: C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O.', svg: F.svg(346, 'A ball-and-stick model of ethanol with its OH group, a spirit burner burning ethanol and a bottle of ethanol used as a solvent', s)};
})();

DG['C11.7'] = (() => {
  const F = fig('C11.7');
  const eth = (x, y) => stick(x - 13, y, x + 13, y, 2) + [[-30, -20], [-30, 20], [30, -20], [30, 20]].map(([dx, dy]) => stick(x + dx * 0.43, y, x + dx, y + dy)).join('') + F.ball(x - 13, y, 11, COL.C) + F.ball(x + 13, y, 11, COL.C) + [[-30, -20], [-30, 20], [30, -20], [30, 20]].map(([dx, dy]) => F.ball(x + dx, y + dy, 7, COL.H)).join('');
  let s = '';
  [[44, 72], [124, 106], [204, 72], [284, 106]].forEach(([x, y]) => { s += eth(x, y); });
  s += A(340, 88, 382, 88, {c: INK, w: 2.4}) + N(361, 76, 'join');
  s += line(386, 88, 400, 88, '#9aa2ab', 4, ' stroke-dasharray="3 4"') + line(676, 88, 700, 88, '#9aa2ab', 4, ' stroke-dasharray="3 4"');
  for (let i = 0; i < 6; i++) { const x = 412 + i * 52; if (i) s += stick(x - 52, 88, x, 88); s += stick(x, 88, x, 60) + stick(x, 88, x, 116); }
  s += stick(400, 88, 412, 88) + stick(672, 88, 684, 88);
  for (let i = 0; i < 6; i++) { const x = 412 + i * 52; s += F.ball(x, 60, 7, COL.H) + F.ball(x, 116, 7, COL.H) + F.ball(x, 88, 11, COL.C); }
  s += T(166, 154, 'many ethene monomers', {w: 600}) + T(548, 154, 'poly(ethene): one long chain', {w: 600});
  s += rect(16, 176, 688, 1.2, '#dfe8e2');
  // displayed equation
  const y = 228;
  s += T(120, y + 7, 'n', {s: 22, w: 600, it: true}) + dEthene(176, y, 28, 16, ACC);
  s += A(250, y, 312, y, {c: INK, w: 2.4});
  const rx = 400;
  s += displayed([[rx, y, 'C'], [rx + 34, y, 'C'], [rx, y - 32, 'H'], [rx, y + 32, 'H'], [rx + 34, y - 32, 'H'], [rx + 34, y + 32, 'H']], [[0, 1, 1, ACC], [0, 2], [0, 3], [1, 4], [1, 5]], {sz: 16, cut: 10});
  s += line(rx - 32, y, rx - 10, y, INK, 2) + line(rx + 44, y, rx + 66, y, INK, 2);
  s += path(`M${rx - 18},${y - 46} q-10,0 -10,10 L${rx - 28},${y + 36} q0,10 10,10 M${rx + 52},${y - 46} q10,0 10,10 L${rx + 62},${y + 36} q0,10 -10,10`, 'none', INK, 2);
  s += T(rx + 74, y + 54, 'n', {s: 18, w: 600, it: true});
  s += L(506, y - 16, 'repeat unit', rx + 64, y - 22, {a: 'start'});
  s += P(360, 316, 'addition polymerisation: each C=C opens and the monomers join');
  return {title: 'Making poly(ethene)', caption: 'Polymers are large molecules built up from many small monomers. In addition polymerisation the C=C double bond in each ethene molecule opens and the monomers join into one long chain, poly(ethene). The repeat unit is drawn in brackets with n.', svg: F.svg(342, 'Ethene monomers joining into a poly(ethene) chain, and the displayed equation with the repeat unit in brackets', s)};
})();

/* ================= C12 Experimental techniques ================= */
DG['C12.1'] = (() => {
  const F = fig('C12.1'), X = [62, 160, 258, 358, 458, 556, 656];
  let s = '';
  // stop-watch
  s += rect(X[0] - 6, 66, 12, 12, '#7d8690', '#4d545d', 1, 2) + circ(X[0], 124, 40, F.hg('#c9d0d7'), '#5d656f', 1.6) + circ(X[0], 124, 32, '#ffffff', '#9aa2ab', 1.2);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s += line(X[0] + 27 * Math.cos(a), 124 + 27 * Math.sin(a), X[0] + 31 * Math.cos(a), 124 + 31 * Math.sin(a), '#5d656f', 1.4); }
  s += line(X[0], 124, X[0] + 14, 104, '#c23a2b', 2.2) + circ(X[0], 124, 3, '#c23a2b');
  // thermometer
  s += rect(X[1] - 7, 40, 14, 160, '#f7fbfd', '#8fbad2', 1.6, 7) + rect(X[1] - 2, 96, 4, 102, '#d9483b') + circ(X[1], 204, 10, '#d9483b', '#a8342a', 1.4);
  for (let i = 0; i < 9; i++) s += line(X[1] + 7, 52 + i * 16, X[1] + (i % 2 ? 12 : 16), 52 + i * 16, '#5d7266', 1.2);
  // top-pan balance
  s += path(`M${X[2] - 44},196 L${X[2] - 38},150 L${X[2] + 38},150 L${X[2] + 44},196Z`, F.vg('#eef1f4', '#b9c2cb', 'bal'), '#7b858f', 1.4);
  s += rect(X[2] - 26, 164, 52, 18, '#1f2a24', '#0d1410', 1, 3) + T(X[2], 178, '25.04 g', {s: 13, w: 600, c: '#8ef0a8'});
  s += rect(X[2] - 4, 134, 8, 16, '#9aa2ab', '#5d656f', 1) + ell(X[2], 132, 36, 6, F.hg('#c9d0d7'), '#7b858f', 1.4);
  // measuring cylinder
  s += path(`M${X[3] - 28},200 L${X[3] + 28},200 L${X[3] + 24},192 L${X[3] - 24},192Z`, '#dbe9f2', GE, 1.6);
  s += rect(X[3] - 16, 50, 32, 142, F.glass(), 'none', 0, 0, ' opacity="0.7"') + rect(X[3] - 14.5, 118, 29, 73, F.lg('#bfe0f5'), 'none') + path(`M${X[3] - 14.5},116 Q${X[3]},122 ${X[3] + 14.5},116`, 'none', '#7fb3d9', 1.4);
  for (let i = 0; i < 9; i++) s += line(X[3] - 16, 64 + i * 14, X[3] - (i % 2 ? 8 : 4), 64 + i * 14, '#7fa9c2', 1.1);
  s += path(`M${X[3] - 16},192 L${X[3] - 16},50 L${X[3] - 20},46 M${X[3] + 16},192 L${X[3] + 16},50 L${X[3] + 20},46`, 'none', GE, 2);
  // burette
  s += rect(X[4] - 6, 30, 12, 150, F.glass(), GE, 1.6, 2) + rect(X[4] - 4.5, 70, 9, 109, F.lg('#bfe0f5'), 'none');
  for (let i = 0; i < 10; i++) s += line(X[4] - 6, 40 + i * 14, X[4] + (i % 2 ? 0 : 3), 40 + i * 14, '#5d7266', 1);
  s += rect(X[4] - 3, 180, 6, 10, '#dbe9f2', GE, 1.2) + rect(X[4] - 12, 182, 24, 6, '#5d656f', '#3c424a', 1, 2) + path(`M${X[4] - 2},190 L${X[4] - 1},206 L${X[4] + 1},206 L${X[4] + 2},190Z`, '#dbe9f2', GE, 1.2);
  // volumetric pipette
  s += path(`M${X[5] - 2},30 L${X[5] - 2},96 Q${X[5] - 16},104 ${X[5] - 16},124 Q${X[5] - 16},144 ${X[5] - 2},150 L${X[5] - 1},206 L${X[5] + 1},206 L${X[5] + 2},150 Q${X[5] + 16},144 ${X[5] + 16},124 Q${X[5] + 16},104 ${X[5] + 2},96 L${X[5] + 2},30Z`, F.glass(), GE, 1.6);
  s += line(X[5] - 7, 60, X[5] + 7, 60, '#d9483b', 1.6);
  // gas syringe (vertical)
  s += rect(X[6] - 13, 70, 26, 120, F.glass(), GE, 1.8, 3) + rect(X[6] - 11.5, 72, 23, 54, '#f3f9fc', 'none');
  for (let i = 1; i < 8; i++) s += line(X[6] - 13, 70 + i * 15, X[6] - (i % 2 ? 6 : 3), 70 + i * 15, '#7fa9c2', 1.1);
  s += rect(X[6] - 11, 126, 22, 7, '#8d96a0', '#5d656f', 1) + rect(X[6] - 3, 133, 6, 70, '#c3cad1', '#7d8690', 1) + rect(X[6] - 12, 202, 24, 6, '#8d96a0', '#5d656f', 1, 2) + rect(X[6] - 3, 54, 6, 16, '#dbe9f2', GE, 1.2);
  const lab = [[['stop-watch'], 'time'], [['thermometer'], 'temperature'], [['balance'], 'mass'], [['measuring', 'cylinder'], 'rough volume'], [['burette'], 'volume added'], [['volumetric', 'pipette'], 'exact volume'], [['gas', 'syringe'], 'volume of gas']];
  lab.forEach(([n, m], i) => { s += TL(X[i], 234, n, {s: 14, w: 600, lh: 17}) + N(X[i], 276, m); });
  s += P(360, 306, 'choose the apparatus for the quantity and the accuracy you need', {s: 14});
  return {title: 'Which apparatus measures what?', caption: 'Time: stop-watch. Temperature: thermometer. Mass: balance. Volume: a measuring cylinder (approximate), a burette (volume added in a titration), a volumetric pipette (an exact fixed volume) or a gas syringe (volume of gas).', svg: F.svg(324, 'A stop-watch, thermometer, balance, measuring cylinder, burette, volumetric pipette and gas syringe with what each measures', s)};
})();

DG['C12.2'] = (() => {
  const F = fig('C12.2');
  const bx = 300;
  let s = stand(F, 150, 400, 360, {bw: 260}) + clamp(153, 110, bx);
  // burette
  s += rect(bx - 8, 26, 16, 246, F.glass(), 'none', 0, 2, ' opacity="0.7"') + rect(bx - 6.5, 60, 13, 211, F.lg('#f4d4c4'), 'none') + path(`M${bx - 6.5},60 Q${bx},65 ${bx + 6.5},60`, 'none', '#c98a6e', 1.2);
  for (let i = 0; i < 16; i++) s += line(bx - 8, 40 + i * 14, bx + (i % 5 ? -2 : 3), 40 + i * 14, '#5d7266', 1);
  s += rect(bx - 8, 26, 16, 246, 'none', GE, 1.8, 2);
  s += rect(bx - 4, 272, 8, 12, '#dbe9f2', GE, 1.2) + rect(bx - 16, 274, 32, 7, '#5d656f', '#3c424a', 1, 3) + path(`M${bx - 3},284 L${bx - 1},306 L${bx + 1},306 L${bx + 3},284Z`, '#dbe9f2', GE, 1.2);
  s += circ(bx, 314, 3.2, '#e8a07f');
  // flask on white tile
  s += rect(bx - 66, 380, 132, 9, '#ffffff', '#c9cfd4', 1.4, 2);
  s += flask(F, bx, 304, 76, 112, 26, {lv: 36, c: '#f7d24a', inner: ell(bx, 352, 18, 4, '#f0904a', 'none', 0, ' opacity="0.8"')});
  s += L(24, 90, 'burette', bx - 10, 120, {a: 'start'}) + N(24, 108, 'acid run in slowly', {a: 'start'});
  s += L(24, 270, 'tap', bx - 16, 277, {a: 'start'});
  s += L(24, 330, 'conical flask', bx - 34, 360, {a: 'start'}) + N(24, 348, 'alkali + indicator', {a: 'start'});
  s += L(24, 396, 'white tile', bx - 60, 385, {a: 'start', lx: 104, ly: 391});
  s += N(24, 414, 'shows the colour change clearly', {a: 'start'});
  // zoomed burette reading
  const zx = 560, zy = 150;
  s += line(bx + 8, 70, zx - 74, zy - 76, '#c9d3cd', 1.2) + line(bx + 8, 96, zx - 74, zy + 76, '#c9d3cd', 1.2);
  const clip = F.def('clip', `<clipPath id="ID"><circle cx="${zx}" cy="${zy}" r="105"/></clipPath>`);
  s += circ(zx, zy, 106, '#fbfdfe', 'none') + `<g clip-path="${clip}">`;
  s += rect(zx - 34, zy - 104, 68, 208, F.glass(), 'none', 0, 0, ' opacity="0.7"') + path(`M${zx - 32},${zy + 11} Q${zx},${zy + 31} ${zx + 32},${zy + 11} L${zx + 32},${zy + 110} L${zx - 32},${zy + 110}Z`, F.lg('#f4d4c4'), 'none') + path(`M${zx - 32},${zy + 11} Q${zx},${zy + 31} ${zx + 32},${zy + 11}`, 'none', '#b56d4f', 2);
  s += line(zx - 34, zy - 104, zx - 34, zy + 102, GE, 2) + line(zx + 34, zy - 104, zx + 34, zy + 102, GE, 2);
  for (let i = -7; i <= 7; i++) { const y = zy + i * 14, big = i === -5 || i === 5, mid = i === 0; s += line(zx - 34, y, zx - (big ? 2 : mid ? 10 : 20), y, '#3e5247', big ? 2 : 1.2); }
  s += T(zx + 6, zy - 65, '23', {s: 15, w: 700, a: 'start'}) + T(zx + 6, zy + 75, '24', {s: 15, w: 700, a: 'start'});
  s += '</g>' + circ(zx, zy, 106, 'none', '#9fb4a8', 1.6);
  s += line(zx - 100, zy + 21, zx + 100, zy + 21, ACC, 1.4, ' stroke-dasharray="5 4"');
  s += path(`M${zx - 112},${zy + 21} q10,-9 22,0 q-12,9 -22,0Z`, '#fff', '#3e5247', 1.4) + circ(zx - 101, zy + 21, 3.4, '#3e5247');
  s += T(zx, zy + 132, 'read the bottom of the meniscus', {w: 600}) + N(zx, zy + 150, 'at eye level: 23.65 cm³ (to the nearest 0.05 cm³)');
  s += P(530, 350, 'end-point: the indicator just changes colour', {s: 14});
  s += N(530, 384, 'repeat until results are concordant');
  return {title: 'Doing a titration', caption: 'Use a volumetric pipette to put an exact volume of alkali (such as 25.0 cm³) into a conical flask and add a few drops of indicator. Add acid from the burette, swirling, until the indicator just changes colour: the end-point. Read the bottom of the meniscus at eye level to the nearest 0.05 cm³ and repeat until results are concordant.', svg: F.svg(424, 'A burette clamped above a conical flask on a white tile, with a magnified view of reading the meniscus at eye level', s)};
})();

DG['C12.3'] = (() => {
  const F = fig('C12.3');
  const px0 = 236, px1 = 384, base = 268, front = 96;
  let s = '';
  s += beaker(F, 200, 70, 220, 252, {lv: 42, c: '#cfe6f6'});
  s += rect(px0, base - 168 + (front - 100), px1 - px0, 312 - front, '#f8f6ef', '#cdc7b5', 1.2);
  s += rect(px0, front, px1 - px0, 312 - front, '#dceef8', 'none', 0, 0, ' opacity="0.55"');
  s += rect(px0 - 10, 52, px1 - px0 + 20, 6, '#9aa2ab', '#5d656f', 1, 2) + rect(px0 + 60, 50, 28, 14, '#c49a6c', '#8f6740', 1, 2);
  s += rect(px0, 58, px1 - px0, 254, 'none', '#cdc7b5', 1.2);
  s += line(px0, front, px1, front, '#3d7fb8', 1.6, ' stroke-dasharray="6 4"');
  s += line(px0 + 6, base, px1 - 6, base, '#4b5560', 1.8);
  const spot = (x, y, c, h = 8) => ell(x, y, 8, h, c, dk(c, 0.2), 1, ' opacity="0.9"');
  const cols = {r: '#e2453a', b: '#3a6fd8', y: '#e8b321'};
  [[268, 'A', [['r', 140], ['b', 206]]], [310, 'B', [['y', 176]]], [352, 'X', [['r', 140], ['y', 176]]]].forEach(([x, n, sp]) => {
    s += circ(x, base, 2.4, '#4b5560') + T(x, base + 22, n, {s: 14, w: 600});
    sp.forEach(([k, y]) => { s += spot(x, y, cols[k]); });
  });
  s += L(24, 100, 'solvent front', px0, front, {a: 'start'});
  s += L(24, 266, ['pencil base line', '(above the solvent)'], px0 + 6, base, {a: 'start', lx: 160, ly: 262});
  s += L(24, 306, 'solvent', 214, 304, {a: 'start'});
  // Rf measurement
  s += line(px1, 140, 456, 140, '#9aa79f', 1.2, ' stroke-dasharray="4 4"') + line(px1, front, 496, front, '#9aa79f', 1.2, ' stroke-dasharray="4 4"') + line(px1, base, 496, base, '#9aa79f', 1.2, ' stroke-dasharray="4 4"');
  s += A(456, base, 456, 142, {c: '#e2453a', w: 2, h: 9}) + A(496, base, 496, front + 2, {c: '#3d7fb8', w: 2, h: 9});
  s += T(448, 210, 'a', {s: 16, w: 700, a: 'end', c: '#c23a2b', it: true}) + T(504, 190, 'b', {s: 16, w: 700, a: 'start', c: '#2f63a3', it: true});
  s += T(528, 124, 'a = distance moved', {a: 'start', s: 14}) + T(528, 141, 'by the substance', {a: 'start', s: 14});
  s += T(528, 172, 'b = distance moved', {a: 'start', s: 14}) + T(528, 189, 'by the solvent', {a: 'start', s: 14});
  s += P(612, 232, 'Rf = a ÷ b');
  s += NL(614, 270, ['X contains the red dye', 'in A and the yellow dye B;', 'B is pure (one spot)']);
  return {title: 'Paper chromatography', caption: 'Spots are put on a pencil base line above the solvent. As the solvent moves up the paper the dyes separate. Rf = distance moved by the substance ÷ distance moved by the solvent, both measured from the base line. A pure substance gives one spot; an unknown is identified by matching its spots with known substances.', svg: F.svg(336, 'Chromatography paper in a beaker of solvent with separated spots for A, B and an unknown X, and the distances used to calculate Rf', s)};
})();

DG['C12.4'] = (() => {
  const F = fig('C12.4');
  let s = '';
  // filtration
  const fx = 92;
  s += flask(F, fx, 196, 92, 96, 24, {lv: 34, c: '#bfe0f5'});
  s += path(`M${fx - 44},112 L${fx + 44},112 L${fx + 6},164 L${fx + 6},210 L${fx - 6},210 L${fx - 6},164Z`, F.glass(), GE, 2, ' fill-opacity="0.7"');
  s += path(`M${fx - 38},116 L${fx + 38},116 L${fx},160Z`, '#ffffff', '#c9ced3', 1.2) + path(`M${fx - 16},140 L${fx + 16},140 L${fx},160Z`, '#c8b48a', '#9a8660', 1);
  s += L(24, 84, 'residue', fx - 4, 148, {a: 'start'}) + L(24, 316, 'filtrate', fx - 16, 276, {a: 'start', lx: 56, ly: 302});
  s += rect(188, 20, 1.2, 312, '#dfe8e2');
  // simple distillation
  const cx = 292, cy = 214;
  s += tripod(cx, 262, 92, 330) + bunsen(F, cx, 334, {fh: 26, h: 60});
  s += path(`M${cx - 10},${cy - 56} L${cx - 10},${cy - 36} A42,42 0 1 0 ${cx + 10},${cy - 36} L${cx + 10},${cy - 56}Z`, F.glass(), GE, 2, ' fill-opacity="0.75"');
  s += path(`M${cx - 38},${cy + 6} A40,40 0 0 0 ${cx + 38},${cy + 6}Z`, F.lg('#cfe6f6'));
  s += path(`M${cx - 10},${cy - 56} L${cx - 10},${cy - 36} A42,42 0 1 0 ${cx + 10},${cy - 36} L${cx + 10},${cy - 56}`, 'none', GE, 2);
  // still head + thermometer
  s += rect(cx - 10, cy - 96, 20, 42, F.glass(), GE, 2) + rect(cx - 3, cy - 130, 6, 74, '#ffffff', '#8fa3b0', 1.2, 3) + circ(cx, cy - 58, 4.5, '#d9483b');
  // condenser
  const ax = cx + 10, ay = cy - 84, bx2 = 556, by2 = 168, an = Math.atan2(by2 - ay, bx2 - ax), nx = -Math.sin(an), ny = Math.cos(an);
  const q = (t, o) => [ax + (bx2 - ax) * t + nx * o, ay + (by2 - ay) * t + ny * o].map(r1).join(',');
  s += path(`M${q(0.18, -13)} L${q(0.86, -13)} L${q(0.86, 13)} L${q(0.18, 13)}Z`, '#e3f1f8', GE, 2);
  s += path(`M${q(0, -4)} L${q(1, -4)} M${q(0, 4)} L${q(1, 4)}`, 'none', GE, 2);
  const wi = q(0.80, 13).split(',').map(Number), wo = q(0.24, -13).split(',').map(Number);
  s += line(wi[0], wi[1], wi[0] + 10, wi[1] + 26, '#8fbad2', 6) + A(wi[0] + 22, wi[1] + 36, wi[0] + 10, wi[1] + 26, {c: '#3d7fb8', w: 2.2, h: 9});
  s += line(wo[0], wo[1], wo[0] - 8, wo[1] - 26, '#8fbad2', 6) + A(wo[0] - 8, wo[1] - 26, wo[0] - 16, wo[1] - 42, {c: '#3d7fb8', w: 2.2, h: 9});
  s += T(wi[0] + 4, wi[1] + 52, 'water in', {s: 13, c: NOTE, a: 'end'}) + T(wo[0] - 20, wo[1] - 50, 'water out', {s: 13, c: NOTE});
  // receiver
  s += beaker(F, 532, 196, 52, 70, {lv: 26, c: '#dff0fb'});
  s += circ(557, 184, 2.6, '#7fb3d9');
  s += L(704, 100, 'thermometer', cx + 4, cy - 118, {a: 'end'});
  s += L(704, 140, 'condenser', 470, 140, {a: 'end'});
  s += L(704, 232, 'distillate', 568, 250, {a: 'end'});
  s += T(372, 360, 'simple distillation', {w: 600}) + N(372, 378, 'gets the solvent back from a solution');
  s += T(92, 360, 'filtration', {w: 600}) + N(92, 378, 'insoluble solid from a liquid');
  s += P(360, 412, 'crystallisation gets a dissolved solid; fractional distillation separates liquids that mix', {s: 14});
  return {title: 'Choosing a separation method', caption: 'Filtration separates an insoluble solid (the residue) from a liquid (the filtrate). Simple distillation separates a solvent from a solution: the vapour is cooled in the condenser and collected as the distillate. Crystallisation obtains a dissolved solid; fractional distillation separates liquids that mix, such as ethanol and water.', svg: F.svg(432, 'Filtration through filter paper and simple distillation with a flask, thermometer, condenser and receiver', s)};
})();

DG['C12.5'] = (() => {
  const F = fig('C12.5'), X = [76, 218, 360, 502, 644];
  let s = '';
  const tubeAt = (x, inner = '', lv = 0, c) => tube(F, x - 20, 120, 40, 120, {lv, c, inner});
  const splint = (x1, y1, x2, y2) => line(x1, y1, x2, y2, '#c9a26a', 5) + line(x1, y1, x2, y2, '#e8c891', 2.4);
  // hydrogen: lighted splint at the mouth
  s += tubeAt(X[0]) + splint(X[0] + 40, 70, X[0] + 4, 116) + flame(F, X[0] + 2, 120, 22) + T(X[0] - 20, 98, 'pop!', {s: 15, w: 700, c: ACC, a: 'end'});
  // oxygen: glowing splint relights
  s += tubeAt(X[1]) + splint(X[1] + 40, 60, X[1] + 4, 130) + circ(X[1] + 4, 130, 8, F.glow('#ff7a2a')) + circ(X[1] + 4, 130, 3.4, '#ff5a1a') + flame(F, X[1] + 4, 128, 20);
  // carbon dioxide: bubbled into limewater
  let bub = '';
  for (let i = 0; i < 6; i++) bub += circ(X[2] - 3 + (i % 2) * 6, 222 - i * 12, 2.6, 'none', '#ffffff', 1.3);
  s += tubeAt(X[2], line(X[2], 60, X[2], 226, '#8fbad2', 5) + line(X[2], 60, X[2], 226, '#eaf6fc', 2) + bub, 70, '#e4e6e2');
  s += path(`M${X[2]},60 L${X[2]},50 L${X[2] - 48},50`, 'none', '#8fbad2', 5) + path(`M${X[2]},60 L${X[2]},50 L${X[2] - 48},50`, 'none', '#eaf6fc', 2);
  // ammonia: damp red litmus turns blue
  s += tubeAt(X[3]) + rect(X[3] - 7, 72, 14, 52, '#d65a5a', '#a63e3e', 1, 2) + rect(X[3] - 7, 102, 14, 22, '#4f78d0', '#36569c', 1, 2);
  // chlorine: damp litmus bleached
  s += tubeAt(X[4]) + rect(X[4] - 7, 72, 14, 52, '#4f78d0', '#36569c', 1, 2) + rect(X[4] - 7, 98, 14, 26, '#f6f6f2', '#c9c6bd', 1, 2) + rect(X[4] - 20, 126, 40, 100, F.vg('#f0f5c8', '#e0eb9a', 'cl2'), 'none', 0, 0, ' opacity="0.6"');
  const lab = [['hydrogen', 'lighted splint:', 'squeaky pop'], ['oxygen', 'glowing splint', 'relights'], ['carbon dioxide', 'limewater turns', 'milky'], ['ammonia', 'damp red litmus', 'turns blue'], ['chlorine', 'damp litmus', 'is bleached']];
  lab.forEach(([g, a, b], i) => { s += Hd(X[i], 30, g) + N(X[i], 266, a) + T(X[i], 286, b, {w: 600, s: 14}); });
  [147, 289, 431, 573].forEach(x => { s += rect(x, 16, 1.2, 280, '#e3eae5'); });
  return {title: 'Tests for gases', caption: 'Hydrogen gives a squeaky pop with a lighted splint. Oxygen relights a glowing splint. Carbon dioxide turns limewater milky. Ammonia turns damp red litmus paper blue. Chlorine bleaches damp litmus paper.', svg: F.svg(304, 'Five gas tests: a lighted splint for hydrogen, a glowing splint for oxygen, limewater for carbon dioxide, damp red litmus for ammonia and damp litmus for chlorine', s)};
})();

export const CHEM_DG = DG;
