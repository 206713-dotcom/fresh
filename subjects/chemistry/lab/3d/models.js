/* 3D models for the Chem Lab Bench, built from each apparatus's own 2D drawing.
   The 2D art is a side view, so round parts are spun round their centre line (lathe), flat parts are given a depth,
   stroked lines become rods and tubes, and anything printed (scales, labels, displays) is painted on the front. */
import * as THREE from '../../../../since-1958/vendor/three/three.module.js';

const NS = 'http://www.w3.org/2000/svg';
export const Q = { transmission: true };

/* ---------- materials (shared, never disposed) ---------- */
const mats = new Map();
const mat = (k, f) => { let m = mats.get(k); if (!m) mats.set(k, m = f()); return m; };
const Std = o => new THREE.MeshStandardMaterial(o), Phys = o => new THREE.MeshPhysicalMaterial(o);
const glow = (color, opacity) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
/* clear glass: see-through face-on, denser at the edges, and bright wherever it catches a light */
function glassMat() {
  return mat('glass', () => {
    const m = Phys({ color: 0xeaf4fb, roughness: 0.03, metalness: 0, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.5 });
    m.onBeforeCompile = s => {
      s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `
        float l3fr = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.2);
        vec3 l3sp = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
        diffuseColor.a = clamp(mix(0.11, 0.72, l3fr) + dot(l3sp, vec3(0.45)), 0.0, 1.0);
        #include <opaque_fragment>`);
    };
    return m;
  });
}
const CLASS_MAT = {
  'g-glass': glassMat, 'g-base': glassMat, 'g-tube-o': glassMat,
  'g-metal': () => Std({ color: 0xc5ccd3, metalness: 1, roughness: 0.3 }),
  'g-gauze': () => Std({ color: 0xaab2ba, metalness: 0.9, roughness: 0.55 }),
  'g-darkm': () => Std({ color: 0x3a4149, metalness: 0.6, roughness: 0.45 }),
  'g-tap': () => Std({ color: 0x3a4149, metalness: 0.6, roughness: 0.45 }),
  'g-leg': () => Std({ color: 0x8b949d, metalness: 1, roughness: 0.4 }),
  'g-finger': () => Std({ color: 0x8b949d, metalness: 1, roughness: 0.4 }),
  'g-arm': () => Std({ color: 0x8b949d, metalness: 1, roughness: 0.4 }),
  'g-wire': () => Std({ color: 0x9299a0, metalness: 0.9, roughness: 0.4 }),
  'g-porc': () => Phys({ color: 0xf6f3ec, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
  'g-pestle': () => Phys({ color: 0xf6f3ec, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
  'g-rubber': () => Std({ color: 0xb9433b, roughness: 0.85 }),
  'g-bung': () => Std({ color: 0x6d3a35, roughness: 0.9 }),
  'g-cork': () => Std({ color: 0xc99c6c, roughness: 0.95 }),
  'g-wood': () => Std({ color: 0xcfa878, roughness: 0.7 }),
  'g-wooddark': () => Std({ color: 0x8f6f4a, roughness: 0.8 }),
  'g-plastic': () => Phys({ color: 0xeef3f7, roughness: 0.3, transparent: true, opacity: 0.78 }),
  'g-nozzle': () => Std({ color: 0x8ba1b3, roughness: 0.4 }),
  'g-cap': () => Std({ color: 0x3b7fc0, roughness: 0.4 }),
  'g-device': () => Std({ color: 0xdde2e6, roughness: 0.5 }),
  'g-poly': () => Std({ color: 0xfcfcfa, roughness: 0.95 }),
  'g-copper': () => Std({ color: 0xc97b4b, metalness: 1, roughness: 0.3 }),
  'g-water': () => Phys({ color: 0x8fc0ea, roughness: 0.05, transparent: true, opacity: 0.38, depthWrite: false }),
  'g-alc': () => Phys({ color: 0xd64545, roughness: 0.1, transparent: true, opacity: 0.8 }),
  'g-mat': () => Std({ color: 0x5d6670, roughness: 0.95 }),
  'g-wick': () => Std({ color: 0xe9dfc8, roughness: 1 }),
  'g-ember': () => new THREE.MeshBasicMaterial({ color: 0xff7a1a }),
  'fl-blue': () => glow(0x5b8cff, 0.55), 'fl-cone': () => glow(0x3b62ff, 0.8), 'fl-half': () => glow(0x7a6cf0, 0.6),
  'fl-yellow': () => glow(0xffb52e, 0.85), 'fl-yellow-in': () => glow(0xffe08a, 0.9)
};
/* printed on the front instead of modelled */
const DECAL = ['g-tick', 'g-mark', 'g-num', 'g-tiny', 'g-small', 'g-label7', 'g-lcd', 'g-lcdtext', 'g-paper', 'g-pencil', 'g-hand', 'g-face', 'g-btn', 'g-waterline', 'g-hole', 'g-termr', 'g-termb'];
const SKIP = ['hit', 'g-hl', 'shadow', 'g-tube-i', 'g-pestle-in', 'g-glowr', 'bub', 'vap'];
const BOXCLS = ['g-device', 'g-mat'];

export function parseColor(s) {
  const m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?/.exec(s || '');
  if (m) return { r: +m[1] / 255, g: +m[2] / 255, b: +m[3] / 255, a: m[4] == null ? 1 : +m[4] };
  const h = /^#([0-9a-f]{6})/i.exec(s || '');
  if (h) { const n = parseInt(h[1], 16); return { r: (n >> 16) / 255, g: (n >> 8 & 255) / 255, b: (n & 255) / 255, a: 1 }; }
  return null;
}
const col3 = c => new THREE.Color().setRGB(c.r, c.g, c.b, THREE.SRGBColorSpace);
function plainMat(c, opacity) {
  const a = Math.max(0.05, Math.min(1, c.a * opacity)), key = 'p' + [c.r, c.g, c.b].map(v => Math.round(v * 32)).join('.') + '.' + Math.round(a * 10);
  return mat(key, () => Std({ color: col3(c), roughness: 0.55, transparent: a < 0.98, opacity: a, depthWrite: a >= 0.98 }));
}
export function liquidMat(c) {
  const a = Math.max(0.15, Math.min(1, c.a)), key = 'l' + (Q.transmission ? 't' : 'b') + [c.r, c.g, c.b].map(v => Math.round(v * 40)).join('.') + '.' + Math.round(a * 12);
  return mat(key, () => Q.transmission
    ? Phys({ color: col3(c), roughness: 0.04, metalness: 0, ior: 1.33, transmission: Math.max(0.04, Math.min(0.92, 1.15 - a)), thickness: 30, envMapIntensity: 1.2 })
    : Phys({ color: col3(c), roughness: 0.05, metalness: 0, transparent: true, opacity: Math.min(0.96, a + 0.12), depthWrite: false }));
}
function matFor(el, cs, stroked) {
  for (const c of el.classList) if (CLASS_MAT[c]) return mat(c, CLASS_MAT[c]);
  const c = parseColor(stroked ? cs.stroke : cs.fill) || { r: 0.6, g: 0.63, b: 0.66, a: 1 };
  return plainMat(c, parseFloat(cs.opacity) * parseFloat(stroked ? cs.strokeOpacity : cs.fillOpacity) || 1);
}

/* ---------- reading the 2D art ---------- */
let probe, pg;
function setProbe(html) {
  if (!probe) {
    probe = document.createElementNS(NS, 'svg'); probe.setAttribute('aria-hidden', 'true');
    probe.style.cssText = 'position:absolute;left:-9999px;top:0;width:10px;height:10px;overflow:hidden;opacity:0;pointer-events:none';
    pg = document.createElementNS(NS, 'g'); probe.appendChild(pg); document.body.appendChild(probe);
  }
  pg.innerHTML = html; return pg;
}
const tx = (m, x, y) => m ? [x * m.a + y * m.c + m.e, x * m.b + y * m.d + m.f] : [x, y];
function sample(el, step) {
  let L = 0; try { L = el.getTotalLength(); } catch (e) { return []; }
  if (!(L > 0)) return [];
  const n = Math.max(8, Math.min(320, Math.ceil(L / step))), m = el.getCTM(), out = [];
  for (let i = 0; i <= n; i++) { const p = el.getPointAtLength(L * i / n); out.push(tx(m, p.x, p.y)); }
  return out;
}
/* one list of points per sub-path (a path may hold several separate strokes) */
function subPaths(el, step) {
  if (el.tagName !== 'path') return [sample(el, step)];
  const d = el.getAttribute('d') || '';
  if (/m/.test(d) || (d.match(/M/g) || []).length < 2) return [sample(el, step)];
  return d.split(/(?=M)/).map(s => s.trim()).filter(Boolean).map(s => {
    const t = el.cloneNode(false); t.setAttribute('d', s); el.parentNode.appendChild(t);
    const pts = sample(t, step); t.remove(); return pts;
  });
}
function bbox(pts) {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const p of pts) { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; }
  return { x0, x1, y0, y1, bw: x1 - x0, bh: y1 - y0, cx: (x0 + x1) / 2 };
}
/* where a horizontal line at height y crosses the outline: [leftmost, rightmost] */
function scan(poly, y) {
  let lo = Infinity, hi = -Infinity;
  for (let i = 0, n = poly.length; i < n; i++) {
    const a = poly[i], b = poly[(i + 1) % n];
    if ((a[1] > y) !== (b[1] > y)) { const x = a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); if (x < lo) lo = x; if (x > hi) hi = x; }
  }
  return hi < lo ? null : [lo, hi];
}
function symmetric(poly, b) {
  const tol = Math.max(0.7, b.bw * 0.04);
  for (let i = 1; i < 12; i++) { const s = scan(poly, b.y0 + b.bh * i / 12); if (s && Math.abs((s[0] + s[1]) / 2 - b.cx) > tol) return false; }
  return true;
}
const flip = poly => poly.map(p => [p[1], p[0]]);
/* a part lying on its side (a rod, a syringe barrel): spin it round its own length */
function lieGeo(poly, b, w, h) {
  const pr = profile(flip(poly), b.x0, b.x1, (b.y0 + b.y1) / 2, Math.max(6, Math.min(72, Math.ceil(b.bw / 0.9))));
  const g = latheGeo(pr.ys.map(x => -(x - w / 2)).reverse(), pr.rs.slice().reverse(), 0, true, true);
  g.rotateZ(-Math.PI / 2); g.translate(0, h - (b.y0 + b.y1) / 2, 0); return g;
}
/* radius at each height, measured from the axis */
export function profile(poly, y0, y1, ax, n) {
  const ys = [], rs = [], e = Math.min(0.05, (y1 - y0) / 20);
  for (let i = 0; i <= n; i++) {
    const y = y0 + e + (y1 - y0 - 2 * e) * i / n, s = scan(poly, y);
    ys.push(y); rs.push(s ? Math.max(ax - s[0], s[1] - ax, 0.02) : (rs.length ? rs[rs.length - 1] : 0.02));
  }
  return { ax, ys, rs };
}
export function radiusAt(pr, y) {
  const { ys, rs } = pr, n = ys.length;
  if (y <= ys[0]) return rs[0]; if (y >= ys[n - 1]) return rs[n - 1];
  let i = 1; while (ys[i] < y) i++;
  const t = (y - ys[i - 1]) / (ys[i] - ys[i - 1]); return rs[i - 1] + (rs[i] - rs[i - 1]) * t;
}
function simplify(p, tol) {
  const out = [p[0]];
  for (let i = 1; i < p.length - 1; i++) {
    const a = out[out.length - 1], b = p[i], c = p[i + 1];
    const cr = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])), len = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1;
    if (cr / len > tol) out.push(b);
  }
  out.push(p[p.length - 1]); return out;
}
/* a tiny bevel at each sharp corner, so flat faces stay flat instead of being shaded round */
function bevel(p) {
  const out = [p[0]];
  for (let i = 1; i < p.length - 1; i++) {
    const a = p[i - 1], b = p[i], c = p[i + 1], l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]);
    if (l1 < 1e-4 || l2 < 1e-4) continue;
    const d1 = [(b[0] - a[0]) / l1, (b[1] - a[1]) / l1], d2 = [(c[0] - b[0]) / l2, (c[1] - b[1]) / l2];
    if (d1[0] * d2[0] + d1[1] * d2[1] > 0.9) { out.push(b); continue; }
    const e = Math.min(0.1, l1 / 5, l2 / 5);
    out.push([b[0] - d1[0] * 2 * e, b[1] - d1[1] * 2 * e], [b[0] - d1[0] * e, b[1] - d1[1] * e], [b[0] + d2[0] * e, b[1] + d2[1] * e], [b[0] + d2[0] * 2 * e, b[1] + d2[1] * 2 * e]);
  }
  out.push(p[p.length - 1]); return out.map(q => [Math.max(0, q[0]), q[1]]);
}
/* spin a profile round its axis. ys run down the art (top first); H is the art height. */
export function latheGeo(ys, rs, H, capTop, capBot, shrink = 0) {
  let p = [];
  for (let i = ys.length - 1; i >= 0; i--) p.push([Math.max(0.02, rs[i] - shrink), H - ys[i]]);
  p = simplify(p, 0.012);
  if (capBot) p.unshift([0, p[0][1]]);
  if (capTop) p.push([0, p[p.length - 1][1]]);
  p = bevel(p);
  const maxR = Math.max(...p.map(q => q[0]));
  return new THREE.LatheGeometry(p.map(q => new THREE.Vector2(q[0], q[1])), maxR > 14 ? 40 : maxR > 4 ? 28 : 14);
}
function extrudeGeo(pts, w, h, D) {
  const s = simplify(pts, 0.02), sh = new THREE.Shape(s.map(p => new THREE.Vector2(p[0] - w / 2, h - p[1])));
  const g = new THREE.ExtrudeGeometry(sh, { depth: D, bevelEnabled: false, curveSegments: 1 }); g.translate(0, 0, -D / 2); return g;
}
function tubeGeo(pts, w, h, r) {
  const s = simplify(pts, 0.05).map(p => new THREE.Vector3(p[0] - w / 2, h - p[1], 0));
  if (s.length < 2) return null;
  const curve = s.length === 2 ? new THREE.LineCurve3(s[0], s[1]) : new THREE.CatmullRomCurve3(s, false, 'catmullrom', 0.12);
  return new THREE.TubeGeometry(curve, s.length === 2 ? 1 : Math.min(160, s.length * 3), r, r > 2 ? 12 : 8, false);
}

