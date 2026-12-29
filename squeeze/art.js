// Fresh Squeeze: the drawings that are not Pips (the cups, the Blender, the machines, the juice), and small helpers every file uses.
(function (root) {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const num = n => Math.round(n).toLocaleString('en-GB'), clock = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const nth = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('is-lite');
  const cup = (fill = '#ff8f2e', n = '?') => `<svg viewBox="0 0 120 140" aria-hidden="true"><path d="M72 30L82 4L98 0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M16 34H104L92 132Q91 138 84 138H36Q29 138 28 132Z" fill="${fill}"/><path d="M16 34H104L101 58Q60 70 19 58Z" fill="#ffffff40"/><rect x="8" y="24" width="104" height="15" rx="7" fill="#fff"/><text x="60" y="104" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="46" fill="#fff">${n}</text></svg>`;
  /** the Blender: h is how much of it is left, 1 to 0 */
  function blender(h) {
    const col = h > .66 ? '#7ec8b0' : h > .33 ? '#f7a23b' : '#ef5350', y = 200 - 118 * Math.max(.12, h), mad = h > .66 ? 0 : h > .33 ? 6 : 11;
    return `<svg class="blender" viewBox="0 0 260 330" aria-hidden="true"><rect x="82" y="14" width="96" height="24" rx="10" fill="#26352f"/><rect x="112" y="2" width="36" height="16" rx="7" fill="#3a4d45"/>
      <path d="M52 38H208L190 214H70Z" fill="#ffffff38" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><path d="M206 66C250 60 252 150 196 156" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/>
      <clipPath id="bl-c"><path d="M56 42H204L187 210H73Z"/></clipPath><g clip-path="url(#bl-c)"><g class="bl-juice"><path d="M-60 ${y}q30-14 60 0t60 0t60 0t60 0t60 0t60 0V230H-60Z" fill="${col}"/></g><circle cx="96" cy="${y + 40}" r="5" fill="#fff8"/><circle cx="160" cy="${y + 24}" r="7" fill="#fff8"/></g>
      <g fill="#1d1a2b"><circle cx="104" cy="112" r="15" fill="#fff"/><circle cx="156" cy="112" r="15" fill="#fff"/><circle cx="107" cy="114" r="7"/><circle cx="153" cy="114" r="7"/></g><path d="M84 ${90 - mad}L118 ${92 + mad}M176 ${90 - mad}L142 ${92 + mad}" stroke="#1d1a2b" stroke-width="7" stroke-linecap="round"/>
      ${h > .33 ? '<path d="M100 150H160L152 164L142 152L130 166L118 152L108 164Z" fill="#1d1a2b"/>' : '<path d="M102 164Q130 138 158 164" fill="none" stroke="#1d1a2b" stroke-width="7" stroke-linecap="round"/><path d="M182 92q9 14 0 19q-9-5 0-19Z" fill="#8fd6ff"/>'}
      <g class="bl-blade"><path d="M130 206L96 192L128 200L164 190Z" fill="#dfe8e4"/></g><path d="M70 214H190L206 300Q207 316 190 316H70Q53 316 54 300Z" fill="#26352f"/><rect x="84" y="236" width="92" height="10" rx="5" fill="#3f554b"/><circle cx="130" cy="278" r="19" fill="${col}"/><path d="M130 278V264" stroke="#1d1a2b" stroke-width="5" stroke-linecap="round"/></svg>`;
  }
  const M = {   // the Juice Stand's machines
    0: '<path d="M14 44Q32 8 50 44Z" fill="#fbd43c"/><path d="M8 44H56L50 56H14Z" fill="#fff"/>', 1: '<path d="M8 20H56L52 8H12Z" fill="#ef5350"/><rect x="12" y="20" width="40" height="26" fill="#fff"/><rect x="20" y="26" width="24" height="10" fill="#ffb23e"/><circle cx="20" cy="52" r="6" fill="#26352f"/><circle cx="44" cy="52" r="6" fill="#26352f"/>',
    2: '<rect x="14" y="6" width="36" height="50" rx="5" fill="#bfe6f5"/><path d="M14 26H50" stroke="#4a83c4" stroke-width="3"/><rect x="26" y="32" width="12" height="15" rx="6" fill="#ee5f8a"/><path d="M32 47V53" stroke="#8a6239" stroke-width="3"/>', 3: '<rect x="4" y="16" width="36" height="30" rx="4" fill="#ff8f2e"/><path d="M40 24H52L60 36V46H40Z" fill="#fff"/><circle cx="16" cy="50" r="7" fill="#26352f"/><circle cx="48" cy="50" r="7" fill="#26352f"/><circle cx="22" cy="31" r="8" fill="#ffe08a"/>',
    4: '<path d="M4 56V28L20 36V28L36 36V12H46V36H60V56Z" fill="#8f55c9"/><circle cx="41" cy="7" r="5" fill="#fff"/><path d="M12 46H22M30 46H40M48 46H56" stroke="#ffe08a" stroke-width="5"/>' };
  const machine = i => `<svg viewBox="0 0 64 64" aria-hidden="true">${M[i]}</svg>`;
  const wave = (c, k) => `<svg class="wave wave-${k}" viewBox="0 0 2400 160" preserveAspectRatio="none" aria-hidden="true"><path fill="${c}" d="M0 60C200 0 400 0 600 60S1000 120 1200 60S1600 0 1800 60S2200 120 2400 60V160H0Z"/></svg>`;
  // ---- sound: off until the student turns it on ----
  const K = 'fresh:squeeze:v1', read = () => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch { return {}; } }, keep = x => { try { localStorage.setItem(K, JSON.stringify({ ...read(), ...x })); } catch { /* private window */ } };
  let ac; const tone = (f, at, len, type = 'triangle', v = .09) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0008, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .02); };
  const TUNES = { yes: [[523, 0], [659, .07], [784, .14]], no: [[233, 0], [196, .12]], pop: [[660, 0]], win: [[523, 0], [659, .1], [784, .2], [1047, .32]], cup: [[440, 0], [554, .06]], join: [[587, 0], [880, .08]] };
  const sound = k => { if (!read().sound) return; try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); for (const [f, at] of TUNES[k]) tone(f, at, k === 'no' ? .22 : .18); } catch { /* no sound here */ } };
  const tell = t => { const s = $('#say'); if (s) s.textContent = t; };
  const splash = (el, col = '#ff8f2e') => { if (still() || !el) return; const r = el.getBoundingClientRect(), b = document.createElement('div'); b.className = 'splash'; b.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px`; b.innerHTML = Array.from({ length: 12 }, (_, i) => `<i style="--a:${i * 30 + Math.random() * 18}deg;--d:${70 + Math.random() * 80}px;--s:${8 + Math.random() * 12}px;background:${i % 3 ? col : '#fff'}"></i>`).join(''); document.body.append(b); setTimeout(() => b.remove(), 800); };
  // the big screen's show is fetched only when it is needed: stage() for the close-up on a phone, stage('boss') for a whole scene
  const got = {}, script = f => got[f] ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = `${f}.js?v=1`; s.onload = ok; s.onerror = () => { delete got[f]; no(new Error(f)); }; document.head.append(s); });
  const stage = async mode => { await script('things'); await script('stage'); if (mode) await script('scene-' + mode); return root.SqueezeStage; };
  root.SQ = { stage, esc, $, $$, num, clock, nth, still, cup, blender, machine, wave, sound, tell, splash, read, keep, reduce: still };
})(window);
