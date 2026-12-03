// Fresh Class: a classroom mode on every subject site (except Physics).
// One small "Class" button, bottom-right above GIS Points. Nothing else loads until it is pressed, so pages stay light.
// Opening it loads the subject's pack (class/<subject>.js) and shows, in its own shadow root:
//   Raid (a boss-battle quiz game with upgrades, solo or teams), Activity (sort / order / match),
//   Teacher tools (timer, random picker, groups, scoreboard, Do Now, Exit ticket) and a Lesson plan.
// Add to a page with:  <script src="(path to the Fresh root)/fresh-class.js" data-subject="<id>" defer></script>
(() => {
  const me = document.currentScript;
  if (!me || window.FreshClass) return;
  const root = new URL('./', me.src);
  const V = '1';
  const subject = me.dataset.subject;
  const packs = {};
  let waiting = null;

  window.FreshClass = {
    register(pack) { packs[pack.id] = pack; if (waiting) { waiting(pack); waiting = null; } },
    open: () => open(),
  };
  if (!subject || window.top !== window) return;   // embedded frames get no second button

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = (n) => Math.floor(Math.random() * n);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem('fresh:class:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('fresh:class:' + k, JSON.stringify(v)); } catch {} },
  };

  // ---------- the button ----------
  let host, shadow, pack, ui = {};
  function button() {
    const b = document.createElement('div');
    b.style.cssText = 'position:fixed;right:max(.85rem,env(safe-area-inset-right));bottom:calc(max(.85rem,env(safe-area-inset-bottom)) + 3.3rem);z-index:89';   // stacked above the GIS Points button; Ask Freshly owns bottom-left
    const s = b.attachShadow({ mode: 'open' });
    s.innerHTML = `<style>
      button{font:600 .8rem/1 system-ui,sans-serif;display:flex;align-items:center;gap:.45rem;padding:.6rem .85rem;border-radius:999px;
        border:1px solid rgba(255,255,255,.18);background:#192e28;color:#fffefa;cursor:pointer;box-shadow:0 6px 22px rgba(10,25,20,.28);
        transition:transform .18s ease, opacity .22s ease}
      button:hover{transform:translateY(-2px)} button:focus-visible{outline:3px solid #9fd8b9;outline-offset:2px}
      i{font-style:normal;width:1.25rem;height:1.25rem;border-radius:50%;display:grid;place-items:center;background:#fffefa;color:#192e28;font-size:.72rem}
      :host(.tuck) button{transform:translateY(calc(100% + 40px));opacity:0;pointer-events:none}
      @media (pointer:coarse){button{min-height:44px}}
    </style><button type="button" aria-label="Open Fresh Class: classroom games and teacher tools"><i>▶</i>Class</button>`;
    s.querySelector('button').addEventListener('click', open);
    // follow the site's own "tuck away while scrolling" state, as the GIS Points button does
    new MutationObserver(() => b.classList.toggle('tuck', document.documentElement.classList.contains('fresh-tuck')))
      .observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    document.body.append(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', button, { once: true }); else button();

  function load() {
    if (packs[subject]) return Promise.resolve(packs[subject]);
    return new Promise((ok, fail) => {
      waiting = ok;
      const s = document.createElement('script');
      s.src = new URL('class/' + subject + '.js?v=' + V, root).href;
      s.onerror = () => fail(new Error('pack'));
      document.head.append(s);
    });
  }

  async function open() {
    if (host) { host.hidden = false; lockScroll(true); ui.dialog.focus(); resumeRaid(); return; }
    try { pack = await load(); } catch { alert('Fresh Class could not load. Check your connection and try again.'); return; }
    build();
  }
  function close() {
    host.hidden = true; lockScroll(false); stopLoop();   // the lesson timer keeps running while the class works on the site
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }
  let oldOverflow = '';
  function lockScroll(on) {
    if (on) { oldOverflow = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden'; }
    else document.documentElement.style.overflow = oldOverflow;
  }

  // ---------- the overlay ----------
  function build() {
    const t = pack.theme;
    host = document.createElement('div');
    host.style.cssText = 'position:fixed;inset:0;z-index:2147483000';
    shadow = host.attachShadow({ mode: 'open' });
    shadow.innerHTML = `<style>${css(t)}</style>
      <section class="fc" role="dialog" aria-modal="true" aria-label="Fresh Class: ${esc(pack.name)}" tabindex="-1">
        <header>
          <div class="brand"><span class="glyph">${esc(t.glyph)}</span><span><small>Fresh Class</small>${esc(pack.name)}</span></div>
          <nav role="tablist">
            <button role="tab" data-tab="raid">Raid</button>
            <button role="tab" data-tab="activity">Activity</button>
            <button role="tab" data-tab="tools">Teacher tools</button>
            <button role="tab" data-tab="lesson">Lesson plan</button>
          </nav>
          <div class="win">
            <button class="icon" data-act="full" aria-label="Full screen for the projector" title="Full screen">⛶</button>
            <button class="icon" data-act="close" aria-label="Close Fresh Class" title="Close (Esc)">✕</button>
          </div>
        </header>
        <main>
          <div class="pane" data-pane="raid"></div>
          <div class="pane" data-pane="activity"></div>
          <div class="pane" data-pane="tools"></div>
          <div class="pane" data-pane="lesson"></div>
        </main>
      </section>`;
    document.body.append(host);
    ui.dialog = shadow.querySelector('.fc');
    ui.dialog.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-tab]'); if (tab) return show(tab.dataset.tab);
      const act = e.target.closest('[data-act]')?.dataset.act;
      if (act === 'close') close();
      if (act === 'full') (document.fullscreenElement ? document.exitFullscreen() : host.requestFullscreen?.())?.catch?.(() => {});
    });
    ui.dialog.addEventListener('keydown', onKey);
    lockScroll(true);
    renderRaidSetup(); renderActivity(0); renderTools(); renderLesson();
    show('raid');
    ui.dialog.focus();
  }

  let tab = 'raid';
  function show(name) {
    tab = name;
    for (const b of shadow.querySelectorAll('[data-tab]')) b.setAttribute('aria-selected', b.dataset.tab === name);
    for (const p of shadow.querySelectorAll('[data-pane]')) p.hidden = p.dataset.pane !== name;
    if (name === 'raid') resumeRaid(); else stopLoop();
  }
  const pane = (n) => shadow.querySelector(`[data-pane="${n}"]`);

  function onKey(e) {
    if (e.key === 'Escape') { if (!document.fullscreenElement) close(); return; }
    if (tab !== 'raid' || !game?.optBtns || e.target.matches('input,textarea,select')) return;
    if (/^[1-4]$/.test(e.key) && game.state === 'ask') { const b = game.optBtns[+e.key - 1]; if (b) b.click(); }
    if ((e.key === ' ' || e.key === 'Enter') && game.state === 'shown' && !e.target.matches('button')) { e.preventDefault(); next(); }
  }

  // ---------- Raid: setup ----------
  let game = null;
  function renderRaidSetup() {
    stopLoop(); game = null;
    const best = store.get(pack.id + ':best', 0);
    const p = pane('raid');
    p.innerHTML = `<div class="setup">
      <div class="hero-card">
        <canvas class="preview" aria-hidden="true"></canvas>
        <p class="kicker">Boss Raid</p>
        <h2>${esc(pack.bosses[0].name)} is waiting.</h2>
        <p>Answer questions to attack. Three in a row unlocks <b>${esc(pack.moves[1])}</b>, six unlocks <b>${esc(pack.moves[2])}</b>.
          Beat a boss to earn coins for upgrades. Wrong answers let the boss strike back.</p>
        ${best ? `<p class="muted">Best on this device: ${best} damage.</p>` : ''}
      </div>
      <form class="opts">
        <fieldset><legend>Who is playing?</legend>
          <label><input type="radio" name="mode" value="solo" checked> Whole class or one player</label>
          <label><input type="radio" name="mode" value="teams"> Teams take turns</label>
        </fieldset>
        <fieldset class="teams" disabled><legend>Teams</legend>
          <label>How many <select name="teams"><option>2</option><option selected>3</option><option>4</option></select></label>
        </fieldset>
        <fieldset><legend>Time per question</legend>
          <label><select name="time"><option value="20">20 seconds</option><option value="30" selected>30 seconds</option><option value="45">45 seconds</option><option value="0">No timer</option></select></label>
        </fieldset>
        <fieldset><legend>Topic</legend>
          <label><select name="topic"><option value="">All topics</option>${[...new Set(pack.questions.map((q) => q.t))].map((t) => `<option>${esc(t)}</option>`).join('')}</select></label>
        </fieldset>
        <button class="primary big" type="submit">Start the raid ▶</button>
      </form></div>`;
    const f = p.querySelector('form');
    f.addEventListener('change', () => { f.querySelector('.teams').disabled = f.mode.value !== 'teams'; });
    // a live look at the first boss, drawn by the same scene code as the raid
    game = { state: 'preview', fx: [], hp: 1, max: 1, up: {}, streak: 0, boss: 0, shake: 0, flash: 0, bossHitT: -9e9, heroHitT: -9e9, spawnT: now(), cv: p.querySelector('.preview') };
    initScene(); resumeRaid();
    f.addEventListener('submit', (e) => { e.preventDefault(); stopLoop(); startRaid({ teams: f.mode.value === 'teams' ? +f.teams.value : 0, time: +f.time.value, topic: f.topic.value }); });
  }

  const TEAM = [['Red', '#ff6b6b'], ['Blue', '#5aa9ff'], ['Gold', '#ffc94a'], ['Green', '#59d98e']];
  function startRaid(o) {
    const pool = pack.questions.filter((q) => !o.topic || q.t === o.topic);
    game = {
      o, pool, deck: shuffle(pool), boss: 0, hp: 0, max: 0, hearts: 5, streak: 0, coins: 0, dealt: 0, turn: 0,
      teams: o.teams ? TEAM.slice(0, o.teams).map(([n, c]) => ({ n, c, dmg: 0 })) : null,
      up: { dmg: 0, crit: 0, shield: 0, time: 0 }, state: 'ask', fx: [], shake: 0, flash: 0, hit: 0, bossHitT: -9, heroHitT: -9,
    };
    setBoss(0);
    const p = pane('raid');
    p.innerHTML = `<div class="stage">
        <canvas aria-hidden="true"></canvas>
        <div class="hud">
          <div class="bossbar"><b class="bname"></b><div class="bar"><i></i></div><small class="bhp"></small></div>
          <div class="side"><span class="hearts" aria-label="Lives"></span><span class="streak"></span><span class="coins"></span></div>
          <div class="teamline"></div>
        </div>
      </div>
      <div class="ask">
        <div class="tbar"><i></i></div>
        <p class="who"></p>
        <h3 class="q" aria-live="polite"></h3>
        <div class="choices"></div>
        <div class="fb" role="status"></div>
        <div class="row end"><button class="ghost" data-raid="quit">End raid</button><button class="primary" data-raid="next" hidden>Next ▶</button></div>
      </div>`;
    p.querySelector('[data-raid="next"]').addEventListener('click', next);
    p.querySelector('[data-raid="quit"]').addEventListener('click', () => results(false));
    game.cv = p.querySelector('canvas');
    initScene();
    ask();
    resumeRaid();
  }
  function setBoss(i) {
    game.boss = i;
    const b = pack.bosses[i % pack.bosses.length];
    game.max = Math.round((b.hp || 120) * Math.pow(1.5, Math.floor(i / pack.bosses.length)));   // after the last boss, the cycle repeats tougher
    game.hp = game.max; game.dead = false; game.spawnT = now();
  }
  const bossOf = () => pack.bosses[game.boss % pack.bosses.length];
  const tier = () => (game.streak >= 6 ? 2 : game.streak >= 3 ? 1 : 0);

  function hud() {
    const p = pane('raid'), b = bossOf();
    p.querySelector('.bname').textContent = b.name + (game.boss >= pack.bosses.length ? ' +' + Math.floor(game.boss / pack.bosses.length) : '');
    p.querySelector('.bar i').style.width = (100 * game.hp / game.max) + '%';
    p.querySelector('.bhp').textContent = `${Math.max(0, game.hp)} / ${game.max}`;
    p.querySelector('.hearts').textContent = game.teams ? '' : '♥'.repeat(game.hearts) + '♡'.repeat(Math.max(0, 5 - game.hearts));
    p.querySelector('.hearts').hidden = !!game.teams;
    p.querySelector('.streak').textContent = game.streak ? `🔥 ${game.streak} · ${pack.moves[tier()]}` : pack.moves[0];
    p.querySelector('.coins').textContent = `◎ ${game.coins}` + (game.up.shield ? ` · 🛡 ${game.up.shield}` : '');
    p.querySelector('.teamline').innerHTML = game.teams ? game.teams.map((t, i) => `<span style="--c:${t.c}" class="${i === game.turn ? 'on' : ''}">${t.n} ${t.dmg}</span>`).join('') : '';
  }

  function ask() {
    if (!game.deck.length) game.deck = shuffle(game.pool);
    const q = game.q = game.deck.pop();
    const opts = shuffle([q.a, ...q.w.slice(0, 3)]);
    game.state = 'ask';
    const p = pane('raid');
    p.querySelector('.who').innerHTML = game.teams ? `<span style="color:${game.teams[game.turn].c}">●</span> ${game.teams[game.turn].n} team's turn · ${esc(q.t)}` : esc(q.t);
    p.querySelector('.q').textContent = q.q;
    const box = p.querySelector('.choices');
    box.innerHTML = '';
    game.optBtns = opts.map((o, i) => {
      const b = document.createElement('button');
      b.className = 'choice'; b.innerHTML = `<kbd>${i + 1}</kbd><span>${esc(o)}</span>`;
      b.addEventListener('click', () => answer(o, b));
      box.append(b); return b;
    });
    p.querySelector('.fb').innerHTML = '';
    p.querySelector('[data-raid="next"]').hidden = true;
    hud();
    const secs = game.o.time ? game.o.time + game.up.time * 5 : 0;
    game.deadline = secs ? now() + secs * 1000 : 0; game.secs = secs;
    game.optBtns[0]?.focus({ preventScroll: true });
  }

  function answer(choice, btn) {
    if (game.state !== 'ask') return;
    game.state = 'shown';
    const q = game.q, right = choice === q.a;
    for (const b of game.optBtns) { b.disabled = true; if (b.querySelector('span').textContent === q.a) b.classList.add('right'); }
    if (btn && !right) btn.classList.add('wrong');
    const fb = pane('raid').querySelector('.fb');
    let line;
    if (right) {
      game.streak++;
      const t = tier();
      const fast = game.deadline ? Math.max(0, (game.deadline - now()) / (game.secs * 1000)) : 0.5;
      const crit = Math.random() < (t ? 0.2 : 0.08) + game.up.crit * 0.08;
      let dmg = Math.round((10 + game.up.dmg * 4) * [1, 1.6, 2.6][t] * (1 + fast * 0.5) * (crit ? 2 : 1));
      game.coins += 2 + t;
      game.dealt += dmg;
      if (game.teams) game.teams[game.turn].dmg += dmg;
      game.hp = Math.max(0, game.hp - dmg);   // count it now; the scene catches up when the shot lands
      attack(t, dmg, crit);
      line = `<b class="ok">${crit ? 'Critical! ' : ''}${esc(pack.moves[t])} hits for ${dmg}.</b>`;
    } else {
      game.streak = 0;
      if (game.teams) { game.hp = Math.min(game.max, game.hp + Math.round(game.max * 0.05)); line = `<b class="no">${btn ? 'Not quite' : 'Time is up'}. ${esc(bossOf().name)} heals.</b>`; }
      else if (game.up.shield) { game.up.shield--; line = `<b class="no">${btn ? 'Not quite' : 'Time is up'}. Your shield blocks ${esc(bossOf().attack)}.</b>`; }
      else { game.hearts--; line = `<b class="no">${btn ? 'Not quite' : 'Time is up'}. ${esc(bossOf().name)} uses ${esc(bossOf().attack)}!</b>`; }
      strike();
    }
    fb.innerHTML = `${line}<p><b>Answer:</b> ${esc(q.a)}</p>${q.why ? `<p class="why">${esc(q.why)}</p>` : ''}`;
    hud();
    const nx = pane('raid').querySelector('[data-raid="next"]');
    nx.hidden = false; nx.focus(); nx.scrollIntoView({ block: 'nearest' });
  }

  function next() {
    if (game.state !== 'shown') return;
    if (!game.teams && game.hearts <= 0) return results(false);
    if (game.hp <= 0) return victory();
    if (game.teams) game.turn = (game.turn + 1) % game.teams.length;
    ask();
  }

  function victory() {
    game.state = 'shop';
    const n = game.boss + 1;
    game.coins += 10;
    const claim = 'raid-' + new Date().toISOString().slice(0, 10) + '-' + n;
    let earned = Promise.resolve(false);
    if (window.FreshPoints && n <= 3 && !window.FreshPoints.hasClaim(pack.points, claim)) earned = window.FreshPoints.earn(pack.points, 5, 'Fresh Class raid: boss ' + n, claim);
    const shop = [
      ['dmg', 'Sharper attacks', '+4 base damage', 12],
      ['crit', 'Critical focus', '+8% critical chance', 10],
      ['shield', 'Shield', 'Blocks one boss strike', 8],
      ['time', 'More time', '+5 seconds per question', 6],
    ];
    if (!game.teams) shop.push(['heart', 'Heal', '+1 life', 8]);
    const p = pane('raid').querySelector('.ask');
    const nextBoss = pack.bosses[(game.boss + 1) % pack.bosses.length];
    const draw = () => {
      p.innerHTML = `<div class="shop"><p class="kicker">Boss ${n} defeated</p>
        <h3>${esc(bossOf().name)} falls. Next: ${esc(nextBoss.name)}.</h3>
        <p class="muted earned"></p>
        <p>Spend coins on upgrades. You have <b>◎ ${game.coins}</b>.</p>
        <div class="cards">${shop.map(([k, name, d, c]) => `<button class="card" data-buy="${k}" ${game.coins < c ? 'disabled' : ''}><b>${name}</b><span>${d}</span><em>◎ ${c}${k !== 'heart' && game.up[k] ? ' · owned ' + game.up[k] : ''}</em></button>`).join('')}</div>
        <div class="row end"><button class="ghost" data-raid="quit">End raid</button><button class="primary" data-raid="go">Fight ${esc(nextBoss.name)} ▶</button></div></div>`;
      earned.then((ok) => { const e = p.querySelector('.earned'); if (e && ok) e.textContent = '+5 GIS Points'; });
      p.querySelectorAll('[data-buy]').forEach((b) => b.addEventListener('click', () => {
        const item = shop.find((s) => s[0] === b.dataset.buy);
        if (game.coins < item[3]) return;
        game.coins -= item[3];
        if (item[0] === 'heart') game.hearts = Math.min(5, game.hearts + 1); else game.up[item[0]]++;
        burst(game.W * 0.2, game.H * 0.75, pack.theme.accent, 18);
        draw(); hud();
      }));
      p.querySelector('[data-raid="quit"]').addEventListener('click', () => results(true));
      p.querySelector('[data-raid="go"]').addEventListener('click', () => {
        setBoss(game.boss + 1);
        p.innerHTML = `<div class="tbar"><i></i></div><p class="who"></p><h3 class="q" aria-live="polite"></h3><div class="choices"></div><div class="fb" role="status"></div>
          <div class="row end"><button class="ghost" data-raid="quit">End raid</button><button class="primary" data-raid="next" hidden>Next ▶</button></div>`;
        p.querySelector('[data-raid="next"]').addEventListener('click', next);
        p.querySelector('[data-raid="quit"]').addEventListener('click', () => results(false));
        ask();
      });
      p.querySelector('[data-raid="go"]').focus({ preventScroll: true });
    };
    draw();
    for (let i = 0; i < 4; i++) setTimeout(() => game && burst(game.W * (0.55 + Math.random() * 0.3), game.H * (0.25 + Math.random() * 0.3), i % 2 ? pack.theme.accent : '#fff', 30), i * 180);
  }

  function results(won) {
    game.state = 'over';
    const best = Math.max(store.get(pack.id + ':best', 0), game.dealt);
    store.set(pack.id + ':best', best);
    const p = pane('raid').querySelector('.ask');
    const teams = game.teams ? game.teams.slice().sort((a, b) => b.dmg - a.dmg) : null;
    p.innerHTML = `<div class="shop"><p class="kicker">${won || game.boss ? 'Raid complete' : 'Raid over'}</p>
      <h3>${teams ? `${esc(teams[0].n)} team wins with ${teams[0].dmg} damage!` : `Bosses defeated: ${game.boss + (game.hp <= 0 ? 1 : 0)} · Damage: ${game.dealt}`}</h3>
      ${teams ? `<ol class="rank">${teams.map((t) => `<li style="--c:${t.c}">${t.n} <b>${t.dmg}</b></li>`).join('')}</ol>` : `<p class="muted">Best on this device: ${best} damage.</p>`}
      <div class="row end"><button class="primary" data-raid="again">Play again</button></div></div>`;
    p.querySelector('[data-raid="again"]').addEventListener('click', renderRaidSetup);
    p.querySelector('[data-raid="again"]').focus({ preventScroll: true });
  }

  // ---------- Raid: the scene (canvas) ----------
  const now = () => performance.now();
  let raf = 0, last = 0;
  function initScene() {
    const g = game, t = pack.theme;
    g.motes = Array.from({ length: reduce ? 14 : 34 }, () => ({ x: Math.random(), y: Math.random(), z: 0.4 + Math.random() * 0.8, r: Math.random() * 6.28, s: (Math.random() - 0.5) * 0.4 }));
    g.chars = Array.from(t.chars || t.glyph);   // whole characters, not UTF-16 halves
    g.glow = sprite(t.accent); g.white = sprite('#ffffff'); g.red = sprite('#ff5a5a');
    resize();
  }
  function sprite(color) {   // pre-rendered soft glow: cheaper than shadowBlur every frame
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, color); gr.addColorStop(0.35, color + 'aa'); gr.addColorStop(1, color + '00');
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return c;
  }
  function resize() {
    const g = game; if (!g?.cv) return;
    const r = g.cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5);
    g.W = r.width; g.H = r.height; g.cv.width = Math.round(r.width * d); g.cv.height = Math.round(r.height * d);
    g.ctx = g.cv.getContext('2d'); g.ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  addEventListener('resize', () => { if (host && !host.hidden) resize(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopLoop(); else if (host && !host.hidden && tab === 'raid') resumeRaid(); });
  function resumeRaid() { if (!game?.cv || raf || host.hidden) return; resize(); last = now(); raf = requestAnimationFrame(frame); }
  function stopLoop() { cancelAnimationFrame(raf); raf = 0; }

  function bossPos() { const g = game; return [g.W * 0.68, g.H * 0.48]; }
  function heroPos(i = 0, n = 1) { const g = game; return [g.W * (0.12 + (n > 1 ? i * 0.07 : 0.04)), g.H * (0.7 - (n > 1 ? (i % 2) * 0.12 : 0))]; }

  function attack(t, dmg, crit) {
    const g = game, n = g.teams ? g.teams.length : 1, i = g.teams ? g.turn : 0;
    const [hx, hy] = heroPos(i, n), [bx, by] = bossPos();
    const shots = t === 0 ? 1 : t === 1 ? 3 : 1;
    for (let k = 0; k < shots; k++) g.fx.push({ k: t === 2 ? 'beam' : 'bolt', x: hx, y: hy, tx: bx + (k - (shots - 1) / 2) * 26, ty: by + (k - 1) * 14, t0: now() + k * 90, d: t === 2 ? 520 : 420, onHit: k === 0 ? () => {
      if (g.hp <= 0) g.dead = true; g.bossHitT = now(); g.shake = crit || t === 2 ? 14 : 7; g.flash = t === 2 ? 0.5 : 0.25;
      burst(bx, by, pack.theme.accent, t === 2 ? 46 : 22); burst(bx, by, '#ffffff', crit ? 20 : 8);
      g.fx.push({ k: 'num', x: bx + (Math.random() - 0.5) * 40, y: by - 60, txt: (crit ? '✦' : '') + dmg, t0: now(), d: 1100, big: crit || t === 2 });
      hud();
    } : null });
  }
  function strike() {
    const g = game, [bx, by] = bossPos(), n = g.teams ? g.teams.length : 1, [hx, hy] = heroPos(g.teams ? g.turn : 0, n);
    g.fx.push({ k: 'enemy', x: bx, y: by, tx: hx, ty: hy, t0: now(), d: 480, onHit: () => { g.heroHitT = now(); g.shake = 10; burst(hx, hy, '#ff5a5a', 20); } });
  }
  function burst(x, y, c, n) {
    const g = game; if (!g) return;
    if (reduce) n = Math.ceil(n / 4);
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = 60 + Math.random() * 260; g.fx.push({ k: 'spark', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t0: now(), d: 500 + Math.random() * 500, c }); }
  }

  function frame(t) {
    raf = requestAnimationFrame(frame);
    const g = game; if (!g?.ctx) return;
    const dt = Math.min(0.05, (t - last) / 1000); last = t;
    const x = g.ctx, W = g.W, H = g.H, th = pack.theme;
    // time bar + timeout
    if (g.state === 'ask' && g.deadline) {
      const left = Math.max(0, g.deadline - t);
      const bar = pane('raid').querySelector('.tbar i'); if (bar) bar.style.width = (100 * left / (g.secs * 1000)) + '%';
      if (!left) answer(null, null);
    }
    x.save();
    if (g.shake > 0.3) { x.translate((Math.random() - 0.5) * g.shake, (Math.random() - 0.5) * g.shake); g.shake *= 0.86; }
    // sky
    const bg = x.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, th.bg[0]); bg.addColorStop(1, th.bg[1]);
    x.fillStyle = bg; x.fillRect(-20, -20, W + 40, H + 40);
    motif(x, W, H, t / 1000);
    // floor glow
    const fl = x.createRadialGradient(W * 0.5, H * 1.05, 10, W * 0.5, H * 1.05, W * 0.6);
    fl.addColorStop(0, th.accent + '40'); fl.addColorStop(1, th.accent + '00'); x.fillStyle = fl; x.fillRect(0, 0, W, H);
    drawBoss(x, t / 1000);
    drawHeroes(x, t / 1000);
    drawFx(x, t, dt);
    x.restore();
    if (g.flash > 0.01) { x.fillStyle = `rgba(255,255,255,${g.flash})`; x.fillRect(0, 0, W, H); g.flash *= 0.85; }
  }

  // Background motifs: each subject feels different, all cheap (a few dozen shapes).
  function motif(x, W, H, s) {
    const g = game, th = pack.theme, m = th.motif;
    x.save();
    x.strokeStyle = th.accent; x.fillStyle = th.accent;
    if (m === 'grid' || m === 'map' || m === 'chart') {
      x.globalAlpha = 0.09; x.lineWidth = 1; const step = 38, off = (s * 8) % step;
      x.beginPath(); for (let i = -step; i < W + step; i += step) { x.moveTo(i + off, 0); x.lineTo(i + off, H); } for (let j = 0; j < H; j += step) { x.moveTo(0, j); x.lineTo(W, j); } x.stroke();
      if (m === 'map') { x.globalAlpha = 0.16; for (let r = 1; r < 6; r++) { x.beginPath(); for (let a = 0; a <= 6.3; a += 0.2) { const rr = r * 34 + Math.sin(a * 3 + r) * 10; x.lineTo(W * 0.3 + Math.cos(a) * rr * 1.6, H * 0.35 + Math.sin(a) * rr); } x.stroke(); } }
      if (m === 'chart') { x.globalAlpha = 0.22; x.lineWidth = 2; x.beginPath(); for (let i = 0; i <= 40; i++) { const px = (i / 40) * W; x.lineTo(px, H * (0.55 - 0.25 * Math.sin(i * 0.35 + s * 0.8) * Math.cos(i * 0.11))); } x.stroke(); }
    }
    for (const p of g.motes) {
      const px = ((p.x + s * 0.012 * p.s) % 1 + 1) % 1 * W, py = ((p.y - s * 0.01 * p.z) % 1 + 1) % 1 * H, r = 6 + p.z * 10;
      x.globalAlpha = 0.12 + p.z * 0.12;
      x.save(); x.translate(px, py); x.rotate(p.r + s * p.s);
      switch (m) {
        case 'cells': x.beginPath(); x.ellipse(0, 0, r * 1.4, r, 0, 0, 6.28); x.stroke(); x.beginPath(); x.arc(r * 0.3, 0, r * 0.35, 0, 6.28); x.fill(); break;
        case 'atoms': x.beginPath(); x.arc(0, 0, r * 0.3, 0, 6.28); x.fill(); for (let k = 0; k < 3; k++) { x.beginPath(); x.ellipse(0, 0, r * 1.5, r * 0.5, k * 1.05, 0, 6.28); x.stroke(); } break;
        case 'gears': gear(x, r, 8); break;
        case 'stars': x.beginPath(); for (let k = 0; k < 10; k++) { const a = k * 0.628, rr = k % 2 ? r * 0.4 : r; x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } x.closePath(); x.fill(); break;
        case 'waves': x.beginPath(); for (let k = -r * 2; k <= r * 2; k += 3) x.lineTo(k, Math.sin(k / 4 + s * 2) * r * 0.3); x.stroke(); break;
        case 'hex': x.beginPath(); for (let k = 0; k < 6; k++) x.lineTo(Math.cos(k * 1.047) * r, Math.sin(k * 1.047) * r); x.closePath(); x.stroke(); break;
        case 'chars': x.font = `${Math.round(r * 1.8)}px Georgia, serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
          x.fillText(g.chars[Math.floor(p.x * 997) % g.chars.length], 0, 0);   // letters / numbers / code / scroll
          break;
        default: x.beginPath(); x.arc(0, 0, r * 0.18, 0, 6.28); x.fill(); x.fillRect(-r * 0.6, -0.5, r * 1.2, 1); x.fillRect(-0.5, -r * 0.6, 1, r * 1.2);   // grid / map / chart: survey markers
      }
      x.restore();
    }
    x.restore();
  }
  function gear(x, r, teeth) {
    x.beginPath();
    for (let k = 0; k < teeth * 2; k++) { const a = (k / (teeth * 2)) * 6.283, rr = k % 2 ? r * 0.75 : r; x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    x.closePath(); x.stroke(); x.beginPath(); x.arc(0, 0, r * 0.3, 0, 6.28); x.stroke();
  }

  // Bosses: five drawn shapes, each tinted by the subject's own colours.
  function drawBoss(x, s) {
    const g = game, b = bossOf(), th = pack.theme;
    if (g.dead) return dying(x, s);
    const [cx, cy] = bossPos();
    const spawn = Math.min(1, (now() - g.spawnT) / 700), R = Math.min(g.W, g.H) * 0.2 * (0.4 + 0.6 * easeOut(spawn));
    const hurt = Math.max(0, 1 - (now() - g.bossHitT) / 260), rage = g.hp < g.max * 0.4, col = b.color || th.boss;
    const bob = Math.sin(s * 1.6) * 6;
    x.save(); x.globalAlpha = 0.35; x.fillStyle = '#000'; x.beginPath(); x.ellipse(cx, cy + R * 1.35, R * (1.05 - bob / 60), R * 0.2, 0, 0, 6.28); x.fill(); x.restore();
    x.save(); x.translate(cx + hurt * 10 * Math.sin(s * 80), cy + bob);
    x.globalAlpha = 0.55 + 0.25 * Math.sin(s * 2); x.drawImage(rage ? g.red : g.glow, -R * 1.9, -R * 1.9, R * 3.8, R * 3.8); x.globalAlpha = 1;
    const body = x.createRadialGradient(-R * 0.3, -R * 0.35, R * 0.1, 0, 0, R * 1.1);
    body.addColorStop(0, '#ffffff'); body.addColorStop(0.18, col); body.addColorStop(1, shade(col, -0.55));
    x.fillStyle = body; x.strokeStyle = shade(col, 0.35); x.lineWidth = 2;
    const spd = rage ? 2 : 1;
    switch (b.look) {
      case 'crystal': x.beginPath(); for (let k = 0; k < 6; k++) x.lineTo(Math.cos(k * 1.047 + s * 0.2) * R * 0.62, Math.sin(k * 1.047 + s * 0.2) * R * 0.62); x.closePath(); x.fill(); x.stroke();
        for (let k = 0; k < 7; k++) { const a = k * 0.898 + s * 0.4 * spd, rr = R * (0.75 + 0.25 * Math.sin(k * 2.3)); x.save(); x.rotate(a); x.beginPath(); x.moveTo(0, -rr * 1.25); x.lineTo(rr * 0.32, 0); x.lineTo(0, rr * 0.3); x.lineTo(-rr * 0.32, 0); x.closePath(); x.fill(); x.stroke(); x.restore(); } break;
      case 'machine': x.save(); x.rotate(s * 0.6 * spd); x.lineWidth = R * 0.12; x.strokeStyle = shade(col, -0.2); gear(x, R * 1.05, 10); x.restore(); x.beginPath(); roundRect(x, -R * 0.7, -R * 0.6, R * 1.4, R * 1.2, R * 0.2); x.fill(); x.stroke(); break;
      case 'eye': for (let k = 0; k < 8; k++) { const a = k * 0.785 + Math.sin(s + k) * 0.2; x.save(); x.rotate(a); x.lineWidth = R * 0.12; x.strokeStyle = shade(col, -0.3); x.beginPath(); x.moveTo(R * 0.6, 0); x.quadraticCurveTo(R * 1.2, Math.sin(s * 2 * spd + k) * R * 0.4, R * 1.55, Math.sin(s * 3 + k) * R * 0.2); x.stroke(); x.restore(); } x.beginPath(); x.arc(0, 0, R * 0.8, 0, 6.28); x.fill(); x.stroke(); break;
      case 'serpent': for (let k = 9; k >= 0; k--) { const px = -k * R * 0.28, py = Math.sin(s * 2.4 * spd - k * 0.7) * R * 0.45, rr = R * (0.62 - k * 0.04); x.save(); x.translate(px, py); if (k) { x.fillStyle = shade(col, k % 2 ? -0.45 : -0.2); x.beginPath(); x.moveTo(-rr * 0.2, -rr * 0.9); x.lineTo(rr * 0.15, -rr * 1.35); x.lineTo(rr * 0.4, -rr * 0.8); x.fill(); } x.fillStyle = body; x.beginPath(); x.arc(0, 0, rr, 0, 6.28); x.fill(); if (k) { x.strokeStyle = shade(col, -0.5); x.globalAlpha = 0.5; x.lineWidth = rr * 0.18; x.beginPath(); x.arc(0, 0, rr * 0.72, -1.2, 1.2); x.stroke(); x.globalAlpha = 1; } x.restore(); } break;
      default: x.beginPath(); for (let a = 0; a <= 6.3; a += 0.15) { const rr = R * (1 + 0.08 * Math.sin(a * 5 + s * 3 * spd) + 0.05 * Math.sin(a * 3 - s * 2)); x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } x.closePath(); x.fill(); x.stroke();
    }
    x.save(); x.globalAlpha = 0.22; x.fillStyle = '#fff'; x.beginPath(); x.ellipse(-R * 0.35, -R * 0.5, R * 0.32, R * 0.16, -0.5, 0, 6.28); x.fill(); x.restore();
    // face: eyes, angry brows (angrier when low on health), and the subject's glyph as a crest
    const ex = 0, ey = b.look === 'crystal' ? -R * 0.05 : -R * 0.12;
    const blink = (s % 4) > 3.88 ? 0.15 : 1;
    for (const side of b.look === 'eye' ? [0] : [-1, 1]) {
      const sx = ex + side * R * 0.3, er = b.look === 'eye' ? R * 0.42 : R * 0.16;
      x.fillStyle = '#fff'; x.beginPath(); x.ellipse(sx, ey, er, er * blink, 0, 0, 6.28); x.fill();
      x.fillStyle = rage ? '#ff3b3b' : '#111'; x.beginPath(); x.arc(sx - er * 0.35, ey + er * 0.15, er * 0.45 * blink, 0, 6.28); x.fill();
      x.fillStyle = '#fff'; x.beginPath(); x.arc(sx - er * 0.5, ey - er * 0.05, er * 0.13, 0, 6.28); x.fill();
      if (side) { const tilt = rage ? 0.55 : 0.32; x.strokeStyle = shade(col, -0.7); x.lineWidth = er * 0.35; x.lineCap = 'round'; x.beginPath(); x.moveTo(sx - side * er * 1.1, ey - er * 1.25 - tilt * er); x.lineTo(sx + side * er * 0.9, ey - er * 1.1 + tilt * er); x.stroke(); }
    }
    x.fillStyle = 'rgba(255,255,255,.92)'; x.font = `700 ${Math.round(R * 0.38)}px Georgia, serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(th.glyph, 0, R * 0.42);
    if (hurt > 0) { x.globalCompositeOperation = 'lighter'; x.globalAlpha = hurt * 0.6; x.drawImage(g.white, -R, -R, R * 2, R * 2); }
    x.restore();
  }
  function dying(x, s) {
    const g = game, [cx, cy] = bossPos(), k = Math.min(1, (now() - g.bossHitT) / 900);
    x.save(); x.globalAlpha = 1 - k; x.translate(cx, cy); x.scale(1 + k * 0.6, 1 + k * 0.6);
    x.drawImage(g.white, -120, -120, 240, 240); x.restore();
  }
  function drawHeroes(x, s) {
    const g = game, th = pack.theme, n = g.teams ? g.teams.length : 1;
    for (let i = 0; i < n; i++) {
      const [hx, hy] = heroPos(i, n), active = !g.teams || i === g.turn, hurt = active ? Math.max(0, 1 - (now() - g.heroHitT) / 400) : 0;
      const c = g.teams ? g.teams[i].c : th.accent, r = active ? 24 : 18, t = tier();
      x.save(); x.translate(hx + hurt * 8 * Math.sin(s * 70), hy + Math.sin(s * 2 + i) * 5);
      x.globalAlpha = active ? 0.9 : 0.4; x.drawImage(g.glow, -r * 2.6, -r * 2.6, r * 5.2, r * 5.2);
      if (active && t) { x.globalAlpha = 0.8; x.strokeStyle = c; x.lineWidth = 2; for (let k = 0; k < t * 2 + 1; k++) { x.beginPath(); x.arc(0, 0, r + 8 + k * 6, s * (2 + k) + k, s * (2 + k) + k + 2); x.stroke(); } }
      x.globalAlpha = 1;
      const gr = x.createRadialGradient(-r * 0.3, -r * 0.3, 2, 0, 0, r); gr.addColorStop(0, '#fff'); gr.addColorStop(1, c);
      x.fillStyle = gr; x.beginPath(); x.arc(0, 0, r, 0, 6.28); x.fill();
      x.fillStyle = shade(c, -0.6); x.font = `700 ${r}px Georgia, serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(th.glyph, 0, 1);
      if (g.up.shield && !g.teams) { x.strokeStyle = '#bfe6ff'; x.globalAlpha = 0.6; x.lineWidth = 3; x.beginPath(); x.arc(0, 0, r + 14, 0, 6.28); x.stroke(); }
      if (hurt) { x.globalCompositeOperation = 'lighter'; x.globalAlpha = hurt; x.drawImage(g.red, -r * 2, -r * 2, r * 4, r * 4); }
      x.restore();
    }
  }
  function drawFx(x, t, dt) {
    const g = game, th = pack.theme;
    g.fx = g.fx.filter((f) => {
      const k = (t - f.t0) / f.d; if (k < 0) return true; if (k >= 1) { f.onHit?.(); return false; }
      if ((f.k === 'bolt' || f.k === 'enemy' || f.k === 'beam') && k > 0.92 && f.onHit) { f.onHit(); f.onHit = null; }
      x.save();
      if (f.k === 'bolt' || f.k === 'enemy') {
        const e = easeIn(k), px = f.x + (f.tx - f.x) * e, py = f.y + (f.ty - f.y) * e - Math.sin(k * 3.14) * 60, spr = f.k === 'enemy' ? g.red : g.glow;
        x.globalCompositeOperation = 'lighter';
        for (let j = 0; j < 5; j++) { const kk = Math.max(0, e - j * 0.04); x.globalAlpha = 1 - j * 0.18; const s = 34 - j * 5; x.drawImage(spr, f.x + (f.tx - f.x) * kk - s / 2, f.y + (f.ty - f.y) * kk - Math.sin(Math.max(0, k - j * 0.04) * 3.14) * 60 - s / 2, s, s); }
        x.globalAlpha = 1; x.drawImage(g.white, px - 9, py - 9, 18, 18);
      } else if (f.k === 'beam') {
        const w = Math.sin(k * 3.14) * 22;
        x.globalCompositeOperation = 'lighter'; x.lineCap = 'round';
        x.strokeStyle = th.accent; x.globalAlpha = 0.5; x.lineWidth = w * 2; x.beginPath(); x.moveTo(f.x, f.y); x.lineTo(f.tx, f.ty); x.stroke();
        x.strokeStyle = '#fff'; x.globalAlpha = 0.9; x.lineWidth = w * 0.5; x.stroke();
      } else if (f.k === 'spark') {
        f.x += f.vx * dt; f.y += f.vy * dt; f.vx *= 0.95; f.vy = f.vy * 0.95 + 160 * dt;
        x.globalCompositeOperation = 'lighter'; x.globalAlpha = 1 - k; x.fillStyle = f.c; x.fillRect(f.x - 2, f.y - 2, 4, 4);
      } else if (f.k === 'num') {
        x.globalAlpha = k < 0.8 ? 1 : (1 - k) * 5; x.font = `800 ${f.big ? 46 : 32}px system-ui, sans-serif`; x.textAlign = 'center';
        x.lineWidth = 5; x.strokeStyle = 'rgba(0,0,0,.55)'; const y = f.y - easeOut(k) * 50;
        x.strokeText(f.txt, f.x, y); x.fillStyle = f.big ? '#ffe066' : '#fff'; x.fillText(f.txt, f.x, y);
      }
      x.restore(); return true;
    });
  }
  const easeOut = (k) => 1 - Math.pow(1 - k, 3), easeIn = (k) => k * k;
  function roundRect(x, a, b, w, h, r) { x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16), f = (c) => Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt);
    return '#' + [n >> 16, (n >> 8) & 255, n & 255].map((c) => f(c).toString(16).padStart(2, '0')).join('');
  }

  // ---------- Activity: sort / order / match ----------
  function renderActivity(i) {
    const list = pack.activities || [], a = list[i], p = pane('activity');
    if (!a) { p.innerHTML = '<p class="muted pad">No activity yet for this subject.</p>'; return; }
    const pick = list.length > 1 ? `<div class="pills">${list.map((x, j) => `<button class="pill" data-act-i="${j}" aria-pressed="${i === j}">${esc(x.title)}</button>`).join('')}</div>` : '';
    p.innerHTML = `<div class="act">${pick}<p class="kicker">${{ sort: 'Sort it', order: 'Put in order', match: 'Match up' }[a.type]}</p>
      <h2>${esc(a.title)}</h2><p>${esc(a.prompt)}</p><div class="board"></div>
      <div class="row"><button class="primary" data-check>Check</button><button class="ghost" data-reset>Shuffle again</button><span class="score" role="status"></span></div></div>`;
    p.querySelectorAll('[data-act-i]').forEach((b) => b.addEventListener('click', () => renderActivity(+b.dataset.actI)));
    p.querySelector('[data-reset]').addEventListener('click', () => renderActivity(i));
    const board = p.querySelector('.board'), score = p.querySelector('.score');
    let check;
    if (a.type === 'order') {
      let items = shuffle(a.items);
      const draw = () => { board.innerHTML = `<ol class="order">${items.map((it, k) => `<li data-k="${k}"><span>${esc(it)}</span><button aria-label="Move up" data-mv="-1">▲</button><button aria-label="Move down" data-mv="1">▼</button></li>`).join('')}</ol>`; };
      board.addEventListener('click', (e) => { const b = e.target.closest('[data-mv]'); if (!b) return; const k = +b.closest('li').dataset.k, j = k + +b.dataset.mv; if (j < 0 || j >= items.length) return; [items[k], items[j]] = [items[j], items[k]]; draw(); board.querySelector(`li[data-k="${j}"] [data-mv="${b.dataset.mv}"]`)?.focus(); score.textContent = ''; });
      draw();
      check = () => { let ok = 0; board.querySelectorAll('li').forEach((li, k) => { const r = items[k] === a.items[k]; ok += r; li.className = r ? 'right' : 'wrong'; }); return ok; };
    } else if (a.type === 'sort') {
      const items = shuffle(a.items), placed = new Map(); let sel = null;
      const draw = () => {
        board.innerHTML = `<div class="tray">${items.filter((it) => !placed.has(it[0])).map((it) => `<button class="chip ${sel === it[0] ? 'sel' : ''}" data-it="${esc(it[0])}">${esc(it[0])}</button>`).join('') || '<span class="muted">All placed. Press Check.</span>'}</div>
          <div class="buckets">${a.groups.map((gname, gi) => `<div class="bucket" data-g="${gi}" role="button" tabindex="0" aria-label="Put the selected card in ${esc(gname)}"><h4>${esc(gname)}</h4>${[...placed].filter(([, v]) => v === gi).map(([it]) => `<button class="chip in" data-out="${esc(it)}" title="Send back">${esc(it)}</button>`).join('')}</div>`).join('')}</div>`;
      };
      const drop = (gi) => { if (sel == null) return; placed.set(sel, gi); sel = null; score.textContent = ''; draw(); };
      board.addEventListener('click', (e) => {
        const it = e.target.closest('[data-it]'), out = e.target.closest('[data-out]'), bk = e.target.closest('[data-g]');
        if (it) { sel = it.dataset.it; draw(); return; }
        if (out) { placed.delete(out.dataset.out); draw(); return; }
        if (bk) drop(+bk.dataset.g);
      });
      board.addEventListener('keydown', (e) => { const bk = e.target.closest('[data-g]'); if (bk && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); drop(+bk.dataset.g); } });
      draw();
      check = () => { let ok = 0; board.querySelectorAll('[data-out]').forEach((c) => { const want = a.items.find((it) => it[0] === c.dataset.out)[1], r = placed.get(c.dataset.out) === want; ok += r; c.classList.add(r ? 'right' : 'wrong'); }); return ok; };
    } else {
      const left = shuffle(a.items.map((x) => x[0])), right = shuffle(a.items.map((x) => x[1])), pairs = new Map(); let selL = null;
      const draw = () => {
        board.innerHTML = `<div class="match"><div>${left.map((l) => `<button class="chip ${selL === l ? 'sel' : ''} ${pairs.has(l) ? 'done' : ''}" data-l="${esc(l)}">${esc(l)}${pairs.has(l) ? ` <small>→ ${esc(pairs.get(l))}</small>` : ''}</button>`).join('')}</div>
          <div>${right.map((r) => `<button class="chip ${[...pairs.values()].includes(r) ? 'done' : ''}" data-r="${esc(r)}">${esc(r)}</button>`).join('')}</div></div>`;
      };
      board.addEventListener('click', (e) => {
        const l = e.target.closest('[data-l]'), r = e.target.closest('[data-r]');
        if (l) { selL = l.dataset.l; pairs.delete(selL); score.textContent = ''; draw(); return; }
        if (r && selL) { for (const [k, v] of pairs) if (v === r.dataset.r) pairs.delete(k); pairs.set(selL, r.dataset.r); selL = null; draw(); }
      });
      draw();
      check = () => { let ok = 0; board.querySelectorAll('[data-l]').forEach((b) => { const r = pairs.get(b.dataset.l) === a.items.find((x) => x[0] === b.dataset.l)[1]; ok += r; b.classList.add(r ? 'right' : 'wrong'); }); return ok; };
    }
    p.querySelector('[data-check]').addEventListener('click', () => {
      const ok = check(), all = a.items.length;
      score.textContent = ok === all ? `All ${all} correct!` : `${ok} of ${all} correct. Fix the red ones and check again.`;
      if (ok === all && window.FreshPoints) {
        const claim = 'activity-' + i + '-' + new Date().toISOString().slice(0, 10);
        if (!window.FreshPoints.hasClaim(pack.points, claim)) window.FreshPoints.earn(pack.points, 5, 'Fresh Class activity: ' + a.title, claim).then((x) => { if (x) score.textContent += ' +5 GIS Points.'; });
      }
    });
  }

  // ---------- Teacher tools ----------
  let timer = { left: 300, total: 300, run: false, id: 0 };
  function renderTools() {
    const p = pane('tools');
    p.innerHTML = `<div class="tools">
      <section class="tool timer"><h3>Timer</h3><div class="clock" aria-live="off">5:00</div><div class="tbar"><i></i></div>
        <div class="row">${[1, 3, 5, 10].map((m) => `<button class="pill" data-min="${m}">${m} min</button>`).join('')}</div>
        <div class="row"><button class="primary" data-timer="go">Start</button><button class="ghost" data-timer="reset">Reset</button></div></section>
      <section class="tool picker"><h3>Random picker</h3>
        <label>Class list (one name per line, saved on this device only)<textarea rows="5" spellcheck="false">${esc(store.get('names', []).join('\n'))}</textarea></label>
        <div class="pick" aria-live="polite">—</div>
        <div class="row"><button class="primary" data-pick>Pick a student</button><label class="inline"><input type="checkbox" data-norepeat checked> No repeats</label></div>
        <div class="row"><label class="inline">Group size <select data-gsize>${[2, 3, 4, 5, 6].map((n) => `<option ${n === 3 ? 'selected' : ''}>${n}</option>`).join('')}</select></label><button class="ghost" data-groups>Make groups</button></div>
        <div class="groups"></div></section>
      <section class="tool board2"><h3>Team scoreboard</h3><div class="teams2"></div><div class="row"><button class="ghost" data-sreset>Reset scores</button></div></section>
      <section class="tool quick"><h3>Quick quizzes</h3>
        <p>Show questions on the board. Students write answers, then you reveal.</p>
        <div class="row"><button class="primary" data-quiz="5">Do Now (5 questions)</button><button class="primary" data-quiz="3">Exit ticket (3 questions)</button></div>
        <div class="quizbox"></div></section></div>`;
    // timer
    const clock = p.querySelector('.clock'), bar = p.querySelector('.timer .tbar i'), go = p.querySelector('[data-timer="go"]');
    const draw = () => { clock.textContent = `${Math.floor(timer.left / 60)}:${String(timer.left % 60).padStart(2, '0')}`; bar.style.width = (100 * timer.left / timer.total) + '%'; go.textContent = timer.run ? 'Pause' : 'Start'; clock.classList.toggle('done', !timer.left); };
    ui.drawTimer = draw;
    p.querySelectorAll('[data-min]').forEach((b) => b.addEventListener('click', () => { timer.total = timer.left = +b.dataset.min * 60; timerTick(false); draw(); }));
    go.addEventListener('click', () => { if (!timer.left) timer.left = timer.total; timerTick(!timer.run); draw(); });
    p.querySelector('[data-timer="reset"]').addEventListener('click', () => { timerTick(false); timer.left = timer.total; draw(); });
    draw();
    // picker
    const ta = p.querySelector('textarea'), out = p.querySelector('.pick');
    const names = () => ta.value.split('\n').map((s) => s.trim()).filter(Boolean);
    ta.addEventListener('input', () => store.set('names', names()));
    let used = [];
    p.querySelector('[data-pick]').addEventListener('click', () => {
      const all = names(); if (!all.length) { out.textContent = 'Add names first.'; return; }
      const nr = p.querySelector('[data-norepeat]').checked;
      let left = nr ? all.filter((n) => !used.includes(n)) : all;
      if (!left.length) { used = []; left = all; }
      const pick = left[rand(left.length)]; used.push(pick);
      if (reduce) { out.textContent = pick; return; }
      let k = 0; const spin = setInterval(() => { out.textContent = all[rand(all.length)]; if (++k > 12) { clearInterval(spin); out.textContent = pick; out.animate?.([{ transform: 'scale(1.25)' }, { transform: 'scale(1)' }], 300); } }, 60);
    });
    p.querySelector('[data-groups]').addEventListener('click', () => {
      const all = shuffle(names()), size = +p.querySelector('[data-gsize]').value, gs = [];
      for (let i = 0; i < all.length; i += size) gs.push(all.slice(i, i + size));
      if (gs.length > 1 && gs[gs.length - 1].length < Math.ceil(size / 2)) { const lastG = gs.pop(); lastG.forEach((n, i) => gs[i % gs.length].push(n)); }
      p.querySelector('.groups').innerHTML = gs.length ? gs.map((g, i) => `<div class="grp"><b>Group ${i + 1}</b>${g.map(esc).join(', ')}</div>`).join('') : '<p class="muted">Add names first.</p>';
    });
    // scoreboard
    let sc = store.get('scores', [0, 0, 0, 0]);
    const drawS = () => { p.querySelector('.teams2').innerHTML = TEAM.map(([n, c], i) => `<div class="team" style="--c:${c}"><b>${n}</b><span>${sc[i]}</span><button aria-label="${n} minus one" data-s="${i}" data-d="-1">−</button><button aria-label="${n} plus one" data-s="${i}" data-d="1">+</button></div>`).join(''); store.set('scores', sc); };
    p.querySelector('.teams2').addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (!b) return; sc[+b.dataset.s] = Math.max(0, sc[+b.dataset.s] + +b.dataset.d); drawS(); });
    p.querySelector('[data-sreset]').addEventListener('click', () => { sc = [0, 0, 0, 0]; drawS(); });
    drawS();
    // quizzes
    p.querySelectorAll('[data-quiz]').forEach((b) => b.addEventListener('click', () => {
      const qs = shuffle(pack.questions).slice(0, +b.dataset.quiz), box = p.querySelector('.quizbox');
      box.innerHTML = `<ol class="quiz">${qs.map((q) => `<li><p>${esc(q.q)}</p><details><summary>Reveal answer</summary><p><b>${esc(q.a)}</b></p>${q.why ? `<p class="why">${esc(q.why)}</p>` : ''}</details></li>`).join('')}</ol>
        <div class="row"><button class="ghost" data-revall>Reveal all</button></div>`;
      box.querySelector('[data-revall]').addEventListener('click', () => box.querySelectorAll('details').forEach((d) => (d.open = true)));
    }));
  }
  function timerTick(on) {
    clearInterval(timer.id); timer.run = on;
    if (on) timer.id = setInterval(() => { timer.left = Math.max(0, timer.left - 1); if (!timer.left) { timerTick(false); beep(); } ui.drawTimer?.(); }, 1000);
  }
  function beep() {
    try { const a = new AudioContext(); [0, 0.35, 0.7].forEach((d) => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(0.25, a.currentTime + d); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + d + 0.3); o.connect(g).connect(a.destination); o.start(a.currentTime + d); o.stop(a.currentTime + d + 0.32); }); setTimeout(() => a.close(), 1500); } catch {}
  }

  // ---------- Lesson plan ----------
  function renderLesson() {
    const L = pack.lesson, p = pane('lesson');
    if (!L) { p.innerHTML = '<p class="muted pad">No lesson plan yet.</p>'; return; }
    const total = L.steps.reduce((s, x) => s + x.min, 0);
    p.innerHTML = `<div class="lesson"><p class="kicker">A ${total}-minute lesson with Fresh</p><h2>${esc(L.title)}</h2>
      <ol class="steps">${L.steps.map((s) => `<li><span class="min">${s.min} min</span><div><b>${esc(s.name)}</b><p>${esc(s.what)}</p>
        ${s.tool ? `<button class="ghost small" data-go="${s.tool}">${{ raid: 'Open Raid', activity: 'Open Activity', tools: 'Open Teacher tools' }[s.tool] || 'Open'}</button>` : ''}
        ${s.link ? `<a class="ghost small" href="${esc(new URL(s.link, root).href)}" target="_top">${esc(s.linkText || 'Open on Fresh')} ↗</a>` : ''}</div></li>`).join('')}</ol>
      ${L.ideas?.length ? `<h3>More ways to use it in class</h3><ul class="ideas">${L.ideas.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>`;
    p.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => show(b.dataset.go)));
    p.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
  }

  // ---------- styles ----------
  function css(t) {
    return `
    :host{all:initial}
    *{box-sizing:border-box}
    [hidden]{display:none!important}
    .fc{position:fixed;inset:0;display:flex;flex-direction:column;font:16px/1.5 system-ui,-apple-system,sans-serif;color:${t.ink};
      background:radial-gradient(120% 80% at 80% 0%, ${t.bg[1]} 0%, ${t.bg[0]} 60%);outline:none;--a:${t.accent};--ink:${t.ink}}
    header{display:flex;align-items:center;gap:1rem;padding:.7rem 1rem;border-bottom:1px solid rgba(255,255,255,.1);flex-wrap:wrap}
    .brand{display:flex;align-items:center;gap:.6rem;font:700 1.05rem/1.1 Georgia,serif}
    .brand small{display:block;font:600 .68rem/1 system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;opacity:.65;margin-bottom:.2rem}
    .glyph{width:2.2rem;height:2.2rem;border-radius:.7rem;display:grid;place-items:center;background:var(--a);color:${t.bg[0]};font:700 1.1rem Georgia,serif;box-shadow:0 0 24px ${t.accent}66}
    nav{display:flex;gap:.25rem;margin-inline:auto;background:rgba(255,255,255,.06);padding:.25rem;border-radius:999px;flex-wrap:wrap}
    nav button{all:unset;cursor:pointer;padding:.45rem .95rem;border-radius:999px;font-weight:600;font-size:.88rem;opacity:.75}
    nav button[aria-selected="true"]{background:var(--a);color:${t.bg[0]};opacity:1}
    nav button:focus-visible,.icon:focus-visible,button:focus-visible,a:focus-visible,[tabindex]:focus-visible{outline:3px solid var(--a);outline-offset:2px}
    .win{display:flex;gap:.35rem}
    .icon{all:unset;cursor:pointer;width:2.2rem;height:2.2rem;display:grid;place-items:center;border-radius:50%;background:rgba(255,255,255,.08)}
    .icon:hover{background:rgba(255,255,255,.16)}
    main{flex:1;min-height:0;overflow:auto}
    .pane{min-height:100%}
    .pad{padding:2rem}
    h2,h3{font-family:Georgia,serif;letter-spacing:-.02em;margin:.2rem 0 .6rem;line-height:1.2}
    h2{font-size:clamp(1.5rem,3vw,2.3rem)} h3{font-size:clamp(1.15rem,2.2vw,1.6rem)}
    .kicker{font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--a);font-weight:700;margin:0}
    .muted{opacity:.7}
    button{font:inherit;color:inherit}
    .primary,.ghost,.pill{cursor:pointer;border-radius:999px;padding:.6rem 1.1rem;font-weight:650;border:1px solid transparent;text-decoration:none;display:inline-flex;align-items:center;gap:.4rem}
    .primary{background:var(--a);color:${t.bg[0]};box-shadow:0 6px 20px ${t.accent}40}
    .primary:hover{filter:brightness(1.08)}
    .ghost,.pill{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.16);color:var(--ink)}
    .ghost:hover,.pill:hover{background:rgba(255,255,255,.14)}
    .pill[aria-pressed="true"]{background:var(--a);color:${t.bg[0]}}
    .small{padding:.35rem .8rem;font-size:.85rem;margin-top:.35rem}
    .big{padding:.85rem 1.4rem;font-size:1.05rem}
    button:disabled{opacity:.45;cursor:default}
    .row{display:flex;gap:.6rem;align-items:center;flex-wrap:wrap;margin-top:.8rem}
    .end{justify-content:flex-end}
    /* raid */
    .setup{max-width:980px;margin:0 auto;padding:clamp(1rem,4vw,3rem);display:grid;grid-template-columns:1.2fr 1fr;gap:2rem;align-items:start}
    @media (max-width:760px){.setup{grid-template-columns:1fr}}
    .preview{display:block;width:100%;height:190px;border-radius:1rem;margin-bottom:1rem}
    .hero-card{padding:1.6rem;border-radius:1.4rem;background:linear-gradient(140deg,${t.accent}26,rgba(255,255,255,.03));border:1px solid ${t.accent}40}
    .opts{display:grid;gap:.8rem}
    fieldset{border:1px solid rgba(255,255,255,.14);border-radius:1rem;padding:.6rem .9rem;margin:0;display:grid;gap:.35rem}
    fieldset:disabled{opacity:.45}
    legend{font-size:.75rem;text-transform:uppercase;letter-spacing:.1em;opacity:.7;padding:0 .3rem}
    select,textarea{font:inherit;color:inherit;background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.18);border-radius:.6rem;padding:.35rem .5rem}
    select option{color:#111}
    textarea{width:100%;display:block;margin-top:.3rem;resize:vertical}
    label{font-size:.92rem} .inline{display:inline-flex;gap:.4rem;align-items:center}
    .pane[data-pane="raid"]:has(.stage){display:flex;flex-direction:column}
    .stage{position:relative;height:min(44vh,420px);min-height:220px;flex:none}
    .stage canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
    .hud{position:absolute;inset:0;pointer-events:none;padding:.8rem 1rem;display:flex;flex-direction:column;gap:.4rem}
    .bossbar{margin-left:auto;width:min(420px,60%);text-align:right}
    .bossbar b{font-family:Georgia,serif;font-size:1.05rem;text-shadow:0 2px 8px rgba(0,0,0,.6)}
    .bar{height:.7rem;border-radius:999px;background:rgba(0,0,0,.4);overflow:hidden;border:1px solid rgba(255,255,255,.2);margin:.25rem 0}
    .bar i{display:block;height:100%;background:linear-gradient(90deg,#ff5a5a,#ffb347);transition:width .4s ease}
    .bhp{opacity:.8;font-size:.78rem}
    .side{position:absolute;left:1rem;top:.8rem;display:flex;flex-direction:column;gap:.2rem;font-weight:650;text-shadow:0 2px 6px rgba(0,0,0,.6)}
    .hearts{color:#ff6b81;font-size:1.25rem;letter-spacing:.1em}
    .teamline{position:absolute;left:1rem;bottom:.7rem;display:flex;gap:.4rem;flex-wrap:wrap}
    .teamline span{padding:.2rem .6rem;border-radius:999px;background:rgba(0,0,0,.35);border:1px solid var(--c);font-size:.85rem;font-weight:650}
    .teamline span.on{background:var(--c);color:#111}
    .ask{flex:1;padding:1rem clamp(1rem,4vw,3rem) 1.5rem;max-width:1100px;width:100%;margin:0 auto}
    .tbar{height:.35rem;border-radius:999px;background:rgba(255,255,255,.1);overflow:hidden}
    .tbar i{display:block;height:100%;width:100%;background:var(--a)}
    .who{margin:.6rem 0 0;font-size:.8rem;text-transform:uppercase;letter-spacing:.1em;opacity:.75}
    .q{font-size:clamp(1.2rem,2.6vw,1.9rem);margin:.3rem 0 1rem}
    .choices{display:grid;grid-template-columns:1fr 1fr;gap:.7rem}
    @media (max-width:640px){.choices{grid-template-columns:1fr}}
    .choice{all:unset;cursor:pointer;display:flex;gap:.8rem;align-items:center;padding:.9rem 1rem;border-radius:1rem;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);font-size:clamp(.95rem,1.6vw,1.15rem);transition:transform .12s ease,background .12s ease}
    .choice:hover:not(:disabled){transform:translateY(-2px);background:rgba(255,255,255,.13)}
    .choice:focus-visible{outline:3px solid var(--a)}
    .choice kbd{font:700 .8rem system-ui;min-width:1.6rem;height:1.6rem;display:grid;place-items:center;border-radius:.45rem;background:rgba(255,255,255,.14)}
    .choice.right{background:#1f8f5a;border-color:#5fe0a0}
    .choice.wrong{background:#9b2f3a;border-color:#ff8a96}
    .choice:disabled{cursor:default;opacity:.55} .choice.right,.choice.wrong{opacity:1}
    .fb{min-height:1.5rem;margin-top:.8rem} .fb p{margin:.25rem 0}
    .ok{color:#7ff0b0} .no{color:#ff9aa6}
    .why{opacity:.85}
    .shop{padding-top:.6rem}
    .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:.7rem}
    .card{all:unset;cursor:pointer;display:grid;gap:.2rem;padding:1rem;border-radius:1rem;background:linear-gradient(160deg,${t.accent}22,rgba(255,255,255,.04));border:1px solid ${t.accent}55}
    .card:hover:not(:disabled){transform:translateY(-2px)} .card:disabled{opacity:.4;cursor:default}
    .card em{font-style:normal;color:var(--a);font-weight:700}
    .rank{font-size:1.2rem} .rank li{color:var(--c)} .rank b{color:var(--ink)}
    /* activity */
    .act,.lesson{max-width:980px;margin:0 auto;padding:clamp(1rem,4vw,3rem)}
    .pills{display:flex;gap:.4rem;flex-wrap:wrap;margin-bottom:1rem}
    .board{margin-top:1rem}
    .order{list-style:none;padding:0;display:grid;gap:.45rem;counter-reset:o}
    .order li{display:flex;align-items:center;gap:.5rem;padding:.6rem .8rem;border-radius:.8rem;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);counter-increment:o}
    .order li::before{content:counter(o);font-weight:800;color:var(--a);width:1.4rem}
    .order li span{flex:1}
    .order button{all:unset;cursor:pointer;width:2rem;height:2rem;display:grid;place-items:center;border-radius:.5rem;background:rgba(255,255,255,.1)}
    .right{border-color:#5fe0a0!important;background:#1f8f5a55!important}
    .wrong{border-color:#ff8a96!important;background:#9b2f3a55!important}
    .tray{display:flex;flex-wrap:wrap;gap:.5rem;min-height:3rem;padding:.8rem;border-radius:1rem;border:1px dashed rgba(255,255,255,.25)}
    .chip{cursor:pointer;padding:.5rem .8rem;border-radius:.7rem;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.18);text-align:left}
    .chip.sel{background:var(--a);color:${t.bg[0]}} .chip.done{opacity:.75}
    .buckets{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.7rem;margin-top:.8rem}
    .bucket{min-height:8rem;padding:.8rem;border-radius:1rem;background:${t.accent}14;border:1px solid ${t.accent}44;display:flex;flex-wrap:wrap;gap:.4rem;align-content:flex-start;cursor:pointer}
    .bucket h4{width:100%;margin:0 0 .3rem;font-family:Georgia,serif}
    .match{display:grid;grid-template-columns:1fr 1fr;gap:1rem} .match>div{display:grid;gap:.45rem;align-content:start}
    @media (max-width:640px){.match{grid-template-columns:1fr}}
    .score{font-weight:650}
    /* tools */
    .tools{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:1rem;padding:clamp(1rem,3vw,2rem);max-width:1300px;margin:0 auto}
    .tool{padding:1.2rem;border-radius:1.2rem;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12)}
    .clock{font:800 clamp(3.5rem,9vw,6.5rem)/1 system-ui,sans-serif;font-variant-numeric:tabular-nums;text-align:center;margin:.3rem 0 .6rem}
    .clock.done{color:#ff8a96}
    .pick{font:700 clamp(1.6rem,4vw,2.6rem)/1.2 Georgia,serif;text-align:center;margin:.8rem 0;color:var(--a);min-height:2.6rem}
    .groups{display:grid;gap:.4rem;margin-top:.7rem} .grp{padding:.5rem .7rem;border-radius:.7rem;background:rgba(255,255,255,.06)} .grp b{display:block;color:var(--a)}
    .teams2{display:grid;gap:.5rem}
    .team{display:grid;grid-template-columns:1fr auto 2.4rem 2.4rem;gap:.5rem;align-items:center;padding:.5rem .7rem;border-radius:.8rem;border-left:5px solid var(--c);background:rgba(255,255,255,.05)}
    .team span{font:800 1.8rem system-ui;font-variant-numeric:tabular-nums}
    .team button{cursor:pointer;height:2.4rem;border-radius:.6rem;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);font-size:1.2rem}
    .quick{grid-column:1/-1}
    .quiz{display:grid;gap:.7rem;padding-left:1.4rem} .quiz li{font-size:1.1rem} .quiz p{margin:.2rem 0}
    summary{cursor:pointer;color:var(--a);font-weight:650}
    /* lesson */
    .steps{list-style:none;padding:0;display:grid;gap:.7rem}
    .steps li{display:grid;grid-template-columns:5.5rem 1fr;gap:1rem;padding:1rem;border-radius:1rem;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}
    .steps p{margin:.2rem 0}
    .min{font-weight:800;color:var(--a)}
    .ideas li{margin:.35rem 0}
    @media (pointer:coarse){.icon{width:44px;height:44px} nav button{padding:.6rem 1rem}}
    @media (prefers-reduced-motion:reduce){*{transition:none!important}}
    `;
  }
})();
