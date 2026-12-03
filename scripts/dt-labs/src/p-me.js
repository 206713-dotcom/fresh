/* ================================================================================================
   PAGES · Me: progress, syllabus checklist, pre-mock challenge, shop, My Space, privacy
   ================================================================================================ */
function meReady(ctx, fn) {
  ctx.root.innerHTML = '<div class="dl-card dl-center"><p class="dl-muted">Loading your progress…</p></div>';
  Auth.boot().then(() => { if (!ctx.alive) return; if (!Auth.S.user) { ctx.root.innerHTML = H.warn('Your progress could not be read. Check that this browser allows site storage, then reload.'); return; } fn(); });
}
const sylCount = () => { const s = LS.get('syl', {}); let n = 0, all = 0; SYLLABUS.forEach(([, items], si) => items.forEach((t, i) => { all++; if (s[si + '-' + i]) n++; })); return { n, all }; };
const statTiles = list => `<div class="dl-stats">${list.map(([v, l, cls]) => `<div class="dl-stat ${cls || ''}"><b>${v}</b><small>${l}</small></div>`).join('')}</div>`;

/* ---------------- PROGRESS ---------------- */
page('progress', 'My progress', 'Your GIS Points, XP, streak and goals, all in one place.', 'Me', ctx => meReady(ctx, () => {
  const R = ctx.root, u = Auth.S.user, s = u.stats || {}, sy = sylCount();
  R.innerHTML = `${H.head('Me', 'My progress', 'Everything you have done on this device. It is saved in this browser only: make a sync link in My Space to carry it to another device.')}
  <div class="dl-card dl-hero"><div class="dl-hero-me">${Game.avatar(u.equipped, 72)}<div><h2>You</h2>${Game.title(u.equipped)}<p class="dl-small dl-muted">Revising since ${new Date(u.joined).toLocaleDateString([], { month: 'long', year: 'numeric' })}</p></div></div>
   <div class="dl-hero-pts"><span class="dl-kicker">GIS Points</span><b class="dl-points" data-bal>${fmt(u.coins)}</b><span class="dl-pill dl-pill-warm">${u.streak}-day streak</span></div></div>
  ${statTiles([[fmt(u.xp), 'total XP'], [fmt(u.weekXp), 'XP this week'], [u.streak, 'day streak'], [s.quizzes || 0, 'quizzes'], [s.perfect || 0, 'perfect 10/10s'], [sy.n + '/' + sy.all, 'syllabus ticks'], [s.wqHigh || 0, 'written marks'], [s.speedBest || 0, 'speed-round best'], [u.chal && u.chal.main ? u.chal.main.score + '/' + u.chal.main.total : '–', 'challenge']])}
  <div class="dl-card"><div class="dl-row dl-between"><b>Syllabus checklist</b><a class="dl-small" href="${href('syllabus')}">Open the checklist</a></div>${H.bar(sy.all ? sy.n / sy.all * 100 : 0)}<p class="dl-small dl-muted">${sy.n} of ${sy.all} points ticked (${sy.all ? Math.round(sy.n / sy.all * 100) : 0}%).</p></div>
  ${H.card("This week's goals", Game.goalsHTML())}
  <div class="dl-row"><a class="dl-btn dl-warm" href="${href('challenge')}">Pre-mock challenge</a><a class="dl-btn dl-ghost" href="${href('shop')}">Shop</a><a class="dl-btn dl-ghost" href="${href('profile')}">My Space</a></div>
  ${H.note('How GIS Points are earned here: finished quizzes, new syllabus ticks, new written-question marks, the daily speed round, your first challenge score, lessons and goals, plus a small first-study bonus each day. GIS Points are shared across Fresh and are spent in the shop.')}`;
}));

