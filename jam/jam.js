// Fresh Jam: where the jam is up to (data.js and the clock), the idea machine, voting, and the blocks at the top that build themselves.
(() => {
  const J = window.FRESH_JAM, $ = (id) => document.getElementById(id), esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfYV1USCUhzJ-70F1oUxAFJ9J42jsDEeH8C8OhPeyzFAtFntg/viewform';
  const S = +new Date(J.start), E = +new Date(J.end), V = +new Date(J.votes);
  const test = /^(localhost|127\.)/.test(location.hostname) && new URLSearchParams(location.search).get('now'), skew = test ? +new Date(test) - Date.now() : 0, now = () => Date.now() + skew;
  const kl = (ms, o) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kuala_Lumpur', ...o }).format(ms), day = (ms) => kl(ms, { weekday: 'long', day: 'numeric', month: 'long' }), hour = (ms) => kl(ms, { hour: 'numeric', hour12: true }).replace(/\s/g, '').toLowerCase();
  const theme = () => { try { return new TextDecoder().decode(Uint8Array.from(atob(J.theme), (c) => c.charCodeAt(0))); } catch { return ''; } };
  const phase = () => { const t = now(); return t < S ? 'before' : t < E ? 'on' : t < V ? 'vote' : 'over'; };

  /* the clock, and the one button that matters today */
  let P = '';
  function setPhase() {
    P = phase(); const act = $('act'), say = $('clock-say'), th = theme();
    $('clock').hidden = P === 'over' || (P === 'vote' && !J.entries.length);
    if (P === 'before') { say.textContent = `Jam ${J.n} starts ${day(S)}, ${hour(S)}`; act.innerHTML = '<button type="button" class="fc-btn" id="cal">Add to calendar</button><a class="fc-btn is-quiet" href="#ideas">Get an idea</a>'; $('cal').onclick = calendar; }
    if (P === 'on') { $('lede').innerHTML = `The theme is<br><span class="jm-theme">${esc(th)}</span>`; say.textContent = 'Time left to build'; act.innerHTML = '<a class="fc-btn" href="../showcase/?jam=1#send">Send in your build</a><a class="fc-btn is-quiet" href="#ideas">Get an idea</a>'; }
    if (P === 'vote') { $('lede').textContent = J.entries.length ? `The theme was “${th}”. Play everything, then vote for your favourites.` : `The theme was “${th}”. We’re putting the entries up now, so come back soon.`; say.textContent = 'Voting closes in'; act.innerHTML = J.entries.length ? '<a class="fc-btn" href="#entries">Play and vote</a>' : '<a class="fc-btn" href="../showcase/">Open the Showcase</a>'; }
    if (P === 'over') { $('lede').textContent = J.entries.length ? `Jam ${J.n} is done. The theme was “${th}”, and this is what people made.` : 'The last jam is done. The next one will be announced here.'; act.innerHTML = J.entries.length ? '<a class="fc-btn" href="#entries">See the entries</a>' : '<a class="fc-btn" href="../showcase/">Open the Showcase</a>'; }
    const at = { before: -1, on: 1, vote: 3, over: 9 }[P];
    $('steps').innerHTML = [[`${day(S)}, ${hour(S)}`, 'The theme drops', 'It appears on this page for everyone at the same moment.', 'var(--peach)'], ['48 hours', 'You build', 'Tell an AI what you want, try it, then ask for changes until it’s fun.', '#8fbf7a'], [`${day(E)}, ${hour(E)}`, 'You send it in', 'Paste your link into a short form. Finished is better than perfect.', 'var(--coral)'], [`Until ${day(V)}`, 'Everyone plays', 'All the entries go up here. Play them and vote for your favourites.', '#5fa9b3']].map(([t, b, p, c], i) => `<li style="--c:${c}"${i === at ? ' class="is-now" aria-current="step"' : ''}><time>${t}</time><b>${b}</b><p>${p}</p></li>`).join('');
    entries();
  }
  function tick() {
    if (phase() !== P) setPhase(); if ($('clock').hidden) return;
    const left = Math.max(0, (P === 'before' ? S : P === 'on' ? E : V) - now()), m = Math.floor(left / 6e4), parts = left < 864e5 ? [[Math.floor(m / 60), 'hour'], [m % 60, 'minute'], [Math.floor(left / 1000) % 60, 'second']] : [[Math.floor(m / 1440), 'day'], [Math.floor(m / 60) % 24, 'hour'], [m % 60, 'minute']];
    const h = parts.map(([n, w]) => `<span><b>${n}</b>${w}${n === 1 ? '' : 's'}</span>`).join(''); if ($('clock-n').innerHTML !== h) $('clock-n').innerHTML = h;
  }
  function calendar() {
    const z = (ms) => new Date(ms).toISOString().replace(/[-:]|\.\d+/g, ''), t = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Fresh//Jam//EN', 'BEGIN:VEVENT', `UID:fresh-jam-${J.n}@gisfresh.me`, `DTSTAMP:${z(Date.now())}`, `DTSTART:${z(S)}`, `DTEND:${z(E)}`, `SUMMARY:Fresh Jam ${J.n}`, 'DESCRIPTION:The theme drops at the start. Build something with AI and send it in before the end. https://gisfresh.me/jam/', 'URL:https://gisfresh.me/jam/', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Fresh Jam starts in an hour', 'TRIGGER:-PT1H', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/calendar' })); a.download = `fresh-jam-${J.n}.ics`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  /* entries and votes: up to three, sent the same way as a build */
  const picks = new Set();
  function entries() {
    const on = J.entries.length && P !== 'before'; $('entries').hidden = !on; if (!on) return;
    $('ent-say').textContent = P === 'vote' ? 'Choose up to three favourites.' : ''; $('vote').hidden = P !== 'vote'; $('ent-title').textContent = P === 'over' ? 'What people made' : 'Play the entries';
    $('ent-list').innerHTML = J.entries.map((e, i) => `<li>${e.img ? `<a href="${esc(e.href)}" target="_blank" rel="noopener"><img src="${esc(e.img)}" alt="" loading="lazy"></a>` : ''}${e.won && P === 'over' ? `<p class="jm-won">${esc(e.won)}</p>` : ''}<h3><a href="${esc(e.href)}" target="_blank" rel="noopener">${esc(e.name)}</a></h3><p>${esc(e.line)}${e.by ? ` By ${esc(e.by)}.` : ''}</p>${P === 'vote' ? `<button type="button" class="jm-pick" data-i="${i}" aria-pressed="${picks.has(i)}">${picks.has(i) ? 'Picked' : 'Pick this'}</button>` : ''}</li>`).join('');
  }
  $('ent-list').addEventListener('click', (ev) => { const b = ev.target.closest('.jm-pick'); if (!b) return; const i = +b.dataset.i; if (picks.has(i)) picks.delete(i); else if (picks.size < 3) picks.add(i); else { $('vote-say').textContent = 'That’s three already. Unpick one first.'; return; }
    b.setAttribute('aria-pressed', picks.has(i)); b.textContent = picks.has(i) ? 'Picked' : 'Pick this'; $('vote-say').textContent = ''; $('vote-go').disabled = !picks.size; $('vote-go').textContent = picks.size ? 'Send my vote' : 'Pick up to three'; });
  $('vote-go').onclick = async () => { const t = `JAM ${J.n} VOTE\n${[...picks].map((i) => J.entries[i].name).join('\n')}`, w = window.open(J.vote || FORM, '_blank', 'noopener'); let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch {} $('vote-say').textContent = ok ? 'Your picks are copied. Paste them into the form that just opened and press Submit.' : `Write this in the form: ${t.replace(/\n/g, ', ')}`; void w; };

  /* what you can win: badges drawn as blocks */
  const badge = (rows, map) => `<svg viewBox="0 0 88 88" aria-hidden="true"><rect width="88" height="88" rx="24" fill="${map.bg}"/>${rows.flatMap((r, y) => [...r].map((c, x) => (map[c] ? `<rect x="${12 + x * 8}" y="${12 + y * 8}" width="8.300" height="8.300" fill="${map[c]}"/>` : ''))).join('')}</svg>`;
  $('wins').innerHTML = [['People’s pick', 'The most votes', ['........', '.aa..aa.', 'abaaaaaa', 'aaaaaaaa', '.aaaaaa.', '..aaaa..', '...aa...', '........'], { bg: '#203e32', a: '#ee8f6b', b: '#ffd7c4' }], ['Best look', 'You stop and stare', ['........', '..aaaa..', '.abaaca.', 'aaaaaaaa', 'aeaa..aa', 'aaaa..a.', '.adaaa..', '..aaa...'], { bg: '#f6bb83', a: '#fffdf5', b: '#cf4b3f', c: '#3f74c9', d: '#486e57', e: '#7668b8' }], ['Weirdest idea', 'Nobody saw it coming', ['...aa...', '..aaaa..', '.abaaba.', 'aabaabaa', 'aaaaaaaa', '..a..a..', '.a.aa.a.', 'a.a..a.a'], { bg: '#7668b8', a: '#e4eeb2', b: '#26204a' }], ['Best first build', 'You’d never made one before', ['...ab...', '..aab...', '...ab.cc', 'dd.a.cc.', '.dda.c..', '..dac...', '...a....', '.eeeeee.'], { bg: '#bfe0d8', a: '#486e57', b: '#f2c14e', c: '#6fa35f', d: '#6fa35f', e: '#a9764c' }]].map(([n, s, r, m]) => `<li>${badge(r, m)}<span>${n}<small>${s}</small></span></li>`).join('');

  /* the idea machine */
  const R = [
    { c: '#f6bb83', w: ['a platformer', 'a quiz', 'a clicker game', 'a tiny pet', 'a race', 'an escape room', 'a music toy', 'a drawing app', 'a two-player game', 'a puzzle', 'a story you choose', 'a tower defence', 'a museum', 'a cooking game', 'a rhythm game', 'a map'] },
    { c: '#e4eeb2', w: ['the school canteen', 'the deep sea', 'lost socks', 'a haunted library', 'the Moon', 'bees', 'KL traffic', 'dinosaurs', 'a bubble tea shop', 'the last day of term', 'volcanoes', 'a very small dragon', 'monsoon rain', 'a robot’s first day', 'cats in charge', 'durian'] },
    { c: '#8ccbd0', w: ['you only get one button', 'everything speeds up', 'gravity flips', 'it all happens in ten seconds', 'the villain is you', 'the lights keep going out', 'you can’t stop moving', 'every choice makes a sound', 'you start with nothing', 'the floor is disappearing', 'you play as the furniture', 'it changes every day', 'things grow when you look away', 'you have to do it backwards', 'nothing is what it says', 'there are no words'] },
  ];
  const PRE = ['', 'about ', 'where '], still = matchMedia('(prefers-reduced-motion: reduce)').matches, at = [0, 1, 0], keep = [false, false, false]; let busy = false;
  $('reels').innerHTML = R.map((r, i) => `<button type="button" class="jm-reel" style="--c:${r.c}" data-i="${i}" aria-pressed="false"><span><i>${esc(r.w[at[i]])}</i></span><small>Keep</small></button>`).join('');
  const reels = [...$('reels').children], idea = () => `Make ${R[0].w[at[0]]} ${PRE[1]}${R[1].w[at[1]]}, ${PRE[2]}${R[2].w[at[2]]}.`;
  const label = () => reels.forEach((b, i) => b.setAttribute('aria-label', `${keep[i] ? 'Kept' : 'Keep'}: ${PRE[i]}${R[i].w[at[i]]}`));
  $('idea').textContent = idea(); label();
  $('reels').addEventListener('click', (e) => { const b = e.target.closest('.jm-reel'); if (!b || busy) return; const i = +b.dataset.i; keep[i] = !keep[i]; b.setAttribute('aria-pressed', keep[i]); b.querySelector('small').textContent = keep[i] ? 'Kept' : 'Keep'; label(); });
  $('pull').onclick = async () => {
    if (busy) return; busy = true; $('copied').textContent = ''; $('pull').classList.add('is-down'); setTimeout(() => $('pull').classList.remove('is-down'), 260);
    if (keep.every(Boolean)) { keep.fill(false); reels.forEach((b) => { b.setAttribute('aria-pressed', 'false'); b.querySelector('small').textContent = 'Keep'; }); }
    await Promise.all(reels.map((b, i) => {
      if (keep[i]) return 0; const w = R[i].w; let n; do n = Math.floor(Math.random() * w.length); while (n === at[i]);
      const run = [w[at[i]], ...Array.from({ length: 9 + i * 5 }, () => w[Math.floor(Math.random() * w.length)]), w[n]]; at[i] = n; const s = b.firstChild; if (still) { s.innerHTML = `<i>${esc(w[n])}</i>`; return 0; }
      s.innerHTML = run.map((x) => `<i>${esc(x)}</i>`).join(''); const h = b.clientHeight;
      return s.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${-h * (run.length - 1) - 14}px)`, offset: .9 }, { transform: `translateY(${-h * (run.length - 1)}px)` }], { duration: 900 + i * 420, easing: 'cubic-bezier(.2,.6,.2,1)' }).finished.catch(() => 0).then(() => { s.innerHTML = `<i>${esc(w[n])}</i>`; });
    })); $('idea').textContent = idea(); label(); busy = false;
  };
  $('copy').onclick = async () => {
    const t = `${idea()}\n\nBuild it as one HTML file with everything inside, so I can open it in a browser and play it straight away. It should work with touch on a phone and with a keyboard and mouse. Make it look great: pick a clear style and a small set of colours, and draw the graphics in code. Put a one-line how to play on the first screen. Start simple and make sure it runs, then suggest three ways to make it more fun.`;
    try { await navigator.clipboard.writeText(t); $('copied').textContent = 'Copied. Paste it into your AI.'; } catch { $('copied').textContent = 'Couldn’t copy on this device. Type the idea above into your AI.'; }
  };

  setPhase(); tick(); setInterval(tick, 1000);

  /* the blocks: one pile that keeps building something new, on an island at dusk */
  const load = (s) => new Promise((ok, no) => { const e = document.createElement('script'); e.src = s; e.onload = ok; e.onerror = no; document.head.append(e); });
  const C = { w: '#fbf3dc', o: '#e8795a', y: '#f2c14e', g: '#4f8160', l: '#cfe08a', b: '#3f74c9', s: '#7cc3cf', d: '#26343a', p: '#7668b8', m: '#a9764c', r: '#cf4b3f', k: '#e59ab8', e: '#c4c9bd' };
  const flat = (rows, deep, front) => { const out = [], W = rows[0].length, H = rows.length; rows.forEach((r, j) => [...r].forEach((c, i) => { if (c === '.') return; for (let z = 0; z < deep; z++) { const edge = z === 0 || z === deep - 1 || [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => ((rows[j + b] || '')[i + a] || '.') === '.'); if (edge) out.push([i - (W - 1) / 2, H - 1 - j, z - (deep - 1) / 2, z === deep - 1 || !front || !front[c] ? c : front[c]]); } })); return out; };
  const solid = (n, h, f) => { const out = []; for (let y = 0; y < h; y++) for (let x = -n; x <= n; x++) for (let z = -n; z <= n; z++) { const c = f(x, y, z); if (c && [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].some(([a, b, d]) => !f(x + a, y + b, z + d))) out.push([x, y, z, c]); } return out; };
  const BUILDS = [
    solid(5, 20, (x, y, z) => { const r = Math.hypot(x, z); if (y < 6 && y >= 0 && (x === 0 || z === 0) && r <= 5 - Math.max(0, y - 2) * .7 && r > 2) return 'o'; if (y < 2) return y >= 0 && r < 1.7 ? 'd' : ''; const R = y < 13 ? 2.4 : 2.4 - (y - 12) * .4; if (y > 18 || r > R) return ''; if (y > 14) return 'o'; if (y === 6 || y === 13) return 'o'; return z > 1.5 && (y === 10 || y === 9) && Math.abs(x) < 1.1 ? 's' : 'w'; }),
    flat(['....bbbbbbbb....', '..bbbbbbbbbbbb..', '.bbbdbbbbbbybbb.', '.bbdddbbbbobgbb.', 'bbbbdbbbbbbrbbbb', 'bbbbbbbddbbbbbbb', 'bbbbdddbbdddbbbb', 'bbbbdddbbdddbbbb', 'bbbb.dd..dd.bbbb', 'bbb..........bbb', '.bb..........bb.'], 4, { y: 'b', o: 'b', g: 'b', r: 'b', d: 'b' }),
    flat(['.....oo.....', '.....dd.....', '..eeeeeeee..', '..edddddde..', '..edsddsde..', '..edddddde..', '..eeeeeeee..', '....dddd....', 'yyeeeeeeeeyy', 'ee.eloyre.ee', 'ee.eeeeee.ee', 'ee.eeeeee.ee', 'yy.eeeeee.yy', '...ee..ee...', '...ee..ee...', '..yyy..yyy..'], 4, { s: 'd', l: 'e', o: 'e', r: 'e' }),
    solid(6, 15, (x, y, z) => { const ax = Math.abs(x), az = Math.abs(z), t = Math.hypot(ax - 5, az - 5); if (y < 0) return ''; if (t < 1.5) return y < 8 ? 'w' : y === 8 && (x + z) % 2 === 0 ? 'w' : ''; if (Math.max(ax, az) === 5 && y < 5) return z === 5 && ax < 2 && y < 3 ? 'm' : 'w'; if (y === 5 && Math.max(ax, az) === 5 && (x + z) % 2 === 0) return 'w'; if (ax < 3 && az < 3) { if (y < 8) return z === 2 && x === 0 && (y === 6) ? 'y' : 'e'; const r = 3.4 - (y - 7) * .55; if (y < 14 && ax < r && az < r) return 'p'; } return ''; }),
    flat(['..kk......kk..', '.kkkk....kkkk.', 'kkwkkk..kkkkkk', 'kwwkkkkkkkkkkk', 'kkkkkkkkkkkkkk', 'kkkkkkkkkkkkkk', '.kkkkkkkkkkkk.', '..kkkkkkkkkk..', '...kkkkkkkk...', '....kkkkkk....', '.....kkkk.....', '......kk......'], 4, { w: 'k' }),
  ];
  async function sky() {
    try { await load('../practical/vendor/three.min.js'); await load('../community/isle.js?v=1'); } catch { return; }
    const T = THREE, cv = $('sky'), hero = cv.parentNode, F = window.FreshIsle, st = F && F.stage(cv, { horizon: .13, sun: [.93, .4], shade: 6, light: [7, 11, 10] }); if (!st) return;
    const k = F.kit(); k.land(3.9, F.C.grass, { seed: 14 }); k.cyl(2.5, 2.6, .1, F.C.stone, 0, 0, 0, { n: 24 });
    [[-3.1, -.9, 1.1], [-2.6, -2, .9], [3, -1.2, 1.15], [2.2, -2.6, .95], [-.4, -3.3, 1]].forEach((t) => k.tree(...t)); k.bush(3.1, .9); k.bush(-3.3, .6); [[-2.7, 1.5], [2.6, 1.8]].forEach((p) => k.lamp(...p));
    k.box(.9, .06, .5, F.C.wood, -2.3, .42, 2.35, { ry: .5 }); k.box(.08, .42, .4, F.C.wood, -2.6, 0, 2.5, { ry: .5 }); k.box(.08, .42, .4, F.C.wood, -2, 0, 2.2, { ry: .5 }); k.box(.34, .03, .24, F.C.dark, -2.3, .48, 2.35, { ry: .5 }); k.box(.34, .24, .03, F.C.dark, -2.36, .5, 2.24, { ry: .5, rx: -.2 }); k.box(.28, .18, .02, '#bfe6df', -2.35, .53, 2.265, { ry: .5, rx: -.2, glow: 1 });
    const world = new T.Group(); world.add(k.done()); st.scene.add(world);
    const man = (c, h) => F.part((p) => { p.box(.2, .24, .13, c, 0, .22, 0); p.box(.18, .18, .18, '#f0c79a', 0, .47, 0); p.box(.2, .07, .2, h, 0, .63, 0); p.box(.09, .22, .11, F.C.night, -.055, 0, 0); p.box(.09, .22, .11, F.C.night, .055, 0, 0); p.box(.07, .24, .1, c, -.14, .26, 0, { rz: -.25 }); p.box(.07, .24, .1, c, .14, .26, 0, { rz: .25 }); });
    const men = [[-1.75, 2.35, F.C.coral, F.C.wood], [1.7, 2.6, F.C.blue, F.C.dark], [2.75, .55, F.C.gold, '#5b3a29'], [-2.9, .1, F.C.lime, F.C.dark]].map(([x, z, c, h], i) => { const m = man(c, h); m.position.set(x, 0, z); m.rotation.y = Math.atan2(-x, -z); world.add(m); return { m, i }; });
    // every block has a place in each build; spare ones wait round the edge
    const N = Math.max(...BUILDS.map((b) => b.length)), U = .235, geo = new T.BoxGeometry(U * .97, U * .97, U * .97), mesh = new T.InstancedMesh(geo, new T.MeshLambertMaterial({ color: '#ffffff' }), N), rnd = F.seed(41), col = {}; for (const c in C) col[c] = new T.Color(C[c]);
    mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; world.add(mesh);
    const spare = Array.from({ length: N }, () => { const a = rnd() * 6.283, r = 2.15 + rnd() * .9; return [Math.cos(a) * r, .1 + U / 2 + (rnd() < .2 ? U : 0), Math.sin(a) * r, rnd() * 3]; }), tone = ['o', 'y', 's', 'l', 'w'];
    const plan = BUILDS.map((b) => { const s = b.slice().sort((p, q) => p[1] - q[1] || Math.hypot(p[0], p[2]) - Math.hypot(q[0], q[2])), top = Math.max(...b.map((p) => p[1])); return Array.from({ length: N }, (_, i) => i < s.length ? { x: s[i][0] * U, y: .1 + U / 2 + s[i][1] * U, z: s[i][2] * U, r: 0, c: col[s[i][3]], w: s[i][1] / top } : { x: spare[i][0], y: i % 5 < 3 ? -.6 : spare[i][1], z: spare[i][2], r: spare[i][3], c: col[tone[i % 7 % 5]], w: rnd() }); });
    let a = BUILDS.length - 1, b = 0, p = st.still ? 1 : 0, wait = 0, turn = .5, spin = 0, held = null; const M = new T.Matrix4(), Q = new T.Quaternion(), X = new T.Vector3(1, .4, .2).normalize(), Po = new T.Vector3(), Sc = new T.Vector3(1, 1, 1), K = new T.Color(), LEN = 3.4, order = Array.from({ length: N }, () => rnd());
    function blocks() { for (let i = 0; i < N; i++) { const A = plan[a][i], B = plan[b][i], t = Math.max(0, Math.min(1, (p * 1.75 - B.w * .55 - order[i] * .2) / 1)), e = t * t * (3 - 2 * t), h = Math.sin(e * Math.PI); Po.set(A.x + (B.x - A.x) * e + h * Math.sin(order[i] * 40) * 1.1, A.y + (B.y - A.y) * e + h * (1.1 + order[i] * 1.5), A.z + (B.z - A.z) * e + h * Math.cos(order[i] * 40) * 1.1); Q.setFromAxisAngle(X, h * 3); if (!h) Q.setFromAxisAngle(Po.y < .5 && B.r ? F_UP : X, e === 1 ? B.r : A.r * (e === 0 ? 1 : 0)); mesh.setMatrixAt(i, M.compose(Po, Q, Sc)); mesh.setColorAt(i, K.copy(A.c).lerp(B.c, e)); } mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true; }
    const F_UP = new T.Vector3(0, 1, 0); let settled = false;
    const next = () => { a = b; b = (b + 1) % BUILDS.length; p = 0; wait = 0; settled = false; if (st.still) { p = 1; blocks(); st.draw(); } };
    st.size = (w, h) => { const c = st.camera, tall = w < 761 || h > w; c.fov = tall ? Math.min(50, Math.max(28, 2 * Math.atan(4.5 / 24 / (w / h)) * 57.3)) : 32; c.position.set(0, 5.2, tall ? 23 : 18.5); c.lookAt(0, 1.4, 0); if (tall) c.setViewOffset(w, h, 0, -h * (w < 761 ? .235 : .17), w, h); else c.setViewOffset(w, h, -w * .2, -h * .035, w, h); };
    st.frame = (t, dt) => { if (dt) { if (p < 1) p = Math.min(1, p + dt / LEN); else if ((wait += dt) > 3.6) next(); if (!held) { turn += dt * (.16 + spin); spin *= Math.exp(-dt * 2.5); } } if (!settled) { blocks(); settled = p >= 1; } world.rotation.y = turn; world.position.y = Math.sin(t * .6) * .1; men.forEach(({ m, i }) => { m.position.y = p < 1 ? Math.abs(Math.sin(t * 5 + i * 1.7)) * .1 : Math.max(0, Math.sin(t * 7 + i * 1.3)) * .24; }); };
    st.fit(); hero.classList.add('is-live');
    cv.addEventListener('pointerdown', (e) => { held = { x: e.clientX, y: e.clientY, turn, last: e.clientX, v: 0 }; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', (e) => { if (!held) return; held.v = held.v * .6 + (e.clientX - held.last) * .4; held.last = e.clientX; turn = held.turn + (e.clientX - held.x) * .008; if (st.still) st.draw(); });
    const drop = (e) => { if (!held) return; const h = held; held = null; if (e.type === 'pointerup' && Math.hypot(e.clientX - h.x, e.clientY - h.y) < 8) next(); else spin = Math.max(-3, Math.min(3, h.v * .25)); }; cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', drop); cv.addEventListener('isle-lost', () => hero.classList.remove('is-live'));
    window.__sky = { st, set: (i, q) => { a = (i + BUILDS.length - 1) % BUILDS.length; b = i; p = q; settled = false; turn = .5; blocks(); }, N };
  }
  if (document.readyState === 'complete') sky(); else addEventListener('load', sky);
})();
