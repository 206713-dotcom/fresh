/* The first page's picture: a round museum room, all green wall and walnut, where the pictures of the seventeen topics hang in
   date order and the room turns. One canvas, drawn with true perspective from inside the room: the eye stands at depth -D and looks
   at the wall of a circle of radius 1. Everything about the room is worked out once for a size; a turn redraws the wall only.
   Drag to turn the room through the years; tap a painting to open its topic. It turns on by itself now and then.
   Styles: history-gallery.css, part 5. Pictures: history-exhibits.js. */
import { exhibits } from './history-exhibits.js?v=3';

const D = .95, PITCH = Math.PI / 4, HALF = .36, N = exhibits.length;   // PITCH: from one painting to the next; HALF: half a painting, frame and all
const FW = 380, FH = 300, EDGE = 30;                                   // a framed painting in its own units: the picture is 320 by 240
const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k;
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };

if (!CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h) { this.rect(x, y, w, h); };   // older iPads

export function mountHall({ wow, open, title, start }) {
  const scene = wow.querySelector('.wow-scene'), copy = wow.querySelector('.wow-copy');
  const view = scene.querySelector('.hall-room'), air = scene.querySelector('.hall-air'), people = scene.querySelector('.hall-people');
  const now = scene.querySelector('.hall-now'), next = scene.querySelector('.hall-next');
  const ctx = view.getContext('2d', { alpha: false }), dust = air.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let W = 0, H = 0, K = 1, G = null, on = true, t = start, goal = start, moving = 0, last = performance.now(), dirty = true;

  /* the paintings: each topic's drawing in a carved gold frame, made when first needed, at the size it is shown */
  let hung = new Map();
  const at = (i) => ((i % N) + N) % N;
  function painting(i) {
    const id = exhibits[at(i)][0];
    let p = hung.get(id);
    if (p) return p;
    p = { ready: false }; hung.set(id, p);
    const symbol = document.getElementById('hx-art-' + id), ids = new Set([...symbol.innerHTML.matchAll(/url\(#([\w-]+)\)/g)].map((m) => m[1]));
    const defs = [...ids].map((d) => document.getElementById(d)?.outerHTML || '').join('');
    const w = G.wp * K, h = w * FH / FW, pw = Math.round(w * 320 / FW), ph = Math.round(w * 240 / FW);
    const img = new Image(), g = G;
    img.onload = () => { if (g !== G) return; Object.assign(p, frame(img, exhibits[at(i)][1], w, h, pw, ph)); p.ready = true; dirty = true; wake(); };
    img.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${pw}" height="${ph}" viewBox="0 0 320 240"><defs>${defs}</defs>${symbol.innerHTML}</svg>`);
    return p;
  }
  function frame(img, year, w, h, pw, ph) {
    const c = canvas(w, h + 4), x = c.getContext('2d'), u = w / FW; x.translate(0, 2);
    x.scale(u, u);
    // the four mitred sides, each lit by where it faces: the light comes from the upper left
    const side = (a, b, colours) => {   // from a in to b
      const [t0, r0, b0, l0] = colours, o = [[a, a], [FW - a, a], [FW - a, FH - a], [a, FH - a]], n = [[b, b], [FW - b, b], [FW - b, FH - b], [b, FH - b]];
      [t0, r0, b0, l0].forEach((fill, k) => { const q = (k + 1) % 4; x.fillStyle = fill; x.beginPath(); x.moveTo(...o[k]); x.lineTo(...o[q]); x.lineTo(...n[q]); x.lineTo(...n[k]); x.closePath(); x.fill(); });
    };
    side(0, 4, ['#f6dc98', '#9a6a24', '#7a4f1a', '#e3b75c']);
    side(4, 13, ['#dcae52', '#b9842f', '#b07a2a', '#d6a548']);
    side(13, 18, ['#8a5d20', '#d9a848', '#efc86f', '#9a6a26']);
    side(18, 25, ['#f1cd7c', '#c08a34', '#a97529', '#e6bb62']);
    side(25, 30, ['#6b4517', '#a9772c', '#c9953d', '#7a5120']);
    // beading in the hollow, leaves at the corners and the middles
    for (const [sx, sy, dx, dy, n] of [[15.5, 15.5, 1, 0, 58], [15.5, FH - 15.5, 1, 0, 58], [15.5, 15.5, 0, 1, 45], [FW - 15.5, 15.5, 0, 1, 45]])
      for (let k = 1; k < n; k++) { const l = (dx ? FW - 31 : FH - 31) / n * k, px = sx + dx * l, py = sy + dy * l; x.fillStyle = '#7a5120'; x.beginPath(); x.arc(px + .5, py + .6, 1.75, 0, TAU); x.fill(); x.fillStyle = '#ffe7ab'; x.beginPath(); x.arc(px - .2, py - .3, 1.25, 0, TAU); x.fill(); }
    const leaf = (px, py, r, s) => {
      x.save(); x.translate(px, py); x.rotate(r); x.scale(s, s);
      for (const [a, len] of [[-.95, 17], [.95, 17], [-.48, 21], [.48, 21], [0, 24]]) {
        x.save(); x.rotate(a); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-6.5, -len * .55, 0, -len); x.quadraticCurveTo(6.5, -len * .55, 0, 0); x.fillStyle = a > .2 ? '#a8742a' : '#eec873'; x.fill(); x.strokeStyle = '#7a4f1a'; x.lineWidth = .8; x.stroke(); x.restore();
      }
      x.beginPath(); x.arc(0, -2, 5, 0, TAU); x.fillStyle = '#ffe3a0'; x.fill(); x.strokeStyle = '#7a4f1a'; x.stroke(); x.restore();
    };
    for (const [cx, cy, r] of [[7, 7, 2.36], [FW - 7, 7, -2.36], [FW - 7, FH - 7, -.785], [7, FH - 7, .785]]) leaf(cx, cy, r, 1.25);
    leaf(FW / 2, 3, Math.PI, .95);
    x.setTransform(1, 0, 0, 1, 0, 2);
    x.drawImage(img, EDGE * u, EDGE * u, pw, ph);
    // the frame's own shade on the canvas, and the varnish
    let s = x.createLinearGradient(0, EDGE * u, 0, (EDGE + 16) * u); s.addColorStop(0, 'rgba(20,8,2,.55)'); s.addColorStop(1, 'rgba(20,8,2,0)'); x.fillStyle = s; x.fillRect(EDGE * u, EDGE * u, pw, 16 * u);
    s = x.createLinearGradient(EDGE * u, 0, (EDGE + 11) * u, 0); s.addColorStop(0, 'rgba(20,8,2,.42)'); s.addColorStop(1, 'rgba(20,8,2,0)'); x.fillStyle = s; x.fillRect(EDGE * u, EDGE * u, 11 * u, ph);
    s = x.createLinearGradient(0, 0, w * .9, h); s.addColorStop(0, 'rgba(255,240,205,.2)'); s.addColorStop(.42, 'rgba(255,240,205,0)'); x.fillStyle = s; x.fillRect(EDGE * u, EDGE * u, pw, ph);
    // the brass plate with the year
    x.scale(u, u); x.translate(FW / 2, FH - 14);
    x.fillStyle = '#5d3c12'; x.beginPath(); x.roundRect(-31, -10, 62, 23, 3); x.fill();
    const b = x.createLinearGradient(-30, -10, 30, 10); b.addColorStop(0, '#fff0c0'); b.addColorStop(.5, '#e2b862'); b.addColorStop(1, '#c08c38'); x.fillStyle = b; x.beginPath(); x.roundRect(-30, -11, 60, 22, 3); x.fill();
    x.fillStyle = '#3a220c'; x.font = '500 15.5px Jost, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(year, 0, .8);
    // for the floor: upside down and small, so it comes out soft
    const tiny = canvas(38, 30), tx = tiny.getContext('2d'); tx.imageSmoothingQuality = 'high'; tx.drawImage(c, 0, 0, 38, 30);
    const f = canvas(228, 180), fx = f.getContext('2d'); fx.translate(0, 180); fx.scale(1, -1); fx.imageSmoothingQuality = 'high'; fx.drawImage(tiny, 0, 0, 228, 180);
    return { c, f };
  }

  /* the room for this size */
  function measure() {
    W = scene.clientWidth; H = scene.clientHeight; if (W < 40 || H < 40) return false;
    K = Math.min(1.5, devicePixelRatio || 1);
    const tall = getComputedStyle(wow).gridTemplateRows.split(' ').length > 1;
    let hp, wp, cx, top, hy, floor;
    if (tall) {
      const words = Math.max(...[...copy.children].map((e) => e.offsetTop + e.offsetHeight)) + copy.offsetTop;
      const room = H - words - 26; hp = Math.min(room * .78, W * (W > 600 ? .76 : .93) * FH / FW); wp = hp * FW / FH; cx = W / 2; top = words + 26 + (room * .8 - hp) * .4; hy = top + hp * 1.02; floor = hy + (H - hy) * .42;
    } else {
      hp = Math.min(H * .69, W * .47 * FH / FW); wp = hp * FW / FH; cx = Math.max(W * .685, W - wp * .86 - W * .06); top = H * .062 + (H * .69 - hp) * .4; hy = top + hp * 1.03; floor = hy + (H - hy) * .44;
    }
    const F = wp * (Math.cos(HALF) + D) / (2 * Math.sin(HALF)), z0 = 1 + D;
    G = { tall, hp, wp, cx, top, hy, F, e: (floor - hy) * z0 / F, up: (hy - top) * z0 / F, low: (hy - top - hp) * z0 / F, c: (hy - (tall ? top - hp * .2 : H * .035)) * z0 / F };
    // where each column of the screen looks: how deep, and at what angle round the room
    const step = 2, n = Math.ceil(W / step); G.step = step; G.n = n; G.s = new Float32Array(n); G.a = new Float32Array(n);
    for (let i = 0; i < n; i++) { const k = ((i + .5) * step - cx) / F, q = 1 + k * k, s = (D + Math.sqrt(D * D - q * (D * D - 1))) / q; G.s[i] = s; G.a[i] = Math.atan2(k * s, s - D); }
    view.width = air.width = Math.round(W * K); view.height = air.height = Math.round(H * K);
    G.wall = wallpaper(); G.floor = floorOf(); G.front = frontOf(); G.shaft = shaftOf(); hung = new Map();
    // the visitors, sized by where they stand: eyes on the horizon
    const z = tall ? 1.02 : 1.08, ph = F * G.e / z; people.style.cssText = `left:${(cx - wp * (tall ? .2 : .3)).toFixed(1)}px;top:${(hy - ph * .1).toFixed(1)}px;height:${(ph * 1.1).toFixed(1)}px`;
    const box = (e, x0, y0, w, h) => { e.style.cssText = `left:${x0}px;top:${y0}px;width:${w}px;height:${h}px`; };
    box(now, cx - wp / 2, top, wp, hp);
    const nx = cx + G.F * Math.sin(PITCH - HALF) / (Math.cos(PITCH - HALF) + D); box(next, nx, top - hp * .05, Math.max(0, W - nx), hp * 1.1); next.hidden = W - nx < 60;
    return true;
  }
  const X = (a, r) => G.cx + G.F * r * Math.sin(a) / (r * Math.cos(a) + D), Y = (y, a, r) => G.hy - G.F * y / (r * Math.cos(a) + D);

  // one bay of wall, from the floor to the cornice: damask over a walnut dado. It repeats with the paintings.
  function wallpaper() {
    const h = Math.round((G.c + G.e) * G.F / (1 + D) * K), w = Math.round(PITCH * G.F / (1 + D) * K), c = canvas(w, h), x = c.getContext('2d'), dado = h * (G.e * .8) / (G.c + G.e), wall = h - dado;
    const g = x.createLinearGradient(0, 0, 0, wall); g.addColorStop(0, '#1d5a45'); g.addColorStop(1, '#1a4e3c'); x.fillStyle = g; x.fillRect(0, 0, w, wall);
    const nx = 8, mw = w / nx, mh = mw * 1.5;
    x.lineWidth = Math.max(1, mw * .02);
    for (let r = -1; r * mh / 2 < wall + mh; r++) for (let k = -1; k <= nx; k++) {
      const px = (k + (r & 1 ? .5 : 0) + .5) * mw, py = wall - r * mh / 2 - mh * .1;
      x.save(); x.translate(px, py); x.scale(mw / 100, mw / 100);
      x.strokeStyle = 'rgba(180,225,190,.1)'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(0, -75); x.bezierCurveTo(12, -40, 50, -34, 50, 0); x.bezierCurveTo(50, 34, 12, 40, 0, 75); x.bezierCurveTo(-12, 40, -50, 34, -50, 0); x.bezierCurveTo(-50, -34, -12, -40, 0, -75); x.stroke();
      x.fillStyle = 'rgba(190,232,200,.1)'; x.strokeStyle = 'rgba(190,232,200,.1)'; x.lineCap = 'round'; x.lineWidth = 3;
      x.beginPath(); x.moveTo(0, -46); x.bezierCurveTo(9, -34, 19, -24, 19, -9); x.arc(0, -7, 19, -.1, Math.PI + .1); x.bezierCurveTo(-19, -24, -9, -34, 0, -46); x.fill();
      for (const s of [-1, 1]) { x.beginPath(); x.moveTo(0, 48); x.bezierCurveTo(s * 6, 28, s * 32, 26, s * 32, 6); x.bezierCurveTo(s * 32, -5, s * 24, -4, s * 25, 4); x.stroke(); x.beginPath(); x.ellipse(s * 15, 33, 3.4, 8, s * 1.1, 0, TAU); x.fill(); }
      x.restore();
    }
    // the dado: a rail, then raised panels, then the skirting
    const y = wall, rail = dado * .1; x.fillStyle = '#4a2c1c'; x.fillRect(0, y, w, dado);
    x.fillStyle = '#c99a45'; x.fillRect(0, y - rail * .28, w, rail * .28); x.fillStyle = '#7b4c2f'; x.fillRect(0, y, w, rail * .5); x.fillStyle = '#5a3522'; x.fillRect(0, y + rail * .5, w, rail * .5); x.fillStyle = '#2b180f'; x.fillRect(0, y + rail, w, rail * .3);
    const np = 4, pw = w / np;
    for (let k = 0; k < np; k++) {
      const a = k * pw + pw * .1, b = y + dado * .24, ww = pw * .8, hh = dado * .5, m = Math.max(1, dado * .045);
      x.fillStyle = '#2e1a10'; x.fillRect(a, b, ww, hh); x.fillStyle = '#7a4b2e'; x.fillRect(a, b + hh - m * .8, ww, m * .8); x.fillRect(a + ww - m * .8, b, m * .8, hh); x.fillStyle = '#5b3622'; x.fillRect(a + m, b + m, ww - m * 1.8, hh - m * 1.8); x.fillStyle = '#6a4129'; x.fillRect(a + m * 2.4, b + m * 2.4, ww - m * 4.6, hh - m * 4.6);
    }
    x.fillStyle = '#6a4129'; x.fillRect(0, h - dado * .14, w, dado * .03); x.fillStyle = '#331d12'; x.fillRect(0, h - dado * .11, w, dado * .11);
    return { c, dado: dado / h };
  }

  // the floor: an inlaid star of walnut, oak and dark green marble
  function floorOf() {
    const c = canvas(W * K, H * K), x = c.getContext('2d'); x.scale(K, K);
    const p = (r, a) => [G.cx + G.F * r * Math.sin(a) / (r * Math.cos(a) + D), G.hy + G.F * G.e / (r * Math.cos(a) + D)];
    const cell = (r0, r1, a0, a1, fill) => {
      if (r1 * Math.cos(a0) < -D * .62 && r1 * Math.cos(a1) < -D * .62) return; x.fillStyle = fill; x.strokeStyle = fill; x.lineWidth = .7; x.beginPath();
      const m = 6; for (let k = 0; k <= m; k++) x.lineTo(...p(r1, mix(a0, a1, k / m))); for (let k = m; k >= 0; k--) x.lineTo(...p(r0, mix(a0, a1, k / m))); x.closePath(); x.fill(); x.stroke();
    };
    const lo = -Math.PI * .72, hi = -lo;
    const ring = (r0, r1, n, fills, shift = 0) => { const d = TAU / n; for (let k = Math.floor(lo / d) - 1; k <= hi / d + 1; k++) if (Math.abs((k + shift) * d) < 2.3) cell(r0, r1, (k + shift) * d, (k + 1 + shift) * d, fills[((k % fills.length) + fills.length) % fills.length]); };
    ring(.93, 1.002, 40, ['#3a2215']); ring(.915, .93, 40, ['#c79a4e']);
    ring(.77, .915, 64, ['#8d5b37', '#7b4d2e', '#95633e', '#6f4429', '#855433']); ring(.755, .77, 40, ['#c79a4e']);
    ring(.68, .755, 48, ['#20483a', '#e7d3ab']); ring(.665, .68, 40, ['#c79a4e']);
    ring(.5, .665, 48, ['#7b4d2e', '#8d5b37', '#6f4429', '#95633e'], .5); ring(.34, .5, 48, ['#8d5b37', '#734729', '#95633e', '#7f5031']); ring(.325, .34, 40, ['#c79a4e']); ring(.0, .325, 24, ['#20483a', '#e7d3ab']);
    return c;
  }

  // what stands before the wall and never turns: the cornice, two columns, the rope, and the light and the dark
  function frontOf() {
    const c = canvas(W * K, H * K), x = c.getContext('2d'); x.scale(K, K);
    const arc = (y0, y1, r, fill, a = -1.5, b = 1.5) => { x.fillStyle = fill; x.beginPath(); for (let k = 0; k <= 60; k++) { const q = mix(a, b, k / 60); x.lineTo(X(q, r), Y(y1, q, r)); } for (let k = 60; k >= 0; k--) { const q = mix(a, b, k / 60); x.lineTo(X(q, r), Y(y0, q, r)); } x.closePath(); x.fill(); };
    const m = G.hp * (1 + D) / G.F, dark = (a) => `rgba(6,24,18,${a})`;   // m: a painting's height, the room's measure
    // under the cornice its shadow; the cornice itself in four mouldings; above it the lit vault
    if (!G.tall) {
      arc(G.c - m * .055, G.c, 1, 'rgba(4,14,10,.35)'); arc(G.c, G.c + m * .02, .985, '#b98a3c'); arc(G.c + m * .02, G.c + m * .05, .975, '#efe0bd'); arc(G.c + m * .05, G.c + m * .075, .965, '#c8ab78');
      for (let k = -60; k <= 60; k++) { const a = k * .025; arc(G.c + m * .052, G.c + m * .073, .964, '#f7ecd0', a, a + .014); }
      arc(G.c + m * .075, G.c + m * .1, .95, '#d8a94c'); arc(G.c + m * .1, G.c + m * 1.4, .95, '#e9d7b0');
      for (let k = -40; k <= 40; k++) { const a = k * PITCH / 6; arc(G.c + m * .13, G.c + m * .4, .945, '#b99762', a, a + .098); arc(G.c + m * .145, G.c + m * .39, .945, '#d6bd8b', a + .01, a + .09); }
    }
    // the wall's light: a warm pool round the painting, dusk everywhere else
    const top = G.top, mid = top + G.hp * .48;
    x.save();
    const pool = x.createRadialGradient(G.cx, mid, G.wp * .3, G.cx, mid, G.wp * (G.tall ? .95 : 1.02)); pool.addColorStop(0, dark(0)); pool.addColorStop(.34, dark(.08)); pool.addColorStop(.62, dark(.46)); pool.addColorStop(1, dark(.74));
    x.fillStyle = pool; x.fillRect(0, 0, W, H);
    if (G.tall) { const g = x.createLinearGradient(0, 0, 0, top); g.addColorStop(0, dark(.62)); g.addColorStop(.75, dark(.5)); g.addColorStop(1, dark(0)); x.fillStyle = g; x.fillRect(0, 0, W, top); }
    else { const e = G.cx - G.wp * .52, g = x.createLinearGradient(0, 0, e, 0); g.addColorStop(0, dark(.7)); g.addColorStop(.74, dark(.68)); g.addColorStop(1, dark(0)); x.fillStyle = g; x.fillRect(0, 0, e, H); }
    x.restore();
    if (!G.tall) for (const s of [-1, 1]) column(x, s * .5, s);
    // brass posts and a velvet rope
    const r = .78, posts = [-.42, -.14, .14, .42].map((a) => a * (G.tall ? .92 : 1)), hp = G.e * .47, pw = (a) => G.F * .0085 / (r * Math.cos(a) + D);
    for (let k = 0; k < 3; k++) { const a0 = posts[k], a1 = posts[k + 1], x0 = X(a0, r), x1 = X(a1, r), y0 = Y(hp * .9 - G.e, a0, r), y1 = Y(hp * .9 - G.e, a1, r), dip = G.F * hp * .5 / (1 + D), th = pw(0) * 1.15;
      for (const [w, col, o] of [[th * 1.5, '#5d0f16', th * .2], [th * .95, '#a3222b', 0], [th * .3, '#e0656a', -th * .22]]) { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); x.moveTo(x0, y0 + o); x.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + dip * 1.5 + o, x1, y1 + o); x.stroke(); } }
    for (const a of posts) { const px = X(a, r), y1 = Y(-G.e, a, r), y0 = Y(hp - G.e, a, r), w = pw(a), g = x.createLinearGradient(px - w, 0, px + w, 0); g.addColorStop(0, '#8a5d20'); g.addColorStop(.35, '#ffe9b0'); g.addColorStop(.6, '#d9a848'); g.addColorStop(1, '#6e4715');
      x.fillStyle = 'rgba(10,5,2,.35)'; x.beginPath(); x.ellipse(px + w * 1.5, y1 + w * .4, w * 5, w * 1.2, 0, 0, TAU); x.fill();
      x.fillStyle = g; x.beginPath(); x.ellipse(px, y1, w * 3.4, w * 1.05, 0, 0, TAU); x.fill(); x.fillRect(px - w * .62, y0, w * 1.24, y1 - y0); x.beginPath(); x.arc(px, y0 - w * .5, w * 1.35, 0, TAU); x.fill(); x.fillRect(px - w * 1.05, y0 + w * 1.1, w * 2.1, w * .9); }
    // the floor falls into shade towards the eye
    const g = x.createLinearGradient(0, G.hy, 0, H); g.addColorStop(0, 'rgba(12,6,3,0)'); g.addColorStop(1, 'rgba(12,6,3,.5)'); x.fillStyle = g; x.fillRect(0, G.hy, W, H - G.hy);
    return c;
  }
  // a fluted column of dark marble on a gilt base; lit on the side of the painting
  function column(x, a, s) {
    const r = .86, w = G.F * .044 / (r * Math.cos(a) + D), px = X(a, r), base = Y(-G.e, a, r), dim = s < 0 && !G.tall ? .46 : .16;
    const bar = (hw, y0, y1, stops) => { const g = x.createLinearGradient(px - hw, 0, px + hw, 0); (s < 0 ? stops : stops.map(([k, c]) => [1 - k, c]).reverse()).forEach(([k, c]) => g.addColorStop(k, c)); x.fillStyle = g; x.fillRect(px - hw, y0, hw * 2, y1 - y0); };
    x.fillStyle = 'rgba(4,8,6,.4)'; x.beginPath(); x.ellipse(px - s * w * .5, base, w * 2.3, w * .5, 0, 0, TAU); x.fill();
    const stone = [[0, '#0f2f25'], [.45, '#2c6a54'], [.8, '#5fa285'], [.93, '#3a7a61'], [1, '#1c4a3a']], gilt = [[0, '#7a4f1a'], [.5, '#d6a548'], [.8, '#fff0bd'], [1, '#b17c2c']];
    bar(w * 1.0, -5, base - w * .9, stone);
    for (let k = -4; k <= 4; k++) { const f = Math.sin(k * .34), fw = w * .15 * Math.cos(k * .34); x.fillStyle = 'rgba(4,20,15,.38)'; x.fillRect(px + f * w - fw / 2, -5, fw * .62, base - w * .9 + 5); x.fillStyle = 'rgba(210,245,225,.13)'; x.fillRect(px + f * w + fw * .12, -5, fw * .3, base - w * .9 + 5); }
    const torus = (y, hw, h) => { const g = x.createLinearGradient(px - hw, 0, px + hw, 0); (s < 0 ? gilt : gilt.map(([k, c]) => [1 - k, c]).reverse()).forEach(([k, c]) => g.addColorStop(k, c)); x.fillStyle = g; x.beginPath(); x.roundRect(px - hw, y, hw * 2, h, h / 2); x.fill(); };
    torus(base - w * 1.1, w * 1.18, w * .24); bar(w * 1.12, base - w * .88, base - w * .72, stone); torus(base - w * .74, w * 1.36, w * .32); bar(w * 1.42, base - w * .44, base + w * .1, [[0, '#1b0f09'], [.5, '#4a2c1c'], [.85, '#8a5836'], [1, '#5a3522']]);
    x.fillStyle = `rgba(5,14,11,${dim})`; x.fillRect(px - w, -5, w * 2, base - w * 1.1 + 5); x.fillRect(px - w * 1.4, base - w * 1.1, w * 2.8, w * 1.2);
  }

  /* one view of the room, turned to t */
  function paint() {
    const { n, s, a, step, F, hy } = G, w = G.wall.c, ww = w.width, wh = w.height;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#143a2d'; ctx.fillRect(0, 0, view.width, view.height); ctx.drawImage(G.floor, 0, 0); ctx.setTransform(K, 0, 0, K, 0, 0);
    const first = Math.floor(t) - 2, shown = []; for (let i = first; i <= first + 5; i++) shown[i - first] = Math.abs(i - t) < 1.9 ? painting(i) : null;
    for (let k = 0; k < n; k++) {
      const z = F / s[k], q = a[k] / PITCH + t, y0 = hy - G.c * z, h = (G.c + G.e) * z, sx = (((q + .5) % 1) + 1) % 1 * ww;
      ctx.drawImage(w, Math.min(sx, ww - 1), 0, 1, wh, k * step, y0, step + .6, h);
    }
    const reach = HALF / PITCH, foot = H - hy;
    for (let k = 0; k < n; k++) {
      const q = a[k] / PITCH + t, i = Math.round(q), d = q - i, p = shown[i - first], z = F / s[k];
      // the frame stands off the wall and shades it, to the right and below
      if (p && (G.tall || i > t - .4) && d > -reach + .025 && d < reach + .035) { ctx.fillStyle = `rgba(3,14,9,${.42 * clamp((reach + .035 - d) / .05)})`; ctx.fillRect(k * step, hy - G.up * z + 8, step, (G.up - G.low) * z + G.hp * .02); }
      if (!p || Math.abs(d) >= reach) continue;
      const seen = G.tall ? 1 : clamp(1 + (i - t + .3) * 2.2); if (!seen) continue;
      const u = (d / reach + 1) / 2, y0 = hy - G.up * z, h = (G.up - G.low) * z;
      if (!p.ready) { ctx.fillStyle = '#8a6226'; ctx.fillRect(k * step, y0, step + .5, h); continue; }
      const sw = Math.max(1, p.c.width * step / (2 * reach * PITCH * F / s[k]) * .9);
      ctx.globalAlpha = seen; ctx.drawImage(p.c, Math.min(u * p.c.width, p.c.width - sw), 0, sw, p.c.height, k * step, y0 - h * 2 / (p.c.height - 4), step + (K > 1 ? .4 : 0), h * p.c.height / (p.c.height - 4));
      ctx.globalAlpha = .42 * seen; ctx.drawImage(p.f, Math.min(u * 228, 227), 0, 1, 180, k * step, hy + G.e * z, step + .3, foot * 1.05); ctx.globalAlpha = 1;
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(G.front, 0, 0);
  }

  /* the air: a shaft of light from the skylight, and the dust in it */
  const motes = Array.from({ length: 70 }, (_, i) => { const r = (k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); }; return { u: r(1), v: r(2), s: .5 + r(3) * 1.3, d: .006 + r(4) * .014, w: r(5) * TAU, z: .25 + r(6) * .6 }; });
  // the shaft itself is made once, soft at its edges, and only breathes
  function shaftOf() {
    const top = G.tall ? G.top - G.hp * .5 : 0, foot = G.hy + G.F * G.e / 1.35, x0 = G.cx - G.wp * .86, x1 = G.cx - G.wp * .3, lx = (u, v) => mix(mix(x0, x1, u), mix(G.cx - G.wp * .52, G.cx + G.wp * .6, u), v);
    const q = 4, c = canvas(W / q, H / q), x = c.getContext('2d');
    for (let y = Math.max(0, Math.floor(top / q)); y < Math.min(c.height, foot / q); y++) {
      const v = (y * q - top) / (foot - top), a = (G.tall ? clamp(v * 4) : 1) * (1 - v) ** 1.25 * .5, g = x.createLinearGradient(lx(0, v) / q, 0, lx(1, v) / q, 0);
      for (const [u, k] of [[0, 0], [.1, .12], [.2, .62], [.34, .8], [.42, .42], [.52, .5], [.66, 1], [.78, .72], [.9, .16], [1, 0]]) g.addColorStop(u, `rgba(255,236,190,${(a * k).toFixed(3)})`);
      x.fillStyle = g; x.fillRect(0, y, c.width, 1);
    }
    return { c, lx, top, foot };
  }
  function breathe(ms) {
    const x = dust, a = ms / 1000, { c, lx, top, foot: y1 } = G.shaft;
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, air.width, air.height); x.globalAlpha = .84 + Math.sin(a * .5) * .16; x.drawImage(c, 0, 0, air.width, air.height); x.setTransform(K, 0, 0, K, 0, 0);
    x.fillStyle = '#ffeec6';
    for (const m of motes) { const v = (m.v + a * m.d) % 1, u = m.u + Math.sin(a * .23 + m.w) * .05; x.globalAlpha = m.z * Math.sin(v * Math.PI) * (.62 + .38 * Math.sin(a * .9 + m.w)); x.beginPath(); x.arc(lx(u, v), mix(top, y1, v), m.s * (G.tall ? .8 : 1) * Math.max(1, W / 1500), 0, TAU); x.fill(); }
    x.globalAlpha = 1;
  }

  /* turning */
  let raf = 0, airAt = 0, held = null, quiet = 0;
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
  function name() {
    const i = at(Math.round(goal)), j = at(i + 1);
    for (const [e, k] of [[now, i], [next, j]]) { e.href = '#history-topic-' + exhibits[k][0]; e.querySelector('.name').textContent = title(exhibits[k][0]); }
  }
  function tick(ms) {
    raf = 0; if (!G || !on) return;
    const dt = Math.min(120, ms - last); last = ms;
    if (!held && t !== goal) { const k = 1 - Math.exp(-dt / (moving || 330)); t = Math.abs(goal - t) < .0008 ? goal : t + (goal - t) * k; if (t === goal) { moving = 0; const base = Math.round(t); if (base >= N || base < 0) { goal = t = at(base); } } dirty = true; }
    if (dirty) { dirty = false; paint(); }
    if (still.matches) { if (!airAt) { airAt = 1; breathe(4000); } return; }
    if (ms - airAt > 32) { airAt = ms; breathe(ms); }
    if (!held && t === goal && ms > quiet) { goal = Math.round(goal) + 1; moving = 620; quiet = ms + 8200; name(); }
    wake();
  }
  const settle = () => { goal = Math.round(goal); quiet = performance.now() + 14000; name(); wake(); };
  scene.addEventListener('pointerdown', (e) => { if (e.button) return; held = { x: e.clientX, y: e.clientY, t, id: e.pointerId, far: 0, v: 0, at: e.timeStamp, px: e.clientX }; });
  addEventListener('pointermove', (e) => {
    if (!held || e.pointerId !== held.id) return; const dx = e.clientX - held.x; held.far = Math.max(held.far, Math.abs(dx)); if (held.far < 6) return;
    if (!held.took) { held.took = true; scene.setPointerCapture?.(held.id); scene.classList.add('is-turning'); }
    const pitch = G.F * PITCH / (1 + D); t = held.t - dx / pitch; held.v = mix(held.v, (held.px - e.clientX) / Math.max(1, e.timeStamp - held.at), .5); held.px = e.clientX; held.at = e.timeStamp; dirty = true; wake();
  });
  const drop = () => { if (!held) return; const h = held; held = null; scene.classList.remove('is-turning'); if (h.far < 6) return; const pitch = G.F * PITCH / (1 + D), flick = clamp(h.v * 260 / pitch, -2, 2); goal = Math.round(t + flick); if (goal === Math.round(h.t) && h.far > 40) goal += t > h.t ? 1 : -1; moving = 0; settle(); };
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  scene.addEventListener('click', (e) => { const a = e.target.closest('a'); if (!a) return; if (scene.dataset.dragged) { e.preventDefault(); return; } }, true);
  scene.addEventListener('dragstart', (e) => e.preventDefault());
  let far = 0; scene.addEventListener('pointerdown', () => { far = 0; delete scene.dataset.dragged; }, true); addEventListener('pointermove', () => { if (held) { far = held.far; if (far >= 6) scene.dataset.dragged = '1'; } });

  const size = () => { if (scene.clientWidth === W && scene.clientHeight === H) return; if (measure()) { airAt = 0; dirty = true; name(); wake(); } };
  new ResizeObserver(size).observe(scene);
  still.addEventListener('change', wake);
  document.fonts?.ready.then(() => { W = 0; size(); });
  const watch = () => window.WOW?.on((v) => { on = v; if (v) { last = performance.now(); quiet = Math.max(quiet, last + 5000); wake(); } });
  if (window.WOW) watch(); else addEventListener('load', watch);
  // the first time: the room turns through the last few years and stops at today's painting
  if (!still.matches) { t = start - 2; moving = 700; } goal = start; quiet = performance.now() + 9000; size();
  return { show(i) { if (at(i) !== at(Math.round(goal))) { goal = t = i; dirty = true; settle(); } } };
}
