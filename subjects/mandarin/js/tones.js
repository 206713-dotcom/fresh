/* Xinyu: the home screen's live model. The pitch of the four tones and the neutral tone, drawn on the five-level scale
   (Chao tone letters: 55, 35, 214, 51) as a brush stroke, beside the character. "Hear the pitch" hums the same shape with
   Web Audio, on the device. It draws only while a stroke is being written, then rests: nothing runs while it is still. */
(function () {
  'use strict';
  const NAMES = { 1: 'First tone: high and level (55)', 2: 'Second tone: rising (35)', 3: 'Third tone: dips, then rises (214)', 4: 'Fourth tone: falls sharply (51)', 0: 'Neutral tone: short and light' };
  // contour points: [time 0..1, level 1..5]
  const SHAPE = { 1: [[0, 5], [1, 5]], 2: [[0, 3], [1, 5]], 3: [[0, 2], [.42, 1.05], [1, 4]], 4: [[0, 5], [1, 1]], 0: [[.12, 3], [.38, 2.7]] };
  const SETS = [
    { 1: ['妈', 'mā', 'mother'], 2: ['麻', 'má', 'numb; hemp'], 3: ['马', 'mǎ', 'horse'], 4: ['骂', 'mà', 'to scold'], 0: ['吗', 'ma', 'question particle'] },
    { 1: ['八', 'bā', 'eight'], 2: ['拔', 'bá', 'to pull out'], 3: ['把', 'bǎ', 'to hold; a measure word'], 4: ['爸', 'bà', 'dad'], 0: ['吧', 'ba', 'suggestion particle'] },
    { 1: ['诗', 'shī', 'poem'], 2: ['十', 'shí', 'ten'], 3: ['史', 'shǐ', 'history'], 4: ['是', 'shì', 'to be'], 0: ['识', 'shi', 'as in 知识 zhīshi, knowledge'] },
  ];
  const ORDER = [1, 2, 3, 4, 0];
  const INK = '#2b1510', RED = '#b4281e';
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function View(cv, opt) {
    this.cv = cv; this.g = cv.getContext('2d'); this.opt = opt || {}; this.set_ = 0; this.tone = 1; this.p = 1; this.t0 = 0; this.run = false; this.raf = 0; this.reduce = still; this.ctx = null;
    this.onResize = () => this.draw(); window.addEventListener('resize', this.onResize);
    // pinyin is set in Source Serif 4, which has every tone mark; draw again once it has loaded
    if (document.fonts) document.fonts.load('400 90px "XY Brush"', '妈麻马骂').then(() => this.draw(), () => {});
    if (document.fonts) document.fonts.load('400 20px "Source Serif 4"', 'āǎ').then(() => this.draw(), () => {});
  }
  View.prototype.cur = function () { const s = SETS[this.set_][this.tone]; return { tone: this.tone, zh: s[0], py: s[1], en: s[2], name: NAMES[this.tone] }; };
  View.prototype.set = function (tone, instant) { this.tone = tone; this.p = instant || this.reduce ? 1 : 0; this.t0 = 0; if (this.opt.onChange) this.opt.onChange(this.cur()); this.kick(); };
  View.prototype.next = function () { const i = ORDER.indexOf(this.tone); if (i === ORDER.length - 1) this.set_ = (this.set_ + 1) % SETS.length; this.set(ORDER[(i + 1) % ORDER.length]); };
  View.prototype.syllable = function () { this.set_ = (this.set_ + 1) % SETS.length; this.set(this.tone); };
  View.prototype.start = function () { this.run = true; this.draw(); this.kick(); };
  View.prototype.stop = function () { this.run = false; cancelAnimationFrame(this.raf); this.raf = 0; };
  View.prototype.kick = function () {
    if (!this.run || this.raf) { if (this.run) this.draw(); return; }
    const step = now => { this.raf = 0; if (!this.run) return; if (!this.t0) this.t0 = now; this.p = Math.min(1, this.p + (now - (this.last || now)) / 900); this.last = now; this.draw(); if (this.p < 1) this.raf = requestAnimationFrame(step); else this.last = 0; };
    this.last = 0; this.raf = requestAnimationFrame(step);
  };
  // hum the contour: a soft voice-like tone (triangle through a low-pass filter) whose pitch follows the shape
  View.prototype.hum = function () {
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; const c = this.ctx = this.ctx || new AC(); if (c.resume) c.resume();
      const sh = SHAPE[this.tone], dur = this.tone === 0 ? .22 : .62, t = c.currentTime + .03, f = lv => 150 * Math.pow(2, (lv - 1) / 4 * .85);
      const o = c.createOscillator(), lp = c.createBiquadFilter(), g = c.createGain(); o.type = 'triangle'; lp.type = 'lowpass'; lp.frequency.value = 1400;
      const t0 = this.tone === 0 ? sh[0][0] : 0, t1 = this.tone === 0 ? sh[sh.length - 1][0] : 1;
      sh.forEach((pt, k) => { const at = t + (pt[0] - t0) / (t1 - t0) * dur; if (k === 0) o.frequency.setValueAtTime(f(pt[1]), at); else o.frequency.linearRampToValueAtTime(f(pt[1]), at); });
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(.2, t + .04); g.gain.setValueAtTime(.2, t + dur - .08); g.gain.linearRampToValueAtTime(0.0001, t + dur);
      o.connect(lp); lp.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + .05);
      this.p = 0; this.kick();
    } catch (e) { }
  };
  View.prototype.box = function (W, H) {
    const h = Math.min(H * .86, W * .68); return { x: W * .03, y: Math.max(0, (H - h * 1.06) / 2), w: W * .93, h };   // the paper of the hand scroll it is drawn on
  };
  View.prototype.draw = function () {
    const cv = this.cv, g = this.g, d = Math.min(window.devicePixelRatio || 1, 1.5), W = cv.clientWidth, H = cv.clientHeight;
    if (!W || !H) return;
    if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H);
    const z = Math.max(1, W / 560), B = this.box(W, H), s = SETS[this.set_][this.tone];
    // the character, large, and its pinyin
    const cw = Math.min(B.h * .78, B.w * .36), cx = B.x + cw * .5, cy = B.y + B.h * .44;
    g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `400 ${cw * .92}px "XY Brush", "Kaiti SC", "KaiTi", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "STSong", "SimSun", "PingFang SC", serif`; g.globalAlpha = .9; g.fillText(s[0], cx, cy);
    g.globalAlpha = 1; g.font = `400 ${Math.max(18, cw * .22)}px "Source Serif 4", Georgia, serif`; g.fillStyle = RED; g.fillText(s[1], cx, cy + cw * .66);
    // the scale: five levels
    const gx = B.x + cw * 1.18, gw = B.x + B.w - gx, gy = B.y + B.h * .06, gh = B.h * .76, Y = lv => gy + gh * (5 - lv) / 4, X = t => gx + 24 + t * (gw - 30);
    g.font = `500 ${13 * z}px Jost, system-ui, sans-serif`; g.textAlign = 'right';
    for (let lv = 1; lv <= 5; lv++) { g.strokeStyle = 'rgba(43,21,16,.16)'; g.lineWidth = 1; g.beginPath(); g.moveTo(gx + 20, Y(lv)); g.lineTo(gx + gw, Y(lv)); g.stroke(); g.fillStyle = 'rgba(43,21,16,.75)'; g.fillText(String(lv), gx + 12, Y(lv)); }
    // the other tones, faint
    const path = (sh, upto) => { const pts = []; const n = 48; for (let i = 0; i <= n; i++) { const u = i / n; if (u > upto) break; pts.push(at(sh, u)); } return pts; };
    ORDER.forEach(k => { if (k === this.tone) return; const pts = path(SHAPE[k], 1); g.strokeStyle = 'rgba(43,21,16,.13)'; g.lineWidth = 4; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))); g.stroke(); });
    // this tone, written as a brush stroke: pressed at the start, lighter in the middle, lifted at the end
    const pts = path(SHAPE[this.tone], ease(this.p)), wMax = Math.max(9, B.h * .062);
    g.fillStyle = RED;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], u = i / 48, w = wMax * (1.15 - .35 * Math.sin(u * Math.PI) - (u > .85 ? (u - .85) * 3 : 0));
      const ax = X(a[0]), ay = Y(a[1]), bx = X(b[0]), by = Y(b[1]), steps = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / 2));
      for (let k = 0; k <= steps; k++) { const f = k / steps; g.beginPath(); g.arc(ax + (bx - ax) * f, ay + (by - ay) * f, w / 2, 0, 6.283); g.fill(); }
    }
    if (pts.length === 1) { const p = pts[0]; g.beginPath(); g.arc(X(p[0]), Y(p[1]), wMax / 2, 0, 6.283); g.fill(); }
    // the contour's number, under the scale
    g.textAlign = 'left'; g.fillStyle = 'rgba(43,21,16,.8)'; g.font = `400 ${15 * z}px "Source Serif 4", Georgia, serif`;
    g.fillText(this.tone ? `${['', '55', '35', '214', '51'][this.tone]}  ·  tone mark: ${['', 'ā', 'á', 'ǎ', 'à'][this.tone]}` : 'no tone mark: a', gx + 24, gy + gh + 24 * z);
  };
  const ease = x => 1 - Math.pow(1 - x, 2);
  function at(sh, u) {
    if (sh.length === 2 && sh[0][0] !== 0) { const [a, b] = sh; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; }   // the neutral tone: a short stroke
    for (let i = 1; i < sh.length; i++) if (u <= sh[i][0] || i === sh.length - 1) { const a = sh[i - 1], b = sh[i], f = Math.max(0, Math.min(1, (u - a[0]) / (b[0] - a[0]))), sm = f * f * (3 - 2 * f); return [u, a[1] + (b[1] - a[1]) * (sh.length > 2 ? sm : f)]; }
    return sh[sh.length - 1];
  }
  window.Tones = { View, SETS, NAMES, SHAPE };
})();
