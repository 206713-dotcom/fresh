/* Fresh Beyond: video lessons. One long narrated lesson (10 minutes or more) for a lecture, taught like a good teacher at
   a board: the idea drawn live and animated (field lines, circuits with moving charge, phasors, orbits, graphs), equations
   written in line by line, worked examples you try first and then solve one step at a time, questions to pause on with
   every reason given, an exam-style question with its mark scheme, and a summary. Nothing is a video file: every frame is
   drawn from the script (beyond/vl/<lecture>.js), so a lesson costs a few kilobytes plus its recorded narration
   (audio/vl2/<lecture>.mp3, served from the fresh-media repo, with each sentence's timing in audio/vl/<lecture>.json; .beyond-narration/README.md says how).
   The picture follows the recording; without one the device's own voice reads the script.
   Frames run at most 30 a second and only while playing. Routes: #videos · #video/<lecture id>                     */
(function () {
  'use strict';
  const Core = window.BVLCore;
  // lessons that are ready, with their length in minutes (the hub shows it before anything is loaded)
  // (<lecture id>: a lecture's own; <course>-t<n>: one for a whole topic; written by node scripts/vl.mjs list)
  const READY = { 'aa-t1': 18, 'aa-t2': 17, 'aa-t3': 18, 'aa-t4': 17, 'aa-t5': 18, 'aa-t6': 18, 'ai-t1': 17, 'ai-t2': 18, 'ai-t3': 18, 'al-t1': 16, 'al-t2': 16, 'al-t3': 18, 'al-t4': 17, 'as-t1': 17, 'as-t2': 18, 'as-t3': 18, 'as-t4': 18, 'as-t5': 18, 'as-t6': 17, 'b0-1-1': 12, 'b0-1-2': 11, 'b0-1-3': 11, 'b0-2-1': 11, 'b0-2-2': 13, 'b0-2-3': 13, 'b0-3-1': 12, 'b0-3-2': 12, 'b0-3-3': 12, 'b0-3-4': 11, 'b0-3-5': 11, 'b0-3-6': 12, 'b0-4-1': 13, 'b0-4-2': 12, 'b0-4-3': 11, 'b0-5-1': 11, 'b0-5-2': 11, 'b0-5-3': 13, 'b0-6-1': 12, 'b0-6-2': 11, 'b0-6-3': 11, 'b0-6-4': 12, 'b0-6-5': 12, 'b0-7-1': 11, 'b0-7-2': 11, 'b0-7-3': 13, 'b0-7-4': 13, 'b0-8-1': 12, 'b0-8-2': 13, 'b0-8-3': 12, 'b0-9-1': 12, 'b1-1-1': 12, 'b1-1-2': 12, 'b1-1-3': 12, 'b1-2-1': 12, 'b1-2-2': 15, 'b1-2-3': 14, 'b1-2-4': 13, 'b1-2-5': 15, 'b1-2-6': 14, 'b1-2-7': 13, 'b1-2-8': 14, 'b1-2-9': 14, 'b1-3-1': 15, 'b1-3-2': 13, 'b1-3-3': 12, 'b1-3-4': 15, 'b1-4-1': 13, 'b1-4-2': 12, 'b1-4-3': 12, 'b1-4-4': 12, 'b1-4-5': 14, 'b1-4-6': 14, 'b1-5-1': 14, 'b1-5-2': 14, 'b1-5-3': 15, 'b1-5-4': 13, 'b1-5-5': 13, 'b1-5-6': 15, 'b1-6-1': 14, 'b1-6-2': 12, 'b1-6-3': 12, 'b1-6-4': 13, 'b1-6-5': 13, 'b1-6-6': 13, 'b1-6-7': 12, 'b1-6-8': 13, 'b1-6-9': 13, 'b1-7-1': 12, 'b1-7-2': 12, 'b1-7-3': 12, 'b2-1-1': 14, 'b2-1-2': 13, 'b2-1-3': 13, 'b2-1-4': 14, 'b2-2-1': 15, 'b2-2-2': 13, 'b2-2-3': 13, 'b2-2-4': 14, 'b2-2-5': 14, 'b2-2-6': 12, 'b2-2-7': 13, 'b2-2-8': 14, 'b2-3-1': 15, 'b2-3-2': 13, 'b2-3-3': 14, 'b2-3-4': 14, 'b2-3-5': 15, 'b2-4-1': 13, 'b2-4-2': 12, 'b2-4-3': 13, 'b2-4-4': 15, 'b2-4-5': 13, 'b2-4-6': 13, 'b2-5-1': 13, 'b2-5-2': 14, 'b2-5-3': 12, 'b2-5-4': 12, 'b2-5-5': 15, 'b2-5-6': 13, 'b2-5-7': 13, 'b2-5-8': 15, 'b2-5-9': 13, 'b2-6-1': 14, 'b2-6-2': 14, 'b2-6-3': 15, 'b2-6-4': 14, 'b2-7-1': 13, 'b2-7-2': 13, 'b2-7-3': 13, 'b2-7-4': 14, 'b2-7-5': 13, 'b2-7-6': 13, 'b2-7-7': 15, 'b2-8-1': 14, 'bi-t1': 17, 'bi-t2': 17, 'bi-t3': 18, 'bi-t4': 18, 'bi-t5': 17, 'bi-t6': 18, 'br-t1': 17, 'br-t2': 18, 'br-t3': 18, 'calc1-t1': 17, 'calc1-t2': 12, 'calc1-t3': 12, 'calc1-t4': 12, 'calc1-t5': 12, 'calc1-t6': 12, 'calc1-t7': 12, 'calc2-t1': 12, 'calc2-t2': 12, 'calc2-t3': 12, 'calc2-t4': 12, 'calc2-t5': 12, 'calc2-t6': 12, 'calc2-t7': 12, 'calc2-t8': 18, 'calc3-t1': 12, 'calc3-t2': 12, 'calc3-t3': 12, 'calc3-t4': 17, 'calc3-t5': 12, 'calc3-t6': 12, 'cl-t1': 18, 'cl-t2': 17, 'cl-t3': 18, 'cl-t4': 17, 'cl-t5': 18, 'cm-t1': 18, 'cm-t2': 18, 'cm-t3': 18, 'cm-t4': 18, 'cm-t5': 18, 'cr-t1': 17, 'cr-t2': 17, 'cr-t3': 17, 'cr-t4': 18, 'cr-t5': 17, 'cr-t6': 18, 'cs-t1': 17, 'cs-t2': 17, 'cs-t3': 17, 'cs-t4': 18, 'cs-t5': 17, 'cs-t6': 18, 'cx-t1': 18, 'cx-t2': 18, 'cx-t3': 18, 'cx-t4': 18, 'cx-t5': 18, 'de-t1': 18, 'de-t2': 18, 'de-t3': 18, 'de-t4': 18, 'de-t5': 18, 'ds-t1': 17, 'ds-t2': 18, 'ds-t3': 17, 'ds-t4': 18, 'ds-t5': 17, 'ds-t6': 18, 'ea-t1': 17, 'ea-t2': 18, 'ea-t3': 18, 'ea-t4': 17, 'ec-t1': 16, 'ec-t2': 18, 'ec-t3': 18, 'ec-t4': 18, 'ec-t5': 18, 'ec-t6': 18, 'el-t1': 18, 'el-t2': 18, 'el-t3': 18, 'el-t4': 17, 'el-t5': 18, 'em-t1': 18, 'em-t2': 18, 'em-t3': 16, 'em-t4': 18, 'em-t5': 18, 'fi-t1': 16, 'fi-t2': 18, 'fi-t3': 18, 'fi-t4': 18, 'fi-t5': 18, 'fi-t6': 18, 'fl-t1': 18, 'fl-t2': 18, 'fl-t3': 18, 'fl-t4': 18, 'fl-t5': 18, 'fo-t1': 18, 'fo-t2': 18, 'fo-t3': 18, 'fo-t4': 17, 'fo-t5': 18, 'fo-t6': 17, 'gc-t1': 18, 'gc-t2': 18, 'gc-t3': 17, 'gc-t4': 16, 'gc-t5': 18, 'gc-t6': 17, 'ge-t1': 17, 'ge-t2': 18, 'ge-t3': 18, 'ge-t4': 18, 'ge-t5': 16, 'gm-t1': 17, 'gm-t2': 17, 'gm-t3': 18, 'hp-t1': 17, 'hp-t2': 17, 'hp-t3': 17, 'hp-t4': 17, 'hp-t5': 17, 'ht-t1': 17, 'ht-t2': 17, 'ht-t3': 18, 'li-t1': 18, 'li-t2': 18, 'li-t3': 18, 'li-t4': 18, 'li-t5': 16, 'li-t6': 18, 'linalg-t1': 12, 'linalg-t2': 12, 'linalg-t3': 18, 'linalg-t4': 12, 'linalg-t5': 12, 'linalg-t6': 12, 'linalg-t7': 12, 'linalg-t8': 12, 'lw-t1': 18, 'lw-t2': 18, 'lw-t3': 18, 'lw-t4': 18, 'lw-t5': 17, 'lw-t6': 18, 'mc-t1': 17, 'mc-t2': 18, 'mc-t3': 18, 'mc-t4': 18, 'mc-t5': 18, 'mc-t6': 18, 'ml-t1': 18, 'ml-t2': 18, 'ml-t3': 17, 'ml-t4': 18, 'ml-t5': 18, 'ml-t6': 18, 'ne-t1': 18, 'ne-t2': 18, 'ne-t3': 18, 'ne-t4': 17, 'ne-t5': 18, 'nt-t1': 18, 'nt-t2': 18, 'nt-t3': 18, 'nt-t4': 17, 'nt-t5': 18, 'nt-t6': 18, 'oc-t1': 16, 'oc-t2': 17, 'oc-t3': 17, 'oc-t5': 18, 'oc-t6': 18, 'ofm-13-1': 11, 'ofm-13-2': 11, 'ofm-14-1': 11, 'ofm-15-1': 11, 'ofm-16-1': 11, 'ofm-16-2': 11, 'ofm-17-1': 11, 'ofm-17-2': 11, 'ofm-18-1': 11, 'ofm-19-1': 11, 'ofm-19-2': 11, 'ofm-t1': 12, 'ofm-t2': 12, 'ofm-t3': 12, 'ofm-t4': 11, 'ofm-t5': 12, 'ofm-t6': 12, 'ofm-t7': 12, 'ofm-t8': 11, 'ofm-t9': 12, 'ofm-t10': 11, 'ofm-t11': 12, 'ofm-t12': 11, 'ofm-t20': 12, 'ofm-t21': 12, 'ofm-t22': 12, 'ofm-t23': 12, 'ofm-t24': 12, 'ofm-t25': 13, 'ofm-t26': 12, 'ofm-t27': 12, 'ofm-t28': 12, 'ofm-t29': 12, 'ofm-t30': 12, 'ofm-t31': 12, 'ofm-t32': 12, 'ofm-t33': 12, 'oi-t1': 17, 'oi-t2': 18, 'oi-t3': 17, 'oi-t4': 18, 'oi-t5': 17, 'oi-t6': 18, 'oly-proof-t1': 17, 'oly-proof-t2': 18, 'oly-proof-t3': 17, 'oly-ps-t1': 18, 'oly-ps-t2': 16, 'oly-ps-t3': 18, 'oly-ps-t4': 18, 'ow-t1': 17, 'ow-t2': 16, 'ow-t3': 18, 'ow-t4': 17, 'ow-t5': 18, 'ow-t6': 17, 'pa-t1': 18, 'pa-t2': 18, 'pa-t3': 17, 'pc-t1': 18, 'pc-t2': 18, 'pc-t3': 18, 'pc-t4': 18, 'pc-t5': 18, 'ph-t1': 17, 'ph-t2': 18, 'ph-t3': 18, 'ph-t4': 18, 'ph-t5': 18, 'ph-t6': 18, 'pn-t1': 18, 'pn-t2': 18, 'pn-t3': 18, 'pn-t4': 18, 'pn-t5': 18, 'po-t1': 18, 'po-t2': 18, 'po-t3': 18, 'po-t4': 18, 'po-t5': 17, 'po-t6': 18, 'prob-t1': 18, 'prob-t2': 18, 'prob-t3': 17, 'prob-t4': 18, 'prob-t5': 18, 'qm-t1': 18, 'qm-t2': 17, 'qm-t3': 18, 'qm-t4': 17, 'qm-t5': 18, 'qm-t6': 17, 'ra-t1': 18, 'ra-t2': 18, 'ra-t3': 18, 'ra-t4': 17, 'ra-t5': 18, 'ra-t6': 17, 'rq-t1': 18, 'rq-t2': 18, 'rq-t3': 18, 'rq-t4': 18, 'rq-t5': 17, 'sa-t1': 18, 'sa-t2': 18, 'sa-t3': 18, 'sa-t4': 18, 'sa-t5': 18, 'sa-t6': 18, 'se-t1': 16, 'se-t2': 18, 'se-t3': 17, 'se-t4': 18, 'se-t5': 18, 'st-t1': 18, 'st-t2': 17, 'st-t3': 18, 'st-t4': 17, 'tc-t1': 18, 'tc-t2': 17, 'tc-t3': 16, 'tc-t4': 18, 'tc-t5': 18, 'tc-t6': 17, 'th-t1': 18, 'th-t2': 18, 'th-t3': 17, 'th-t4': 18, 'th-t5': 18, 'th-t6': 18, 'to-t1': 18, 'to-t2': 18, 'to-t3': 18, 'to-t4': 18, 'to-t5': 18, 'to-t6': 18 };
  const V = 'v9';
  // the recordings live in the fresh-media repo (same paths as here), served beside the site; a local copy is used while testing
  const MEDIA = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) ? '' : 'https://junyi-chai.github.io/fresh-media/beyond/';
  const W = 960, H = 540, TAU = Math.PI * 2, FRAME = 1000 / 30;
  const C = { bg0: '#0a1914', bg1: '#11302a', grid: 'rgba(228,238,178,.07)', axis: 'rgba(228,238,178,.5)', ink: '#f0f4e8', dim: '#9fb3a4', gold: '#e8bd62', gold2: '#f5dca2', lime: '#e4eeb2', blue: '#8cc8ff', rose: '#f6a58a', green: '#9fe0b6', red: '#ff8a7a', violet: '#c9b4ff', pos: '#f6a58a', neg: '#8cc8ff' };
  const col = c => C[c] || c || C.ink;
  const STILL = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => { k = cl(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const inl = s => window.GC ? String(s == null ? '' : s).split(/(\$[^$]+\$[.,;:?!)]+)/).map((x, i) => i % 2 ? `<span class="fm-nb">${GC.inline(x)}</span>` : GC.inline(x)).join('') : esc(s);   // a formula keeps the full stop after it
  const tex = (s, d) => window.GC ? GC.tex(s, d) : esc(s);
  const mmss = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const LIB = {}, waiting = {};

  /* ---------- loading a lesson's script ---------- */
  function add(id, v) { LIB[id] = v; (waiting[id] || []).forEach(f => f(v)); delete waiting[id]; }
  const pen = f => window.BVLInk && f !== 'ink-font' ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = `js/${f}.js?v=${V}`; s.onload = ok; s.onerror = () => { s.remove(); no(new Error('missing')); }; document.head.appendChild(s); });
  let penP = null;   // the pen, loaded with the first lesson that is written by it
  const load = id => loadScript(id).then(v => !v.ink || window.BVLInk ? v : (penP = penP || pen('ink-font').then(() => pen('vl-ink')).catch(e => { penP = null; throw e; })).then(() => v));
  function loadScript(id) {
    if (LIB[id]) return Promise.resolve(LIB[id]);
    return new Promise((ok, no) => {
      (waiting[id] = waiting[id] || []).push(ok);
      if (document.querySelector(`script[data-vl="${id}"]`)) return;
      const s = document.createElement('script'); s.src = `vl/${id}.js?v=${V}`; s.dataset.vl = id; s.onerror = () => { s.remove(); no(new Error('missing')); }; document.head.appendChild(s);
    });
  }
  // the recording's timing, used only when it was made from exactly these words
  async function withRec(v, json, mp3) {
    v.audio = null;
    try {
      const r = await fetch(`${json}?v=${V}`, { cache: 'no-cache' }); if (!r.ok) return v;
      const j = await r.json(), h = Core.sig(v);
      if (j.sig === h && Array.isArray(j.d) && j.d.length === v.scenes.length && Array.isArray(j.s)) { Core.timeWith(v, j); v.audio = `${MEDIA}${/^Qwen/.test(j.voice) ? mp3.replace('/vl2/', '/vl3/') : mp3}?h=${h}`; }
    } catch (e) { }
    return v;
  }
  const withAudio = (id, raw) => withRec(Core.prepare(raw), `audio/vl/${id}.json`, `audio/vl2/${id}.mp3`);

  /* ---------- expressions in t (seconds since an item appeared), for anything that moves ---------- */
  const FN = new Map();
  function ex(src) { if (FN.has(src)) return FN.get(src); let f = null; try { f = window.BMath ? BMath.fn(String(src), ['t']) : null; } catch (e) { f = null; } FN.set(src, f); return f; }
  const num = (v, t, d) => { if (v == null) return d; if (typeof v === 'number') return v; const f = ex(v); if (!f) return d; const r = f(t); return isFinite(r) ? r : d; };
  const fx1 = src => { const k = 'x:' + src; if (FN.has(k)) return FN.get(k); let f = null; try { f = BMath.fn(String(src), ['x']); } catch (e) { f = null; } FN.set(k, f); return f; };

  /* ---------- canvas helpers ---------- */
  function bgd(g) {
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, C.bg1); bg.addColorStop(1, C.bg0); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const vg = g.createRadialGradient(W * .72, -60, 40, W * .72, -60, 720); vg.addColorStop(0, 'rgba(228,238,178,.07)'); vg.addColorStop(1, 'rgba(228,238,178,0)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  }
  function line(g, x1, y1, x2, y2, c, w, dash) { g.save(); g.strokeStyle = c; g.lineWidth = w || 2; g.lineCap = 'round'; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore(); }
  function head(g, x1, y1, x2, y2, c, s) { const a = Math.atan2(y2 - y1, x2 - x1), h = s || 11; g.save(); g.fillStyle = c; g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - h * Math.cos(a - .42), y2 - h * Math.sin(a - .42)); g.lineTo(x2 - h * Math.cos(a + .42), y2 - h * Math.sin(a + .42)); g.closePath(); g.fill(); g.restore(); }
  function arrow(g, x1, y1, x2, y2, c, w, k, hs) { k = k == null ? 1 : k; const X = lerp(x1, x2, k), Y = lerp(y1, y2, k); line(g, x1, y1, X, Y, c, w || 2.6); if (k > .02 && Math.hypot(X - x1, Y - y1) > 4) head(g, x1, y1, X, Y, c, (hs || 12) * cl(k * 3)); }
  function dot(g, x, y, r, c, hollow) { g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); if (hollow) { g.fillStyle = C.bg1; g.fill(); g.lineWidth = 2.4; g.strokeStyle = c; g.stroke(); } else { g.fillStyle = c; g.fill(); } g.restore(); }
  let TXT = 1, XK = null;   // on a phone the labels are drawn larger than the picture's scale, so they stay readable
  function label(g, s, x, y, c, px, al, wt) { g.save(); g.fillStyle = c || C.ink; g.font = `${wt || 'italic 500'} ${((px || 18) * TXT).toFixed(1)}px "Source Serif 4", Georgia, serif`; g.textAlign = al || 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); g.restore(); }
  // a polyline drawn on to a fraction k of its length (the pen moving along it)
  function lens(pts) { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return L; }
  function poly(g, pts, k, c, w, dash, L) {
    if (!pts || pts.length < 2 || k <= 0) return null; L = L || lens(pts); const end = L[L.length - 1] * cl(k); let tip = pts[0];
    g.save(); g.strokeStyle = c; g.lineWidth = w || 2.6; g.lineJoin = 'round'; g.lineCap = 'round'; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) { if (L[i] <= end) { g.lineTo(pts[i][0], pts[i][1]); tip = pts[i]; } else { const f = (end - L[i - 1]) / ((L[i] - L[i - 1]) || 1); tip = [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]; g.lineTo(tip[0], tip[1]); break; } }
    g.stroke(); g.restore(); return tip;
  }
  const ring = (g, u, left, c, x, y, r) => { g.save(); g.strokeStyle = 'rgba(240,244,232,.14)'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.strokeStyle = c; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * cl(1 - u)); g.stroke(); g.restore(); label(g, String(Math.max(0, Math.ceil(left))), x, y + 1, C.ink, 22, 'center', '500'); };

  /* ---------- the physics kit: each item is drawn on as k goes 0 → 1, and tt (seconds since it appeared) drives motion ---------- */
  function fieldAt(Q, x, y) { let ex = 0, ey = 0, V = 0; for (const q of Q) { const dx = x - q.x, dy = y - q.y, r2 = dx * dx + dy * dy + 1e-6, r = Math.sqrt(r2); ex += q.q * dx / (r2 * r); ey += q.q * dy / (r2 * r); V += q.q / r; } return [ex, ey, V]; }
  function fieldLines(it) {
    const Q = it.charges, R = it.region || [0, 0, W, H], per = it.lines || 8, out = [], pos = Q.filter(q => q.q > 0), src = pos.length ? pos : Q, sgn = pos.length ? 1 : -1;
    src.forEach(q => {
      const n = Math.max(1, Math.round(per * Math.abs(q.q))), off = it.rot || 0;
      for (let i = 0; i < n; i++) {
        const a = off + (i + .5) * TAU / n; let x = q.x + 18 * Math.cos(a), y = q.y + 18 * Math.sin(a); const pts = [[x, y]];
        for (let s = 0; s < 1400; s++) {
          const f = fieldAt(Q, x, y), m = Math.hypot(f[0], f[1]); if (!isFinite(m) || m < 1e-12) break;
          x += sgn * 3 * f[0] / m; y += sgn * 3 * f[1] / m; pts.push([x, y]);
          if (x < R[0] || y < R[1] || x > R[2] || y > R[3]) break;
          if (Q.some(o => o !== q && Math.hypot(x - o.x, y - o.y) < 15)) break;
        }
        if (pts.length > 3) out.push({ pts, L: lens(pts) });
      }
    });
    return out;
  }
  function march(Z, nx, ny, lv) {
    const out = [], at = (i, j) => Z[j * (nx + 1) + i];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const v = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]; if (v.some(x => !isFinite(x))) continue;
      const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], pts = [];
      for (let e = 0; e < 4; e++) { const a = v[e], b = v[(e + 1) % 4]; if ((a < lv) !== (b < lv)) { const k = (lv - a) / (b - a), p = c[e], q = c[(e + 1) % 4]; pts.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]); } }
      if (pts.length === 2) out.push(pts); else if (pts.length === 4) { out.push([pts[0], pts[1]]); out.push([pts[2], pts[3]]); }
    }
    return out;
  }
  function equip(it) {
    const Q = it.charges, R = it.region || [0, 0, W, H], nx = 120, ny = 68, Z = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const x = R[0] + (R[2] - R[0]) * i / nx, y = R[1] + (R[3] - R[1]) * j / ny, near = Q.some(q => Math.hypot(x - q.x, y - q.y) < 12); Z.push(near ? NaN : fieldAt(Q, x, y)[2]); }
    const lv = it.levels || [-0.12, -0.06, -0.035, -0.02, 0.02, 0.035, 0.06, 0.12];
    return lv.map(L => march(Z, nx, ny, L).map(([p, q]) => [[R[0] + (R[2] - R[0]) * p[0] / nx, R[1] + (R[3] - R[1]) * p[1] / ny], [R[0] + (R[2] - R[0]) * q[0] / nx, R[1] + (R[3] - R[1]) * q[1] / ny]]));
  }
  // circuit symbols between a and b
  function part(g, p, k, c) {
    const [x1, y1] = p.a, [x2, y2] = p.b || p.a, L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux, mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const P = (s, n) => [mx + ux * s + nx * n, my + uy * s + ny * n], seg = (a, b, w, cc) => line(g, a[0], a[1], b[0], b[1], cc || c, w || 2.4);
    const body = { wire: 0, cell: 12, battery: 26, res: 26, var: 26, lamp: 15, cap: 7, switch: 22, A: 16, V: 16, G: 16, ind: 30, ac: 16, diode: 12, fuse: 20 }[p.t]; const b = body == null ? 0 : body;
    g.save(); g.globalAlpha *= cl(k * 1.4);
    if (p.t === 'node') { dot(g, x1, y1, 4.5, c); g.restore(); return; }
    // leads up to the symbol, drawn on from both ends
    const ka = cl(k * 1.6); poly(g, [[x1, y1], P(-b, 0)], ka, c, 2.4); poly(g, [[x2, y2], P(b, 0)], ka, c, 2.4);
    if (k > .35) {
      if (p.t === 'cell' || p.t === 'battery') { const cells = p.t === 'battery' ? [-10, 10] : [0]; cells.forEach(o => { seg(P(o - 4, -18), P(o - 4, 18), 2.6); seg(P(o + 4, -9), P(o + 4, 9), 5); }); if (p.t === 'battery') line(g, ...P(-6, 0), ...P(6, 0), c, 2.4, [3, 3]); }
      if (p.t === 'res' || p.t === 'var' || p.t === 'fuse') { g.save(); g.strokeStyle = c; g.lineWidth = 2.4; g.beginPath(); const q = [P(-b, -9), P(b, -9), P(b, 9), P(-b, 9)]; g.moveTo(...q[0]); q.slice(1).forEach(z => g.lineTo(...z)); g.closePath(); g.stroke(); g.restore(); if (p.t === 'var') arrow(g, ...P(-b - 6, 16), ...P(b + 8, -18), c, 2); if (p.t === 'fuse') seg(P(-b, 0), P(b, 0), 1.6); }
      if (p.t === 'lamp') { g.save(); g.strokeStyle = c; g.lineWidth = 2.4; g.beginPath(); g.arc(mx, my, 15, 0, TAU); g.stroke(); g.restore(); seg(P(-10.6, -10.6), P(10.6, 10.6)); seg(P(-10.6, 10.6), P(10.6, -10.6)); if (p.on) { g.save(); g.globalAlpha *= .25; dot(g, mx, my, 14, C.gold); g.restore(); } }
      if (p.t === 'cap') { seg(P(-7, -18), P(-7, 18), 3); seg(P(7, -18), P(7, 18), 3); }
      if (p.t === 'switch') { seg(P(-22, 0), p.closed ? P(22, 0) : P(16, -16), 2.4); dot(g, ...P(-22, 0), 3.5, c); dot(g, ...P(22, 0), 3.5, c, true); }
      if (p.t === 'A' || p.t === 'V' || p.t === 'G' || p.t === 'ac') { g.save(); g.strokeStyle = c; g.lineWidth = 2.4; g.beginPath(); g.arc(mx, my, 16, 0, TAU); g.stroke(); g.restore(); if (p.t === 'ac') { g.save(); g.strokeStyle = c; g.lineWidth = 2; g.beginPath(); for (let i = 0; i <= 20; i++) { const s = -9 + 18 * i / 20, q = P(s, -6 * Math.sin(i / 20 * TAU)); i ? g.lineTo(...q) : g.moveTo(...q); } g.stroke(); g.restore(); } else label(g, p.t, mx, my + 1, c, 17, 'center', '600'); }
      if (p.t === 'ind') { g.save(); g.strokeStyle = c; g.lineWidth = 2.4; g.beginPath(); for (let i = 0; i < 4; i++) { const cx = -b + 7.5 + i * 15, q = P(cx, 0); g.moveTo(...P(cx - 7.5, 0)); for (let j = 0; j <= 12; j++) { const a = Math.PI - Math.PI * j / 12, z = P(cx + 7.5 * Math.cos(a), -7.5 * Math.sin(a)); g.lineTo(...z); } } g.stroke(); g.restore(); }
      if (p.t === 'diode') { g.save(); g.fillStyle = c; g.beginPath(); g.moveTo(...P(-10, -12)); g.lineTo(...P(-10, 12)); g.lineTo(...P(10, 0)); g.closePath(); g.fill(); g.restore(); seg(P(10, -12), P(10, 12), 2.6); }
    }
    g.restore();
  }
  // a plot box: maps (x, y) to pixels
  function gbox(it) { const x0 = it.xr[0], x1 = it.xr[1], y0 = it.yr[0], y1 = it.yr[1]; return { X: x => it.x + (x - x0) / (x1 - x0) * it.w, Y: y => it.y + it.h - (y - y0) / (y1 - y0) * it.h, x0, x1, y0, y1 }; }
  const KIT = {
    line(g, it, k, tt) { poly(g, [[num(it.x1, tt, 0), num(it.y1, tt, 0)], [num(it.x2, tt, 0), num(it.y2, tt, 0)]], k, col(it.col), it.w || 2.6, it.dash); },
    arrow(g, it, k, tt) { arrow(g, num(it.x1, tt, 0), num(it.y1, tt, 0), num(it.x2, tt, 0), num(it.y2, tt, 0), col(it.col || 'gold'), it.w || 3, k, it.hs); },
    path(g, it, k) { if (it.fill && k >= 1) { g.save(); g.fillStyle = col(it.fill); g.beginPath(); it.pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); g.restore(); } poly(g, it.close ? it.pts.concat([it.pts[0]]) : it.pts, k, col(it.col), it.w || 2.6, it.dash); },
    circle(g, it, k, tt) { const x = num(it.x, tt, 0), y = num(it.y, tt, 0), r = num(it.r, tt, 20); if (it.fill) { g.save(); g.globalAlpha *= k; g.fillStyle = col(it.fill); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore(); } g.save(); g.strokeStyle = col(it.col); g.lineWidth = it.w || 2.6; if (it.dash) g.setLineDash(it.dash); g.beginPath(); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * k); g.stroke(); g.restore(); },
    rect(g, it, k) { const { x, y, w, h } = it; if (it.fill) { g.save(); g.globalAlpha *= k; g.fillStyle = col(it.fill); g.fillRect(x, y, w, h); g.restore(); } poly(g, [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], k, col(it.col), it.lw || 2.4, it.dash); },
    charge(g, it, k, tt) {
      const x = num(it.x, tt, 0), y = num(it.y, tt, 0), q = it.q || 1, r = (it.r || 17) * (0.6 + 0.4 * ease(k)), c = q > 0 ? C.pos : C.neg;
      g.save(); g.globalAlpha *= cl(k * 2); g.fillStyle = q > 0 ? 'rgba(246,165,138,.2)' : 'rgba(140,200,255,.2)'; g.strokeStyle = c; g.lineWidth = 2.4; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.stroke();
      line(g, x - r * .5, y, x + r * .5, y, c, 3); if (q > 0) line(g, x, y - r * .5, x, y + r * .5, c, 3); g.restore();
    },
    field(g, it, k) { if (!it._L) it._L = fieldLines(it); const c = col(it.col || 'lime'); it._L.forEach(l => { const tip = poly(g, l.pts, k, c, it.w || 1.8, null, l.L); if (k > .9 && l.pts.length > 12) { const m = Math.floor(l.pts.length * (it.ah || .45)), a = l.pts[m - 1], b = l.pts[m]; if (a && b) { g.save(); g.globalAlpha *= cl((k - .9) * 10); head(g, a[0], a[1], b[0], b[1], c, 10); g.restore(); } } }); },
    equip(g, it, k) { if (!it._E) it._E = equip(it); g.save(); g.globalAlpha *= k; g.strokeStyle = col(it.col || 'gold'); g.lineWidth = 1.6; g.setLineDash([6, 6]); g.beginPath(); it._E.forEach(lv => lv.forEach(([p, q]) => { g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); })); g.stroke(); g.restore(); },
    plates(g, it, k) {
      const { x, y, w, h } = it, n = it.n || 6, cp = C.pos, cn = C.neg, fl = it.lines == null ? 5 : it.lines, flip = it.flip ? -1 : 1, L = flip > 0 ? x : x + w, R = flip > 0 ? x + w : x;
      poly(g, [[L, y], [L, y + h]], k * 1.5, cp, 6); poly(g, [[R, y], [R, y + h]], k * 1.5, cn, 6);
      if (k > .3) for (let i = 0; i < n; i++) { const yy = y + (i + .5) * h / n; g.save(); g.globalAlpha *= cl((k - .3) * 3); label(g, '+', L - 16 * flip, yy, cp, 20, 'center', '600'); label(g, '−', R + 16 * flip, yy, cn, 20, 'center', '600'); g.restore(); }
      if (k > .5) for (let i = 0; i < fl; i++) { const yy = y + (i + .5) * h / fl; arrow(g, L + 12 * flip, yy, R - 12 * flip, yy, col(it.col || 'lime'), 2, cl((k - .5) * 2), 10); }
    },
    bfield(g, it, k) {
      const { x, y, w, h } = it, s = it.step >= 15 ? it.step : 48, c = col(it.col || 'dim'), cols = Math.max(1, Math.floor(w / s)), rows = Math.max(1, Math.floor(h / s)), N = cols * rows;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { if ((j * cols + i) / N > k) continue; KIT.sym(g, { x: x + (i + .5) * w / cols, y: y + (j + .5) * h / rows, s: it.dir || 'in', r: 7, col: c, bare: 1 }, 1); }
    },
    sym(g, it, k) { const c = col(it.col || 'ink'), r = it.r || 12, x = it.x, y = it.y; g.save(); g.globalAlpha *= k; if (!it.bare) { g.strokeStyle = c; g.lineWidth = 2.2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); } if (it.s === 'out') dot(g, x, y, it.bare ? 2.6 : r * .3, c); else { const d = r * (it.bare ? .7 : .62); line(g, x - d, y - d, x + d, y + d, c, 2.2); line(g, x - d, y + d, x + d, y - d, c, 2.2); } g.restore(); },
    wirefield(g, it, k, tt) {
      const n = it.n || 4, r0 = it.r0 || 40, dr = it.dr || 34, c = col(it.col || 'lime'), cw = it.dir !== 'out';   // current into the page: field clockwise on the screen
      KIT.sym(g, { x: it.x, y: it.y, s: it.dir || 'in', r: 13, col: it.wcol || 'gold' }, cl(k * 3));
      for (let i = 0; i < n; i++) {
        const r = r0 + i * dr, kk = cl(k * 1.3 - i * .1); if (kk <= 0) continue;
        g.save(); g.strokeStyle = c; g.globalAlpha *= .9 - i * .12; g.lineWidth = 1.8; g.beginPath(); g.arc(it.x, it.y, r, 0, TAU * kk * (cw ? 1 : -1), !cw); g.stroke(); g.restore();
        if (kk >= 1) for (let j = 0; j < 3; j++) { const a = (STILL ? 0 : tt * (cw ? 0.5 : -0.5) / (1 + i * .3)) + j * TAU / 3 + i, xa = it.x + r * Math.cos(a), ya = it.y + r * Math.sin(a), d = cw ? 1 : -1; head(g, xa - d * Math.sin(a) * -2, ya + d * Math.cos(a) * -2, xa + d * -Math.sin(a) * 6, ya + d * Math.cos(a) * 6, c, 9); }
      }
    },
    solenoid(g, it, k) {
      const { x, y, w, h } = it, n = it.turns || 10, c = col(it.col || 'gold'), m = Math.ceil(n * cl(k * 1.4));
      for (let i = 0; i < m; i++) { const cx = x + (i + .5) * w / n; g.save(); g.strokeStyle = c; g.lineWidth = 2.4; g.beginPath(); g.ellipse(cx, y + h / 2, w / n * .42, h / 2, 0, 0, TAU); g.stroke(); g.restore(); }
      if (it.field && k > .6) { const a = cl((k - .6) * 2.5), fc = col(it.fcol || 'lime'); for (let j = -1; j <= 1; j++) arrow(g, x - 30, y + h / 2 + j * h * .22, x + w + 30, y + h / 2 + j * h * .22, fc, 2, a, 11); }
    },
    circuit(g, it, k) { const n = it.parts.length; it.parts.forEach((p, i) => part(g, p, cl(k * n * .6 - i * .6 + .6), col(p.col || it.col || 'ink'))); },
    flow(g, it, k, tt) {
      const pts = it.close ? it.pts.concat([it.pts[0]]) : it.pts, L = it._L || (it._L = lens(pts)), T = L[L.length - 1], n = it.n || Math.round(T / 40), sp = (it.speed == null ? 70 : it.speed), c = col(it.col || 'gold');
      g.save(); g.globalAlpha *= cl(k * 2);
      for (let i = 0; i < n; i++) { let d = ((i * T / n + (STILL ? 0 : tt * sp)) % T + T) % T, j = 1; while (j < L.length - 1 && L[j] < d) j++; const f = (d - L[j - 1]) / ((L[j] - L[j - 1]) || 1), px = lerp(pts[j - 1][0], pts[j][0], f), py = lerp(pts[j - 1][1], pts[j][1], f); dot(g, px, py, it.r || 3.6, c); }
      g.restore();
    },
    graph(g, it, k, tt) {
      const B = gbox(it), a = cl(k * 4), c = col(it.acol || 'axis');
      g.save(); g.globalAlpha *= a;
      if (it.grid) { g.strokeStyle = C.grid; g.lineWidth = 1; g.beginPath(); (it.xt || []).forEach(t => { const v = t[0] != null ? t[0] : t; g.moveTo(B.X(v), it.y); g.lineTo(B.X(v), it.y + it.h); }); (it.yt || []).forEach(t => { const v = t[0] != null ? t[0] : t; g.moveTo(it.x, B.Y(v)); g.lineTo(it.x + it.w, B.Y(v)); }); g.stroke(); }
      const ox = B.X(cl(0, B.x0, B.x1)), oy = B.Y(cl(0, B.y0, B.y1)); arrow(g, it.x, oy, it.x + it.w + 14, oy, c, 1.8, 1, 9); arrow(g, ox, it.y + it.h, ox, it.y - 14, c, 1.8, 1, 9);
      (it.xt || []).forEach(t => { const v = Array.isArray(t) ? t[0] : t, s = Array.isArray(t) ? t[1] : String(t); line(g, B.X(v), oy - 4, B.X(v), oy + 4, c, 1.4); label(g, s, B.X(v), oy + 16, C.dim, 14, 'center', '400'); });
      (it.yt || []).forEach(t => { const v = Array.isArray(t) ? t[0] : t, s = Array.isArray(t) ? t[1] : String(t); line(g, ox - 4, B.Y(v), ox + 4, B.Y(v), c, 1.4); label(g, s, ox - 8, B.Y(v), C.dim, 14, 'right', '400'); });
      g.restore();
      const kk = cl((k - .15) / .85);
      (it.guides || []).forEach(gd => { if (kk <= .5) return; g.save(); g.globalAlpha *= cl((kk - .5) * 2); if (gd.x != null) line(g, B.X(gd.x), oy, B.X(gd.x), B.Y(gd.y1 != null ? gd.y1 : B.y1), col(gd.col || 'dim'), 1.4, [5, 5]); if (gd.y != null) line(g, ox, B.Y(gd.y), B.X(gd.x1 != null ? gd.x1 : B.x1), B.Y(gd.y), col(gd.col || 'dim'), 1.4, [5, 5]); g.restore(); });
      (it.fns || []).forEach((F, fi) => {
        const f = fx1(F.f); if (!f) return; const a0 = F.a != null ? F.a : B.x0, b0 = F.b != null ? F.b : B.x1, N = 240, pts = [];
        for (let i = 0; i <= N; i++) { const x = a0 + (b0 - a0) * i / N, y = f(x); if (isFinite(y)) pts.push([B.X(x), B.Y(cl(y, B.y0 - (B.y1 - B.y0), B.y1 + (B.y1 - B.y0)))]); }
        const kf = cl(kk * it.fns.length - fi);
        g.save(); g.beginPath(); g.rect(it.x - 2, it.y - 20, it.w + 24, it.h + 22); g.clip();
        if (F.fill && kf >= 1) { g.save(); g.fillStyle = col(F.fill); g.beginPath(); g.moveTo(B.X(a0), oy); pts.forEach(p => g.lineTo(p[0], p[1])); g.lineTo(B.X(b0), oy); g.closePath(); g.fill(); g.restore(); }
        poly(g, pts, it.seq ? kf : kk, col(F.col || ['gold', 'blue', 'rose', 'lime'][fi % 4]), F.w || 3, F.dash); g.restore();
      });
      (it.pts || []).forEach(p => { if (kk < .95) return; dot(g, B.X(p.x), B.Y(p.y), 5.5, col(p.col || 'gold2')); if (p.label) label(g, p.label, B.X(p.x) + (p.dx || 12), B.Y(p.y) + (p.dy || -16), col(p.col || 'gold2'), 15, 'left', '500'); });
      if (it.trace && kk >= 1) { const F = it.fns[it.trace.f || 0], f = fx1(F.f), x = num(it.trace.x, tt, B.x0), y = f ? f(x) : NaN; if (isFinite(y)) { line(g, B.X(x), oy, B.X(x), B.Y(y), 'rgba(245,220,162,.5)', 1.4, [4, 4]); dot(g, B.X(x), B.Y(y), 6.5, C.gold2); } }
    },
    phasor(g, it, k, tt) {
      const { x, y, r } = it, w = it.w == null ? 1 : it.w, ph = it.ph || [{ a: 1, p: 0 }], th = STILL ? 0.6 : w * tt;
      g.save(); g.globalAlpha *= cl(k * 2); g.strokeStyle = C.grid; g.lineWidth = 1.4; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); line(g, x - r - 10, y, x + r + 10, y, C.axis, 1.2); line(g, x, y - r - 10, x, y + r + 10, C.axis, 1.2); g.restore();
      if (k < .4) return; const kk = cl((k - .4) / .6);
      ph.forEach((P, i) => {
        const a = (P.a == null ? 1 : P.a) * r, ang = th + (P.p || 0), ex = x + a * Math.cos(ang) * kk, ey = y - a * Math.sin(ang) * kk, c = col(P.col || ['gold', 'blue', 'rose', 'lime'][i % 4]);
        arrow(g, x, y, ex, ey, c, 3.2, 1, 12); if (P.label) label(g, P.label, x + (a + 18) * Math.cos(ang), y - (a + 18) * Math.sin(ang), c, 17, 'center');
        if (it.wave) { const wx = it.wave.x, ww = it.wave.w, cyc = it.wave.cyc || 2, pts = []; for (let j = 0; j <= 160; j++) { const q = j / 160, phi = ang - q * cyc * TAU; pts.push([wx + q * ww, y - a * Math.sin(phi)]); } line(g, ex, ey, wx, pts[0][1], 'rgba(240,244,232,.3)', 1.2, [4, 5]); poly(g, pts, kk, c, 2.6); dot(g, wx, pts[0][1], 5, c); }
      });
      if (it.wave && k > .5) { line(g, it.wave.x, y, it.wave.x + it.wave.w + 10, y, C.axis, 1.2); }
    },
    particle(g, it, k, tt) {
      // a charge in a uniform B field: q > 0 with B into the page goes round anticlockwise on the screen
      const { x, y, r } = it, s = (it.q || 1) * (it.dir === 'out' ? -1 : 1), w = (it.w || 1.2), a0 = it.a0 == null ? Math.PI / 2 : it.a0, ang = a0 + s * w * (STILL ? 1 : tt), c = col(it.col || 'gold2');
      g.save(); g.globalAlpha *= cl(k * 2); g.strokeStyle = 'rgba(245,220,162,.35)'; g.lineWidth = 2; g.setLineDash([5, 6]); g.beginPath(); const sweep = Math.min(TAU, w * (STILL ? 1 : tt)); g.arc(x, y, r, -a0, -a0 - s * sweep, s > 0); g.stroke(); g.restore();
      const px = x + r * Math.cos(ang), py = y - r * Math.sin(ang);
      if (it.v !== false) { const vx = -Math.sin(ang) * s, vy = -Math.cos(ang) * s; arrow(g, px, py, px + vx * 60, py + vy * 60, C.gold, 2.6, cl(k * 2)); if (it.labels) label(g, 'v', px + vx * 72, py + vy * 72, C.gold, 18); }
      if (it.f !== false) { const fx = (x - px) / r, fy = (y - py) / r; arrow(g, px, py, px + fx * 52, py + fy * 52, C.rose, 2.6, cl(k * 2)); if (it.labels) label(g, 'F', px + fx * 66, py + fy * 66, C.rose, 18); }
      KIT.charge(g, { x: px, y: py, q: it.q || 1, r: 11 }, 1);
    },
    mover(g, it, k, tt) {
      const c = col(it.col || 'gold2'); g.save(); g.globalAlpha *= cl(k * 2);
      if (it.trail) { g.strokeStyle = c; g.lineWidth = 2; g.globalAlpha *= .5; g.beginPath(); for (let j = 0; j <= 40; j++) { const t = Math.max(0, tt - it.trail * (1 - j / 40)), X = num(it.x, t, 0), Y = num(it.y, t, 0); j ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); g.globalAlpha /= .5; }
      const X = num(it.x, tt, 0), Y = num(it.y, tt, 0); if (it.q) KIT.charge(g, { x: X, y: Y, q: it.q, r: it.r || 10 }, 1); else dot(g, X, Y, it.r || 6, c); g.restore();
    },
    magnet(g, it, k, tt) {
      const x = num(it.x, tt, 0), y = num(it.y, tt, 0), w = it.w || 140, h = it.h || 40, nLeft = it.n !== 'right';
      g.save(); g.globalAlpha *= cl(k * 2); g.fillStyle = nLeft ? '#a8503c' : '#335f8a'; g.fillRect(x - w / 2, y - h / 2, w / 2, h); g.fillStyle = nLeft ? '#335f8a' : '#a8503c'; g.fillRect(x, y - h / 2, w / 2, h);
      g.strokeStyle = 'rgba(240,244,232,.6)'; g.lineWidth = 1.6; g.strokeRect(x - w / 2, y - h / 2, w, h); label(g, nLeft ? 'N' : 'S', x - w / 4, y + 1, C.ink, 20, 'center', '600'); label(g, nLeft ? 'S' : 'N', x + w / 4, y + 1, C.ink, 20, 'center', '600'); g.restore();
    },
    coil(g, it, k) {
      const { x, y, w, h } = it, n = it.turns || 6, c = col(it.col || 'gold'), m = Math.ceil(n * cl(k * 1.3));
      for (let i = 0; i < m; i++) { const cx = x + (i + .5) * w / n; g.save(); g.strokeStyle = c; g.lineWidth = 2.6; g.beginPath(); g.ellipse(cx, y, w / n * .35, h / 2, 0, Math.PI / 2, Math.PI * 1.5); g.stroke(); g.globalAlpha *= .45; g.beginPath(); g.ellipse(cx, y, w / n * .35, h / 2, 0, -Math.PI / 2, Math.PI / 2); g.stroke(); g.restore(); }
    },
    meter(g, it, k, tt) {
      const { x, y } = it, r = it.r || 46, v = cl(num(it.f, tt, 0), -1.1, 1.1), c = col(it.col || 'ink');
      g.save(); g.globalAlpha *= cl(k * 2); g.fillStyle = 'rgba(10,25,20,.7)'; g.strokeStyle = c; g.lineWidth = 2.2; g.beginPath(); g.arc(x, y, r, Math.PI, TAU); g.closePath(); g.fill(); g.stroke();
      for (let i = -4; i <= 4; i++) { const a = -Math.PI / 2 + i * .25; line(g, x + Math.cos(a) * r * .78, y + Math.sin(a) * r * .78, x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9, C.dim, 1.4); }
      const a = -Math.PI / 2 + v * 1.0; line(g, x, y, x + Math.cos(a) * r * .86, y + Math.sin(a) * r * .86, C.rose, 2.6); dot(g, x, y, 4, c); if (it.label) label(g, it.label, x, y + 16, c, 16, 'center', '600'); g.restore();
    },
    drift(g, it, k, tt) {
      const { x, y, w, h } = it, n = it.n || 26, v = it.v == null ? -30 : it.v, t = STILL ? 0 : tt;
      g.save(); g.globalAlpha *= cl(k * 2); g.strokeStyle = C.dim; g.lineWidth = 2; g.strokeRect(x, y, w, h); g.beginPath(); g.rect(x, y, w, h); g.clip();
      for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) dot(g, x + (i + .5) * w / 7, y + (j + .5) * h / 3, 6, 'rgba(232,189,98,.35)');
      for (let i = 0; i < n; i++) { const r1 = Math.sin(i * 12.9898) * 43758.5453, fr = r1 - Math.floor(r1), r2 = Math.sin(i * 78.233) * 12543.123, fr2 = r2 - Math.floor(r2); const px = x + (((fr * w + v * t + 14 * Math.sin(t * 3.1 + i * 2.3)) % w) + w) % w, py = y + 8 + fr2 * (h - 16) + 7 * Math.sin(t * 2.7 + i * 1.7); KIT.charge(g, { x: px, y: py, q: -1, r: 6 }, 1); }
      g.restore();
    },
    hl(g, it, k) { const { x, y, w, h } = it; g.save(); g.globalAlpha *= .9; if (k >= 1) { g.fillStyle = 'rgba(232,189,98,.08)'; g.fillRect(x, y, w, h); } g.restore(); poly(g, [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], k, col(it.col || 'gold'), 2.4); },
    strike(g, it, k) { poly(g, [[it.x1, it.y1], [it.x2, it.y2]], k, C.red, it.w || 4); },
    brace(g, it, k) { const c = col(it.col || 'dim'); g.save(); g.globalAlpha *= cl(k * 2); arrow(g, (it.x1 + it.x2) / 2, (it.y1 + it.y2) / 2, it.x1, it.y1, c, 1.6, k, 9); arrow(g, (it.x1 + it.x2) / 2, (it.y1 + it.y2) / 2, it.x2, it.y2, c, 1.6, k, 9); g.restore(); },
    angle(g, it, k) { g.save(); g.strokeStyle = col(it.col || 'gold'); g.lineWidth = 2; g.beginPath(); g.arc(it.x, it.y, it.r || 40, -it.a0, -(it.a0 + (it.a1 - it.a0) * k), it.a1 > it.a0); g.stroke(); g.restore(); },
    text() { }, tex() { },   // drawn in the HTML layer
  };
  // a whole board of items at time t (seconds into the scene)
  function paintItems(g, s, items, t) {
    (items || []).forEach(it => {
      const f = KIT[it.t]; if (!f || it._t0 == null || t < it._t0) return;
      let a = 1; if (it._t1 != null && t > it._t1) { a = cl(1 - (t - it._t1) / .4); if (it.dim) a = Math.max(a, .25); if (a <= 0) return; }
      g.save(); g.globalAlpha = a; try { f(g, it, cl((t - it._t0) / (it.dur || 1.1)), t - it._t0); } catch (e) { if (window.BVL_DEBUG) BVL_DEBUG.push([it.t, String(e)]); } g.restore();
    });
  }

  /* ---------- the HTML layer: text, equations and boards (KaTeX), revealed in step with the narration ---------- */
  // when things appear: the sentence named by "at", or spread evenly over the narration
  const atOf = (s, list, i) => { const x = list[i]; if (x && x.at != null) return x.at; if (Array.isArray(s.at) && s.at[i] != null) return s.at[i]; const n = (s.sen || []).length; return n ? Math.min(n - 1, i * n / Math.max(1, list.length)) : i * .2; };
  const A = (k, w) => ` data-at="${k}"${w ? ' data-w="1"' : ''}`;
  const pxs = px => px ? ` style="font-size:${(px / 16).toFixed(3)}em"` : '';
  const pos = (x, y, al) => `left:${(x / W * 100).toFixed(3)}%;top:${(y / H * 100).toFixed(3)}%;${al === 'r' ? 'transform:translate(-100%,-50%)' : al === 'c' ? 'transform:translate(-50%,-50%)' : 'transform:translateY(-50%)'}`;
  const HEAD = s => s.h ? `<h4 class="vh"${A(0)}>${inl(s.h)}</h4>` : '';
  const labelsHtml = (s, items, base) => (items || []).map((it, i) => (it.t === 'text' || it.t === 'tex' || it.lab) ? `<div class="vl-lab${it.t === 'tex' ? ' is-tex' : ''}" style="${pos(it.lx != null ? it.lx : it.x, it.ly != null ? it.ly : it.y, it.al || (it.t === 'tex' ? 'c' : 'l'))};color:${col(it.col || 'ink')}${it.px ? `;font-size:${(it.px / 16).toFixed(3)}em` : ''}" data-it="${base + i}" data-w="1">${it.t === 'tex' ? tex(it.s, false) : inl(it.t === 'text' ? it.s : it.lab)}</div>` : '').join('');
  const LETTERS = 'ABCDEFGH';
  function overlay(s, v, pick) {
    const L = Core.LETTER;
    switch (s.k) {
      case 'film': return Films.overlay(s.st);
      case 'title': return `<div class="vt-title"><p${A(0)}>Chapter ${s.ch + 1} of ${v.chapters.length}</p><h3${A(0.02)}>${inl(s.t)}</h3>${s.sub ? `<p class="vt-sub"${A(0.5)}>${inl(s.sub)}</p>` : ''}</div>`;
      case 'pts': return `<div class="vt-pts vl-fit">${HEAD(s)}<ul>${s.p.map((x, i) => `<li${A(atOf(s, s.p, i))}>${inl(x)}</li>`).join('')}</ul></div>`;
      case 'sum': return `<div class="vt-pts vt-sum vl-fit"><h4 class="vh"${A(0)}>${inl(s.h || 'Summary')}</h4><ul>${s.p.map((x, i) => `<li${A(atOf(s, s.p, i))}>${inl(x)}</li>`).join('')}</ul></div>`;
      case 'def': return `<div class="vt-def vl-fit"><p class="vk"${A(0)}>Definition</p><h3${A(0, 1)}>${inl(s.term)}</h3><p class="vt-deft"${A(s.at != null ? s.at : 0.6, 1)}>${inl(s.text)}</p></div>`;
      case 'eq': return `<div class="vt-eq vl-fit">${HEAD(s)}${s.lines.map((x, i) => `<div class="vt-line${s.box === i ? ' is-box' : ''}"${A(atOf(s, s.lines, i), 1)}>${tex(x, true)}</div>`).join('')}${s.note ? `<p class="vt-note"${A(s.noteAt != null ? s.noteAt : Math.max(0, (s.sen || []).length - 1))}>${inl(s.note)}</p>` : ''}</div>`;
      case 'tip': { const kind = s.warn ? 'Common mistake' : s.oly ? 'Olympiad corner' : s.more ? 'Going further' : 'Exam tip'; return `<div class="vt-tip vl-fit ${s.warn ? 'is-warn' : s.oly || s.more ? 'is-oly' : ''}"><p class="vk"${A(0)}>${kind}</p><h3${A(0, 1)}>${inl(s.h)}</h3>${s.wrong ? `<p class="vt-wrong"${A(0.4)}><span data-strike="${s.strikeAt != null ? s.strikeAt : 1}">${inl(s.wrong)}</span></p>` : ''}<p class="vt-tipp"${A(s.pAt != null ? s.pAt : (s.wrong ? 1.5 : 0.8), 1)}>${inl(s.p)}</p></div>`; }
      case 'tbl': return `<div class="vt-tbl vl-fit">${HEAD(s)}<table>${s.rows.map((r, i) => `<tr${A(atOf(s, s.rows, i))}>${r.map(c => i ? `<td>${inl(c)}</td>` : `<th>${inl(c)}</th>`).join('')}</tr>`).join('')}</table></div>`;
      case 'draw': case 'fx': return `${s.h ? `<div class="vt-dh">${HEAD(s)}</div>` : ''}${labelsHtml(s, s.items, 0)}`;
      case 'q': {
        const opts = s.o ? `<ol class="vt-opts">${s.o.map((o, i) => `<li><button type="button" class="vl-opt${pick === i ? ' is-pick' : ''}${s.phase && i === s.c ? ' is-right' : ''}${s.phase && pick === i && i !== s.c ? ' is-wrong' : ''}" data-opt="${i}"${s.phase ? ' tabindex="-1"' : ''}><b>${LETTERS[i]}</b><span>${inl(o)}</span></button></li>`).join('')}</ol>` : '';
        if (!s.phase) return `<div class="vt-q vl-fit${s.fig ? ' has-fig' : ''}"><p class="vk is-q"${A(0)}>Your turn${v.bare ? '' : ` · Question ${s.qi}`}${s.m && !v.bare ? ` · ${s.m} mark${s.m > 1 ? 's' : ''}` : ''}</p><div class="vt-qq"${A(0)}>${inl(s.q)}</div>${opts}</div>${labelsHtml(s, s.fig, 0)}`;
        const you = s.o && pick != null ? `<p class="vt-you ${pick === s.c ? 'ok' : 'no'}"${A(0)}>${pick === s.c ? '✓ You chose ' + LETTERS[pick] + ': right.' : 'You chose ' + LETTERS[pick] + '. The answer is ' + LETTERS[s.c] + '.'}</p>` : '';
        return `<div class="vt-q is-ans vl-fit${s.fig ? ' has-fig' : ''}"><p class="vk is-a"${A(0)}>${v.bare ? 'The answer, and why' : `Question ${s.qi} · answer and why`}</p><div class="vt-qq is-dim"${A(0)}>${inl(s.q)}</div>${opts}${you}<p class="vt-a"${A(0, 1)}>${inl(s.a)}</p>${(s.w || []).length ? `<ul class="vt-why">${s.w.map((x, i) => `<li${A(atOf(s, s.w, i) + (s.w.length < (s.sen || []).length ? 1 : 0))}>${inl(x)}</li>`).join('')}</ul>` : ''}</div>${labelsHtml(s, s.fig, 0)}`;
      }
      case 'calc': {
        const fig = s.fig ? labelsHtml(s, s.fig, 0) : '';
        if (s.tryit) return `<div class="vt-calc vl-fit${s.fig ? ' has-fig' : ''}"><p class="vk is-ex"${A(0)}>Worked example ${s.ei} · try it first</p><div class="vt-qq"${A(0)}>${inl(s.q)}</div></div>${fig}`;
        const N = s.steps.length, shown = s.steps.slice(0, s.si + 1);
        return `<div class="vt-calc is-steps vl-fit${s.fig ? ' has-fig' : ''}"><p class="vk is-ex">Worked example ${s.ei} · step ${s.si + 1} of ${N}</p><i class="vt-prog" style="--p:${((s.si + 1) / N * 100).toFixed(1)}%"></i><div class="vt-qq is-dim">${inl(s.q)}</div><ol class="vt-board">${shown.map((p, i) => `<li class="${i === s.si ? 'is-cur' : ''}${i === N - 1 ? ' is-last' : ''}"${i === s.si ? A(0, 1) : ''}>${inl(p.s)}</li>`).join('')}</ol>${s.steps[s.si].why ? `<p class="vt-stepwhy"${A(Math.min(1, (s.sen || []).length - 1))}><b>Why</b> ${inl(s.steps[s.si].why)}</p>` : ''}</div>${fig}`;
      }
      case 'xq': {
        if (!s.phase) return `<div class="vt-xq vl-fit"><p class="vk is-x"${A(0)}>${v.challenge ? 'Challenge' : 'Exam-style question'} · ${s.tot} marks</p><div class="vt-ctx"${A(0)}>${inl(s.ctx)}</div><ol class="vt-parts">${s.parts.map((p, i) => `<li${A(0)}><b>(${L[i]})</b> <span>${inl(p.q)}</span> <em>[${p.m || 1}]</em></li>`).join('')}</ol></div>${labelsHtml(s, s.fig, 0)}`;
        const p = s.parts[s.pi], pts = [].concat(p.a || []);
        return `<div class="vt-xq is-ms vl-fit${s.fig ? ' has-fig' : ''}"><p class="vk is-x">${v.challenge ? 'Challenge' : 'Exam-style question'} · part (${L[s.pi]}) · mark scheme</p><div class="vt-qq is-dim"><b>(${L[s.pi]})</b> ${inl(p.q)} <em>[${p.m || 1}]</em></div><ul class="vt-ms">${pts.map((x, i) => { const m = /^([MAB]\d|C\d)\s+(.*)$/.exec(x); return `<li${A(atOf({ sen: s.sen }, pts, i) + .3)}>${m ? `<b>${m[1]}</b>` : '<b>✓</b>'}<span>${inl(m ? m[2] : x)}</span></li>`; }).join('')}</ul>${p.w ? `<p class="vt-stepwhy"${A(Math.max(0, (s.sen || []).length - 1))}><b>Examiner's note</b> ${inl(p.w)}</p>` : ''}</div>${labelsHtml(s, s.fig, 0)}`;
      }
    }
    return '';
  }
  const figOf = s => s.k === 'draw' || s.k === 'fx' ? s.items : s.fig;

  /* ---------- the player ---------- */
  let stopActive = null;
  function player(root, v, id, opt) {
    const S = v.scenes, KEY = 'bx.vl.pos.' + id, picks = {};
    root.innerHTML = `<div class="vl-player film"><div class="film-stage vl-stage" tabindex="0" role="group" aria-roledescription="video" aria-label="${opt && opt.film ? 'Film' : 'Video lesson'}: ${esc(v.title)}. Space plays or pauses; the arrow keys skip 10 seconds."><canvas width="${W}" height="${H}" aria-hidden="true"></canvas><div class="fm-ov vl-ov" aria-hidden="true"></div><button type="button" class="film-big" aria-label="Play the video"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></button><div class="vl-try" hidden><p><b>Your turn.</b> Take as long as you need.</p><button type="button" class="btn small vl-go">Show me ▶</button></div></div>
      ${v.ink ? '<div class="vl-ask" hidden></div>' : ''}<div class="vl-cap" aria-live="off"><span></span></div>
      <div class="vl-bar"><div class="vl-track"><i class="vl-fill"></i>${v.chapters.map(c => `<b style="left:${(c.t0 / v.dur * 100).toFixed(2)}%"></b>`).join('')}</div><input type="range" min="0" max="${v.dur.toFixed(2)}" step="0.1" value="0" aria-label="Position in the video"></div>
      <div class="film-ctl"><button type="button" class="film-pp" aria-label="Play">▶</button><button type="button" class="chip vl-sk" data-sk="-1" aria-label="Previous scene">⏮</button><button type="button" class="chip vl-sk" data-sk="1" aria-label="Next scene">⏭</button><span class="film-time">0:00 / ${mmss(v.dur)}</span><span class="vl-sp"></span><button type="button" class="chip vl-stop" aria-pressed="true" title="Stop at each question and worked example so you can try it first">Stop to try</button><button type="button" class="chip film-rate" aria-label="Playback speed">1×</button><button type="button" class="chip vl-cc" aria-pressed="true" title="Captions">CC</button><button type="button" class="chip vl-voice" aria-pressed="true">Voice</button><button type="button" class="chip vl-fs" aria-label="Full screen">⛶</button></div>
      <details class="film-script"><summary>Read the script</summary>${v.chapters.map((c, ci) => `${opt && opt.film ? '' : `<h5>${ci + 1}. ${esc(c.t)}</h5>`}<ol>${S.filter(s => s.ch === ci && s.k !== 'title').map(s => `<li>${esc(s.n)}</li>`).join('')}</ol>`).join('')}</details></div>`;
    const $ = q => root.querySelector(q), c = $('canvas'), g = c.getContext('2d'), ov = $('.vl-ov'), stage = $('.vl-stage'), big = $('.film-big'), pp = $('.film-pp'), bar = $('input[type=range]'), fill = $('.vl-fill'), time = $('.film-time'), rateB = $('.film-rate'), voiceB = $('.vl-voice'), ccB = $('.vl-cc'), stopB = $('.vl-stop'), tryEl = $('.vl-try'), capEl = $('.vl-cap'), capTx = capEl.firstChild;
    let T = cl(store.get(KEY, 0), 0, Math.max(0, v.dur - 1)), playing = false, last = 0, lastDraw = 0, raf = 0, dead = false, rate = 1, at = -1, revs = [], strikes = [], fitK = 1, needFit = false, saveAt = 0;
    let narr = store.get('bx.vl.voice', true), cc = store.get('bx.vl.cc', true), stopTry = store.get('bx.vl.stop', true), begun = false, stoppedAt = -1, capNow = null, lastCh = -1;
    const Vx = window.BeyondVoice; let speaking = false, spoken = -1, token = 0, spokeAt = 0;
    const tog = (b, on) => { b.setAttribute('aria-pressed', on); };
    tog(ccB, cc); tog(voiceB, narr); tog(stopB, stopTry); capEl.hidden = !cc;
    // the recording: when there is one, its clock drives the picture
    let au = null, kickAt = 0;
    const kick = () => { if (!au || !playing) return; try { au.playbackRate = rate; } catch (e) { } if (au.readyState > 0 && Math.abs(au.currentTime - T) > 0.3) { try { au.currentTime = T; } catch (e) { } } else if (au.readyState === 0 && T > 0.3) au.addEventListener('loadedmetadata', () => { if (au && Math.abs(au.currentTime - T) > 0.3) { try { au.currentTime = T; } catch (e) { } } }, { once: true }); try { const p = au.play(); if (p && p.catch) p.catch(err => { if (err && err.name === 'NotAllowedError' && playing) { set(false); big.hidden = false; } }); } catch (e) { } };
    if (v.audio) { au = new Audio(); au.preload = 'metadata'; au.setAttribute('playsinline', ''); au.src = v.audio; au.muted = !narr; au.addEventListener('error', () => { if (!au) return; const was = playing; au = null; if (was) { set(false); set(true); } }); }
    const sceneAt = t => { let lo = 0, hi = S.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (S[m].t0 <= t) lo = m; else hi = m - 1; } return lo; };
    const hush = () => { token++; speaking = false; spoken = -1; if (Vx) Vx.stop(); if (au) au.pause(); };
    function size() { const dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(280, Math.round(c.clientWidth * dpr)); if (c.width !== w) { c.width = w; c.height = Math.round(w * H / W); } const b = c.clientWidth / W * 16, m = c.clientWidth < 700 ? Math.max(b, 8.4) : b; TXT = cl(m / (b || 1), 1, 1.6); if (window.LA) LA.setText(TXT); ov.style.fontSize = ((v.ink ? b : m) * fitK).toFixed(3) + 'px'; }
    // a picture's label goes under the heading when there is no room beside it
    function under() { const h = ov.querySelector('.fm-h'), l = ov.querySelector('.fm-label'), st = (S[at] || {}).st; if (!h || !l) return; l.classList.remove('is-under'); l.style.fontSize = l.style.top = ''; const r = document.createRange(); r.selectNodeContents(h); const q = l.getBoundingClientRect(); if (r.getBoundingClientRect().right > q.left - 8 || q.height > ov.clientHeight * .14) { l.classList.add('is-under'); l.style.top = h.offsetTop + h.offsetHeight + 2 + 'px'; } if (l.scrollWidth > l.clientWidth + 1) l.style.fontSize = (parseFloat(getComputedStyle(l).fontSize) * l.clientWidth / l.scrollWidth * .97).toFixed(1) + 'px'; if (st && ov.clientHeight) st.clear = (l.getBoundingClientRect().bottom - ov.getBoundingClientRect().top) / ov.getBoundingClientRect().height * H; }
    // shrink a crowded board until it fits the frame
    function fit() { if (!c.clientWidth) { needFit = true; return; } needFit = false; const box = ov.querySelector('.vl-fit'); fitK = 1; size(); under(); if (!box) return; for (let i = 0; i < 12 && (box.scrollHeight > box.clientHeight + 1 || box.scrollWidth > box.clientWidth + 1) && fitK > .5; i++) { fitK *= .94; size(); } ov.style.setProperty('--k', fitK.toFixed(3)); }
    let B = null, page = null, inkEls = [], cover = null;
    function enter(i) {
      at = i; const s = S[i]; B = null;
      if (s.k === 'ink') {
        stoppedAt = stoppedAt === i ? i : -1; B = BVLInk.enter(v, i); revs = []; strikes = []; fitK = 1; ov.className = 'fm-ov vl-ov vk-ink'; ov.innerHTML = BVLInk.overlay(B, inl, s.qi != null ? picks[s.qi] : null); page = ov.firstElementChild; inkEls = [...ov.querySelectorAll('[data-ink]')].map(el => [el, B.all[+el.dataset.ink], -1]);
        // on a phone the question and its answers also stand under the picture, large enough to read and tap
        const box = $('.vl-ask'), q = B.ask; box.hidden = !q || s.qi == null; tryEl.classList.toggle('is-ink', !!(q && q.o));
        if (!box.hidden && box.dataset.q !== s.qi + '/' + (s.phase || 0)) { box.dataset.q = s.qi + '/' + (s.phase || 0); box.innerHTML = `<p>${inl(q.q)}</p>${(q.o || []).map((o, n) => `<button type="button" class="vl-opt${picks[s.qi] === n ? ' is-pick' : ''}${s.phase && n === q.c ? ' is-right' : ''}${s.phase && picks[s.qi] === n && n !== q.c ? ' is-wrong' : ''}" data-opt="${n}"${s.phase ? ' disabled' : ''}><b>${LETTERS[n]}</b><span>${inl(o)}</span></button>`).join('')}${s.phase ? '' : '<button type="button" class="btn small vl-go2">Show me ▶</button>'}`; const g2 = box.querySelector('.vl-go2'); if (g2) g2.addEventListener('click', () => { seek(S[i].t0 + S[i].d + 0.01); go(); }); }
        const all = [...ov.querySelectorAll('.vl-opt'), ...box.querySelectorAll('.vl-opt')]; all.forEach(b => { b.onclick = e => { e.stopPropagation(); if (s.phase) return; picks[s.qi] = +b.dataset.opt; all.forEach(x => x.classList.toggle('is-pick', x.dataset.opt === b.dataset.opt)); if (!playing && stoppedAt === i) setTimeout(() => { if (!playing && !dead) go(); }, 350); }; }); size(); return;
      }
      const items = figOf(s) || []; if (s.k === 'film') { s.st = Films.build(s.f, s, s.film); } stoppedAt = stoppedAt === i ? i : -1;
      // a board's items appear with the sentence that names them; a figure beside a question or a worked example is drawn
      // once, at the start, and stays drawn through the steps (an item with "step: k" is added at step k)
      const later = s.si != null || s.phase;
      items.forEach((it, j) => {
        it._t1 = it.until != null ? Core.uAt(s, it.until) * s.d : null;
        if (s.k === 'draw' || s.k === 'fx') it._t0 = Core.uAt(s, atOf(s, items, j)) * s.d;
        else if (it.step != null && !(it.t === 'bfield' && it.step >= 15)) it._t0 = s.si == null || it.step > s.si ? Infinity : it.step === s.si ? 0.3 : -100;
        else it._t0 = later ? -100 : (it.at != null ? Core.uAt(s, it.at) * s.d : 0.2 + j * 0.25);
        itemTime(s, it);
      });
      ov.className = 'fm-ov vl-ov vk-' + s.k + (v.bare ? ' is-film' : ''); ov.innerHTML = overlay(s, v, s.qi != null ? picks[s.qi] : null);
      revs = [...ov.querySelectorAll('[data-at]')].map(el => [el, Core.uAt(s, +el.dataset.at) * s.d, -1, el.dataset.w ? cl(el.textContent.length * 0.035, 0.5, 2.6) : 0, -1]);
      ov.querySelectorAll('[data-it]').forEach(el => { const it = items[+el.dataset.it]; if (it) revs.push([el, it._t0 + (it.t === 'text' || it.t === 'tex' ? 0 : (it.dur || 1.1) * .6), -1, cl(el.textContent.length * 0.03, 0.4, 2), -1, it]); });
      strikes = [...ov.querySelectorAll('[data-strike]')].map(el => [el, Core.uAt(s, +el.dataset.strike) * s.d, -1]);
      ov.querySelectorAll('.vl-opt').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); if (s.phase) return; picks[s.qi] = +b.dataset.opt; ov.querySelectorAll('.vl-opt').forEach(x => x.classList.toggle('is-pick', x === b)); if (!playing && stoppedAt === i) setTimeout(() => { if (!playing && !dead) go(); }, 350); }));
      fit();
    }
    // captions: one short phrase at a time, timed within each recorded sentence
    function capOf(s) {
      if (s._cap) return s._cap; const out = [];
      (s.sen || []).forEach((sen, j) => {
        const r = (s.ss || [])[j]; if (!r) return; const w = sen.split(' '), parts = [];
        if (w.length <= 14) parts.push(sen); else { let cur = []; w.forEach((x, q) => { cur.push(x); const left = w.length - q - 1; if ((cur.length >= 7 && /[,;:]$/.test(x) && left > 3) || (cur.length >= 12 && left > 3)) { parts.push(cur.join(' ')); cur = []; } }); if (cur.length) parts.push(cur.join(' ')); }
        const tot = parts.reduce((a, x) => a + x.length + 6, 0) || 1; let a = r[0];
        parts.forEach(p => { const d = (p.length + 6) / tot * (r[1] - r[0]); out.push([a, a + d + 0.35, p]); a += d; });
      });
      return (s._cap = out);
    }
    function caption(s, t) { let txt = ''; if (cc) for (const q of capOf(s)) { if (t >= q[0] - 0.05 && t < q[1]) txt = q[2]; } if (txt !== capNow) { capNow = txt; capTx.textContent = txt; capEl.classList.toggle('on', !!txt); } }
    function draw() {
      size(); if (needFit) fit(); const k = c.width / W; g.setTransform(k, 0, 0, k, 0, 0);
      const i = sceneAt(T); if (i !== at) enter(i);
      const s = S[i], t = !begun && opt && opt.poster && T === 0 ? s.d * .93 : cl(T - s.t0, 0, s.d), u = t / s.d; if (s.k === 'film') { try { Films.paint(g, s.st, u, T, TXT); } catch (e) { if (window.BVL_DEBUG) BVL_DEBUG.push(['film', String(e)]); } } else if (B) {   // the pen; before it starts, the first board is shown finished
        if (!begun && T === 0) { if (!cover) { let j = i; while (S[j + 1] && S[j + 1].k === 'ink' && BVLInk.firstOf(S, j + 1) === i) j++; cover = BVLInk.enter(v, j); cover.end = S[j].d; } BVLInk.paint(g, cover, cover.end, S[i].t0 + 99, TXT); g.fillStyle = 'rgba(6,7,8,.45)'; g.fillRect(0, 0, W, H); }
        else { const sy = BVLInk.paint(g, B, t, T, TXT); page.style.transform = sy ? `translateY(${(-sy / H * 100).toFixed(3)}%)` : ''; inkEls.forEach(r => { const E = r[1], o = +Math.min(cl((t - E.t0) / 0.35), E.off == null ? 1 : 1 - cl((t - E.off) / 0.25)).toFixed(2); if (o !== r[2]) { r[2] = o; r[0].style.opacity = o; } }); }
      } else bgd(g);
      if (s.k === 'title') { const kk = ease(t / 1.6); g.save(); g.strokeStyle = 'rgba(232,189,98,.8)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(W / 2 - 140 * kk, 318); g.lineTo(W / 2 + 140 * kk, 318); g.stroke(); g.restore(); }
      else if (s.k !== 'draw' && s.k !== 'fx' && s.k !== 'film' && !B && !s.fig && !v.bare) { g.save(); g.globalAlpha = .08; g.fillStyle = C.gold; g.fillRect(40, 44, 4, H - 100); g.restore(); }
      g.save(); paintItems(g, s, figOf(s), t); if (s.k === 'fx' && s.d2) { try { s.d2(g, u, t, T, KITAPI); } catch (e) { if (window.BVL_DEBUG) BVL_DEBUG.push(['fx', String(e)]); } } g.restore();
      if (s.pause && t > s.say + 0.2) { const left = s.d - t, tot = s.d - s.say - 0.2; ring(g, 1 - left / tot, left, s.k === 'q' ? C.rose : s.k === 'xq' ? C.gold : C.blue, s.fig ? 500 : W - 62, H - 62, 26); }
      revs.forEach(r => { const dt = t - r[1], it = r[5]; let o = +cl(dt / 0.35).toFixed(2); if (it && it._t1 != null && t > it._t1) o = +Math.max(it.dim ? .25 : 0, cl(1 - (t - it._t1) / .4)).toFixed(2); if (o !== r[2]) { r[2] = o; r[0].style.opacity = o; r[0].style.transform = r[5] ? r[0].style.transform : (o < 1 ? `translateY(${((1 - o) * 0.5).toFixed(2)}em)` : ''); } if (r[3]) { const w = +cl(dt / Math.min(r[3], Math.max(.3, (s.d - r[1]) * .5))).toFixed(3); if (w !== r[4]) { r[4] = w; r[0].style.clipPath = w < 1 ? `inset(-0.4em ${((1 - w) * 100).toFixed(1)}% -0.4em -0.4em)` : ''; } } });
      if (s.k === 'film') Films.live(ov, s.st, t);
      strikes.forEach(r => { const o = t >= r[1]; if (o !== r[2]) { r[2] = o; r[0].classList.toggle('is-struck', o); } });
      const fade = B ? 1 : opt && opt.film && (i === 0 && t < 1 || i === S.length - 1) ? 1 : Math.min(1, t / 0.3, (s.d - t) / 0.25 + 0.001); if (fade < 1) { g.fillStyle = `rgba(10,25,20,${((1 - cl(fade)) * 0.75).toFixed(3)})`; g.fillRect(0, 0, W, H); }
      g.fillStyle = 'rgba(240,244,232,.42)'; g.font = '500 13px Jost, system-ui, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; if (!(opt && opt.film) && !B) g.fillText(v.chapters[s.ch].t, 20, H - 14);
      caption(s, t);
      if (s.ch !== lastCh) { lastCh = s.ch; root.dispatchEvent(new CustomEvent('vl-chapter', { detail: s.ch })); }
      bar.value = T; fill.style.width = (T / v.dur * 100) + '%'; time.textContent = `${mmss(T)} / ${mmss(v.dur)}`;
    }
    // stop for "your turn" just after the question has been read
    function tryStop(i) { const s = S[i]; if (!stopTry || !s.pause || stoppedAt === i) return false; if (T - s.t0 >= s.say + 0.5) { stoppedAt = i; T = s.t0 + s.say + 0.5; set(false); tryEl.hidden = false; draw(); return true; } return false; }
    function tick(now) {
      if (dead || !playing) return; raf = requestAnimationFrame(tick); if (now - lastDraw < FRAME - 2) return;
      const dt = Math.min(0.1, (now - last) / 1000); last = now; lastDraw = now;
      if (au && narr) { if (au.paused && !au.ended) { if (now - kickAt > 700) { kickAt = now; kick(); } } else if (!au.seeking) T = Math.min(v.dur, au.currentTime); }
      else {
        const i = sceneAt(T), s = S[i], end = s.t0 + s.d;
        if (narr && Vx && Vx.supported && spoken !== i) { spoken = i; speaking = true; spokeAt = now; const my = ++token, done = () => { if (my === token) speaking = false; }; try { Vx.speak(Core.speak(s.n), rate * (v.ink ? 1.12 : 1)).then(done, done); } catch (e) { speaking = false; } }
        if (speaking && now - spokeAt > (s.d * 2 / rate + 6) * 1000) speaking = false;
        if (speaking && T + dt * rate >= end - 0.05) { T = end - 0.05; draw(); return; }
        T += dt * rate; if (B && narr && !speaking && !s.pause && spoken === i && Vx && Vx.supported && T - s.t0 > s._end + 0.2) T = Math.max(T, end + 0.001);   // the pen goes on as soon as the sentence is said and drawn
      }
      if (tryStop(sceneAt(T))) return;
      if (T >= v.dur - 0.02) { T = v.dur; set(false); store.set(KEY, 0); draw(); big.hidden = false; big.setAttribute('aria-label', 'Watch again'); return; }
      if (now - saveAt > 3000) { saveAt = now; store.set(KEY, T); }
      draw();
    }
    function set(on) {
      playing = on; pp.textContent = on ? '❚❚' : '▶'; pp.setAttribute('aria-label', on ? 'Pause' : 'Play'); root.classList.toggle('is-playing', on);
      if (on) { begun = true; if (stopActive && stopActive !== stopMe) stopActive(); stopActive = stopMe; tryEl.hidden = true; big.hidden = true; if (T >= v.dur - 0.05) T = 0; last = lastDraw = performance.now(); kickAt = last; cancelAnimationFrame(raf); if (au && narr) kick(); raf = requestAnimationFrame(tick); }
      else { hush(); cancelAnimationFrame(raf); store.set(KEY, T); }
    }
    const go = () => { if (stoppedAt >= 0 && sceneAt(T) === stoppedAt) T = Math.max(T, S[stoppedAt].t0 + S[stoppedAt].d - 0.6); set(true); };
    function stopMe() { if (playing) set(false); }
    const seek = t => { begun = true; big.hidden = true; T = cl(t, 0, v.dur - 0.01); stoppedAt = -1; tryEl.hidden = true; hush(); if (au && playing) { if (au.readyState > 0) { try { au.currentTime = T; } catch (e) { } } kickAt = performance.now(); kick(); } store.set(KEY, T); draw(); };
    const toggle = () => playing ? set(false) : go();
    big.addEventListener('click', () => { big.hidden = true; go(); }); pp.addEventListener('click', toggle); c.addEventListener('click', toggle); ov.addEventListener('click', toggle); $('.vl-go').addEventListener('click', e => { e.stopPropagation(); go(); });
    bar.addEventListener('input', () => seek(+bar.value));
    root.querySelectorAll('.vl-sk').forEach(b => b.addEventListener('click', () => { const i = sceneAt(T), j = cl(i + +b.dataset.sk, 0, S.length - 1); seek(+b.dataset.sk < 0 && T - S[i].t0 > 2 ? S[i].t0 : S[j].t0); }));
    rateB.addEventListener('click', () => { rate = { 1: 1.25, 1.25: 1.5, 1.5: 0.75, 0.75: 1 }[rate] || 1; rateB.textContent = rate + '×'; if (au) au.playbackRate = rate; });
    voiceB.addEventListener('click', () => { narr = !narr; store.set('bx.vl.voice', narr); tog(voiceB, narr); if (au) { au.muted = !narr; if (playing) { if (narr) kick(); else au.pause(); } } if (!narr) { token++; speaking = false; if (Vx) Vx.stop(); } else spoken = -1; });
    ccB.addEventListener('click', () => { cc = !cc; store.set('bx.vl.cc', cc); tog(ccB, cc); capEl.hidden = !cc; capNow = null; draw(); });
    stopB.addEventListener('click', () => { stopTry = !stopTry; store.set('bx.vl.stop', stopTry); tog(stopB, stopTry); });
    $('.vl-fs').addEventListener('click', () => { const el = $('.vl-player'); if (document.fullscreenElement) document.exitFullscreen(); else { const p = el.requestFullscreen ? el.requestFullscreen() : el.webkitRequestFullscreen ? el.webkitRequestFullscreen() : null; if (p && p.then) p.then(() => { try { screen.orientation.lock('landscape').catch(() => { }); } catch (e) { } }, () => { }); } });
    const onKey = e => { const tg = e.target || {}; if (!root.isConnected || e.ctrlKey || e.metaKey || e.altKey) return; if (opt && opt.local && !root.contains(tg)) return; if (tg !== stage && (/^(input|textarea|select|button|a|summary)$/i.test(tg.tagName || '') || tg.isContentEditable)) return; if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle(); } else if (e.key === 'ArrowRight') seek(T + 10); else if (e.key === 'ArrowLeft') seek(T - 10); };
    document.addEventListener('keydown', onKey);
    const onVis = () => { if (document.hidden && playing) set(false); }; document.addEventListener('visibilitychange', onVis);
    let ro = null; if (window.ResizeObserver) { ro = new ResizeObserver(() => { needFit = true; if (!playing) draw(); }); ro.observe(c); }
    const refit = () => { needFit = true; if (!playing) draw(); }; if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', refit);   // a maths font can arrive after the board was measured
    const onFs = () => setTimeout(() => { fit(); draw(); }, 60); document.addEventListener('fullscreenchange', onFs);
    if (T > 5) big.setAttribute('aria-label', 'Carry on from ' + mmss(T));
    draw();
    return { seek, at: () => T, v, stop: () => { dead = true; if (playing) hush(); if (au) { au.pause(); au.removeAttribute('src'); try { au.load(); } catch (e) { } au = null; } store.set(KEY, T); cancelAnimationFrame(raf); document.removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', onVis); document.removeEventListener('fullscreenchange', onFs); if (document.fonts && document.fonts.removeEventListener) document.fonts.removeEventListener('loadingdone', refit); if (ro) ro.disconnect(); if (stopActive === stopMe) stopActive = null; } };
  }
  const KITAPI = { C, col, line, arrow, head, dot, label, poly, lens, ring, ease, cl, lerp, W, H, TAU, KIT, draw: (g, it, k, tt) => { const f = KIT[it.t]; if (f) f(g, it, k, tt || 0); } };

  /* ---------- pages ---------- */
  let current = null;
  const crumbs = list => window.GC ? GC.crumbs(list) : '';
  // a lecture, or a whole topic standing in for one
  const lec = id => { if (!window.GC) return null; if (GC.BY[id]) return GC.BY[id]; const T = GC.TOPIC && GC.TOPIC[id]; return T ? { id, stage: T.stage, topic: T, title: T.title, code: 'Topic ' + T.n, whole: 1 } : null; };
  const within = T => Object.keys(READY).filter(id => id === T.hash || T.lectures.some(l => l.id === id));   // the lessons that teach this topic
  const order = ids => { const I = GC.IDX.stages, k = new Map(ids.map(id => { const L = lec(id); return [id, I.indexOf(L.stage) * 1e6 + L.stage.topics.indexOf(L.topic) * 1e3 + (L.whole ? 0 : L.topic.lectures.indexOf(L) + 1)]; })); return ids.slice().sort((a, b) => k.get(a) - k.get(b)); };
  function hub(view) {
    document.title = 'Video lessons · Fresh Beyond';
    const ids = order(Object.keys(READY).filter(lec)), seen = store.get('bx.vl.seen', {});
    const by = []; ids.forEach(id => { const L = lec(id), S = L.stage; let b = by.find(x => x[0] === S); if (!b) by.push(b = [S, []]); b[1].push(L); });
    const card = (L, T) => `<a class="film-card vl-card panel" href="#video/${L.id}"><span class="vl-play" aria-hidden="true">▶</span><span><small>${L.whole ? 'Topic ' + esc(T.n) : esc(L.code)} · ${READY[L.id]} min${seen[L.id] ? ' · watched ' + Math.round(seen[L.id] * 100) + '%' : ''}</small><b>${esc(L.title)}</b></span></a>`;
    const last = (lec(store.get('bx.vl.last', '')) || {}).stage, open = by.length < 4 ? null : last || (by[0] || [])[0];
    view.innerHTML = `<div class="page vl-hub">${crumbs([['', 'Video lessons']])}<header class="page-head"><p class="kicker">Watch · learn · try it yourself</p><h1>Video lessons</h1><p>${ids.length ? `${ids.length} long lessons, each over ten minutes, that teach a topic at the board: pictures drawn and moving as they are explained, examples you try before they are solved, questions to pause on, and a last big question with its marks.` : 'The video lessons are being made. They will appear here as soon as they are ready.'}</p></header>
      ${by.map(([S, Ls]) => `<details class="film-sec vl-course"${!open || open === S ? ' open' : ''}><summary><h2>${esc(S.label)}</h2><small>${Ls.length} lesson${Ls.length > 1 ? 's' : ''}</small></summary><div class="film-list">${Ls.map(L => card(L, L.topic)).join('')}</div></details>`).join('')}</div>`;
  }
  async function lesson(view, id) {
    const L = lec(id), S = L.stage, T = L.topic; store.set('bx.vl.last', id); document.title = `${L.title} · Video lesson · Fresh Beyond`;
    const cr = crumbs([['#videos', 'Video lessons'], ['#' + S.hash, S.short || S.label], ['', L.code]]);
    view.innerHTML = `<div class="page vl-page">${cr}<p class="cr-wait">Loading the video…</p></div>`;
    let v; try { v = await withAudio(id, await load(id)); } catch (e) { const w = view.querySelector('.cr-wait'); if (w) w.textContent = 'This video is not ready yet.'; return; }
    const page = view.querySelector('.vl-page'); if (!page || decodeURIComponent(location.hash.slice(1)) !== 'video/' + id) return;
    const ids = order(Object.keys(READY).filter(lec)), k = ids.indexOf(id), nxt = ids[k + 1], prv = ids[k - 1];
    const nQ = v.scenes.filter(s => s.k === 'q' && !s.phase).length, nE = v.scenes.filter(s => s.tryit).length, nX = v.scenes.filter(s => s.k === 'xq' && !s.phase).length;
    page.innerHTML = `${cr}<header class="page-head vl-head"><p class="kicker">${esc(S.short || S.label)} · Topic ${esc(T.n)} · video lesson</p><h1>${esc(v.title || L.title)}</h1>${v.intro ? `<p>${esc(v.intro)}</p>` : ''}<p class="vl-meta">${mmss(v.dur)} · ${v.chapters.length} chapters · ${v.ink ? `${v.scenes.filter(s => s.ask).length} questions to try` : `${nE} worked examples · ${nQ} questions`}${nX ? ` · ${nX} ${v.challenge ? 'challenge' : 'exam-style question'}${nX > 1 ? 's' : ''}` : ''}${v.audio ? '' : ' · read by your device’s voice'}</p></header>
      <div class="vl-wrap"><div class="vl-main"></div><aside class="vl-side panel"><h4>Chapters</h4><ol>${v.chapters.map((c, i) => `<li><button type="button" data-ch="${i}"><span>${esc(c.t)}</span><small>${mmss(c.t0)}</small></button></li>`).join('')}</ol></aside></div>
      <nav class="lect-nav" aria-label="More"><a href="#${L.id}"><small>Then read</small><b>${L.whole ? `The ${T.lectures.length} lecture${T.lectures.length > 1 ? 's' : ''} of this topic` : 'The full lecture notes and questions'}</b></a>${nxt ? `<a href="#video/${nxt}"><small>Next video</small><b>${esc(lec(nxt).code)} · ${esc(lec(nxt).title)}</b></a>` : prv ? `<a href="#video/${prv}"><small>Previous video</small><b>${esc(lec(prv).code)} · ${esc(lec(prv).title)}</b></a>` : `<a href="#videos"><small>More</small><b>All video lessons</b></a>`}</nav>`;
    if (current) current.stop();
    const box = page.querySelector('.vl-main'); current = player(box, v, id);
    const btns = [...page.querySelectorAll('.vl-side [data-ch]')];
    btns.forEach(b => b.addEventListener('click', () => { current.seek(v.chapters[+b.dataset.ch].t0); box.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
    box.addEventListener('vl-chapter', e => { btns.forEach((b, i) => b.classList.toggle('is-on', i === e.detail)); const seen = store.get('bx.vl.seen', {}); seen[id] = Math.max(seen[id] || 0, (e.detail + 1) / v.chapters.length); store.set('bx.vl.seen', seen); });
  }
  function page(view, h) {
    if (current) { current.stop(); current = null; }
    const id = h.split('/')[1];
    if (h.startsWith('video/') && READY[id] && lec(id)) return lesson(view, id);
    if (h.startsWith('video/')) { location.replace('#videos'); return; }
    hub(view);
  }
  const stop = () => { if (current) { current.stop(); current = null; } };
  // a lecture page plays its video where its film used to be (keys work only inside the player there)
  function embed(host, id) {
    let dead = false, me = null;
    host.innerHTML = '<p class="cr-wait">Loading the video lesson…</p>';
    load(id).then(raw => withAudio(id, raw)).then(v => {
      if (dead || !host.isConnected) return;
      host.innerHTML = `<div class="vl-main"></div><p class="vl-embed-more"><a href="#video/${id}">Open the video lesson with its chapters ›</a></p>`;
      if (current) current.stop(); me = current = player(host.firstChild, v, id, { local: 1 });
    }).catch(() => { if (!dead) host.innerHTML = banner(id); });
    return () => { dead = true; if (me) { me.stop(); if (current === me) current = null; } };
  }
  const topicBanner = T => within(T).filter(id => id === T.hash).map(id => `<a class="panel vl-banner" href="#video/${id}"><span class="vl-play" aria-hidden="true">▶</span><span><b>The whole topic in one video lesson</b><small>${READY[id]} minutes at the board, with examples to try and questions</small></span></a>`).join('');
  const banner = id => READY[id] ? `<a class="panel vl-banner" href="#video/${id}"><span class="vl-play" aria-hidden="true">▶</span><span><b>Watch the video lesson</b><small>${READY[id]} minutes, narrated, with worked examples, questions and an exam-style question</small></span></a>` : '';
  // two kits have a "graph": this one draws curves on axes (it has xr), the other dots joined by lines (js/ps-kit.js)
  const curves = KIT.graph;
  if (window.LA) { Object.assign(KIT, LA.ITEMS); const dots = LA.ITEMS.graph; KIT.graph = (g, it, k, t) => (it.xr || !dots ? curves : dots)(g, it, k, t); }   // planes, space, matrices, networks (js/la-kit.js)
  if (window.VLKit) { XK = window.VLKit({ C, col, line, arrow, poly, ease, cl, lerp, num, txt: () => TXT }); Object.assign(KIT, XK.ITEMS); }   // pictures for any subject (js/vl-kit.js)
  const itemTime = (s, it) => { if (it.t === 'graph' && it.xr) return; if (XK && XK.ITEMS[it.t]) XK.timing(it, k => Core.uAt(s, k) * s.d); else if (window.LA && LA.ITEMS[it.t]) LA.timing(it, k => Core.uAt(s, k) * s.d); };   // moves inside an item
  window.BVL = { time: itemTime, audio: (id, v, json, mp3) => withRec(v, json, mp3), cur: () => current, add, load, page, stop, banner, topicBanner, within, embed, has: id => !!READY[id], READY, KIT, _prepare: Core.prepare, _overlay: overlay, _paint: paintItems, _player: player };
})();