/* ---------------- SYLLABUS & CHECKLIST ---------------- */
page('syllabus', 'Syllabus & checklist', 'Tick off each syllabus point when you can explain it without notes. Your ticks are saved and earn GIS Points.', 'Me', (ctx, arg) => {
  const R = ctx.root, store = LS.get('syl', {}); let filter = 'all';
  R.innerHTML = `${H.head('Me', 'Syllabus and revision checklist', 'Tick off each syllabus point when you can explain it without notes. Your ticks are saved in this browser, and each new tick earns GIS Points.')}
  ${H.card('Official documents', H.ul([`${ext(LINKS.qual, 'Cambridge IGCSE D&amp;T 0445: official page')} (syllabus for each exam year, specimen papers, recent past papers)`, `${ext(LINKS.syl2426, 'Syllabus 2024–2026 (PDF)')}: the content RM Revise followed (the 2027 version is on the official page)`, `${ext(LINKS.syl2830, 'Syllabus 2028–2030 (PDF)')}: refreshed content and new assessment format`, `${ext(LINKS.faq, 'Cambridge FAQs for 0445')} (equipment for exams, syllabus updates)`]))}
  <div class="dl-card dl-sticky"><div class="dl-row dl-between"><b>Progress</b><span class="dl-pill dl-pill-ok dl-mono" data-sy="pct">0%</span></div>${H.bar(0, 'dl-sybar dl-full')}<div class="dl-row dl-between">${H.chips('Show', [['all', 'All points'], ['todo', 'Still to do'], ['done', 'Ticked']], 'all', 'data-sy="f"')}</div></div>
  <div data-sy="list"></div>`;
  const q = s => R.querySelector(`[data-sy="${s}"]`), box = q('list');
  box.innerHTML = SYLLABUS.map(([sec, items], si) => `<section class="dl-card dl-sylsec"><div class="dl-row dl-between"><h3>${sec}</h3><span class="dl-small dl-muted" data-ss="${si}"></span></div>${H.bar(0, 'dl-ssbar')}${items.map((t, i) => { const k = si + '-' + i; return `<label class="dl-check ${store[k] ? 'dl-done' : ''}"><input type="checkbox" data-k="${k}" ${store[k] ? 'checked' : ''}><span>${t}</span></label>`; }).join('')}</section>`).join('');
  const upd = () => {
    const all = box.querySelectorAll('input'); const n = [...all].filter(x => x.checked).length; const p = Math.round(n / all.length * 100);
    q('pct').textContent = p + '% (' + n + '/' + all.length + ')'; R.querySelector('.dl-sybar i').style.width = p + '%';
    box.querySelectorAll('.dl-sylsec').forEach((s, si) => { const ins = s.querySelectorAll('input'), d = [...ins].filter(x => x.checked).length; s.querySelector(`[data-ss="${si}"]`).textContent = `${d} / ${ins.length}`; s.querySelector('.dl-ssbar i').style.width = (d / ins.length * 100) + '%'; });
    box.querySelectorAll('.dl-check').forEach(l => { const c = l.querySelector('input').checked; l.hidden = filter === 'todo' ? c : filter === 'done' ? !c : false; });
  };
  box.addEventListener('change', e => { const k = e.target.dataset.k; if (!k) return; store[k] = e.target.checked; LS.set('syl', store); e.target.parentElement.classList.toggle('dl-done', e.target.checked); upd(); Game.soon('syllabus', { count: box.querySelectorAll('input:checked').length }); });
  wireChoice(q('f'), v => { filter = v; upd(); }); upd(); jumpTo(ctx, arg);
});