/* per-type exceptions to the general rules: return {box:depth}, {skip:true} or nothing */
const HINT = {
  rack: () => ({ box: 46 }),
  clamp: (el, b) => b.bw > 100 ? { box: 88 } : el.classList.contains('g-cork') ? { box: 14 } : el.classList.contains('g-darkm') ? { box: 15 } : (el.tagName === 'rect' && b.bw > 2.5 * b.bh) ? { box: b.bh } : null,
  mat: () => ({ box: 150 })
};
const UPRIGHT = ['watch', 'gauze', 'mat', 'tile', 'triangle'];
/* hand-built pieces, used instead of the general rules */
const CUSTOM = {
  tripod(w, h, add) {
    const m = mat('g-leg', CLASS_MAT['g-leg']), R = w / 2 - 3;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 2.2, 10, 40), m); ring.rotation.x = Math.PI / 2; ring.position.y = h - 2.5; add(ring);
    for (let i = 0; i < 3; i++) {
      const a = Math.PI / 2 + i * Math.PI * 2 / 3, top = new THREE.Vector3(Math.cos(a) * R, h - 2.5, Math.sin(a) * R), foot = new THREE.Vector3(Math.cos(a) * (R + 9), 0, Math.sin(a) * (R + 9));
      add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(top, foot), 1, 1.9, 8, false), m));
    }
    return { parts: [{ box: [-w / 2, w / 2, 0, 5, w] }] };
  },
  tile(w, h, add) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 100), mat('tileM', () => Phys({ color: 0xfbfbf9, roughness: 0.2, clearcoat: 0.8, clearcoatRoughness: 0.15 }))); m.position.y = h / 2; add(m);
    return { parts: [{ box: [0, w, 0, h, 100] }] };
  },
  triangle(w, h, add) {
    const porc = mat('g-porc', CLASS_MAT['g-porc']), wire = mat('g-wire', CLASS_MAT['g-wire']), R = w * 0.42, y = h / 2;
    const pts = [0, 1, 2].map(i => new THREE.Vector3(Math.cos(Math.PI / 2 + i * 2.0944) * R, y, Math.sin(Math.PI / 2 + i * 2.0944) * R));
    pts.forEach((a, i) => { const b = pts[(i + 1) % 3], dir = b.clone().sub(a).normalize();
      add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(a.clone().addScaledVector(dir, R * 0.28), b.clone().addScaledVector(dir, -R * 0.28)), 1, 3.2, 12, false), porc));
      add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(a.clone().addScaledVector(dir, -R * 0.35), b.clone().addScaledVector(dir, R * 0.35)), 1, 0.9, 6, false), wire)); });
    return { parts: [] };
  },
  gauze(w, h, add) {
    const tex = mat('gauzeTex', () => {
      const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
      g.strokeStyle = '#8a929a'; g.lineWidth = 3; for (let i = 4; i < 64; i += 8) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 64); g.moveTo(0, i); g.lineTo(64, i); g.stroke(); }
      const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); t.colorSpace = THREE.SRGBColorSpace; return t;
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, w), mat('gauzeM', () => Std({ map: tex, alphaTest: 0.4, transparent: false, metalness: 0.8, roughness: 0.5, side: THREE.DoubleSide })));
    mesh.rotation.x = -Math.PI / 2; mesh.position.y = h - 3.5; add(mesh);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(22, 22, 1.6, 32), mat('g-porc', CLASS_MAT['g-porc'])); disc.position.y = h - 3.4; add(disc);
    return { parts: [] };
  }
};

