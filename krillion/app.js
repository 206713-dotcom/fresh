// Krillion on Fresh: one valid answer to each of seven questions, and the rarer it is the deeper the krill dives.
// A daily dive for every subject (the same seven for everyone, by date), and practice dives as often as you like.
// There is no server: how rare an answer is was set by hand in data/<subject>.txt. Everything is saved in this
// browser under fresh:krillion:v1. After the idea of krillion.io; the questions, creatures and code are Fresh's own.
(function () {
  const V = '1', KEY = 'fresh:krillion:v1', PER = 7, SECS = 25, FIRST = [2026, 11, 22];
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
  const zone = (m) => ZONES.filter((z) => m >= z[0]).pop()[1];
  const app = document.getElementById('app'), $ = (s, r = app) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const num = (n) => Math.round(n).toLocaleString('en-GB');
  let mem = null;
  const load = () => { if (mem) return mem; try { mem = JSON.parse(localStorage.getItem(KEY)); } catch {} if (!mem || typeof mem !== 'object') mem = {}; mem.days ||= {}; mem.best ||= {}; mem.met ||= {}; return mem; };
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

  // ---------- sound (off until the student turns it on) ----------
  let ac = null;
  function chime(tier) {
    if (!load().sound) return;
    try {
      ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
      const N = [[330], [330, 392], [330, 415, 494], [330, 415, 494, 659], [294, 370, 440, 587, 740], [262, 330, 392, 523, 659, 784], [220, 277, 330, 440, 554, 659, 880], [262, 330, 392, 523, 659, 784, 1047, 1319, 1568]][tier - 1] || [196, 165];
      N.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), at = ac.currentTime + i * .085; o.type = tier > 5 ? 'triangle' : 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.13, at + .015); g.gain.exponentialRampToValueAtTime(.0008, at + .55 + tier * .06); o.connect(g).connect(ac.destination); o.start(at); o.stop(at + 1.2); });
    } catch {}
  }

  // ---------- the menu ----------
  function icons(r = app) { r.querySelectorAll('canvas[data-t]').forEach((x) => Sea.icon(x, +x.dataset.t, +x.dataset.px || 56)); }
  function mineFirst() {
    let own = []; try { own = (JSON.parse(localStorage.getItem('fresh-me')) || {}).subjects || []; } catch {}
    return [...SUBS].sort((a, b) => own.includes(b.id) - own.includes(a.id));
  }
  function menu() {
    stop(); document.body.className = 'is-menu'; document.title = 'Krillion | Fresh';
    const m = load(), day = m.days[today()] || {}, met = RARITY.slice(1).filter((_, i) => m.met[i + 1]).length;
    app.innerHTML = `
      <header class="top"><p class="kick">Dive ${dayNo() + 1} · new questions every day</p><h1>Krillion</h1>
        <p class="lede">Seven questions. Any right answer counts, but the <b>rarer</b> it is, the <b>deeper</b> you dive.</p></header>
      <ul class="subs">${mineFirst().map((s) => { const r = day[s.id], done = r && r.done; return `<li><a class="sub" href="#${s.id}"><span class="sy" aria-hidden="true">${s.symbol}</span><span class="nm"><b>${s.name}</b><small>${done ? `${num(r.m)} m today` : r ? `Question ${r.got.length + 1} of ${PER}` : m.best[s.id] ? `Best ${num(m.best[s.id])} m` : 'Not dived yet'}</small></span><span class="go">${done ? 'Done ✓' : r ? 'Resume' : 'Dive'}</span></a></li>`; }).join('')}</ul>
      <section class="ladder" aria-labelledby="lad"><h2 id="lad">Eight rarities</h2><p class="lede">You’ve met ${met} of 8.</p>
        <ol>${RARITY.slice(1).map((r, i) => `<li class="${m.met[i + 1] ? '' : 'unmet'}" style="--c:${r.col}"><canvas data-t="${i + 1}" data-px="84" aria-hidden="true"></canvas><span><b>${r.n}</b><small>${r.say}</small></span><em>${num(r.pts * 10)} m${m.met[i + 1] ? `<small>met ${m.met[i + 1]}×</small>` : ''}</em></li>`).join('')}</ol>
        <p class="small">We set how rare each answer is by hand: from the first thing anyone would say, to things past the syllabus. It isn’t counted from other players. The idea comes from <a href="https://krillion.io" rel="noopener">krillion.io</a>; Fresh isn’t connected to it.</p></section>`;
    icons(); scrollTo(0, 0); onScroll();
  }
  const onScroll = () => { if (document.body.classList.contains('is-menu')) Sea.scroll(Math.min(1, Math.max(0, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)))); };
  addEventListener('scroll', onScroll, { passive: true });

  // ---------- a dive ----------
  let run = null, timer = 0;
  function stop() { clearInterval(timer); timer = 0; run = null; }
  async function subject(s) {
    stop(); document.body.className = 'is-game'; document.title = `${s.name} Krillion | Fresh`; scrollTo(0, 0); Sea.at(0);
    app.innerHTML = '<p class="wait">Filling the sea…</p>';
    let qs; try { qs = await bank(s); } catch { app.innerHTML = `<div class="card start"><h1>No signal down here</h1><p>The questions didn’t load. Check your connection and try again.</p><button class="btn" data-again>Try again</button></div>`; $('[data-again]').onclick = () => subject(s); return; }
    if (location.hash.slice(1) !== s.id) return;
    const r = (load().days[today()] || {})[s.id];
    if (r && r.done) return finish(s, qs, { ...r, daily: true, ids: r.ids });
    start(s, qs, r);
  }
  function start(s, qs, r) {
    const m = load();
    app.innerHTML = `<div class="card start"><p class="kick">${s.name} · dive ${dayNo() + 1}</p><h1>${r ? 'Keep diving?' : 'Ready to dive?'}</h1>
      <ul class="how"><li><b>${PER} questions</b>, ${SECS} seconds each.</li><li>Give <b>one right answer</b>. If it isn’t on our list, try another.</li><li>Go for something <b>nobody else would think of</b>.</li></ul>
      <button class="btn big" data-go>${r ? `Resume at question ${r.got.length + 1}` : 'Start the dive'}</button>
      <div class="opts"><label><input type="checkbox" data-slow ${m.slow ? 'checked' : ''}> No timer</label><label><input type="checkbox" data-sound ${m.sound ? 'checked' : ''}> Sound</label></div>
      <p class="small">First dive of the day in each subject earns GIS Points.</p></div>`;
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
  function begin(s, qs, r) {
    run = { ...r, s, qs }; Sea.at(run.m);
    app.innerHTML = `<div class="hud"><ol class="dots" aria-label="Questions">${run.ids.map(() => '<li></li>').join('')}</ol><p class="depth"><b data-depth>${num(run.m)}</b><span>m</span></p><p class="zone" data-zone>${zone(run.m)}</p></div><div class="stage" data-stage></div>`;
    dots(); ask();
  }
  function dots() { app.querySelectorAll('.dots li').forEach((li, i) => { const g = run.got[i]; li.className = g ? 'got' : i === run.got.length ? 'now' : ''; li.style.setProperty('--c', g && g.t ? RARITY[g.t].col : ''); }); }
  function ask() {
    Sea.hideKrill(false);
    const me = run, i = run.got.length, q = run.qs[run.ids[i]], slow = load().slow;
    $('[data-stage]').innerHTML = `<form class="card ask" autocomplete="off"><p class="kick">Question ${i + 1} of ${PER}</p><h2>${esc(q.q)}</h2>
      <div class="field"><input data-in type="text" aria-label="Your answer" placeholder="Your answer" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="go" maxlength="80"><button class="btn" type="submit">Dive</button></div>
      ${slow ? '' : `<div class="time" style="--s:${SECS}s"><i></i></div>`}<p class="msg" data-msg role="status"></p><button class="skip" type="button" data-skip>Skip this one</button></form>`;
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
    if (hit) { const m = load(); m.met[hit.tier] = (m.met[hit.tier] || 0) + 1; }
    save(); keep(); st.innerHTML = '';
    if (hit) {
      const d = $('[data-depth]'), z = $('[data-zone]');
      await Sea.dive(from, run.m, (v) => { if (run === me) { d.textContent = num(v); z.textContent = zone(v); } }); if (run !== me) return;
      dots(); chime(hit.tier); try { if (hit.tier > 5 && navigator.vibrate) navigator.vibrate(hit.tier === 8 ? [30, 40, 30, 40, 90] : 35); } catch {}
      st.innerHTML = `<div class="pop t${hit.tier}" style="--c:${R.col}"><small>${R.say}</small><strong>${R.n}</strong><span>+${num(R.pts * 10)} m</span></div>`;
      await Sea.meet(hit.tier); if (run !== me) return;
    } else { dots(); chime(0); }
    Sea.hideKrill(true); const last = run.got.length >= PER, rarer = q.answers.filter((a) => a !== hit && a.tier > (hit ? hit.tier : 4)).sort((a, b) => b.tier - a.tier), pick = shuffled(rarer.length, q.q + typed).map((i) => rarer[i]).slice(0, 3).sort((a, b) => a.tier - b.tier);
    st.innerHTML = `<div class="card after" style="--c:${R ? R.col : '#c3d3c6'}">
      ${hit ? `<div class="hit"><canvas data-t="${hit.tier}" data-px="72" aria-hidden="true"></canvas><div><p class="kick">${R.n} · +${num(R.pts * 10)} m</p><h2>${esc(cap(hit.name))}</h2></div></div>` : `<p class="kick">No dive this time</p><h2>${typed ? 'Out of time' : 'That one got away'}</h2>`}
      <p class="note">${esc(q.note)}</p>
      ${pick.length ? `<p class="lab">${hit ? 'Rarer ones you could have said' : 'You could have said'}</p><ul class="rar">${pick.map(chip).join('')}</ul>` : ''}
      <details><summary>All ${q.answers.length} answers we take</summary>${RARITY.map((r, t) => (t ? group(q, t) : '')).join('')}<p class="small">Think one is wrong or missing? <a href="../contacts.html#subjects" target="_blank" rel="noopener">Tell us</a>.</p></details>
      <button class="btn big" data-next>${last ? 'See how deep you got' : 'Next question'}</button></div>`;
    icons(st); const nx = $('[data-next]'); nx.onclick = () => (last ? end() : ask()); nx.focus({ preventScroll: true });
  }
  const cap = (s) => (/^[a-z][a-z]/.test(s) ? s[0].toUpperCase() + s.slice(1) : s);
  const chip = (a) => `<li style="--c:${RARITY[a.tier].col}"><i></i>${esc(cap(a.name))}<small>${RARITY[a.tier].n}</small></li>`;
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
    let sum = 0; const rows = r.got.map((g, i) => { sum += g.t ? RARITY[g.t].pts * 10 : 0; const R = RARITY[g.t]; return `<li style="--c:${R ? R.col : '#8aa39a'}">${g.t ? `<canvas data-t="${g.t}" data-px="52" aria-hidden="true"></canvas>` : '<span class="miss" aria-hidden="true">–</span>'}<span><small>${esc(qs[r.ids[i]] ? qs[r.ids[i]].q : '')}</small><b>${g.t ? esc(cap(g.a)) : 'No answer'}</b></span><em>${g.t ? '+' + num(R.pts * 10) + ' m' : '0 m'}<small>${num(sum)} m</small></em></li>`; }).join('');
    const rare = r.got.filter((g) => g.t === 8).length;
    app.innerHTML = `<div class="card end"><p class="kick">${s.name} · ${r.daily ? `dive ${dayNo() + 1}` : 'practice dive'}</p><p class="total"><b data-count>${num(r.m)}</b> m</p><h1>${zone(r.m)}</h1>
      <p class="tags">${x.best ? '<span>New best</span>' : ''}${rare ? `<span class="gold">${rare} one in a krillion</span>` : ''}${x.pts ? `<span class="lime">+${x.pts} GIS Points</span>` : ''}</p>
      <ol class="log">${rows}</ol>
      <div class="acts"><button class="btn big" data-more>Practice dive</button><button class="btn ghost" data-copy>Copy result</button><a class="btn ghost" href="#">Other subjects</a></div>
      <p class="small">${r.daily ? `Next ${s.name} dive in ${untilNext()}.` : 'Practice dives don’t earn GIS Points. The daily one does.'}</p></div>`;
    icons(); $('[data-more]').onclick = () => practice(s, qs);
    $('[data-copy]').onclick = async (e) => {
      const t = `Krillion on Fresh: ${s.name}${r.daily ? ' #' + (dayNo() + 1) : ''}\n${num(r.m)} m, ${zone(r.m)}\n${r.got.map((g) => ['⬛', '🟢', '🐟', '🐢', '🔵', '🟣', '🦑', '🟠', '🦐'][g.t]).join('')}\ngisfresh.me/krillion`;
      try { await navigator.clipboard.writeText(t); e.target.textContent = 'Copied ✓'; } catch { e.target.textContent = 'Couldn’t copy'; }
    };
    if (!Sea.still) { const el = $('[data-count]'), t0 = performance.now(); (function up(n) { const p = Math.min(1, (n - t0) / 900); el.textContent = num(r.m * (1 - Math.pow(1 - p, 3))); if (p < 1 && el.isConnected) requestAnimationFrame(up); })(t0); }
  }
  const untilNext = () => { const n = new Date(), e = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1), min = Math.max(1, Math.round((e - n) / 6e4)); return min >= 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min} min`; };

  function route() { const s = SUBS.find((x) => x.id === location.hash.slice(1)); s ? subject(s) : menu(); }
  addEventListener('hashchange', route); route();
  window.Krillion = { dailySet, gisPoints };
})();