/* ---------------- PRE-MOCK CHALLENGE ---------------- */
page('challenge', 'Pre-mock challenge', 'Hard, non-typical questions that make you apply what you know. Timed. Your first score is locked in and earns GIS Points.', 'Me', ctx => meReady(ctx, () => {
  const R = ctx.root, u = Auth.S.user, done = u && u.chal && u.chal.main, MIN = 20, BANK = CHALLENGE;
  R.innerHTML = `${H.head('Me · Challenge', 'Winter Pre-Mock Challenge', 'Hard, non-typical questions that make you APPLY what you know. Timed. Your first score is locked in.')}<div data-ch="box"></div>`;
  const box = R.querySelector('[data-ch="box"]'); let stopT = null, qs = [], i = 0, ans = [], left = MIN * 60, start = 0, endAt = 0;
  const clock = () => `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  const intro = () => {
    box.innerHTML = `<div class="dl-card">${statTiles([[BANK.length + ' questions', 'design problems, faults to diagnose, calculations'], [MIN + ' minutes', 'the timer keeps running: no feedback until the end'], [done ? 'Practice mode' : 'First try counts', done ? `your locked score: ${done.score}/${done.total}` : 'your first score earns GIS Points']])}<div class="dl-center"><button type="button" class="dl-btn dl-warm dl-lg" data-go>${done ? 'Practise' : 'Start the challenge'}</button></div></div>`;
    box.querySelector('[data-go]').onclick = begin;
  };
  const begin = () => { qs = shuffle(BANK).map(x => { const o = shuffle(x[1].map((t, k) => ({ t, ok: k === x[2] }))); return { q: x[0], o, e: x[3] }; }); i = 0; ans = []; left = MIN * 60; start = Date.now(); endAt = start + left * 1000; if (stopT) stopT(); stopT = ctx.every(() => { left = Math.max(0, Math.round((endAt - Date.now()) / 1000)); const el = box.querySelector('[data-t]'); if (el) el.textContent = clock(); if (left <= 0) finish(); }, 500); show(); };
  const show = () => { const x = qs[i]; box.innerHTML = `<div class="dl-card"><div class="dl-row dl-between"><span class="dl-kicker">Question ${i + 1} of ${qs.length}</span><span class="dl-pill dl-mono" data-t role="timer">${clock()}</span></div>${H.bar(i / qs.length * 100)}<h3>${esc(x.q)}</h3><div class="dl-opts1">${x.o.map((o, k) => `<button type="button" class="dl-qopt" data-k="${k}"><b>${String.fromCharCode(65 + k)}</b>${esc(o.t)}</button>`).join('')}</div></div>`;
    box.querySelectorAll('.dl-qopt').forEach(b => b.onclick = () => { ans[i] = +b.dataset.k; i++; i < qs.length ? show() : finish(); }); const f = box.querySelector('.dl-qopt'); if (f) f.focus(); };
  const finish = () => {
    if (stopT) stopT(); stopT = null; const score = qs.reduce((a, x, k) => a + (ans[k] !== undefined && x.o[ans[k]].ok ? 1 : 0), 0), secs = Math.round((Date.now() - start) / 1000);
    if (Auth.S.user) Game.event('challenge', { score, total: qs.length, secs });
    box.innerHTML = `<div class="dl-card dl-center"><p class="dl-kicker">${score >= 13 ? 'Outstanding' : score >= 9 ? 'Solid' : 'Keep going'}</p><h2>${score} / ${qs.length}</h2><p class="dl-muted">${score >= 13 ? 'Outstanding: that is A* thinking.' : score >= 9 ? 'Strong. Read the explanations for the ones you missed.' : 'These are hard on purpose. Study the explanations, then practise again.'}</p><div class="dl-row dl-centerrow"><button type="button" class="dl-btn" data-again>Practise again</button><a class="dl-btn dl-ghost" href="${href('progress')}">My progress</a></div></div>
     ${qs.map((x, k) => { const right = ans[k] !== undefined && x.o[ans[k]].ok; return `<div class="dl-card"><span class="dl-pill ${right ? 'dl-pill-ok' : 'dl-pill-no'}">${right ? 'Correct' : ans[k] === undefined ? 'Not answered' : 'Wrong'}</span><h4>${esc(x.q)}</h4><p><b>Answer:</b> ${esc(x.o.find(o => o.ok).t)}</p>${H.key(esc(x.e), 'Why')}</div>`; }).join('')}`;
    box.querySelector('[data-again]').onclick = begin; R.scrollIntoView({ block: 'start' });
  };
  intro();
}));

/* ---------------- SHOP ---------------- */
const SHOPTYPES = [['avatar', 'Avatars'], ['frame', 'Frames'], ['title', 'Titles'], ['theme', 'Themes']];
page('shop', 'Shop', 'Spend the GIS Points you earn across Fresh on avatars, frames, titles and themes. Style only, never an exam advantage.', 'Me', (ctx, arg) => meReady(ctx, () => {
  const R = ctx.root; let k = SHOPTYPES.some(t => t[0] === arg) ? arg : 'avatar';
  R.innerHTML = `${H.head('Me', 'Cosmetic shop', 'Spend the GIS Points you earn across Fresh. Cosmetics show on your own pages, on this device only: they never give exam advantages, just style.')}
  <div class="dl-card dl-shopbal"><div><span class="dl-kicker">GIS Points balance</span><b class="dl-points" data-bal></b></div><div data-sh="me"></div></div>
  ${H.seg('Item type', SHOPTYPES, k, 'data-sh="tabs"')}<div class="dl-grid dl-g4 dl-shopgrid" data-sh="grid"></div>`;
  const q = s => R.querySelector(`[data-sh="${s}"]`);
  const prev = it => it.type === 'avatar' ? `<span class="dl-ava dl-fr-none" style="--s:64px"><span class="dl-emo">${esc(it.value)}</span></span>` : it.type === 'frame' ? `<span class="dl-ava dl-fr-${esc(it.value)}" style="--s:64px"><span class="dl-emo">👤</span></span>` : it.type === 'title' ? `<span class="dl-ttl dl-ttl-big">${esc(it.value)}</span>` : `<span class="dl-thsw dl-th-${esc(it.value)}"></span>`;
  const draw = () => {
    const u = Auth.S.user; R.querySelector('[data-bal]').textContent = fmt(u.coins);
    q('me').innerHTML = `<div class="dl-row">${Game.avatar(u.equipped, 52)}<div><b>You</b><br>${Game.title(u.equipped) || '<span class="dl-small dl-muted">No title equipped</span>'}</div></div>`;
    const items = Auth.S.shop.filter(i => i.type === k).sort((a, b) => a.price - b.price); const eq = u.equipped[k];
    q('grid').innerHTML = `<div class="dl-shopc ${!eq ? 'dl-eq' : ''}"><div class="dl-pv"><span class="dl-small dl-muted">Default</span></div><b>Default</b><span class="dl-small dl-muted">Free</span><button type="button" class="dl-btn dl-ghost dl-sm" data-eq="" ${!eq ? 'disabled' : ''}>${!eq ? 'Equipped' : 'Use default'}</button></div>` +
      items.map(it => { const own = u.owned.includes(it.id), on = eq === it.id; return `<div class="dl-shopc ${on ? 'dl-eq' : ''}"><div class="dl-pv">${prev(it)}</div><b>${esc(it.name)}</b><span class="dl-small dl-muted">${esc(it.desc || '')}</span>${own ? `<button type="button" class="dl-btn ${on ? 'dl-ghost' : ''} dl-sm" data-eq="${esc(it.id)}" ${on ? 'disabled' : ''}>${on ? 'Equipped' : 'Equip'}</button>` : `<button type="button" class="dl-btn dl-warm dl-sm ${u.coins < it.price ? 'dl-cant' : ''}" data-buy="${esc(it.id)}" aria-label="Buy ${esc(it.name)} for ${fmt(it.price)} GIS Points">${fmt(it.price)} pts</button>`}</div>`; }).join('');
  };
  wireChoice(q('tabs'), v => { k = v; draw(); });
  q('grid').onclick = async e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    try {
      if (b.dataset.buy) { const it = Game.item(b.dataset.buy); if (Auth.S.user.coins < it.price) { toast(`You need ${fmt(it.price - Auth.S.user.coins)} more GIS Points`); return; } b.disabled = true; const j = await Api.call('buy', { id: it.id }); Auth.apply(j); const j2 = await Api.call('equip', { slot: it.type, id: it.id }); Auth.apply(j2); toast(`Unlocked ${it.name}`); }
      else if (b.dataset.eq !== undefined) { const j = await Api.call('equip', { slot: k, id: b.dataset.eq }); Auth.apply(j); }
      draw();
    } catch (err) { toast(err.message); draw(); }
  };
  draw();
}));

/* ---------------- MY SPACE ---------------- */
page('profile', 'My Space', 'Your profile, goals, and the sync link that carries your progress to your other devices.', 'Me', (ctx, arg) => meReady(ctx, () => {
  const R = ctx.root, u = Auth.S.user, s = u.stats || {}, stale = Sync.stale();
  R.innerHTML = `${H.head('Me', 'My Space', 'Your profile, goals, and the link that carries your progress to your other devices.')}
  <div class="dl-grid dl-g2"><div class="dl-card dl-pcard">${Game.avatar(u.equipped, 96)}<h2>You</h2>${Game.title(u.equipped)}<p class="dl-small dl-muted">Revising since ${new Date(u.joined).toLocaleDateString([], { month: 'long', year: 'numeric' })}</p><div class="dl-row dl-centerrow"><a class="dl-btn dl-sm" href="${href('shop')}">Shop</a></div></div>
   <div class="dl-card">${statTiles([[`<span data-bal>${fmt(u.coins)}</span>`, 'GIS Points', 'dl-stat-warm'], [fmt(u.xp), 'total XP'], [fmt(u.weekXp), 'XP this week'], [u.streak, 'day streak'], [s.quizzes || 0, 'quizzes'], [s.perfect || 0, 'perfect scores'], [s.sylHigh || 0, 'syllabus ticks'], [s.wqHigh || 0, 'written marks'], [u.chal && u.chal.main ? u.chal.main.score + '/' + u.chal.main.total : '–', 'challenge']])}</div></div>
  <div class="dl-card dl-sync"><div class="dl-synctop"><div><p class="dl-kicker">Your sync link</p><h3>Carry your progress to your phone, laptop or a school computer</h3><p class="dl-small dl-muted">Everything is saved in this browser only. Your link holds a copy of it, so open it on another device and your ticks, scores and cosmetics come with you.${stale ? ' <b class="dl-stale" data-ps="stale">You have revised since your last link, so make a new one before you switch.</b>' : ''}</p></div><div class="dl-qr" data-ps="qr"></div></div>
   <div class="dl-row"><button type="button" class="dl-btn dl-warm dl-sm" data-ps="make">Make my link</button><button type="button" class="dl-btn dl-ghost dl-sm" data-ps="copy" disabled>Copy link</button><button type="button" class="dl-btn dl-ghost dl-sm" data-ps="mail" disabled>Email it to myself</button><button type="button" class="dl-btn dl-ghost dl-sm" data-ps="code" disabled>Copy as text code</button></div>
   <details class="dl-details"><summary>Got a link or code from your other device?</summary><div class="dl-row"><label class="dl-grow"><span class="dl-vh">Sync link or code</span><input type="text" data-ps="in" placeholder="Paste your sync link or code"></label><button type="button" class="dl-btn dl-sm" data-ps="load">Load</button></div></details>
   <p class="dl-small dl-muted">Keep it private. Anyone with your link can copy your progress, though they cannot change yours. The data sits after the # in the link, which browsers never send to a website, so it never leaves the devices you open it on.</p></div>
  <div class="dl-grid dl-g2">${H.card('Goals', Game.goalsHTML())}
   ${H.card('This device', `<p class="dl-small dl-muted">Clearing your browser data deletes your progress, so keep a recent sync link somewhere safe (emailing it to yourself is easiest).</p><a class="dl-btn dl-ghost dl-sm" href="${href('privacy')}">Privacy and delete my data</a>`)}</div>`;
  const q = x => R.querySelector(`[data-ps="${x}"]`); let cur = null;
  q('make').onclick = async () => { q('make').disabled = true; try { cur = await Sync.make(); ['copy', 'mail', 'code'].forEach(id => q(id).disabled = false); q('qr').innerHTML = qrSVG(cur.link, 'Scan with your phone camera') || '<p class="dl-small dl-muted">Too much progress to fit in a QR code. Copy or email the link instead.</p>'; copyText(cur.link); const st = q('stale'); if (st) st.remove(); } catch (e) { toast('Could not make the link: ' + e.message); } q('make').disabled = false; };
  q('copy').onclick = () => cur && copyText(cur.link); q('code').onclick = () => cur && copyText('sync:' + cur.code);
  q('mail').onclick = () => { if (!cur) return; location.href = 'mailto:?subject=' + encodeURIComponent('My Blueprint D&T sync link') + '&body=' + encodeURIComponent('Open this on any device to load my Design & Technology progress:\n\n' + cur.link); };
  q('load').onclick = () => { const v = q('in').value.trim(); if (!v) { toast('Paste the link or code first'); return; } Sync.open(v); };
  if (arg && Pack.isSync(arg)) Sync.open(arg);
}));

/* ---------------- PRIVACY ---------------- */
page('privacy', 'Privacy & your data', 'What is saved in this browser, what is never collected, your sync link, and how to delete your data.', 'Me', ctx => {
  const R = ctx.root;
  R.innerHTML = `${H.head('Me · About', 'Privacy notice', `Short version: everything you do here is saved in your own browser and nowhere else. No accounts, no cookies, no tracking, no adverts. Last updated ${PRIV_UPDATED}.`)}
  <div class="dl-grid dl-g2">
   ${H.card('What is saved, and where', `<p>Only in this browser, on this device, using its built-in storage (localStorage). The site has no server or database, and nothing you do is sent to the website, to the school, or to anyone else.</p>${H.ul(['<b>Your progress</b>: syllabus ticks, lessons done, quiz and challenge scores, written-question marks, sketches.', '<b>Your game stats</b>: XP, streak and cosmetics.'])}<p class="dl-small dl-muted">There is no name, nickname or account. Nothing you do here is shown to anyone else: there are no leaderboards, friend lists or class boards.</p>`)}
   ${H.card('What is not collected', `${H.ul(['No name, sign-in, email address, student number or password.', 'No cookies, analytics, tracking pixels or adverts.', 'No location, camera, microphone or contacts.', 'No outside services: the fonts and the 3D library are part of the site, so your browser does not contact Google or any other company while you revise.'])}<p class="dl-small dl-muted">The only outside links are to Cambridge (syllabus and past papers) and past-paper archives, and those open only when you click them.</p>`)}
   ${H.card('Your sync link', `<p>It holds a copy of your progress so you can open it on your own other devices. The data sits after the # in the link, and browsers never send that part to a website.</p><p class="dl-small dl-muted">Keep it to yourself: anyone with it can copy your progress, though they cannot change yours. A link you have made is a copy, so deleting data here does not change it.</p>`)}
   ${H.card('Questions', '<p class="dl-small dl-muted">Questions about this notice: ask your D&amp;T teacher. RM Revise, where these tools began, was made by a student.</p>')}
  </div>
  <section class="dl-card dl-delbox" id="dl-del" data-sec="del"><h2 tabindex="-1">Delete my data</h2><p class="dl-muted">Choose what to remove from this browser. This cannot be undone. If you want to keep your progress, make a sync link in My Space first and save it somewhere.</p><div data-pv="list"></div>
   <div class="dl-row"><button type="button" class="dl-btn dl-bad" data-pv="go">Delete selected</button><button type="button" class="dl-btn dl-ghost" data-pv="all">Select everything</button><a class="dl-btn dl-ghost" href="${href('profile')}">Make a sync link first</a></div>
   <p class="dl-small dl-muted">After deleting, a fresh, empty profile starts straight away. Your shared GIS Points wallet belongs to all of Fresh and is not touched here. You can also delete everything with your browser's own setting: clear "site data" for this website. Using the site on another device? Delete it there too.</p></section>`;
  const box = R.querySelector('[data-pv="list"]');
  const draw = () => { box.innerHTML = Privacy.groups().map(g => `<label class="dl-delrow ${g.keys.length ? '' : 'dl-empty'}"><input type="checkbox" value="${g.id}" ${g.keys.length ? '' : 'disabled'} ${g.id === 'progress' && g.keys.length ? 'checked' : ''}><span><b>${g.t}</b><small>${g.d}</small></span><em>${g.keys.length ? Privacy.size(g.keys) : 'nothing saved'}</em></label>`).join(''); };
  draw();
  R.querySelector('[data-pv="all"]').onclick = () => box.querySelectorAll('input:not(:disabled)').forEach(i => i.checked = true);
  R.querySelector('[data-pv="go"]').onclick = () => { const ids = [...box.querySelectorAll('input:checked')].map(i => i.value); if (!ids.length) { toast('Tick what you want to delete'); return; } const names = Privacy.groups().filter(g => ids.includes(g.id)).map(g => g.t.toLowerCase()).join(', '); askConfirm(`Delete ${names} from this browser? This cannot be undone.`, 'Delete', () => Privacy.wipe(ids)); };
});