/* ---------- printed details, painted on a canvas and draped over the front ---------- */
function paintDecal(els, w, h, front) {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  const boxes = els.map(({ el }) => { let b; try { b = el.getBBox(); } catch (e) { return null; } const m = el.getCTM();
    const c = [tx(m, b.x, b.y), tx(m, b.x + b.width, b.y), tx(m, b.x, b.y + b.height), tx(m, b.x + b.width, b.y + b.height)];
    c.forEach(p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }); return b; });
  if (!(x1 > x0) && !(y1 > y0)) return null;
  x0 -= 1.5; x1 += 1.5; y0 -= 1.5; y1 += 1.5;
  const bw = x1 - x0, bh = y1 - y0, k = Math.min(8, 1024 / Math.max(bw, bh));
  const cv = document.createElement('canvas'); cv.width = Math.max(2, Math.ceil(bw * k)); cv.height = Math.max(2, Math.ceil(bh * k));
  const c = cv.getContext('2d'); c.scale(k, k); c.translate(-x0, -y0);
  els.forEach(({ el, cs }, i) => {
    if (!boxes[i]) return;
    const m = el.getCTM(), A = n => +el.getAttribute(n) || 0, tag = el.tagName;
    c.save(); if (m) c.transform(m.a, m.b, m.c, m.d, m.e, m.f); c.globalAlpha = parseFloat(cs.opacity) || 1;
    if (tag === 'text') {
      c.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; c.textAlign = { middle: 'center', end: 'right' }[cs.textAnchor] || 'left';
      c.fillStyle = cs.fill === 'none' ? '#222' : cs.fill; c.fillText(el.textContent, A('x'), A('y'));
    } else {
      let p = new Path2D();
      if (tag === 'path') p = new Path2D(el.getAttribute('d'));
      else if (tag === 'rect') { const rx = Math.min(A('rx'), A('width') / 2, A('height') / 2); p.roundRect ? p.roundRect(A('x'), A('y'), A('width'), A('height'), rx) : p.rect(A('x'), A('y'), A('width'), A('height')); }
      else if (tag === 'circle') p.arc(A('cx'), A('cy'), A('r'), 0, 7);
      else if (tag === 'ellipse') p.ellipse(A('cx'), A('cy'), A('rx'), A('ry'), 0, 0, 7);
      else if (tag === 'line') { p.moveTo(A('x1'), A('y1')); p.lineTo(A('x2'), A('y2')); }
      else { const pts = (el.getAttribute('points') || '').trim().split(/[\s,]+/).map(Number); for (let j = 0; j + 1 < pts.length; j += 2) j ? p.lineTo(pts[j], pts[j + 1]) : p.moveTo(pts[j], pts[j + 1]); if (tag === 'polygon') p.closePath(); }
      if (cs.fill !== 'none' && tag !== 'line') { c.fillStyle = cs.fill; c.fill(p); }
      const sw = parseFloat(cs.strokeWidth);
      if (cs.stroke !== 'none' && sw > 0) { c.strokeStyle = cs.stroke; c.lineWidth = sw; c.lineCap = cs.strokeLinecap; const da = cs.strokeDasharray; if (da && da !== 'none') c.setLineDash(da.split(/[\s,]+/).map(parseFloat)); c.stroke(p); }
    }
    c.restore();
  });
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const nx = 16, ny = 10, pos = [], uv = [], idx = [];
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
    const x = x0 + bw * i / nx, y = y0 + bh * j / ny;
    pos.push(x - w / 2, h - y, front(x, y) + 0.45); uv.push(i / nx, 1 - j / ny);
  }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, d = a + nx + 1, e = d + 1; idx.push(a, d, b, b, d, e); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.03, depthWrite: false, roughness: 0.7, side: THREE.DoubleSide }));
  mesh.renderOrder = 4; mesh.userData.ownMat = true; return mesh;
}

