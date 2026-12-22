// Krillion on Fresh: one valid answer to each of seven questions, and the rarer it is the deeper the krill dives.
// A daily dive for every subject (the same seven for everyone, by date), and practice dives as often as you like.
// There is no server: how rare an answer is was set by hand in data/<subject>.txt. Everything is saved in this
// browser under fresh:krillion:v1. After the idea of krillion.io; the questions, creatures and code are Fresh's own.
(function () {
  const V = '3', KEY = 'fresh:krillion:v1', PER = 7, SECS = 25, FIRST = [2026, 11, 22];
  const M = window.KrillMatch, Sea = window.KrillSea, SUBS = window.KRILL_SUBJECTS;
  const RARITY = [null,
    { n: 'Plankton', pts: 10, col: '#bfe8b2', say: 'Everyone says it' },
    { n: 'Sardine', pts: 20, col: '#bfe2ec', say: 'Common' },
    { n: 'Turtle', pts: 35, col: '#8fd488', say: 'Fairly common' },
    { n: 'Swordfish', pts: 50, col: '#7ab8f2', say: 'Uncommon' },
    { n: 'Lanternfish', pts: 65, col: '#b5a4ff', say: 'Rare' },
    { n: 'Giant Squid', pts: 80, col: '#ff8fae', say: 'Very rare' },
    { n: 'Anglerfish', pts: 90, col: '#ffab66', say: 'Deep cut' },
    { n: 'One in a Krillion', pts: 100, col: '#ffd75e', say: 'Almost nobody says it' }];
  const ZONES = [[0, 'Sunlight zone'], [200, 'Twilight zone'], [1000, 'Midnight zone'], [4000, 'The abyss'], [6000, 'The trenches']];
  window.KrillZones = ZONES;                          // sea.js writes them on the water as the krill passes
  const zone = (m) => ZONES.filter((z) => m >= z[0]).pop()[1];
  const app = document.getElementById('app'), $ = (s, r = app) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const num = (n) => Math.round(n).toLocaleString('en-GB');
  let mem = null;
  const load = () => { if (mem) return mem; try { mem = JSON.parse(localStorage.getItem(KEY)); } catch {} if (!mem || typeof mem !== 'object') mem = {}; mem.days ||= {}; mem.best ||= {}; mem.met ||= {}; mem.gold ||= {}; return mem; };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch {} };
  const pad = (n) => String(n).padStart(2, '0');
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const dayNo = () => { const d = new Date(); return Math.max(0, Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(...FIRST)) / 864e5)); };

  // ---------- questions ----------
  const banks = {};
  async function text(id) {
    if (window.KRILL_DATA) return window.KRILL_DATA[id];
    const r = await fetch(`data/${id}.txt?v=${V}`); if (!r.ok) throw new Error(r.status); return r.text();
  }
  async function bank(s) {
    if (banks[s.id]) return banks[s.id];
    const parts = await Promise.all((s.from || [s.id]).map(async (id) => M.parse(await text(id)).filter((q) => !s.from || q.shared)));
    return (banks[s.id] = parts.flat());
  }
  function shuffled(n, seed) {
    let h = 2166136261; for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    const rnd = () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a;
  }
  // every question comes up once before any comes back
  function dailySet(s, n) { const per = Math.max(1, Math.floor(n / PER)), d = dayNo(), k = d % per; return shuffled(n, `${s.id}:${Math.floor(d / per)}`).slice(k * PER, k * PER + PER); }

  // ---------- sound (off until the student turns it on; all of it made here, nothing downloaded) ----------
  let ac = null, hiss = null;
  function tone(f, { at = 0, to = 0, len = .55, vol = .13, type = 'sine' } = {}) {
    const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + len);
    g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(vol, n + .015); g.gain.exponentialRampToValueAtTime(.0008, n + len); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + len + .05);
  }
  function wash(from, to, len, vol) {
    if (!hiss) { hiss = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const b = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), n = ac.currentTime; b.buffer = hiss; f.type = 'lowpass'; f.frequency.setValueAtTime(from, n); f.frequency.exponentialRampToValueAtTime(to, n + len);
    g.gain.setValueAtTime(.0008, n); g.gain.linearRampToValueAtTime(vol, n + len * .25); g.gain.exponentialRampToValueAtTime(.0008, n + len); b.connect(f).connect(g).connect(ac.destination); b.start(n); b.stop(n + len);
  }
  const sound = (play) => { if (!load().sound) return; try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); play(); } catch {} };
  const chime = (tier) => sound(() => { const N = [[330], [330, 392], [330, 415, 494], [330, 415, 494, 659], [294, 370, 440, 587, 740], [262, 330, 392, 523, 659, 784], [220, 277, 330, 440, 554, 659, 880], [262, 330, 392, 523, 659, 784, 1047, 1319, 1568]][tier - 1] || [196, 165]; N.forEach((f, i) => tone(f, { at: i * .085, len: .55 + tier * .09, type: tier > 5 ? 'triangle' : 'sine' })); });
  const CUES = { thump: () => { tone(92, { to: 38, len: .32, vol: .5 }); tone(74, { at: .2, to: 34, len: .26, vol: .3 }); }, boom: () => { tone(110, { to: 28, len: 1.3, vol: .5 }); wash(2600, 90, 1.5, .28); }, whoosh: () => wash(300, 2400, .8, .13), slash: () => { wash(7000, 700, .35, .22); tone(1900, { to: 500, len: .3, vol: .05 }); }, ping: () => { tone(880, { len: 1.5, vol: .09 }); tone(880, { at: .38, len: 1, vol: .03 }); }, low: () => tone(55, { to: 82, len: 1.4, vol: .3, type: 'triangle' }), rise: () => { tone(110, { to: 880, len: 3.2, vol: .07, type: 'triangle' }); wash(200, 5000, 3.2, .12); }, sparkle: () => [1175, 1480, 1760, 2349].forEach((f, i) => tone(f, { at: i * .07, len: .5, vol: .04 })), note: (i) => tone([392, 440, 494, 587, 659, 784, 880, 988, 1175][i % 9], { len: .8, vol: .06 }) };
  Sea.oncue = (name, i) => { sound(() => CUES[name](i)); if (navigator.vibrate && ['thump', 'boom', 'slash'].includes(name)) try { navigator.vibrate(name === 'thump' ? 30 : 70); } catch {} };

  // ---------- the menu ----------
  function icons(r = app) { r.querySelectorAll('canvas[data-t]').forEach((x) => Sea.icon(x, +x.dataset.t, +x.dataset.px || 56)); }
  const own = () => { try { return (JSON.parse(localStorage.getItem('fresh-me')) || {}).subjects || []; } catch { return []; } };
  const pips = (got) => `<span class="pips" aria-hidden="true">${Array.from({ length: PER }, (_, i) => `<i style="${got && got[i] && got[i].t ? `--c:${RARITY[got[i].t].col}` : ''}" class="${got && got[i] ? 'on' : ''}"></i>`).join('')}</span>`;
  function tile(s, day, m) {
    const r = day[s.id], done = r && r.done;
    return `<li><a class="sub${done ? ' done' : ''}" href="#${s.id}" style="--c:${s.col}"><span class="bub" aria-hidden="true">${s.symbol}</span><b>${s.name}</b><small>${done ? `${num(r.m)} m today` : r ? `On question ${r.got.length + 1}` : m.best[s.id] ? `Best ${num(m.best[s.id])} m` : 'Dive in'}</small>${pips(r && r.got)}</a></li>`;
  }
  function menu() {
    stop(); document.body.className = 'is-menu'; document.title = 'Krillion | Fresh';
    const m = load(), day = m.days[today()] || {}, all = !!window.KRILL_PREVIEW, met = RARITY.slice(1).filter((_, i) => m.met[i + 1]).length, done = SUBS.filter((s) => day[s.id] && day[s.id].done);
    const mine = own(), a = SUBS.filter((s) => mine.includes(s.id)), b = SUBS.filter((s) => !mine.includes(s.id)), grid = (l) => `<ul class="subs">${l.map((s) => tile(s, day, m)).join('')}</ul>`;
    app.innerHTML = `
      <canvas class="surf" aria-hidden="true"></canvas>
      <header class="top"><h1 class="sr">Krillion</h1><p class="lede">Any right answer counts. The <b>rarer</b> it is, the <b>deeper</b> you dive.</p>
        <p class="today">Dive ${dayNo() + 1}. ${done.length ? `You’ve done ${done.length} today: ${num(done.reduce((n, s) => n + day[s.id].m, 0))} m down.` : 'Seven new questions a day in every subject.'}</p></header>
      ${a.length ? `<h2 class="sec">Your subjects</h2>${grid(a)}<h2 class="sec">Everything else</h2>${grid(b)}` : `<h2 class="sec">Pick a subject</h2>${grid(b)}`}
      <section class="ladder" aria-labelledby="lad"><h2 id="lad">Eight rarities</h2><p class="lede">You’ve met ${met} of 8. ${all ? 'In this preview you can tap any of them to watch.' : met ? 'Tap one you’ve met to watch it again.' : 'Give an answer and see who turns up.'}</p>
        <ol>${RARITY.slice(1).map((r, i) => `<li class="${m.met[i + 1] || all ? '' : 'unmet'}" style="--c:${r.col}"><button type="button" data-watch="${i + 1}" ${m.met[i + 1] || all ? '' : 'disabled'} aria-label="Watch ${r.n}"><canvas data-t="${i + 1}" data-px="190" aria-hidden="true"></canvas><i class="play" aria-hidden="true"></i></button><div><em>${num(r.pts * 10)} m</em><b>${r.n}</b><small>${r.say}${m.met[i + 1] ? `, met ${m.met[i + 1]}×` : ''}</small></div></li>`).join('')}</ol>
        <p class="small">We set how rare each answer is by hand: from the first thing anyone would say, to things past the syllabus. Each question has exactly one One in a Krillion, and we keep it secret until you find it. Rarity isn’t counted from other players. The idea comes from <a href="https://krillion.io" rel="noopener">krillion.io</a>; Fresh isn’t connected to it.</p></section>`;
    window.KrillSurface.mount($('.surf'), ['Krillion']); icons(); scrollTo(0, 0); onScroll(); app.querySelectorAll('[data-watch]').forEach((b) => { b.onclick = () => watch(+b.dataset.watch); });
  }
  const onScroll = () => {                             // the bar is clear over the sky and dark once the page is under the water
    const surf = $('.surf'); document.body.classList.toggle('is-sky', !!surf && !surf.classList.contains('under') && scrollY < surf.offsetHeight * .6 - 70);
    if (document.body.classList.contains('is-menu')) Sea.scroll(Math.min(1, Math.max(0, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))), scrollY);
  };
  addEventListener('scroll', onScroll, { passive: true });

  // a creature's moment, from the list on the menu
  const pop = (t) => { const R = RARITY[t]; return `<div class="pop t${t}" style="--c:${R.col}"><small>${R.say}</small><strong aria-label="${R.n}">${R.n.split(' ').map((w) => `<span class="w">${[...w].map((ch) => `<i>${ch}</i>`).join('')}</span>`).join(' ')}</strong><span>+${num(R.pts * 10)} m</span></div>`; };
  const letters = (r) => r.querySelectorAll('.pop i').forEach((x, i) => x.style.setProperty('--i', i));
  async function moment(tier, box) {                    // plays it with the rest of the page out of the way; the name lands when the moment says so
    document.body.classList.add('is-moment'); box.innerHTML = '<p class="tap">Tap to skip</p>';
    await Sea.meet(tier, () => { if (!box.isConnected) return; box.insertAdjacentHTML('afterbegin', pop(tier)); letters(box); chime(tier); }); document.body.classList.remove('is-moment');
  }
  async function watch(tier) {
    const y = scrollY, box = document.createElement('div'); box.className = 'show'; document.body.append(box); document.body.classList.add('is-show');
    Sea.at([0, 40, 180, 350, 700, 1500, 2600, 4200, 6400][tier]); Sea.hideKrill(true); await moment(tier, box); box.remove(); document.body.classList.remove('is-show');
    if (document.body.classList.contains('is-menu')) { scrollTo(0, y); onScroll(); app.querySelector(`[data-watch="${tier}"]`)?.focus({ preventScroll: true }); }
  }

  // ---------- a dive ----------
  let run = null, timer = 0;
  function stop() { document.body.classList.remove('is-moment'); clearInterval(timer); timer = 0; run = null; }
  async function subject(s) {
    stop(); document.body.className = 'is-game'; document.title = `${s.name} Krillion | Fresh`; scrollTo(0, 0); Sea.at(0);
    app.innerHTML = '<p class="wait">Filling the sea…</p>';
    let qs; try { qs = await bank(s); } catch { app.innerHTML = `<div class="card start lone"><h1>No signal down here</h1><p>The questions didn’t load. Check your connection and try again.</p><button class="btn" data-again>Try again</button></div>`; $('[data-again]').onclick = () => subject(s); return; }
    if (location.hash.slice(1) !== s.id) return;
    const r = (load().days[today()] || {})[s.id];
    if (r && r.done) return finish(s, qs, { ...r, daily: true, ids: r.ids });
    start(s, qs, r);
  }
  function split(name) {                               // a long name on two lines, as even as they can be
    const w = name.split(' '); if (name.length < 11 || w.length < 2) return [name]; let best = null;
    for (let i = 1; i < w.length; i++) { const l = [w.slice(0, i).join(' '), w.slice(i).join(' ')], n = Math.max(l[0].length, l[1].length); if (!best || n < best.n) best = { l, n }; } return best.l;
  }
  function start(s, qs, r) {
    const m = load();
    app.innerHTML = `<canvas class="surf" aria-hidden="true"></canvas><div class="start-room"></div><div class="card start"><h1 class="sr">${s.name}</h1><p class="kick">Dive ${dayNo() + 1}</p><h2>${r ? 'Keep diving?' : 'Seven questions, seven dives'}</h2>
      <p class="how">You get ${SECS} seconds for each. Give one right answer, and make it something <b>nobody else would think of</b>.</p>
      <button class="btn big" data-go>${r ? `Resume at question ${r.got.length + 1}` : 'Dive in'}</button>
      <div class="opts"><label><input type="checkbox" data-slow ${m.slow ? 'checked' : ''}> No timer</label><label><input type="checkbox" data-sound ${m.sound ? 'checked' : ''}> Sound</label></div>
      <p class="small">First dive of the day in each subject earns GIS Points.</p></div>`;
    Sea.hideKrill(true); window.KrillSurface.mount($('.surf'), split(s.name)); onScroll();
    $('[data-slow]').onchange = (e) => { m.slow = e.target.checked; save(); };
    $('[data-sound]').onchange = (e) => { m.sound = e.target.checked; save(); if (m.sound) chime(3); };
    $('[data-go]').onclick = () => {
      const ids = r ? r.ids : dailySet(s, qs.length);
      begin(s, qs, { daily: true, ids, got: r ? r.got : [], m: r ? r.m : 0, day: today() });
    };
  }
  function practice(s, qs) {
    const seen = ((load().days[today()] || {})[s.id] || {}).ids || [], order = shuffled(qs.length, String(Math.random()));
    begin(s, qs, { daily: false, ids: [...order.filter((i) => !seen.includes(i)), ...order.filter((i) => seen.includes(i))].slice(0, PER), got: [], m: 0 });
  }
  function keep() { if (!run.daily) return; const m = load(), d = (m.days[run.day] ||= {}); d[run.s.id] = { ids: run.ids, got: run.got, m: run.m, done: run.got.length >= PER ? 1 : 0 }; for (const k of Object.keys(m.days).sort().slice(0, -30)) delete m.days[k]; save(); }
  async function begin(s, qs, r) {
    const me = run = { ...r, s, qs }, surf = $('.surf'); Sea.at(run.m); scrollTo(0, 0);
    if (surf) { surf.classList.add('under'); $('.card')?.classList.add('away'); onScroll(); sound(() => { CUES.boom(); CUES.whoosh(); }); await Sea.plunge(); if (run !== me) return; }
    app.innerHTML = `<div class="hud"><p class="depth"><b data-depth>${num(run.m)}</b><span>m</span></p><p class="zone" data-zone>${zone(run.m)}</p><ol class="dots" aria-label="Questions">${run.ids.map((_, i) => `<li><span>${i + 1}</span></li>`).join('')}</ol></div><div class="stage" data-stage></div>`;
    onScroll(); dots(); ask();
  }
  function dots() {                                    // seven bubbles: what each question caught
    app.querySelectorAll('.dots li').forEach((li, i) => {
      const g = run.got[i]; li.className = g ? (g.t ? 'got' : 'lost') : i === run.got.length ? 'now' : ''; li.style.setProperty('--c', g && g.t ? RARITY[g.t].col : '');
      if (g && g.t && !li.querySelector('canvas')) { li.innerHTML = `<canvas data-t="${g.t}" data-px="36" aria-label="${RARITY[g.t].n}"></canvas>`; icons(li); }
    });
  }
  function ask() {
    Sea.hideKrill(false);
    const me = run, i = run.got.length, q = run.qs[run.ids[i]], slow = load().slow;
    $('[data-stage]').innerHTML = `<form class="card ask" autocomplete="off">${slow ? '' : `<div class="time" style="--s:${SECS}s"><i></i></div>`}<p class="kick">Question ${i + 1} of ${PER}</p><h2>${esc(q.q)}</h2>
      <div class="field"><input data-in type="text" aria-label="Your answer" placeholder="Your answer" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="go" maxlength="80"><button class="btn" type="submit">Dive</button></div>
      <p class="msg" data-msg role="status"></p><button class="skip" type="button" data-skip>Skip this one</button></form>`;
    const f = $('form'), inp = $('[data-in]'), msg = $('[data-msg]'), end = performance.now() + SECS * 1000; let over = false, tries = 0;
    inp.focus({ preventScroll: true });
    const done = (hit, typed) => { if (over || run !== me) return; over = true; clearInterval(timer); inp.blur(); reveal(q, hit, typed); };
    f.onsubmit = (e) => {
      e.preventDefault(); const v = inp.value.trim(); if (!v || over) return;
      const r = M.check(q, v); if (r.answer) return done(r.answer, v);
      tries++; msg.textContent = r.no ? `${r.no.name[0].toUpperCase() + r.no.name.slice(1)}? ${r.no.why.replace(/[.!]?$/, '.')} Try another.` : `“${v}” isn’t on our list. Try another.`;
      f.classList.remove('no'); void f.offsetWidth; f.classList.add('no'); inp.select();
    };
    $('[data-skip]').onclick = () => done(null, '');
    if (!slow) timer = setInterval(() => { const left = end - performance.now(); f.classList.toggle('hurry', left < 6000); if (left <= 0) { const v = inp.value.trim(), r = v ? M.check(q, v) : {}; done(r.answer || null, v); } }, 120);
  }
  async function reveal(q, hit, typed) {
    const me = run, st = $('[data-stage]'), R = hit && RARITY[hit.tier], from = run.m; run.m += R ? R.pts * 10 : 0;
    run.got.push(hit ? { a: hit.name, t: hit.tier } : { t: 0 });
    const m = load(), found = (m.gold[me.s.id] ||= []), key = q.q; if (hit) m.met[hit.tier] = (m.met[hit.tier] || 0) + 1; if (hit && hit.tier === 8 && !found.includes(key)) found.push(key);
    const secret = !found.includes(key) && q.answers.find((a) => a.tier === 8);
    save(); keep(); st.innerHTML = '';
    if (hit) {
      const d = $('[data-depth]'), z = $('[data-zone]');
      await Sea.dive(from, run.m, (v) => { if (run === me) { d.textContent = num(v); z.textContent = zone(v); } }); if (run !== me) return;
      dots(); await moment(hit.tier, st); if (run !== me) return;
    } else { dots(); chime(0); }
    Sea.hideKrill(true); const last = run.got.length >= PER, rarer = q.answers.filter((a) => a !== hit && a !== secret && a.tier > (hit ? hit.tier : 4)).sort((a, b) => b.tier - a.tier), pick = shuffled(rarer.length, q.q + typed).map((i) => rarer[i]).slice(0, 3).sort((a, b) => a.tier - b.tier);
    st.innerHTML = `<div class="card after${R ? '' : ' none'}" style="--c:${R ? R.col : '#c3d3c6'}">
      ${hit ? `<canvas class="big" data-t="${hit.tier}" data-px="150" aria-hidden="true"></canvas><p class="kick">${R.n}</p><h2>${esc(cap(hit.name))}</h2><p class="plus">+${num(R.pts * 10)} m</p>${rail(hit.tier)}` : `<p class="kick">No dive this time</p><h2>${typed ? 'Out of time' : 'That one got away'}</h2>`}
      <p class="note">${esc(q.note)}</p>
      ${secret ? `<div class="gold"><b>One in a Krillion</b>${hint(secret.name)}</div>` : ''}
      ${pick.length ? `<p class="lab">${hit ? 'Rarer ones you could have said' : 'You could have said'}</p><ul class="rar">${pick.map(chip).join('')}</ul>` : ''}
      <details><summary>${secret ? `The other ${q.answers.length - 1}` : `All ${q.answers.length}`} answers we take</summary>${RARITY.map((r, t) => (t && !(t === 8 && secret) ? group(q, t) : '')).join('')}<p class="small">Think one is wrong or missing? <a href="../contacts.html#subjects" target="_blank" rel="noopener">Tell us</a>.</p></details>
      <button class="btn big" data-next>${last ? 'See how deep you got' : 'Next question'}</button></div>`;
    icons(st); const nx = $('[data-next]'); nx.onclick = () => (last ? end() : ask()); nx.focus({ preventScroll: true });
  }
  const cap = (s) => (/^[a-z][a-z]/.test(s) ? s[0].toUpperCase() + s.slice(1) : s);
  const rail = (t) => `<ol class="rail" aria-hidden="true">${RARITY.slice(1).map((r, i) => `<li class="${i + 1 <= t ? 'on' : ''}" style="--c:${r.col}"></li>`).join('')}</ol>`;
  function hint(name) {                                // the secret answer as empty tiles, with its first letter
    const han = name.match(/^\p{Script=Han}+/u), n = han ? han[0] : name, w = n.split(/[\s-]+/), l = n.replace(/[^\p{L}\p{N}]/gu, '').length, first = n[0].toUpperCase();
    if (!/^\p{L}[\p{L}\s'’.-]*$/u.test(n) || l > 34) return `<p>Still hidden. It is ${l} characters long.</p>`;
    return `<p class="sr">Still hidden. It starts with ${first} and has ${l} ${han ? 'characters' : 'letters'}${w.length > 1 ? ` in ${w.length} words` : ''}.</p><div class="tiles" aria-hidden="true">${w.map((x, i) => `<span>${[...x.replace(/[^\p{L}]/gu, '')].map((_, j) => `<i>${i || j ? '' : first}</i>`).join('')}</span>`).join('')}</div><small aria-hidden="true">Still hidden</small>`;
  }
  const chip = (a) => `<li style="--c:${RARITY[a.tier].col}"><canvas data-t="${a.tier}" data-px="44" aria-hidden="true"></canvas><b>${esc(cap(a.name))}</b><small>${RARITY[a.tier].n}</small></li>`;
  const group = (q, t) => { const l = q.answers.filter((a) => a.tier === t); return l.length ? `<p class="grp" style="--c:${RARITY[t].col}"><b>${RARITY[t].n}</b> ${l.map((a) => esc(a.name)).join(', ')}</p>` : ''; };

  // ---------- the end of a dive ----------
  function gisPoints(got) { return got.reduce((n, g) => n + (g.t ? 1 : 0) + (g.t >= 6 ? 1 : 0), 0); }   // 1 for each right answer, 1 more for each very rare one
  async function end() {
    const { s, qs, daily, m: depth, got, ids } = run, m = load(), top = !m.best[s.id] || depth > m.best[s.id], had = !!m.best[s.id];
    if (top) m.best[s.id] = depth; save();
    let pts = 0; const want = gisPoints(got);
    if (daily && want && window.FreshPoints) { const before = window.FreshPoints.balance(); if (await window.FreshPoints.earn(s.points, want, 'Krillion daily dive', `krillion:${run.day}`)) pts = window.FreshPoints.balance() - before; }
    finish(s, qs, { ids, got, m: depth, daily }, { pts, best: top && had });
  }
  function finish(s, qs, r, x = {}) {
    stop(); document.body.className = 'is-game is-end'; Sea.at(r.m); Sea.hideKrill(true); scrollTo(0, 0);
    let sum = 0; const rows = r.got.map((g, i) => { sum += g.t ? RARITY[g.t].pts * 10 : 0; const R = RARITY[g.t]; return `<li style="--c:${R ? R.col : '#8aa39a'}">${g.t ? `<canvas data-t="${g.t}" data-px="76" aria-hidden="true"></canvas>` : '<span class="miss" aria-hidden="true"></span>'}<span><b>${g.t ? esc(cap(g.a)) : 'No answer'}</b><small>${esc(qs[r.ids[i]] ? qs[r.ids[i]].q : '')}</small></span><em>${num(sum)} m</em></li>`; }).join('');
    const rare = r.got.filter((g) => g.t === 8).length;
    app.innerHTML = `<div class="end"><p class="kick">${s.name}, ${r.daily ? `dive ${dayNo() + 1}` : 'practice dive'}</p><p class="total"><b data-count>${num(r.m)}</b><span>m</span></p><h1>${zone(r.m)}</h1>
      <p class="tags">${x.best ? '<span>New best</span>' : ''}${rare ? `<span class="gold">${rare} one in a krillion</span>` : ''}${x.pts ? `<span class="lime">+${x.pts} GIS Points</span>` : ''}</p>
      <div class="curve" data-curve></div>
      <ol class="log" aria-label="Your dive">${rows}</ol>
      <div class="acts"><button class="btn big" data-more>Practice dive</button><button class="btn ghost" data-copy>Copy result</button><a class="btn ghost" href="#">Other subjects</a></div>
      <p class="small">${r.daily ? `Next ${s.name} dive in ${untilNext()}.` : 'Practice dives don’t earn GIS Points. The daily one does.'}</p></div>`; onScroll();
    let top = ''; const box = $('[data-curve]');       // drawn a moment later, so the page is up before the made-up divers go in
    setTimeout(() => { if (!box.isConnected) return; const C = window.KrillCurve.of(r.ids.map((i) => qs[i]).filter(Boolean), s.id + r.ids.join()); top = window.KrillCurve.say(C.top(r.m)); box.innerHTML = curve(C, r.m, top); }, 60);
    icons(); $('[data-more]').onclick = () => practice(s, qs);
    $('[data-copy]').onclick = async (e) => {
      const t = `Krillion on Fresh: ${s.name}${r.daily ? ' #' + (dayNo() + 1) : ''}\n${num(r.m)} m, ${zone(r.m)}${top ? ` (${top.toLowerCase()}, estimated)` : ''}\n${r.got.map((g) => ['⬛', '🟢', '🐟', '🐢', '🔵', '🟣', '🦑', '🟠', '🦐'][g.t]).join('')}\ngisfresh.me/krillion`;
      try { await navigator.clipboard.writeText(t); e.target.textContent = 'Copied ✓'; } catch { e.target.textContent = 'Couldn’t copy'; }
    };
    if (!Sea.still) { const el = $('[data-count]'), t0 = performance.now(); (function up(n) { const p = Math.min(1, (n - t0) / 900); el.textContent = num(r.m * (1 - Math.pow(1 - p, 3))); if (p < 1 && el.isConnected) requestAnimationFrame(up); })(t0); }
  }
  function curve(C, m, top) {                           // how deep 12,000 made-up divers got on these questions, shallow to deep, with this dive marked
    const n = 71, y = C.line(n), pt = (i) => `${(i / (n - 1) * 300).toFixed(1)} ${(84 - y[i] * 74).toFixed(1)}`, x = Math.min(1, m / window.KrillCurve.MAX), k = x * (n - 1), i = Math.floor(k), h = 84 - (y[i] + ((y[i + 1] ?? y[i]) - y[i]) * (k - i)) * 74, all = y.map((_, j) => pt(j)).join('L');
    return `<p class="pct">${top}</p><svg viewBox="-8 0 316 90" role="img" aria-label="A curve of how deep simulated divers got. You are at ${num(m)} metres, ${top.toLowerCase()}."><defs><clipPath id="kc"><rect class="past" x="-8" width="${(x * 300 + 8).toFixed(1)}" height="90"/></clipPath></defs><path class="hill" d="M0 84L${all}L300 84Z"/><path class="hill mine" clip-path="url(#kc)" d="M0 84L${all}L300 84Z"/><path class="edge" d="M${all}"/><g class="me"><path d="M${(x * 300).toFixed(1)} 84V${h.toFixed(1)}"/><circle cx="${(x * 300).toFixed(1)}" cy="${h.toFixed(1)}" r="6"/></g></svg>
      <p class="ends"><span>0 m</span><span>7,000 m</span></p><p class="small">An estimate: we simulated 12,000 students answering these same questions. They aren’t real players.</p>`;
  }
  const untilNext = () => { const n = new Date(), e = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1), min = Math.max(1, Math.round((e - n) / 6e4)); return min >= 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min} min`; };

  function route() { const s = SUBS.find((x) => x.id === location.hash.slice(1)); s ? subject(s) : menu(); }
  addEventListener('hashchange', route); route();
  window.Krillion = { dailySet, gisPoints };
})();
