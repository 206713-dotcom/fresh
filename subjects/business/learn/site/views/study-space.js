/* EcBiz Business — native learn-site "Study space" tool module.
 * Port of the Study Space block of subjects/business/js/views/misc.js (read only).
 * Plain ES5, no build step, no embedded browsing context and no dynamic code.
 * Renders straight into the host supplied by the learn-site router; all moves
 * between site views use location.hash. Persistent data uses the very same
 * ecbiz_* keys and formats as the old workspace, via window.LearnData.
 */
(function () {
  'use strict';
  window.LearnTools = window.LearnTools || {};

  var LT = window.LearnTools;
  var STYLE_ID = 'ecbiz-study-space-style';

  /* ------------------------------ tiny helpers ------------------------------ */

  function e(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function has(obj, key) {
    return !!obj && Object.prototype.hasOwnProperty.call(obj, key);
  }
  function isArray(value) {
    return Object.prototype.toString.call(value) === '[object Array]';
  }
  function num(value) {
    var n = Number(value);
    return isFinite(n) ? n : 0;
  }
  function clampInt(value, lo, hi, fallback) {
    var n = parseInt(value, 10);
    if (!isFinite(n)) return fallback;
    return Math.max(lo, Math.min(hi, n));
  }
  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }
  function fmtTime(seconds) {
    var s = Math.max(0, Math.floor(num(seconds)));
    return pad2(Math.floor(s / 60)) + ':' + pad2(s % 60);
  }
  function storeGet(key, fallback) {
    return window.LearnData && window.LearnData.store
      ? window.LearnData.store.get(key, fallback) : fallback;
  }
  function storeSet(key, value) {
    if (window.LearnData && window.LearnData.store) window.LearnData.store.set(key, value);
  }
  function rawSet(key, value) {
    if (window.LearnData && window.LearnData.raw) window.LearnData.raw.set(key, value);
  }
  function readStoreArray(key) {
    var v = storeGet(key, []);
    return isArray(v) ? v : [];
  }
  function go(hash) {
    try { if (location.hash !== hash) location.hash = hash; } catch (err) { /* router unavailable */ }
  }

  /* The shared GIS Points wallet, behind small adapters so the timer still
   * works when the wallet script is unavailable. */
  function wallet() { return window.FreshPoints || null; }
  function points() {
    var fp = wallet();
    if (fp && typeof fp.balance === 'function') {
      try { return fp.balance(); } catch (err) { return 0; }
    }
    return Math.max(0, num(storeGet('study_coins', 0)));
  }
  function earn(amount, label, claim) {
    var fp = wallet();
    if (!fp || typeof fp.earn !== 'function') return Promise.resolve(false);
    try {
      var p = fp.earn('Business', amount, label, claim);
      return p && typeof p.catch === 'function'
        ? p.catch(function () { return false; }) : Promise.resolve(p);
    } catch (err) { return Promise.resolve(false); }
  }
  /* Atomic debit + state writes, matching the old spendPoints() contract. */
  function spend(amount, label, purchase) {
    var fp = wallet();
    if (!fp || typeof fp.transaction !== 'function') return Promise.resolve(false);
    try {
      return fp.transaction('Business', function (w) {
        var records = purchase ? purchase() : {};
        if (!records || (amount && !w.adjust(-amount, label))) return false;
        Object.keys(records).forEach(function (name) { w.write('ecbiz_' + name, records[name]); });
        return true;
      }).catch(function () { return false; });
    } catch (err) { return Promise.resolve(false); }
  }

  /* ------------------------------- appearance ------------------------------- */

  /* Same three rooms and prices as the old view. The Tailwind tokens are
   * replaced by CSS custom properties so the realm is self-contained here. */
  var SS_THEMES = {
    default: {
      id: 'default', name: 'Midnight Lo-Fi',
      subtitle: 'Cozy nocturnal vibes with purple ambient glow', price: 0,
      bg: 'linear-gradient(150deg,#020617 0%,#0f172a 52%,#1e1b4b 100%)',
      glow: 'rgba(99,102,241,.28)',
      card: 'rgba(15,23,42,.72)', line: 'rgba(129,140,248,.28)',
      accent: '#818cf8', accent2: '#c4b5fd',
      button: 'linear-gradient(135deg,#4f46e5,#7c3aed)', text: '#e0e7ff'
    },
    greenhouse: {
      id: 'greenhouse', name: 'Emerald Greenhouse',
      subtitle: 'A soothing botanical sanctum surrounded by lush foliage', price: 50,
      bg: 'linear-gradient(150deg,#1c1917 0%,#064e3b 52%,#042f2e 100%)',
      glow: 'rgba(16,185,129,.26)',
      card: 'rgba(6,78,59,.55)', line: 'rgba(52,211,153,.3)',
      accent: '#34d399', accent2: '#5eead4',
      button: 'linear-gradient(135deg,#059669,#0d9488)', text: '#d1fae5'
    },
    cyberpunk: {
      id: 'cyberpunk', name: 'Cyberpunk Neon',
      subtitle: 'Futuristic night-city arcade with pulsating neon glow', price: 100,
      bg: 'linear-gradient(150deg,#09090b 0%,#3b0764 52%,#0a0a0a 100%)',
      glow: 'rgba(236,72,153,.3)',
      card: 'rgba(24,24,27,.76)', line: 'rgba(244,114,182,.34)',
      accent: '#f472b6', accent2: '#22d3ee',
      button: 'linear-gradient(135deg,#db2777,#7c3aed)', text: '#fce7f3'
    }
  };
  /* Ambient mixer tracks. Sounds are generated in the page with Web Audio so
   * the tool has no network/media dependency and works under the site CSP. */
  var SS_SOUNDS = [
    { id: 'rain', name: 'Gentle Rain', icon: 'rain', type: 'rain' },
    { id: 'lofi', name: 'Lo-Fi Chill', icon: 'music', type: 'lofi' },
    { id: 'fire', name: 'Cozy Hearth', icon: 'flame', type: 'noise' },
    { id: 'nature', name: 'Forest Birds', icon: 'trees', type: 'nature' }
  ];
  function ssTheme(id) { return has(SS_THEMES, id) ? SS_THEMES[id] : SS_THEMES.default; }
  function ssTrack(id) {
    for (var i = 0; i < SS_SOUNDS.length; i++) if (SS_SOUNDS[i].id === id) return SS_SOUNDS[i];
    return null;
  }
  function themeVars(t) {
    return '--ss-bg:' + t.bg + ';--ss-glow:' + t.glow + ';--ss-card:' + t.card +
      ';--ss-line:' + t.line + ';--ss-accent:' + t.accent + ';--ss-accent2:' + t.accent2 +
      ';--ss-btn:' + t.button + ';--ss-text:' + t.text;
  }

  /* ------------------------------- inline icons ----------------------------- */

  var ICON_PATHS = {
    play: '<polygon points="6 3 20 12 6 21 6 3"></polygon>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect>',
    reset: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path>',
    volume: '<path d="M11 5 6 9H2v6h4l5 4V5z"></path><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>',
    mute: '<path d="M11 5 6 9H2v6h4l5 4V5z"></path><line x1="22" y1="9" x2="16" y2="15"></line><line x1="16" y1="9" x2="22" y2="15"></line>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z"></path>',
    bag: '<path d="M6 2h12l2 7H4l2-7z"></path><path d="M4 9v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9"></path>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>',
    coins: '<circle cx="8" cy="8" r="6"></circle><path d="M18.09 10.37A6 6 0 1 1 10.34 18"></path><path d="M7 6h1v4"></path>',
    check: '<path d="M20 6 9 17l-5-5"></path>',
    sliders: '<path d="M4 21v-7"></path><path d="M4 10V3"></path><path d="M12 21v-9"></path><path d="M12 8V3"></path><path d="M20 21v-5"></path><path d="M20 12V3"></path><line x1="1" x2="7" y1="14" y2="14"></line><line x1="9" x2="15" y1="8" y2="8"></line><line x1="17" x2="23" y1="16" y2="16"></line>',
    music: '<path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle>',
    rain: '<path d="M4 14.9A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.24"></path><path d="M16 14v6"></path><path d="M8 14v6"></path><path d="M12 16v6"></path>',
    trees: '<path d="M12 22v-6"></path><path d="m8 14 4-8 4 8"></path><path d="m6 18 6-8 6 8"></path>',
    checkCircle: '<circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>',
    external: '<path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>',
    laptop: '<rect x="2" y="3" width="20" height="14" rx="2"></rect><path d="M2 21h20"></path>',
    minimize: '<polyline points="4 14 10 14 10 20"></polyline><polyline points="20 10 14 10 14 4"></polyline><line x1="14" x2="21" y1="10" y2="3"></line><line x1="3" x2="10" y1="21" y2="14"></line>',
    maximize: '<polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" x2="14" y1="3" y2="10"></line><line x1="3" x2="10" y1="21" y2="14"></line>',
    grip: '<circle cx="9" cy="5" r="1" fill="currentColor"></circle><circle cx="9" cy="12" r="1" fill="currentColor"></circle><circle cx="9" cy="19" r="1" fill="currentColor"></circle><circle cx="15" cy="5" r="1" fill="currentColor"></circle><circle cx="15" cy="12" r="1" fill="currentColor"></circle><circle cx="15" cy="19" r="1" fill="currentColor"></circle>',
    x: '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>',
    ghost: '<path d="M9 10h.01"></path><path d="M15 10h.01"></path><path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"></path>',
    trophy: '<path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"></path><path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"></path><path d="M18 9h1.5a1 1 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"></path><path d="M6 9H4.5a1 1 0 0 1 0-5H6"></path>',
    clock: '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',
    palette: '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"></path><circle cx="13.5" cy="6.5" r=".5"></circle><circle cx="17.5" cy="10.5" r=".5"></circle><circle cx="6.5" cy="12.5" r=".5"></circle><circle cx="8.5" cy="7.5" r=".5"></circle>'
  };
  function ic(name, size, cls) {
    var body = ICON_PATHS[name];
    if (!body) return '';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + (size || 16) + '" height="' + (size || 16) +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" class="ss-ico' + (cls ? ' ' + cls : '') +
      '" aria-hidden="true">' + body + '</svg>';
  }

  /* --------------------------- ambient audio engine ------------------------- */

  /* One looping Web Audio graph per track. Pink-ish noise with a different
   * filter/envelope per texture, plus a soft chord for lo-fi and chirps for
   * the forest. Falls back silently if the browser blocks audio. */
  var ssAudio = {
    ctx: null, nodes: {}, active: {}, master: 0.65,
    context: function () {
      try {
        if (!this.ctx) {
          var Ctx = window.AudioContext || window.webkitAudioContext;
          if (!Ctx) return null;
          this.ctx = new Ctx();
        }
        if (this.ctx.state === 'suspended' && this.ctx.resume) this.ctx.resume();
        return this.ctx;
      } catch (err) { return null; }
    },
    synth: function (track, volume) {
      if (!track || this.nodes[track.id]) return;
      var ctx = this.context();
      if (!ctx) return;
      try {
        var len = Math.floor(ctx.sampleRate * 2);
        var buffer = ctx.createBuffer(1, len, ctx.sampleRate);
        var data = buffer.getChannelData(0);
        var b0 = 0, b1 = 0, b2 = 0, i, white;
        for (i = 0; i < len; i++) {
          white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          data[i] = (b0 + b1 + b2) * 0.12;
        }
        if (track.type === 'noise') {
          /* Hearth: scattered little crackles on top of the noise. */
          for (i = 0; i < 90; i++) {
            var at = Math.floor(Math.random() * (len - 900));
            var amp = 0.25 + Math.random() * 0.6;
            for (var c = 0; c < 700; c++) {
              data[at + c] += amp * (1 - c / 700) * (Math.random() * 2 - 1);
            }
          }
        } else if (track.type === 'nature') {
          /* Forest: short, decaying bird chirps. */
          for (i = 0; i < 24; i++) {
            var pos = Math.floor(Math.random() * (len - 2200));
            var freq = 1400 + Math.random() * 1800;
            for (var s = 0; s < 2000; s++) {
              data[pos + s] += 0.16 * Math.exp(-s / 420) *
                Math.sin(2 * Math.PI * freq * s / ctx.sampleRate);
            }
          }
        }
        var noise = ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;
        var filter = ctx.createBiquadFilter();
        filter.type = track.type === 'rain' ? 'lowpass' : 'bandpass';
        filter.frequency.value = track.type === 'rain' ? 900 :
          (track.type === 'lofi' ? 620 : (track.type === 'nature' ? 1800 : 1100));
        filter.Q.value = track.type === 'noise' ? 0.6 : 0.9;
        var gain = ctx.createGain();
        gain.gain.value = num(volume) * 0.4;
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start();
        var extras = [];
        if (track.type === 'lofi') {
          /* A quiet, warm chord underneath the café hum. */
          [110, 164.81, 220].forEach(function (hz, k) {
            var osc = ctx.createOscillator();
            var og = ctx.createGain();
            osc.type = k === 2 ? 'triangle' : 'sine';
            osc.frequency.value = hz;
            og.gain.value = 0.018 - k * 0.004;
            osc.connect(og);
            og.connect(gain);
            osc.start();
            extras.push(osc);
          });
        }
        this.nodes[track.id] = { source: noise, gain: gain, extras: extras };
      } catch (err) { /* audio unavailable: stay silent */ }
    },
    start: function (track, volume) {
      if (!track) return;
      this.active[track.id] = true;
      this.synth(track, volume);
    },
    stop: function (id) {
      var node = this.nodes[id];
      if (node) {
        try { node.source.stop(); } catch (err) { /* already stopped */ }
        (node.extras || []).forEach(function (osc) {
          try { osc.stop(); } catch (err) { /* already stopped */ }
        });
        this.nodes[id] = null;
      }
      this.active[id] = false;
    },
    stopAll: function () {
      var key;
      for (key in this.active) if (has(this.active, key)) this.stop(key);
    },
    setVolume: function (v) {
      this.master = num(v);
      var key;
      for (key in this.nodes) {
        if (has(this.nodes, key) && this.nodes[key] && this.nodes[key].gain) {
          try { this.nodes[key].gain.gain.value = this.master * 0.4; } catch (err) { /* ignore */ }
        }
      }
    },
    anyActive: function () {
      var key;
      for (key in this.active) if (has(this.active, key) && this.active[key]) return true;
      return false;
    }
  };

  /* --------------------------- module-only styles --------------------------- */

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.ss-root{position:relative;isolation:isolate;box-sizing:border-box;width:100%;min-height:340px;padding:18px;border-radius:20px;background:var(--ss-bg);color:var(--ss-text);font-family:var(--display);overflow:hidden;box-shadow:0 18px 50px rgba(2,6,23,.35)}',
      '.ss-root *{box-sizing:border-box}.ss-root button,.ss-root input{font:inherit}.ss-root button{cursor:pointer}',
      '.ss-root .ss-glow{position:absolute;left:50%;top:40%;width:520px;height:360px;transform:translate(-50%,-50%);border-radius:50%;filter:blur(90px);opacity:.42;background:var(--ss-glow);pointer-events:none;z-index:-1}',
      '.ss-head{position:relative;z-index:2;max-width:980px;margin:0 auto 12px;padding:6px 2px 0}',
      '.ss-head-inner{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;padding:12px 14px;border-radius:16px;background:var(--ss-card);border:1px solid var(--ss-line);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}',
      '.ss-brand{display:flex;gap:10px;align-items:center;min-width:0}',
      '.ss-brand-icon{width:40px;height:40px;flex:none;border-radius:12px;display:grid;place-items:center;background:var(--ss-btn);box-shadow:0 8px 18px var(--ss-glow)}',
      '.ss-brand-name{font-weight:600;font-size:18px;letter-spacing:-.01em}',
      '.ss-brand-name em{font-style:normal;font:600 9.5px var(--mono);letter-spacing:.1em;text-transform:uppercase;padding:3px 7px;border-radius:999px;background:rgba(255,255,255,.12);margin-left:8px;vertical-align:middle;color:var(--ss-accent2)}',
      '.ss-brand-sub{display:block;font:400 12px/1.3 var(--body);opacity:.65;margin-top:2px}',
      '.ss-head-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
      '.ss-badge{display:inline-flex;gap:6px;align-items:center;padding:6px 10px;border-radius:12px;border:1px solid var(--ss-line);font-size:13px;font-weight:600}',
      '.ss-badge small{font-size:10px;opacity:.6;font-weight:500}',
      '.ss-coins{color:#fcd34d;border-color:rgba(245,158,11,.3);background:rgba(245,158,11,.12)}',
      '.ss-streak{color:#fdba74;border-color:rgba(249,115,22,.3);background:rgba(249,115,22,.12)}',
      '.ss-btn,.ss-icon-btn,.ss-shrink{display:inline-flex;gap:6px;align-items:center;justify-content:center;padding:8px 12px;border-radius:12px;border:1px solid var(--ss-line);background:rgba(255,255,255,.08);color:inherit;font-size:12.5px;font-weight:600;transition:background .15s,transform .1s}',
      '.ss-btn:hover,.ss-icon-btn:hover{background:rgba(255,255,255,.17)}',
      '.ss-icon-btn{padding:0;width:36px;height:36px;flex:none}',
      '.ss-shrink{background:var(--ss-btn);color:#fff;border-color:transparent;box-shadow:0 8px 22px var(--ss-glow)}',
      '.ss-shrink:hover{transform:translateY(-1px)}',
      '.ss-main{position:relative;z-index:2;max-width:980px;margin:0 auto;padding:4px 2px}',
      '.ss-pod{width:100%;max-width:640px;margin:0 auto;display:flex;flex-direction:column;align-items:center}',
      '.ss-mode-tabs{display:flex;gap:4px;padding:5px;border-radius:999px;background:rgba(0,0,0,.28);border:1px solid var(--ss-line);margin-bottom:14px}',
      '.ss-mode-btn{padding:8px 16px;border:0;border-radius:999px;background:transparent;color:inherit;opacity:.6;font-size:13px;font-weight:600}',
      '.ss-mode-btn.is-on{opacity:1;background:var(--ss-btn);color:#fff;box-shadow:0 6px 18px var(--ss-glow)}',
      '.ss-toast{position:fixed;left:50%;top:76px;transform:translateX(-50%);z-index:2147482900;display:flex;gap:8px;align-items:center;max-width:90vw;padding:10px 14px;border-radius:12px;background:rgba(2,6,23,.94);border:1px solid rgba(255,255,255,.15);color:#fff;font-size:13px;box-shadow:0 12px 30px rgba(0,0,0,.45)}',
      '.ss-presets{width:100%;margin-bottom:14px;padding:12px 14px;border-radius:14px;background:rgba(0,0,0,.22);border:1px solid var(--ss-line)}',
      '.ss-preset-head{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;font-size:12px;opacity:.75;margin-bottom:8px}',
      '.ss-preset-chips{display:flex;flex-wrap:wrap;gap:6px}',
      '.ss-preset{padding:5px 10px;border-radius:10px;border:1px solid var(--ss-line);background:rgba(255,255,255,.06);color:inherit;font:600 12px var(--mono)}',
      '.ss-preset.is-on{background:var(--ss-btn);color:#fff;border-color:transparent}',
      '.ss-custom-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-top:10px;padding-top:10px;border-top:1px solid var(--ss-line);font-size:12px;opacity:.85}',
      '.ss-custom-row input{width:70px;padding:5px 8px;border-radius:9px;border:1px solid var(--ss-line);background:rgba(0,0,0,.3);color:inherit;text-align:center;font:600 12px var(--mono)}',
      '.ss-custom-row button{padding:5px 10px;border-radius:9px;border:1px solid var(--ss-line);background:rgba(255,255,255,.1);color:inherit;font-size:12px;font-weight:600}',
      '.ss-timer-card{position:relative;width:100%;padding:26px 18px 22px;border-radius:24px;border:1px solid var(--ss-line);background:var(--ss-card);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);display:flex;flex-direction:column;align-items:center;overflow:hidden}',
      '.ss-wave{position:absolute;inset:auto 0 0;height:60px;display:flex;gap:5px;align-items:flex-end;justify-content:center;padding:0 24px 10px;opacity:.22;pointer-events:none}',
      '.ss-wave i{width:5px;border-radius:99px;background:currentColor;animation:ssPulse 1.2s ease-in-out infinite alternate}',
      '@keyframes ssPulse{from{transform:scaleY(.3)}to{transform:scaleY(1)}}',
      '.ss-status{display:flex;gap:8px;align-items:center;font:600 11px var(--mono);letter-spacing:.1em;text-transform:uppercase;opacity:.7;text-align:center}',
      '.ss-dot{width:8px;height:8px;flex:none;border-radius:50%;background:rgba(255,255,255,.3)}',
      '.ss-dot.is-live{background:#34d399;animation:ssPing 1.4s infinite}',
      '@keyframes ssPing{50%{opacity:.3}}',
      '.ss-digits{font:800 clamp(56px,13vw,104px)/1 var(--display);letter-spacing:-.05em;margin:10px 0;font-variant-numeric:tabular-nums;background:linear-gradient(180deg,#fff,var(--ss-accent2));-webkit-background-clip:text;background-clip:text;color:transparent}',
      '.ss-quick{display:flex;gap:8px;margin-bottom:14px}',
      '.ss-quick button{padding:5px 10px;border-radius:10px;border:1px solid var(--ss-line);background:rgba(255,255,255,.07);color:inherit;font:600 12px var(--mono)}',
      '.ss-controls{display:flex;gap:10px;align-items:center}',
      '.ss-start{display:inline-flex;gap:8px;align-items:center;padding:12px 24px;border:0;border-radius:14px;background:var(--ss-btn);color:#fff;font-size:15px;font-weight:700;box-shadow:0 10px 26px var(--ss-glow)}',
      '.ss-earn-note{margin:18px 0 0;text-align:center;font:400 12px/1.4 var(--body);opacity:.6;display:flex;gap:6px;align-items:center;justify-content:center}',
      '.ss-tracks{width:100%;margin-top:14px;padding:10px 14px;border-radius:14px;background:rgba(0,0,0,.2);border:1px solid var(--ss-line);display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}',
      '.ss-tracks>span{font-size:12px;font-weight:600;opacity:.7;display:flex;gap:6px;align-items:center}',
      '.ss-track-list{display:flex;flex-wrap:wrap;gap:6px}',
      '.ss-track{padding:6px 9px;border-radius:10px;border:1px solid transparent;background:rgba(255,255,255,.06);color:inherit;font-size:11.5px;font-weight:600;display:inline-flex;gap:5px;align-items:center}',
      '.ss-track:hover{background:rgba(255,255,255,.14)}',
      '.ss-track.is-on{background:var(--ss-btn);color:#fff}',
      '.ss-shrink-link{margin-top:12px;padding:6px 12px;border:0;border-radius:999px;background:transparent;color:inherit;font-size:12px;opacity:.72;text-decoration:underline;text-underline-offset:3px}',
      '.ss-shrink-link:hover{opacity:1;color:var(--ss-accent2)}',
      '.ss-foot{max-width:980px;margin:12px auto 0;text-align:center;font:400 11px var(--body);opacity:.55}',
      '.ss-placeholder{padding:44px 16px;text-align:center;display:grid;gap:12px;justify-items:center;border:1px dashed var(--ss-line);border-radius:18px}',
      '.ss-placeholder p{max-width:520px;font:400 15px/1.5 var(--body);opacity:.8}',
      '.ss-placeholder h2{font-size:22px}',
      '.ss-modal{position:fixed;inset:0;z-index:2147482800;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(2,6,23,.72);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}',
      '.ss-dialog{width:100%;max-width:720px;max-height:88vh;overflow:auto;padding:20px;border-radius:20px;background:var(--ss-card);border:1px solid var(--ss-line);color:var(--ss-text);box-shadow:0 24px 70px rgba(0,0,0,.55)}',
      '.ss-dialog-head{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:16px}',
      '.ss-dialog-head h3{margin:0;font-size:20px;display:flex;gap:8px;align-items:center}',
      '.ss-dialog p{font:400 13px/1.5 var(--body);opacity:.75;margin:0 0 16px}',
      '.ss-shop-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px}',
      '.ss-theme-card{padding:14px;border-radius:14px;border:1px solid var(--ss-line);background:rgba(0,0,0,.25);display:grid;gap:10px;align-content:space-between}',
      '.ss-theme-card.is-on{border-color:var(--ss-accent);background:rgba(255,255,255,.09)}',
      '.ss-theme-card h4{margin:0;font-size:15px;display:flex;gap:8px;align-items:center;justify-content:space-between}',
      '.ss-theme-card p{margin:6px 0 0;font:400 12px/1.45 var(--body);opacity:.65}',
      '.ss-theme-card button{padding:8px 10px;border:0;border-radius:10px;background:var(--ss-btn);color:#fff;font-size:12px;font-weight:600}',
      '.ss-theme-card button[disabled]{background:rgba(255,255,255,.08);color:rgba(255,255,255,.35);cursor:not-allowed}',
      '.ss-mixer-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid var(--ss-line);margin-bottom:8px}',
      '.ss-mixer-row>span{font-size:13px;font-weight:600;display:flex;gap:8px;align-items:center}',
      '.ss-mixer-row button{padding:6px 12px;border:0;border-radius:10px;background:rgba(255,255,255,.12);color:inherit;font-size:12px;font-weight:600}',
      '.ss-mixer-row button.is-on{background:var(--ss-btn);color:#fff}',
      '.ss-volume{padding:14px;border-radius:12px;background:rgba(0,0,0,.3);border:1px solid var(--ss-line);margin-bottom:14px}',
      '.ss-volume-top{display:flex;justify-content:space-between;gap:10px;font-size:12px;opacity:.8;margin-bottom:8px}',
      '.ss-volume input{width:100%;accent-color:var(--ss-accent)}',
      '.ss-float{position:fixed;z-index:2147482700;display:flex;align-items:center;gap:6px;padding:6px 8px;border-radius:999px;border:1px solid var(--ss-line);background:var(--ss-card);color:var(--ss-text);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);box-shadow:0 16px 40px rgba(0,0,0,.5);touch-action:none;transition:opacity .2s}',
      '.ss-float.is-ghost{opacity:.28;background:rgba(2,6,23,.45)}',
      '.ss-float.is-ghost:hover{opacity:.95}',
      '.ss-float.is-compact{border-radius:18px;flex-direction:column;align-items:stretch;gap:0;padding:0;overflow:hidden}',
      '.ss-float *{box-sizing:border-box}',
      '.ss-float button{cursor:pointer;font:inherit;color:inherit;border:0;background:rgba(255,255,255,.09)}',
      '.ss-float .ss-grip{cursor:grab;display:flex;gap:4px;align-items:center;opacity:.6;flex:none}',
      '.ss-float .ss-float-digits{font:800 14px var(--mono);font-variant-numeric:tabular-nums;background:none;padding:2px 4px;white-space:nowrap}',
      '.ss-float .ss-fbtn{width:24px;height:24px;flex:none;border-radius:50%;display:grid;place-items:center}',
      '.ss-float .ss-fbtn.is-live{background:#10b981;color:#fff}',
      '.ss-float .ss-fmax{padding:4px 8px;border-radius:999px;background:var(--ss-btn);color:#fff;font:700 10px var(--display)}',
      '.ss-compact-head{display:flex;gap:6px;align-items:center;justify-content:space-between;padding:8px 10px;border-bottom:1px solid var(--ss-line);cursor:grab}',
      '.ss-compact-body{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:10px 12px}',
      '.ss-compact-body .ss-float-digits{font-size:24px;background:linear-gradient(180deg,#fff,var(--ss-accent2));-webkit-background-clip:text;background-clip:text;color:transparent}',
      '.ss-compact-meta{display:flex;gap:8px;font:600 10px var(--mono);opacity:.8}',
      '.ss-compact-play{padding:8px 10px;border-radius:10px;background:var(--ss-btn);color:#fff;display:grid;place-items:center}',
      '.ss-compact-bar{height:3px;background:rgba(255,255,255,.12)}',
      '.ss-compact-bar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#34d399,var(--ss-accent));animation:ssPulse 1.2s infinite alternate}',
      '.ss-ghost-hint{display:flex;gap:6px;align-items:center;font:400 11px var(--body);opacity:.8}',
      '@media(max-width:700px){.ss-root{padding:12px}.ss-head-inner{align-items:flex-start}.ss-head-actions{width:100%}.ss-brand-name{font-size:16px}.ss-tracks{justify-content:center}.ss-foot{font-size:10px}}'
    ].join('\n');
    document.head.appendChild(style);
  }

  /* ------------------------------ one active view --------------------------- */

  var instance = null;
  function removeFloatNode(inst) {
    if (inst && inst.float && inst.float.parentNode) inst.float.parentNode.removeChild(inst.float);
    if (inst) inst.float = null;
  }

  function cleanup(inst) {
    if (!inst || inst.cleaned) return;
    inst.cleaned = true;
    if (inst.timer !== null) { clearInterval(inst.timer); inst.timer = null; }
    if (inst.toastTimer !== null) { clearTimeout(inst.toastTimer); inst.toastTimer = null; }
    if (inst.watch !== null) { clearInterval(inst.watch); inst.watch = null; }
    try { window.removeEventListener('resize', inst.onResize); } catch (err) { /* ignore */ }
    ssAudio.stopAll();
    removeFloatNode(inst);
  }
  function destroyInstance() {
    var old = instance;
    instance = null;
    cleanup(old);
  }

  /* --------------------------------- the view ------------------------------- */

  function render(host, params) {
    if (!host) return;
    injectStyle();
    destroyInstance();

    var savedPos = storeGet('studyPos', null);
    /* Read the original focus-block key first, then the newer alias, so a
     * returning learner never loses their count. */
    var savedSessions = storeGet('completed_focus_sessions', null);
    if (savedSessions === null || savedSessions === undefined) savedSessions = storeGet('studySessions', 0);

    var st = {
      active: storeGet('studyspace_active', false) === true,
      pos: (savedPos && typeof savedPos.x === 'number' && typeof savedPos.y === 'number')
        ? { x: savedPos.x, y: savedPos.y }
        : { x: Math.max(16, (window.innerWidth || 1024) - 260), y: Math.max(16, (window.innerHeight || 768) - 90) },
      focus: clampInt(storeGet('studyFocusMins', 25), 1, 180, 25),
      breakMins: clampInt(storeGet('studyBreakMins', 5), 1, 60, 5),
      ghost: storeGet('studyGhost', false) === true,
      mini: storeGet('studyMiniMode', 'micro') === 'compact' ? 'compact' : 'micro',
      streak: Math.max(0, num(storeGet('studyStreak', 0))),
      sessions: Math.max(0, num(savedSessions)),
      unlocked: ['default'], activeTheme: 'default',
      mode: 'focus', timeLeft: 0, running: false, elapsed: 0,
      expanded: true, volume: 0.65, toast: '', custom: '',
      storeOpen: false, mixerOpen: false
    };
    st.timeLeft = st.focus * 60;
    st.custom = String(st.focus);
    var savedThemes = readStoreArray('study_themes');
    savedThemes.forEach(function (id) {
      if (has(SS_THEMES, id) && st.unlocked.indexOf(id) < 0) st.unlocked.push(id);
    });
    var savedActive = storeGet('study_active_theme', 'default');
    if (has(SS_THEMES, savedActive) && st.unlocked.indexOf(savedActive) >= 0) st.activeTheme = savedActive;
    ssAudio.setVolume(st.volume);

    var root = document.createElement('div');
    root.className = 'ss-root';
    root.id = 'ms-study-space-root';
    host.innerHTML = '';
    host.appendChild(root);
    var area = document.createElement('div');
    area.className = 'ss-area';
    root.appendChild(area);

    var inst = {
      host: host, root: root, area: area, st: st, float: null,
      timer: null, toastTimer: null, watch: null, cleaned: false, onResize: null
    };
    instance = inst;

    function theme() { return ssTheme(st.activeTheme); }
    function setActive(flag) {
      st.active = !!flag;
      storeSet('studyspace_active', st.active);
    }
    function persist() {
      /* Both focus-block keys are written so the achievements reader and the
       * newer dashboard stay in sync, exactly as in the old workspace. */
      storeSet('completed_focus_sessions', st.sessions);
      storeSet('studyspace_active', st.active);
      storeSet('studyPos', st.pos);
      storeSet('studyFocusMins', st.focus);
      storeSet('studyBreakMins', st.breakMins);
      storeSet('studyGhost', st.ghost);
      storeSet('studyMiniMode', st.mini);
      storeSet('studyStreak', st.streak);
      storeSet('studySessions', st.sessions);
      storeSet('study_themes', st.unlocked);
      storeSet('study_active_theme', st.activeTheme);
    }
    function statusText() {
      if (st.running) return st.mode === 'focus'
        ? 'Studying (' + st.focus + 'm session) · Earning GIS Points' : 'Recharging…';
      return 'Ready to Focus (' + (st.mode === 'focus' ? st.focus : st.breakMins) + 'm session)';
    }
    function toastHtml() {
      if (!st.toast) return '';
      return '<div class="ss-toast"><span>' + ic('sparkles', 16) + '</span><span>' +
        e(st.toast) + '</span></div>';
    }
    function holders() {
      var list = [];
      if (area) list.push(area);
      if (inst.float) list.push(inst.float);
      return list;
    }
    function toast(msg, ms) {
      st.toast = msg;
      if (inst.toastTimer !== null) clearTimeout(inst.toastTimer);
      inst.toastTimer = setTimeout(function () {
        st.toast = '';
        inst.toastTimer = null;
        holders().forEach(function (h) {
          var box = h.querySelector('[data-ss-toast-holder]');
          if (box) box.innerHTML = '';
        });
      }, ms || 3000);
      holders().forEach(function (h) {
        var box = h.querySelector('[data-ss-toast-holder]');
        if (box) box.innerHTML = toastHtml();
      });
    }
    function badge(cls, iconName, value, label) {
      return '<span class="ss-badge ' + cls + '">' + ic(iconName, 16) +
        '<span>' + e(value) + '</span><small>' + e(label) + '</small></span>';
    }
    function presets() {
      return [5, 10, 12, 13, 15, 20, 25, 45].map(function (mins) {
        return '<button type="button" class="ss-preset' + (st.focus === mins ? ' is-on' : '') +
          '" data-act="preset" data-mins="' + mins + '">' + mins + 'm</button>';
      }).join('');
    }

    function shopHtml() {
      if (!st.storeOpen) return '';
      var cards = Object.keys(SS_THEMES).map(function (id) {
        var t = SS_THEMES[id];
        var owned = st.unlocked.indexOf(id) >= 0;
        var equipped = st.activeTheme === id;
        var canBuy = points() >= t.price;
        var button = owned
          ? '<button type="button" data-act="buytheme" data-id="' + e(id) + '"' +
              (equipped ? ' disabled' : '') + '>' +
              (equipped ? 'Equipped ✓' : 'Equip Theme') + '</button>'
          : '<button type="button" data-act="buytheme" data-id="' + e(id) + '"' +
              (canBuy ? '' : ' disabled') + '>' + ic('lock', 12) + ' ' + t.price +
              ' GIS Points</button>';
        return '<div class="ss-theme-card' + (equipped ? ' is-on' : '') + '">' +
          '<div><h4>' + e(t.name) + (equipped ? ic('checkCircle', 14) : '') + '</h4>' +
          '<p>' + e(t.subtitle) + '</p></div>' + button + '</div>';
      }).join('');
      return '<div class="ss-modal">' +
        '<div class="ss-dialog" role="dialog" aria-modal="true" aria-label="Decoration store">' +
          '<div class="ss-dialog-head"><h3>' + ic('bag', 18) + ' Decoration Store</h3>' +
          '<div>' + badge('ss-coins', 'coins', points(), 'GIS Points available') +
          '<button type="button" class="ss-btn" data-act="closeshop">Close</button></div></div>' +
          '<p>Spend GIS Points earned from study on a calmer room. Unlocks are saved on this device.</p>' +
          '<div class="ss-shop-grid">' + cards + '</div>' +
        '</div></div>';
    }
    function mixerHtml() {
      if (!st.mixerOpen) return '';
      var rows = SS_SOUNDS.map(function (track) {
        var playing = ssAudio.active[track.id] === true;
        return '<div class="ss-mixer-row"><span>' + ic(track.icon, 16) + e(track.name) + '</span>' +
          '<button type="button" data-act="sound" data-id="' + e(track.id) + '"' +
          (playing ? ' class="is-on"' : '') + '>' + (playing ? 'Playing' : 'Muted') + '</button></div>';
      }).join('');
      return '<div class="ss-modal">' +
        '<div class="ss-dialog" role="dialog" aria-modal="true" aria-label="Sound mixer" style="max-width:440px">' +
          '<div class="ss-dialog-head"><h3>' + ic('sliders', 18) + ' Sound Mixer</h3>' +
          '<button type="button" class="ss-btn" data-act="closemixer">Close</button></div>' +
          '<div class="ss-volume"><div class="ss-volume-top"><span>' + ic(st.volume > 0 ? 'volume' : 'mute', 14) +
          ' Master Volume</span><span data-ss-volume-label>' + Math.round(num(st.volume) * 100) + '%</span></div>' +
          '<input type="range" min="0" max="1" step="0.05" value="' + e(st.volume) +
          '" data-role="volume" aria-label="Master volume"></div>' + rows +
        '</div></div>';
    }

    function panelHtml() {
      var t = theme();
      var focusActive = st.mode === 'focus';
      var wave = st.running
        ? '<div class="ss-wave">' + [40, 75, 55, 90, 60, 85, 45, 100, 70, 50, 80, 65, 95, 40]
            .map(function (v, i) {
              return '<i style="height:' + v + '%;animation-delay:' + (i * 0.15).toFixed(2) + 's"></i>';
            }).join('') + '</div>'
        : '';
      var html = '<div class="ss-glow" aria-hidden="true"></div>' +
        '<header class="ss-head"><div class="ss-head-inner">' +
          '<div class="ss-brand"><span class="ss-brand-icon">' + ic('laptop', 20) + '</span>' +
          '<span><span class="ss-brand-name">Study Space<em>Lo-Fi Hub</em></span>' +
          '<span class="ss-brand-sub">A calm, focused room for revision</span></span></div>' +
          '<div class="ss-head-actions">' +
            badge('ss-coins', 'coins', points(), 'GIS Points') +
            badge('ss-streak', 'flame', st.streak, 'Day Streak') +
            '<button type="button" class="ss-btn" data-act="shop" title="Decoration Store">' + ic('bag', 15) + 'Shop</button>' +
            '<button type="button" class="ss-btn" data-act="themes" title="Site themes">' + ic('palette', 15) + 'Themes</button>' +
            '<button type="button" class="ss-btn" data-act="achievements" title="Achievements">' + ic('trophy', 15) + 'Achievements</button>' +
            '<button type="button" class="ss-icon-btn" data-act="mixer" title="Ambient Sound Mixer">' + ic('sliders', 16) + '</button>' +
            '<button type="button" class="ss-shrink" data-act="shrink" title="Shrink into a floating mini timer">' +
              ic('minimize', 16) + 'Shrink to Mini Timer</button>' +
            '<button type="button" class="ss-icon-btn" data-act="close-widget" title="Back to tools" aria-label="Back to tools">' + ic('x', 16) + '</button>' +
          '</div></div></header>' +
        '<main class="ss-main"><div data-ss-toast-holder>' + toastHtml() + '</div>' +
          '<div class="ss-pod">' +
            '<div class="ss-mode-tabs">' +
              '<button type="button" class="ss-mode-btn' + (focusActive ? ' is-on' : '') +
                '" data-act="mode" data-mode="focus">Focus Session (' + st.focus + 'm)</button>' +
              '<button type="button" class="ss-mode-btn' + (focusActive ? '' : ' is-on') +
                '" data-act="mode" data-mode="break">Short Break (' + st.breakMins + 'm)</button>' +
            '</div>' +
            (focusActive ?
              '<div class="ss-presets"><div class="ss-preset-head">' +
                '<span>' + ic('clock', 13) + ' Choose Focus Duration</span>' +
                '<span>Custom minutes</span></div>' +
                '<div class="ss-preset-chips">' + presets() + '</div>' +
                '<div class="ss-custom-row"><span>Any custom time:</span><span>' +
                  '<input type="number" id="ms-ss-custom" min="1" max="180" value="' + e(st.custom) +
                  '" placeholder="e.g. 12" aria-label="Custom focus minutes">' +
                  '<span>mins</span><button type="button" data-act="set-custom">Set</button>' +
                '</span></div></div>' : '') +
            '<div class="ss-timer-card">' + wave +
              '<div class="ss-status"><span class="ss-dot' + (st.running ? ' is-live' : '') + '"></span>' +
              '<span data-ss-status>' + e(statusText()) + '</span></div>' +
              '<div class="ss-digits" aria-live="polite" data-ss-digits>' + fmtTime(st.timeLeft) + '</div>' +
              '<div class="ss-quick">' +
                '<button type="button" data-act="add" data-mins="1" title="Add 1 minute">+1m</button>' +
                '<button type="button" data-act="add" data-mins="5" title="Add 5 minutes">+5m</button>' +
              '</div>' +
              '<div class="ss-controls">' +
                '<button type="button" class="ss-start" data-act="startpause">' +
                  ic(st.running ? 'pause' : 'play', 18) + (st.running ? 'Pause' : 'Start Session') + '</button>' +
                '<button type="button" class="ss-icon-btn" data-act="reset" title="Reset clock" aria-label="Reset clock">' + ic('reset', 18) + '</button>' +
              '</div>' +
              '<p class="ss-earn-note">' + ic('coins', 13) +
                'Finish a focus block of at least 15 minutes to earn 10 GIS Points once per day.</p>' +
            '</div>' +
            '<div class="ss-tracks"><span>' + ic('music', 15) + ' Ambient Lo-Fi Tracks</span>' +
              '<div class="ss-track-list">' + SS_SOUNDS.map(function (track) {
                var playing = ssAudio.active[track.id] === true;
                return '<button type="button" class="ss-track' + (playing ? ' is-on' : '') +
                  '" data-act="sound" data-id="' + e(track.id) + '">' + ic(track.icon, 14) +
                  e(track.name) + '</button>';
              }).join('') + '</div></div>' +
            '<button type="button" class="ss-shrink-link" data-act="shrink">Shrink into a floating timer so you can keep doing practice questions →</button>' +
          '</div>' +
        '</main>' +
        '<p class="ss-foot">' + ic('clock', 12) + ' ' + st.sessions +
          ' focus blocks complete · Settings are saved on this device.</p>' +
        shopHtml() + mixerHtml();
      return html;
    }

    function placeholderHtml() {
      return '<div class="ss-placeholder"><h2>Your timer is in mini mode</h2>' +
        '<p>The clock is floating at the corner of the page. You can carry on with practice questions ' +
        'and it will keep running. Come back here to open the full Study Space.</p>' +
        '<button type="button" class="ss-start" data-act="expand">' + ic('maximize', 16) +
        'Expand Study Space</button></div>';
    }
    function microInner(ghost) {
      if (ghost) {
        return '<div class="ss-grip" data-role="drag">' + ic('grip', 12) +
          '<span class="ss-dot' + (st.running ? ' is-live' : '') + '"></span></div>' +
          '<span class="ss-float-digits" data-ss-digits>' + fmtTime(st.timeLeft) + '</span>' +
          '<span class="ss-ghost-hint">' + ic('ghost', 11) + 'Tap to wake</span>';
      }
      return '<div class="ss-grip" data-role="drag" title="Drag to reposition">' + ic('grip', 14) +
        '<span class="ss-dot' + (st.running ? ' is-live' : '') + '"></span></div>' +
        '<button type="button" class="ss-float-digits" data-act="expand" title="Expand to full Study Space" data-ss-digits>' +
        fmtTime(st.timeLeft) + '</button>' +
        '<button type="button" class="ss-fbtn' + (st.running ? ' is-live' : '') +
        '" data-act="startpause" title="' + (st.running ? 'Pause' : 'Start focus') + '">' +
        ic(st.running ? 'pause' : 'play', 11) + '</button>' +
        '<button type="button" class="ss-fbtn" data-act="ghost" title="Ghost mode">' + ic('ghost', 12) + '</button>' +
        '<button type="button" class="ss-fbtn" data-act="mini-compact" title="Switch to card view">' + ic('maximize', 11) + '</button>' +
        '<button type="button" class="ss-fmax" data-act="expand" title="Open full Study Space">' + ic('external', 11) + 'Max</button>' +
        '<button type="button" class="ss-fbtn" data-act="close-widget" title="Close timer" aria-label="Close timer">' + ic('x', 11) + '</button>';
    }
    function compactInner(ghost) {
      if (ghost) {
        return '<div class="ss-compact-head"><span class="ss-ghost-hint">' + ic('ghost', 12) +
          ' Ghost HUD · tap to wake</span></div>' +
          '<div class="ss-compact-body"><span class="ss-float-digits" data-ss-digits>' + fmtTime(st.timeLeft) +
          '</span><button type="button" class="ss-compact-play" data-act="startpause">' +
          ic(st.running ? 'pause' : 'play', 14) + '</button></div>';
      }
      return '<div class="ss-compact-head" data-role="drag" title="Drag to reposition">' +
        '<span>' + ic('grip', 13) + ' <b>' + (st.mode === 'focus' ? 'Study Focus' : 'Break') + '</b></span>' +
        '<span style="display:flex;gap:4px">' +
          '<button type="button" class="ss-fbtn" data-act="ghost" title="Ghost mode">' + ic('ghost', 12) + '</button>' +
          '<button type="button" class="ss-fbtn" data-act="mini-micro" title="Shrink to pill">' + ic('minimize', 12) + '</button>' +
          '<button type="button" class="ss-fbtn" data-act="sound-all" title="' +
            (ssAudio.anyActive() ? 'Mute ambient audio' : 'Play ambient audio') + '">' +
            ic(ssAudio.anyActive() ? 'volume' : 'mute', 12) + '</button>' +
          '<button type="button" class="ss-fbtn" data-act="expand" title="Open full Study Space">' + ic('external', 12) + '</button>' +
          '<button type="button" class="ss-fbtn" data-act="close-widget" title="Close timer" aria-label="Close timer">' + ic('x', 12) + '</button>' +
        '</span></div>' +
        '<div class="ss-compact-body"><div data-act="expand" style="cursor:pointer">' +
          '<div class="ss-float-digits" data-ss-digits>' + fmtTime(st.timeLeft) + '</div>' +
          '<div class="ss-compact-meta">' + ic('coins', 12) + '<span data-ss-coins>' + points() + '</span>·' +
          ic('flame', 12) + '<span data-ss-streak-mini>' + st.streak + 'd</span></div></div>' +
          '<span style="display:flex;gap:6px">' +
            '<button type="button" class="ss-compact-play" data-act="startpause">' +
              ic(st.running ? 'pause' : 'play', 14) + '</button>' +
            '<button type="button" class="ss-fbtn" data-act="reset" title="Reset timer">' + ic('reset', 14) + '</button>' +
          '</span></div>' +
        (st.running ? '<div class="ss-compact-bar"><i></i></div>' : '');
    }

    function clampPos() {
      var w = st.mini === 'micro' ? 240 : 290;
      var hh = st.mini === 'micro' ? 44 : 150;
      var maxX = Math.max(8, (window.innerWidth || 1024) - w - 8);
      var maxY = Math.max(8, (window.innerHeight || 768) - hh - 8);
      st.pos.x = Math.max(8, Math.min(maxX, num(st.pos.x)));
      st.pos.y = Math.max(8, Math.min(maxY, num(st.pos.y)));
    }
    function removeFloat() {
      if (inst.float && inst.float.parentNode) inst.float.parentNode.removeChild(inst.float);
      inst.float = null;
    }
    function showFloat() {
      removeFloat();
      var ghost = st.ghost;
      var f = document.createElement('div');
      f.id = 'ms-ss-widget';
      f.className = 'ss-float' + (ghost ? ' is-ghost' : '') + (st.mini === 'compact' ? ' is-compact' : '');
      f.style.cssText = themeVars(theme()) + ';left:' + num(st.pos.x) + 'px;top:' + num(st.pos.y) +
        'px;width:' + (st.mini === 'micro' ? 240 : 290) + 'px;min-height:' +
        (st.mini === 'micro' ? 44 : 150) + 'px';
      f.innerHTML = (st.mini === 'micro' ? microInner(ghost) : compactInner(ghost)) +
        '<div data-ss-toast-holder>' + toastHtml() + '</div>';
      document.body.appendChild(f);
      inst.float = f;
      f.addEventListener('click', onClick);
      f.addEventListener('input', onInput);
      f.addEventListener('keydown', onKey);
      bindDrag(f);
    }
    function bindDrag(widget) {
      widget.addEventListener('pointerdown', function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest('button,input,a')) return;
        if (ev.preventDefault) ev.preventDefault();
        var startX = ev.clientX, startY = ev.clientY, ox = st.pos.x, oy = st.pos.y, moved = false;
        function moveTrack(mv) {
          if (Math.abs(mv.clientX - startX) > 4 || Math.abs(mv.clientY - startY) > 4) moved = true;
          var w = st.mini === 'micro' ? 240 : 290;
          var hh = st.mini === 'micro' ? 44 : 150;
          var maxX = Math.max(8, (window.innerWidth || 1024) - w - 8);
          var maxY = Math.max(8, (window.innerHeight || 768) - hh - 8);
          st.pos.x = Math.max(8, Math.min(maxX, ox + mv.clientX - startX));
          st.pos.y = Math.max(8, Math.min(maxY, oy + mv.clientY - startY));
          widget.style.left = st.pos.x + 'px';
          widget.style.top = st.pos.y + 'px';
        }
        function up() {
          document.removeEventListener('pointermove', moveTrack);
          document.removeEventListener('pointerup', up);
          persist();
          if (!moved && st.ghost) wake();
        }
        document.addEventListener('pointermove', moveTrack);
        document.addEventListener('pointerup', up);
      });
    }
    function wake() {
      if (!st.ghost) return;
      st.ghost = false;
      toast('Study Space: normal visibility restored', 2000);
      persist();
      draw();
    }
    function toggleGhost() {
      st.ghost = !st.ghost;
      toast(st.ghost
        ? 'Ghost mode on: a transparent timer. Tap it to wake it up.'
        : 'Ghost mode off: normal visibility restored', st.ghost ? 3000 : 2000);
      persist();
      draw();
    }

    function refreshTick() {
      var lists = holders();
      function set(sel, value) {
        lists.forEach(function (h) {
          var nodes = h.querySelectorAll(sel);
          for (var i = 0; i < nodes.length; i++) nodes[i].textContent = value;
        });
      }
      set('[data-ss-digits]', fmtTime(st.timeLeft));
      set('[data-ss-status]', statusText());
      set('[data-ss-coins]', points());
      set('[data-ss-streak]', st.streak);
      set('[data-ss-streak-mini]', st.streak + 'd');
    }
    function ensureTimer() {
      if (inst.timer === null) inst.timer = setInterval(tick, 1000);
    }
    function stopTimer() {
      if (inst.timer !== null) { clearInterval(inst.timer); inst.timer = null; }
    }
    function tick() {
      if (inst.cleaned || instance !== inst) { cleanup(inst); return; }
      if (!st.running || st.timeLeft <= 0) return;
      st.timeLeft--;
      if (st.mode === 'focus') st.elapsed++;
      if (st.timeLeft <= 0) {
        st.running = false;
        stopTimer();
        if (st.mode === 'focus') {
          if (st.elapsed >= 15 * 60) {
            var day = new Date().toISOString().slice(0, 10);
            earn(10, 'Focus session completed', 'focus:' + day).then(function (awarded) {
              if (awarded) toast('+10 GIS Points for focused study!');
            });
          }
          st.sessions++;
          st.streak++;
          storeSet('completed_focus_sessions', st.sessions);
          storeSet('studySessions', st.sessions);
          try {
            window.dispatchEvent(new CustomEvent('ecbiz_focus_session_done', {
              detail: { count: st.sessions, sessions: st.sessions }
            }));
          } catch (err) { /* custom events unavailable */ }
          persist();
          toast('Focus session complete! Streak increased to ' + st.streak + '!');
          st.mode = 'break';
          st.timeLeft = st.breakMins * 60;
        } else {
          toast('Break finished! Ready to dive back into study?');
          st.mode = 'focus';
          st.timeLeft = st.focus * 60;
        }
        st.elapsed = 0;
        persist();
        draw();
        return;
      }
      refreshTick();
    }
    function setFocus(mins) {
      st.focus = mins;
      st.custom = String(mins);
      st.running = false;
      st.elapsed = 0;
      if (st.mode === 'focus') st.timeLeft = mins * 60;
      rawSet('ecbiz_used_custom_timer', true);
      persist();
      toast('Focus session set to ' + mins + ' minutes!');
      stopTimer();
      draw();
      refreshTick();
    }
    function switchMode(mode) {
      st.running = false;
      st.elapsed = 0;
      st.mode = mode;
      st.timeLeft = (mode === 'focus' ? st.focus : st.breakMins) * 60;
      st.toast = '';
      stopTimer();
      draw();
    }
    function toggleSound(id) {
      var track = ssTrack(id);
      if (!track) return;
      if (ssAudio.active[id]) ssAudio.stop(id);
      else ssAudio.start(track, st.volume);
      draw();
    }
    function toggleAllSounds() {
      if (ssAudio.anyActive()) ssAudio.stopAll();
      else ssAudio.start(SS_SOUNDS[0], st.volume);
      draw();
    }
    function buyTheme(id) {
      if (!has(SS_THEMES, id)) return Promise.resolve(false);
      var t = SS_THEMES[id];
      if (st.unlocked.indexOf(id) >= 0) {
        st.activeTheme = id;
        storeSet('study_active_theme', id);
        toast('Equipped ' + t.name + '!');
        draw();
        return Promise.resolve(true);
      }
      var balance = points();
      if (balance < t.price) {
        toast('Need ' + (t.price - balance) + ' more GIS Points to unlock this theme!');
        return Promise.resolve(false);
      }
      return spend(t.price, 'Study space theme', function () {
        var owned = readStoreArray('study_themes');
        if (owned.indexOf(id) !== -1) return null;
        return { study_themes: owned.concat([id]), study_active_theme: id };
      }).then(function (ok) {
        if (!ok) return false;
        st.unlocked = readStoreArray('study_themes');
        st.activeTheme = id;
        toast('Unlocked and equipped ' + t.name + '!');
        persist();
        draw();
        return true;
      });
    }
    function openThemes() {
      /* Optional hand-off to a native theme picker when one is present. */
      var t = LT['themes'];
      if (t && typeof t.open === 'function') {
        try { t.open(); return; } catch (err) { /* fall through to router */ }
      }
      go('#tool/open=themes');
    }
    function draw() {
      if (!st.active) setActive(true);
      if (st.expanded) {
        removeFloat();
        root.className = 'ss-root ss-panel';
        root.style.cssText = themeVars(theme());
        area.innerHTML = panelHtml();
      } else {
        root.className = 'ss-root';
        root.style.cssText = themeVars(theme());
        area.innerHTML = placeholderHtml();
        showFloat();
      }
      refreshTick();
    }

    function actionNode(root, ev) {
      var node = ev.target;
      while (node && node !== root && node.getAttribute) {
        if (node.getAttribute('data-act')) return node;
        node = node.parentNode;
      }
      return null;
    }
    function onClick(ev) {
      if (inst.cleaned || instance !== inst) return;
      if (st.ghost && inst.float && inst.float.contains && inst.float.contains(ev.target)) {
        wake();
        return;
      }
      /* Clicking a modal's backdrop dismisses it; clicks inside the dialog
       * are left to the buttons so reading the text does not close it. */
      if (ev.target && ev.target.classList && ev.target.classList.contains('ss-modal')) {
        if (st.storeOpen || st.mixerOpen) {
          st.storeOpen = false;
          st.mixerOpen = false;
          draw();
        }
        return;
      }
      var btn = actionNode(this, ev);
      if (!btn) return;
      var act = btn.getAttribute('data-act');
      var id = btn.getAttribute('data-id');
      if (act === 'startpause') {
        if (!st.running) ensureTimer();
        st.running = !st.running;
        st.toast = '';
        draw();
      } else if (act === 'reset') {
        st.running = false;
        st.elapsed = 0;
        st.timeLeft = (st.mode === 'focus' ? st.focus : st.breakMins) * 60;
        st.toast = '';
        stopTimer();
        draw();
      } else if (act === 'mode') {
        switchMode(btn.getAttribute('data-mode'));
      } else if (act === 'add') {
        var extra = parseInt(btn.getAttribute('data-mins'), 10) || 0;
        st.timeLeft += extra * 60;
        toast('Added +' + extra + 'm to timer');
        refreshTick();
      } else if (act === 'preset') {
        setFocus(parseInt(btn.getAttribute('data-mins'), 10) || st.focus);
      } else if (act === 'set-custom') {
        var input = area.querySelector('#ms-ss-custom');
        var raw = input ? input.value : st.custom;
        var parsed = parseInt(raw, 10);
        if (!isFinite(parsed) || parsed < 1 || parsed > 180) {
          toast('Please enter a duration between 1 and 180 minutes.');
        } else setFocus(parsed);
      } else if (act === 'sound') {
        toggleSound(id);
      } else if (act === 'sound-all') {
        toggleAllSounds();
      } else if (act === 'ghost') {
        toggleGhost();
      } else if (act === 'shop') {
        st.storeOpen = true;
        draw();
      } else if (act === 'closeshop') {
        st.storeOpen = false;
        draw();
      } else if (act === 'mixer') {
        st.mixerOpen = !st.mixerOpen;
        draw();
      } else if (act === 'closemixer') {
        st.mixerOpen = false;
        draw();
      } else if (act === 'buytheme') {
        buyTheme(id);
      } else if (act === 'themes') {
        openThemes();
      } else if (act === 'achievements') {
        go('#tool/open=achievements');
      } else if (act === 'mini-compact') {
        st.mini = 'compact';
        persist();
        toast('Switched to card view', 1500);
        clampPos();
        draw();
      } else if (act === 'mini-micro') {
        st.mini = 'micro';
        persist();
        toast('Shrunk to a pill timer', 1500);
        clampPos();
        draw();
      } else if (act === 'shrink' || act === 'expand') {
        st.expanded = act === 'expand';
        st.storeOpen = false;
        st.mixerOpen = false;
        st.toast = '';
        persist();
        if (!st.expanded && !document.body.contains(host)) go('#tool/open=study-space');
        clampPos();
        draw();
      } else if (act === 'close-widget') {
        if (ev.stopPropagation) ev.stopPropagation();
        setActive(false);
        cleanup(inst);
        area.innerHTML = '';
        root.style.cssText = '';
        go('#tools');
      }
    }
    function onInput(ev) {
      var target = ev.target;
      if (!target) return;
      if (target.getAttribute('data-role') === 'volume') {
        st.volume = num(target.value);
        ssAudio.setVolume(st.volume);
        var label = area.querySelector('[data-ss-volume-label]');
        if (label) label.textContent = Math.round(st.volume * 100) + '%';
      }
      if (target.id === 'ms-ss-custom') st.custom = target.value;
    }
    function onKey(ev) {
      if (ev.target && ev.target.id === 'ms-ss-custom' &&
          (ev.key === 'Enter' || ev.keyCode === 13)) {
        if (ev.preventDefault) ev.preventDefault();
        var parsed = parseInt(st.custom, 10);
        if (!isFinite(parsed) || parsed < 1 || parsed > 180) {
          toast('Please enter a duration between 1 and 180 minutes.');
        } else setFocus(parsed);
        return;
      }
      if (ev.key === 'Escape' || ev.keyCode === 27) {
        if (st.storeOpen) { st.storeOpen = false; draw(); }
        else if (st.mixerOpen) { st.mixerOpen = false; draw(); }
      }
    }
    function onResize() {
      clampPos();
      if (!st.expanded && inst.float) {
        inst.float.style.left = st.pos.x + 'px';
        inst.float.style.top = st.pos.y + 'px';
        persist();
      }
    }

    area.addEventListener('click', onClick);
    area.addEventListener('input', onInput);
    area.addEventListener('keydown', onKey);
    inst.onResize = onResize;
    window.addEventListener('resize', onResize);

    /* A shrunken timer survives leaving this view (picture-in-picture). The
     * full panel is torn down when the router removes its host. */
    inst.watch = setInterval(function () {
      if (instance !== inst) { cleanup(inst); return; }
      if (!document.body.contains(host) && !inst.float) cleanup(inst);
    }, 1500);

    clampPos();
    draw();
  }

  /* -------------------------------- public API ------------------------------ */

  LT['study-space'] = {
    title: 'Study space',
    render: render
  };
})();