/* ---------- body: the apparatus itself ---------- */
export function buildBody(type, drawStr, w, h) {
  const group = new THREE.Group(), parts = [], flames = [], decals = [];
  const add = (mesh, opts = {}) => { mesh.castShadow = !opts.noShadow; mesh.receiveShadow = !opts.noShadow; group.add(mesh); return mesh; };
  const front = (x, y) => {
    let z = 0;
    for (const p of parts) {
      if (p.box) { if (x >= p.box[0] && x <= p.box[1] && y >= p.box[2] && y <= p.box[3]) z = Math.max(z, p.box[4] / 2); }
      else if (y >= p.ys[0] - 0.5 && y <= p.ys[p.ys.length - 1] + 0.5) { const r = radiusAt(p, y), dx = x - p.ax; if (Math.abs(dx) < r) z = Math.max(z, Math.sqrt(r * r - dx * dx)); }
    }
    return z;
  };
  const root = setProbe(drawStr), hint = HINT[type], lying = w > 4 * h && !UPRIGHT.includes(type);
  if (CUSTOM[type]) { const r = CUSTOM[type](w, h, m => add(m)); parts.push(...r.parts); }
  else for (const el of root.querySelectorAll('path,rect,circle,ellipse,line,polyline,polygon,text')) {
    if (el.closest('clipPath,defs,mask')) continue;
    const cl = el.classList; if (SKIP.some(c => cl.contains(c))) continue;
    const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const tag = el.tagName;
    if (tag === 'text' || DECAL.some(c => cl.contains(c))) { decals.push({ el, cs }); continue; }
    const isFlame = [...cl].some(c => c.startsWith('fl-')) || !!el.closest('.vfire');
    const fc = parseColor(cs.fill), filled = cs.fill !== 'none' && (!fc || fc.a > 0.01), sw = cs.stroke === 'none' ? 0 : parseFloat(cs.strokeWidth) || 0;
    const glassy = cl.contains('g-glass') || cl.contains('g-base');
    if (!filled) {
      if (sw <= 0) continue;
      for (const pts of subPaths(el, 2)) { const g = tubeGeo(pts, w, h, Math.max(0.35, sw / 2)); if (g) add(new THREE.Mesh(g, matFor(el, cs, true))).renderOrder = cl.contains('g-tube-o') ? 3 : 0; }
      continue;
    }
    /* a shape cut to the outline of another (the liquid in a reagent bottle): spin the outline, keep only the cut's height */
    const clip = /url\(["']?#([^"')]+)/.exec(el.getAttribute('clip-path') || '');
    if (clip) {
      const cp = root.querySelector('#' + CSS.escape(clip[1]) + ' path'); if (!cp) continue;
      const poly = sample(cp, 1), cb = bbox(poly), eb = bbox(sample(el, 4)), ya = Math.max(cb.y0, eb.y0), yb = Math.min(cb.y1, eb.y1);
      if (yb - ya < 0.5) continue;
      const pr = profile(poly, ya, yb, cb.cx, Math.max(6, Math.min(48, Math.ceil(yb - ya))));
      const m = add(new THREE.Mesh(latheGeo(pr.ys, pr.rs, h, true, true, 1.4), liquidMat({ ...(fc || { r: .8, g: .88, b: .95 }), a: 0.8 })), { noShadow: true });
      m.position.x = cb.cx - w / 2; m.renderOrder = 1; continue;
    }
    for (const raw of subPaths(el, 0.9)) {
      if (raw.length < 3) continue;
      const poly = raw.filter((p, i) => !i || Math.hypot(p[0] - raw[i - 1][0], p[1] - raw[i - 1][1]) > 1e-3), b = bbox(poly);
      if (b.bw < 0.05 || b.bh < 0.05) continue;
      const hi = hint && hint(el, b); if (hi && hi.skip) continue;
      const material = matFor(el, cs, false);
      let mesh;
      const boxD = hi && hi.box ? hi.box : BOXCLS.some(c => cl.contains(c)) ? Math.min(140, b.bw * 0.75) : 0;
      /* long thin parts run sideways: everything in a tool that lies on the bench, and off-centre bars (tap handles) on upright things */
      const fb = flip(poly), sideways = !isFlame && !boxD && b.bw > 1.6 * b.bh && (lying || (tag === 'rect' && b.bw > 2.5 * b.bh && Math.abs(b.cx - w / 2) > Math.max(2.5, w * 0.05)))
        && symmetric(fb, bbox(fb));
      if (boxD) { mesh = new THREE.Mesh(extrudeGeo(poly, w, h, boxD), material); parts.push({ box: [b.x0, b.x1, b.y0, b.y1, boxD] }); }
      else if (sideways) { mesh = new THREE.Mesh(lieGeo(poly, b, w, h), material); parts.push({ box: [b.x0, b.x1, b.y0, b.y1, b.bh] }); }
      else if (isFlame || symmetric(poly, b)) {
        const pr = profile(poly, b.y0, b.y1, b.cx, Math.max(6, Math.min(72, Math.ceil(b.bh / 0.9))));
        mesh = new THREE.Mesh(latheGeo(pr.ys, pr.rs, h, !glassy, true), material); mesh.position.x = b.cx - w / 2;
        if (!isFlame) parts.push(pr);
      } else {
        const D = Math.max(1.2, Math.min(26, Math.min(b.bw, b.bh) * 0.8));
        mesh = new THREE.Mesh(extrudeGeo(poly, w, h, D), material); parts.push({ box: [b.x0, b.x1, b.y0, b.y1, D] });
      }
      add(mesh, { noShadow: isFlame || material.transparent });
      if (glassy) { mesh.renderOrder = 3; mesh.castShadow = true; }
      if (isFlame) { mesh.renderOrder = 5; mesh.userData.flameBase = h - b.y1; flames.push(mesh); }
    }
  }
  if (decals.length) { const d = paintDecal(decals, w, h, front); if (d) group.add(d); }
  pg.innerHTML = '';
  group.userData.flames = flames; group.userData.front = front;
  return group;
}

/* ---------- contents: liquid layers, solids ---------- */
const profCache = new Map();
function liquidProfile(type, variant, w, h, L) {
  const key = type + '|' + variant + '|' + w + '|' + h; let pr = profCache.get(key);
  if (!pr) {
    const root = setProbe(`<path d="${L.d}"/>`), poly = sample(root.firstChild, 0.8), b = bbox(poly); pg.innerHTML = '';
    pr = profile(poly, b.y0, b.y1, b.cx, Math.max(8, Math.min(72, Math.ceil(b.bh)))); profCache.set(key, pr);
  }
  return pr;
}
function hash(s) { let x = 2166136261; for (const ch of s) { x ^= ch.charCodeAt(0); x = Math.imul(x, 16777619); } return x >>> 0; }
const ballGeo = new THREE.SphereGeometry(1, 10, 8);
/* env: the lab's own helpers (REG, dims, analyse, fullOf, CHEM) passed in by the caller */
export function buildContents(it, env) {
  const d = env.REG[it.type];
  if (!d.liquid || !it.contents?.length || it.state.flip || it.state.mirror) return null;
  const { w, h } = env.dims(it), A = env.analyse(it), L = d.liquid(w, h), H = L.bottom - L.top, full = env.fullOf(it);
  if (A.V <= 0 && !A.solids.length) return null;
  const pr = liquidProfile(it.type, it.variant, w, h, L), group = new THREE.Group();
  group.position.x = pr.ax - w / 2;
  const yT = L.bottom - H * Math.min(1, A.V / full), fO = H * Math.min(1, A.Vorg / full), fQ = H * Math.min(1, A.Vaq / full);
  let aq0, aq1, or0, or1; if (A.orgDense) { or1 = L.bottom; or0 = L.bottom - fO; aq1 = or0; aq0 = yT; } else { aq1 = L.bottom; aq0 = L.bottom - fQ; or1 = aq0; or0 = yT; }
  const layer = (ya, yb, c) => {
    if (yb - ya < 0.15) return;
    const n = Math.max(2, Math.min(40, Math.ceil((yb - ya) / 1.5))), ys = [], rs = [];
    for (let i = 0; i <= n; i++) { const y = ya + (yb - ya) * i / n; ys.push(y); rs.push(radiusAt(pr, y)); }
    const m = new THREE.Mesh(latheGeo(ys, rs, h, true, true, 1.3), liquidMat(c)); m.renderOrder = 1; group.add(m);
  };
  if (A.Vaq > 0) {
    let c = parseColor(A.aqCol) || { r: .8, g: .88, b: .95, a: .4 };
    if (A.cloud > 0.01) { const k = parseColor(A.cloudCol) || { r: 1, g: 1, b: 1 }, t = A.cloud; c = { r: c.r + (k.r - c.r) * t, g: c.g + (k.g - c.g) * t, b: c.b + (k.b - c.b) * t, a: Math.max(c.a, t) }; }
    layer(aq0, aq1, c);
  }
  if (A.Vorg > 0) layer(or0, or1, parseColor(A.orgCol) || { r: .92, g: .94, b: .9, a: .4 });
  if (A.solids.length) {
    let rnd = hash(it.id); const R = () => ((rnd = Math.imul(rnd ^ rnd >>> 15, 2246822507) >>> 0) / 4294967296);
    const list = []; A.solids.forEach(e => { const C = env.CHEM[e.c]; if (!C) return;
      const n = C.ppt ? Math.min(40, Math.max(3, Math.ceil(e.a / C.M * 5000))) : Math.min(60, Math.max(2, Math.ceil(e.a * (C.cat === 'metal' ? 6 : 10))));
      for (let i = 0; i < n; i++) list.push([C.cat === 'metal' ? 1.9 : C.ppt ? 1.2 : 1.6, parseColor(e.col || C.col) || { r: .8, g: .8, b: .8 }, C.cat === 'metal']); });
    const inst = new THREE.InstancedMesh(ballGeo, mat('solid', () => Std({ roughness: 0.6, metalness: 0.15 })), list.length), M = new THREE.Matrix4();
    const rb = Math.max(1.5, radiusAt(pr, L.bottom - 2) - 2.5), perLayer = Math.max(4, Math.floor(rb * rb / 3.2));
    list.forEach(([r, c], i) => {
      const lay = Math.floor(i / perLayer), ang = R() * 6.283, rad = Math.sqrt(R()) * Math.max(0.5, Math.min(rb, radiusAt(pr, L.bottom - 2 - lay * 2.4) - 2.5));
      M.makeScale(r, r * 0.85, r).setPosition(Math.cos(ang) * rad, h - (L.bottom - 1.6 - lay * 2.4 - R() * 0.6), Math.sin(ang) * rad);
      inst.setMatrixAt(i, M); inst.setColorAt(i, col3(c));
    });
    inst.castShadow = true; group.add(inst);
  }
  /* where bubbles may rise: centre line, radius, bottom and surface heights (art units, measured up from the base) */
  group.userData.liquid = { r: Math.max(1, radiusAt(pr, (yT + L.bottom) / 2) - 2.5), y0: h - L.bottom + 1.5, y1: h - yT, V: A.V };
  return group;
}

export function disposeObj(o) {
  o.traverse(m => { if (m.geometry && m.geometry !== ballGeo) m.geometry.dispose(); if (m.userData.ownMat && m.material) { m.material.map?.dispose(); m.material.dispose(); } });
  o.removeFromParent();
}
