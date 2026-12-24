/* ================================================================================================
   PAGES · Me: progress, syllabus checklist, pre-mock challenge, leaderboard, shop, My Space, teacher tools, privacy
   ================================================================================================ */
function meReady(ctx, fn) {
  ctx.root.innerHTML = '<div class="dl-card dl-center"><p class="dl-muted">Loading your progress…</p></div>';
  Auth.boot().then(() => { if (!ctx.alive) return; if (!Auth.S.user) { ctx.root.innerHTML = H.warn('Your progress could not be read. Check that this browser allows site storage, then reload.'); return; } fn(); });
}
const sylCount = () => { const s = LS.get('syl', {}); let n = 0, all = 0; SYLLABUS.forEach(([, items], si) => items.forEach((t, i) => { all++; if (s[si + '-' + i]) n++; })); return { n, all }; };
const statTiles = list => `<div class="dl-stats">${list.map(([v, l, cls]) => `<div class="dl-stat ${cls || ''}"><b>${v}</b><small>${l}</small></div>`).join('')}</div>`;
function banners() {
  const S = Auth.S.settings || {}; let h = '';
  if (S.multiplier > 1) h += `<div class="dl-banner dl-banner-ev"><b>${S.multiplier}× GIS Points</b> event on${S.multiplierEnds ? ' until ' + new Date(S.multiplierEnds).toLocaleString([], { weekday: 'short', hour: '2-digit', minute: '2-digit' }) : ''}. Everything you earn counts double or more.</div>`;
  if (S.banner) h += `<div class="dl-banner">${esc(S.banner)}</div>`;
  return h;
}

/* ---------------- PROGRESS ---------------- */
page('progress', 'My progress', 'Your GIS Points, XP, streak, goals and announcements from your teacher, all in one place.', 'Me', ctx => meReady(ctx, () => {
  const R = ctx.root, u = Auth.S.user, s = u.stats || {}, S = Auth.S.settings || {}, sy = sylCount();
  R.innerHTML = `${H.head('Me', 'Points and streak', 'Your GIS Points, streak and goals. They are saved in this browser only: make a sync link in My Space to carry it to another device.')}${banners()}
  <div class="dl-card dl-hero"><div class="dl-hero-me">${Game.avatar(u.equipped, u.name, 72)}<div><h2>${esc(u.name)}</h2>${Game.title(u.equipped)}<p class="dl-small dl-muted">Revising since ${new Date(u.joined).toLocaleDateString([], { month: 'long', year: 'numeric' })}</p></div></div>
   <div class="dl-hero-pts"><span class="dl-kicker">GIS Points</span><b class="dl-points" data-bal>${fmt(u.coins)}</b><span class="dl-pill dl-pill-warm">${u.streak}-day streak</span></div></div>
  ${statTiles([[fmt(u.xp), 'total XP'], [fmt(u.weekXp), 'XP this week'], [u.streak, 'day streak'], [s.quizzes || 0, 'quizzes'], [s.perfect || 0, 'perfect 10/10s'], [sy.n + '/' + sy.all, 'syllabus ticks'], [s.wqHigh || 0, 'written marks'], [s.speedBest || 0, 'speed-round best'], [u.chal && u.chal.main ? u.chal.main.score + '/' + u.chal.main.total : '–', 'challenge']])}
  <div class="dl-card"><div class="dl-row dl-between"><b>Syllabus checklist</b><a class="dl-small" href="${href('syllabus')}">Open the checklist</a></div>${H.bar(sy.all ? sy.n / sy.all * 100 : 0)}<p class="dl-small dl-muted">${sy.n} of ${sy.all} points ticked (${sy.all ? Math.round(sy.n / sy.all * 100) : 0}%).</p></div>
  <div class="dl-grid dl-g2">${H.card("This week's goals", Game.goalsHTML())}${H.card('From your teacher', (Game.annHTML(4) || '<p class="dl-muted dl-small">Nothing new. When your teacher sends a class update link, open it and the news shows up here.</p>') + (Auth.S.packInfo ? `<p class="dl-small dl-muted">Last class update: ${esc(Auth.S.packInfo.by)}, ${new Date(Auth.S.packInfo.t).toLocaleDateString()}</p>` : ''))}</div>
  <div class="dl-row">${S.challengeOn === false ? '' : `<a class="dl-btn dl-warm" href="${href('challenge')}">${esc(S.challengeTitle || 'Pre-mock challenge')}</a>`}<a class="dl-btn dl-ghost" href="${href('leaderboard')}">Leaderboard</a><a class="dl-btn dl-ghost" href="${href('shop')}">Shop</a><a class="dl-btn dl-ghost" href="${href('profile')}">My Space</a></div>
  ${H.note('How GIS Points are earned here: finished quizzes, new syllabus ticks, new written-question marks, the daily speed round, your first challenge score, lessons and goals, plus a small first-study bonus each day. GIS Points are shared across Fresh and are spent in the shop.')}`;
  Game.popups();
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
page('challenge', 'Pre-mock challenge', 'Hard, non-typical questions that make you apply what you know. Timed. Your first score is locked in for the challenge board.', 'Me', ctx => meReady(ctx, () => {
  const R = ctx.root, u = Auth.S.user, done = u && u.chal && u.chal.main, SS = Auth.S.settings || {}, closed = SS.challengeOn === false, MIN = SS.challengeMinutes || 20;
  const BANK = CHALLENGE.concat((Auth.S.questions || []).filter(x => x.target === 'challenge' && x.o && x.o.length >= 2).map(x => [x.q, x.o, Math.min(x.answer, x.o.length - 1), x.explain || 'Set by your teacher.']));
  R.innerHTML = `${H.head('Me · Challenge', esc(SS.challengeTitle || 'Winter Pre-Mock Challenge'), 'Hard, non-typical questions that make you APPLY what you know. Timed. Your first score is locked in for the challenge leaderboard.')}<div data-ch="box"></div>`;
  const box = R.querySelector('[data-ch="box"]'); let stopT = null, qs = [], i = 0, ans = [], left = MIN * 60, start = 0, endAt = 0;
  const clock = () => `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  const intro = () => {
    box.innerHTML = `<div class="dl-card">${statTiles([[BANK.length + ' questions', 'design problems, faults to diagnose, calculations'], [MIN + ' minutes', 'the timer keeps running: no feedback until the end'], [closed ? 'Practice only' : done ? 'Practice mode' : 'First try counts', closed ? 'the challenge is closed: scores are not recorded' : done ? `your locked score: ${done.score}/${done.total}` : 'GIS Points and a place on the challenge board']])}<div class="dl-center"><button type="button" class="dl-btn dl-warm dl-lg" data-go>${done || closed ? 'Practise' : 'Start the challenge'}</button></div></div>`;
    box.querySelector('[data-go]').onclick = begin;
  };
  const begin = () => { qs = shuffle(BANK).map(x => { const o = shuffle(x[1].map((t, k) => ({ t, ok: k === x[2] }))); return { q: x[0], o, e: x[3] }; }); i = 0; ans = []; left = MIN * 60; start = Date.now(); endAt = start + left * 1000; if (stopT) stopT(); stopT = ctx.every(() => { left = Math.max(0, Math.round((endAt - Date.now()) / 1000)); const el = box.querySelector('[data-t]'); if (el) el.textContent = clock(); if (left <= 0) finish(); }, 500); show(); };
  const show = () => { const x = qs[i]; box.innerHTML = `<div class="dl-card"><div class="dl-row dl-between"><span class="dl-kicker">Question ${i + 1} of ${qs.length}</span><span class="dl-pill dl-mono" data-t role="timer">${clock()}</span></div>${H.bar(i / qs.length * 100)}<h3>${esc(x.q)}</h3><div class="dl-opts1">${x.o.map((o, k) => `<button type="button" class="dl-qopt" data-k="${k}"><b>${String.fromCharCode(65 + k)}</b>${esc(o.t)}</button>`).join('')}</div></div>`;
    box.querySelectorAll('.dl-qopt').forEach(b => b.onclick = () => { ans[i] = +b.dataset.k; i++; i < qs.length ? show() : finish(); }); const f = box.querySelector('.dl-qopt'); if (f) f.focus(); };
  const finish = () => {
    if (stopT) stopT(); stopT = null; const score = qs.reduce((a, x, k) => a + (ans[k] !== undefined && x.o[ans[k]].ok ? 1 : 0), 0), secs = Math.round((Date.now() - start) / 1000);
    if (Auth.S.user && !closed) Game.event('challenge', { score, total: qs.length, secs });
    box.innerHTML = `<div class="dl-card dl-center"><p class="dl-kicker">${score >= 13 ? 'Outstanding' : score >= 9 ? 'Solid' : 'Keep going'}</p><h2>${score} / ${qs.length}</h2><p class="dl-muted">${score >= 13 ? 'Outstanding: that is A* thinking.' : score >= 9 ? 'Strong. Read the explanations for the ones you missed.' : 'These are hard on purpose. Study the explanations, then practise again.'}</p><div class="dl-row dl-centerrow"><button type="button" class="dl-btn" data-again>Practise again</button><a class="dl-btn dl-ghost" href="${href('leaderboard')}">Leaderboard</a></div></div>
     ${qs.map((x, k) => { const right = ans[k] !== undefined && x.o[ans[k]].ok; return `<div class="dl-card"><span class="dl-pill ${right ? 'dl-pill-ok' : 'dl-pill-no'}">${right ? 'Correct' : ans[k] === undefined ? 'Not answered' : 'Wrong'}</span><h4>${esc(x.q)}</h4><p><b>Answer:</b> ${esc(x.o.find(o => o.ok).t)}</p>${H.key(esc(x.e), 'Why')}</div>`; }).join('')}`;
    box.querySelector('[data-again]').onclick = begin; R.scrollIntoView({ block: 'start' });
  };
  intro();
}));

/* ---------------- LEADERBOARD ---------------- */
function hallHTML() { const h = (Auth.S.settings || {}).hall || []; if (!h.length) return ''; return H.card('Hall of Fame', h.map(x => `<div class="dl-hrow"><div><b>${esc(x.name)}</b><small>${new Date(x.ended).toLocaleDateString()}</small></div><div class="dl-row dl-tight">${(x.top || []).map((t, i) => `<span class="dl-hwin"><i>${i + 1}</i>${Game.avatar(t.eq || t.equipped, t.name, 26)} ${esc(t.name)} <small>${fmt(t.xp)} XP</small></span>`).join('') || '<span class="dl-muted dl-small">No scores</span>'}</div></div>`).join(''), 'dl-hall'); }
page('leaderboard', 'Leaderboard', 'You, your friends and the class board your teacher posts. Swap card links with friends, then tap a name to compare.', 'Me', ctx => meReady(ctx, () => {
  const R = ctx.root, S = Auth.S.settings || {};
  if (S.boardOn === false) { R.innerHTML = H.head('Me', 'Leaderboard', '') + H.note('The leaderboard is switched off at the moment.'); return; }
  R.innerHTML = `${H.head('Me', 'Leaderboard', 'You, your friends and the class board your teacher posts. Swap cards with friends to see each other here, then tap a name to compare.')}
  <div class="dl-row">${H.seg('Board', [['friends', 'Friends'], ['class', 'Class board' + ((S.board || []).length ? '' : ' (none yet)')]], 'friends', 'data-lb="who"')}${H.seg('Ranking', [['xp', 'All-time XP'], ['weekXp', 'This week'], ['chal', 'Challenge']], 'xp', 'data-lb="k"')}</div>
  <div class="dl-podium" data-lb="pod"></div><div class="dl-card dl-lblist" data-lb="list"></div>
  <div class="dl-grid dl-g2">${H.card('Share your card', '<p class="dl-small dl-muted">Send this link to friends. When they open it you appear on their board. Send a fresh one whenever you want them to see your new score.</p><div class="dl-row"><button type="button" class="dl-btn dl-sm" data-lb="copy">Copy my card link</button><button type="button" class="dl-btn dl-ghost dl-sm" data-lb="share">Share…</button></div>')}
   ${H.card('Add a friend', '<p class="dl-small dl-muted">Open the link they sent you, or paste it here.</p><div class="dl-row"><label class="dl-grow"><span class="dl-vh">Card link</span><input type="text" data-lb="in" placeholder="Paste a card link"></label><button type="button" class="dl-btn dl-sm" data-lb="add">Add</button></div>')}</div>
  <p class="dl-small dl-muted">Scores come from each person's own device, so this board is for fun and bragging rights, not for marks.</p>${hallHTML()}`;
  let k = 'xp', who = 'friends'; const me = Auth.S.user, meCard = Friends.cardOf(me); const q = s => R.querySelector(`[data-lb="${s}"]`);
  const draw = () => {
    const wk = x => x.wk === weekStamp() ? x.weekXp : 0; let r = (who === 'friends' ? [meCard].concat(Friends.list()) : (S.board || []).slice()).map(x => Object.assign({}, x, { wx: wk(x) }));
    const sc = x => k === 'chal' ? (x.chal ? x.chal.score : -1) : k === 'weekXp' ? x.wx : x.xp; if (k === 'chal') r = r.filter(x => x.chal); r.sort((a, b) => sc(b) - sc(a) || (k === 'chal' ? a.chal.secs - b.chal.secs : b.xp - a.xp));
    const lab = x => k === 'chal' ? `${x.chal.score}/${x.chal.total} <small>${Math.floor(x.chal.secs / 60)}m ${x.chal.secs % 60}s</small>` : `${fmt(sc(x))} <small>XP</small>`;
    q('pod').innerHTML = r.length > 2 ? [1, 0, 2].map(i => `<button type="button" class="dl-pod dl-p${i + 1}" data-u="${esc(r[i].uid)}"><span class="dl-medal">${i + 1}</span>${Game.avatar(r[i].eq, r[i].name, i ? 54 : 70)}<b>${esc(r[i].name)}</b>${Game.title(r[i].eq)}<span class="dl-sc">${lab(r[i])}</span></button>`).join('') : '';
    q('list').innerHTML = r.length ? r.map((x, i) => `<button type="button" class="dl-lbrow ${x.uid === me.uid ? 'dl-me' : ''}" data-u="${esc(x.uid)}"><span class="dl-rk">${i + 1}</span>${Game.avatar(x.eq, x.name, 38)}<span class="dl-nm"><b>${esc(x.name)}${x.uid === me.uid ? ' <em>you</em>' : ''}</b>${Game.title(x.eq)}</span><span class="dl-stk">${x.streak || 0}d streak</span><span class="dl-sc">${lab(x)}</span></button>`).join('') + (who === 'friends' && r.length < 2 ? '<p class="dl-muted dl-center dl-small">Just you so far. Share your card with friends and add theirs below.</p>' : '')
      : `<p class="dl-muted dl-center">${who === 'class' ? 'Your teacher has not posted a class board yet.' : 'No challenge scores yet.'}</p>`;
  };
  wireChoice(q('k'), v => { k = v; draw(); }); wireChoice(q('who'), v => { who = v; draw(); });
  q('pod').onclick = q('list').onclick = e => { const b = e.target.closest('[data-u]'); if (b) Game.profile(b.dataset.u); };
  q('copy').onclick = async () => copyText((await Friends.myLink()).link);
  q('share').onclick = async () => { const l = (await Friends.myLink()).link; if (navigator.share) navigator.share({ title: 'My Blueprint D&T card', url: l }).catch(() => { }); else copyText(l); };
  q('add').onclick = () => { const v = q('in').value.trim(); if (!v) { toast('Paste the link first'); return; } Links.open(v); q('in').value = ''; };
  draw();
}));

/* ---------------- SHOP ---------------- */
const SHOPTYPES = [['avatar', 'Avatars'], ['frame', 'Frames'], ['title', 'Titles'], ['theme', 'Themes'], ['holiday', 'Holidays']];
/* free holiday looks (window.DTHol, set up in the page head): they switch on by themselves and wear the bought theme's colours */
const HOL_ADJ = { gold: 'Golden', sunset: 'Sunset', violet: 'Violet', carbon: 'Carbon', ocean: 'Ocean', forest: 'Forest', rose: 'Rose', obsidian: 'Obsidian', galaxy: 'Galaxy', mint: 'Mint', crimson: 'Crimson', arctic: 'Arctic', molten: 'Molten', diamond: 'Diamond' };
const holName = (h, th) => (HOL_ADJ[th] ? HOL_ADJ[th] + ' ' : '') + h.name;
const holDate = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
function holidayGrid() {
  const DH = window.DTHol; if (!DH) return '<p class="dl-muted">Holiday looks are not available on this page.</p>';
  const now = Date.now(), th = Game.theme(), cur = DH.current(now), off = DH.pref() === 'off';
  const cards = DH.list.map(h => { const on = cur && cur.id === h.id, live = DH.live(h, now), nx = DH.next(h, now);
    return `<div class="dl-shopc dl-holc ${on ? 'dl-eq' : ''}"><div class="dl-pv"><span class="dl-holsw" data-hol="${h.id}"></span></div><b>${esc(holName(h, th))}</b><span class="dl-small dl-muted">${esc(h.when)}</span>
     <span class="dl-small"><b>Free</b> · ${on ? 'on now' : live && off ? 'switched off' : nx ? 'next on ' + holDate(nx) : 'every year'}</span><button type="button" class="dl-btn dl-ghost dl-sm" data-holtry="${h.id}">Preview</button></div>`; }).join('');
  return `<div class="dl-card dl-holbar"><div><b>Holiday looks are free</b><p class="dl-small dl-muted">Each one comes on by itself during its holiday and wears the colours of the theme you have on${HOL_ADJ[th] ? ` (${esc(HOL_ADJ[th])} now, so you get ${esc(cur ? holName(cur, th) : 'a ' + HOL_ADJ[th].toLowerCase() + ' version of each one')})` : ''}. Buy a theme and every holiday comes in that colour too.</p></div>
    <div class="dl-row">${[['auto', 'On automatically'], ['off', 'Off']].map(([v, t]) => `<button type="button" class="dl-btn dl-sm ${(off ? 'off' : 'auto') === v ? '' : 'dl-ghost'}" data-holpref="${v}" aria-pressed="${(off ? 'off' : 'auto') === v}">${t}</button>`).join('')}</div></div>${cards}`;
}
page('shop', 'Shop', 'Spend the GIS Points you earn across Fresh on avatars, frames, titles and themes. Style only, never an exam advantage.', 'Me', (ctx, arg) => meReady(ctx, () => {
  const R = ctx.root; let k = SHOPTYPES.some(t => t[0] === arg) ? arg : 'avatar';
  R.innerHTML = `${H.head('Me', 'Cosmetic shop', 'Spend the GIS Points you earn across Fresh. Cosmetics show on your profile and the leaderboard: they never give exam advantages, just style.')}
  ${Auth.S.settings.shopOn === false ? H.warn('The shop is closed right now: you can still equip what you own.', 'Closed') : ''}
  <div class="dl-card dl-shopbal"><div><span class="dl-kicker">GIS Points balance</span><b class="dl-points" data-bal></b></div><div data-sh="me"></div></div>
  ${H.seg('Item type', SHOPTYPES, k, 'data-sh="tabs"')}<div class="dl-grid dl-g4 dl-shopgrid" data-sh="grid"></div>`;
  const q = s => R.querySelector(`[data-sh="${s}"]`);
  const prev = it => it.type === 'avatar' ? `<span class="dl-ava dl-fr-none" style="--s:64px"><span class="dl-emo">${esc(it.value)}</span></span>` : it.type === 'frame' ? `<span class="dl-ava dl-fr-${esc(it.value)}" style="--s:64px"><span>${esc(Auth.S.user.name[0].toUpperCase())}</span></span>` : it.type === 'title' ? `<span class="dl-ttl dl-ttl-big">${esc(it.value)}</span>` : `<span class="dl-thsw dl-th-${esc(it.value)}"></span>`;
  const draw = () => {
    const u = Auth.S.user; R.querySelector('[data-bal]').textContent = fmt(u.coins);
    q('me').innerHTML = `<div class="dl-row">${Game.avatar(u.equipped, u.name, 52)}<div><b>${esc(u.name)}</b><br>${Game.title(u.equipped) || '<span class="dl-small dl-muted">No title equipped</span>'}</div></div>`;
    if (k === 'holiday') { q('grid').innerHTML = holidayGrid(); return; }
    const items = Auth.S.shop.filter(i => i.type === k).sort((a, b) => a.price - b.price); const eq = u.equipped[k];
    q('grid').innerHTML = `<div class="dl-shopc ${!eq ? 'dl-eq' : ''}"><div class="dl-pv"><span class="dl-small dl-muted">Default</span></div><b>Default</b><span class="dl-small dl-muted">Free</span><button type="button" class="dl-btn dl-ghost dl-sm" data-eq="" ${!eq ? 'disabled' : ''}>${!eq ? 'Equipped' : 'Use default'}</button></div>` +
      items.map(it => { const own = u.owned.includes(it.id), on = eq === it.id; return `<div class="dl-shopc ${on ? 'dl-eq' : ''}"><div class="dl-pv">${prev(it)}</div><b>${esc(it.name)}</b><span class="dl-small dl-muted">${esc(it.desc || '')}</span>${own ? `<button type="button" class="dl-btn ${on ? 'dl-ghost' : ''} dl-sm" data-eq="${esc(it.id)}" ${on ? 'disabled' : ''}>${on ? 'Equipped' : 'Equip'}</button>` : `<button type="button" class="dl-btn dl-warm dl-sm ${u.coins < it.price ? 'dl-cant' : ''}" data-buy="${esc(it.id)}" aria-label="Buy ${esc(it.name)} for ${fmt(it.price)} GIS Points">${fmt(it.price)} pts</button>`}</div>`; }).join('');
  };
  wireChoice(q('tabs'), v => { k = v; draw(); });
  q('grid').onclick = async e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.holpref) { const h = window.DTHol.setPref(b.dataset.holpref); toast(b.dataset.holpref === 'off' ? 'Holiday looks switched off' : h ? `${holName(h, Game.theme())} is on` : 'Holiday looks will come on by themselves'); draw(); return; }
    if (b.dataset.holtry) { document.documentElement.setAttribute('data-dl-holiday', b.dataset.holtry); toast('Previewing for 6 seconds'); clearTimeout(window.__holTry); window.__holTry = setTimeout(() => { window.DTHol.apply(); }, 6000); return; }
    try {
      if (b.dataset.buy) { const it = Game.item(b.dataset.buy); if (Auth.S.user.coins < it.price) { toast(`You need ${fmt(it.price - Auth.S.user.coins)} more GIS Points`); return; } b.disabled = true; const j = await Api.call('buy', { id: it.id }); Auth.apply(j); const j2 = await Api.call('equip', { slot: it.type, id: it.id }); Auth.apply(j2); toast(`Unlocked ${it.name}`); }
      else if (b.dataset.eq !== undefined) { const j = await Api.call('equip', { slot: k, id: b.dataset.eq }); Auth.apply(j); }
      draw();
    } catch (err) { toast(err.message); draw(); }
  };
  draw();
}));

/* ---------------- MY SPACE ---------------- */
page('profile', 'My Space', 'Your profile, goals, display name, and the sync link that carries your progress to your other devices.', 'Me', (ctx, arg) => meReady(ctx, () => {
  const R = ctx.root, u = Auth.S.user, s = u.stats || {}, stale = Sync.stale();
  R.innerHTML = `${H.head('Me', 'My Space', 'Your profile, goals, and the link that carries your progress to your other devices.')}
  <div class="dl-grid dl-g2"><div class="dl-card dl-pcard">${Game.avatar(u.equipped, u.name, 96)}<h2>${esc(u.name)}</h2>${Game.title(u.equipped)}<p class="dl-small dl-muted">Revising since ${new Date(u.joined).toLocaleDateString([], { month: 'long', year: 'numeric' })}</p><div class="dl-row dl-centerrow"><a class="dl-btn dl-sm" href="${href('shop')}">Shop</a><button type="button" class="dl-btn dl-ghost dl-sm" data-ps="view">Preview my card</button></div></div>
   <div class="dl-card">${statTiles([[`<span data-bal>${fmt(u.coins)}</span>`, 'GIS Points', 'dl-stat-warm'], [fmt(u.xp), 'total XP'], [fmt(u.weekXp), 'XP this week'], [u.streak, 'day streak'], [s.quizzes || 0, 'quizzes'], [s.perfect || 0, 'perfect scores'], [s.sylHigh || 0, 'syllabus ticks'], [s.wqHigh || 0, 'written marks'], [u.chal && u.chal.main ? u.chal.main.score + '/' + u.chal.main.total : '–', 'challenge']])}</div></div>
  <div class="dl-card dl-sync"><div class="dl-synctop"><div><p class="dl-kicker">Your master link</p><h3>One link carries all your Blueprint progress to your phone, laptop or a school computer</h3><p class="dl-small dl-muted">Everything is saved in this browser only. Your master link holds a copy of all of it: lessons read, every question and written answer, flashcards, mock papers, your Today’s 10 streak, workshop ticks, shop items and themes. Open it on another device and it all comes with you.${stale ? ' <b class="dl-stale" data-ps="stale">You have revised since your last link, so make a new one before you switch.</b>' : ''}</p></div><div class="dl-qr" data-ps="qr"></div></div>
   <div class="dl-row"><label class="dl-pinl"><span>Lock it with a PIN (recommended)</span><input type="password" inputmode="numeric" autocomplete="off" maxlength="12" data-ps="pin" placeholder="4 or more digits"></label></div>
   <div class="dl-row"><button type="button" class="dl-btn dl-warm dl-sm" data-ps="make">Make my master link</button><button type="button" class="dl-btn dl-ghost dl-sm" data-ps="copy" disabled>Copy link</button><button type="button" class="dl-btn dl-ghost dl-sm" data-ps="mail" disabled>Email it to myself</button><button type="button" class="dl-btn dl-ghost dl-sm" data-ps="code" disabled>Copy as text code</button></div>
   <details class="dl-details"><summary>Got a master link or code from your other device?</summary><div class="dl-row"><label class="dl-grow"><span class="dl-vh">Sync link or code</span><input type="text" data-ps="in" placeholder="Paste your sync link or code"></label><button type="button" class="dl-btn dl-sm" data-ps="load">Load</button></div></details>
   <p class="dl-small dl-muted">With a PIN the link is encrypted: nobody can read it without the PIN, so do not send the PIN with the link. Without a PIN, anyone with the link can copy your progress, though they cannot change yours. The data sits after the # in the link, which browsers never send to a website, so it never leaves the devices you open it on.</p></div>
  <div class="dl-grid dl-g2">${H.card('Goals', Game.goalsHTML())}${H.card('From your teacher', (Game.annHTML(6) || '<p class="dl-muted dl-small">Nothing yet. When your teacher sends a class update link, open it (or paste it above) and the news shows up here.</p>') + (Auth.S.packInfo ? `<p class="dl-small dl-muted">Last class update: ${esc(Auth.S.packInfo.by)}, ${new Date(Auth.S.packInfo.t).toLocaleDateString()}</p>` : ''))}</div>
  <div class="dl-grid dl-g2">${H.card('Display name', `<div class="dl-row"><label class="dl-grow"><span class="dl-vh">Display name</span><input type="text" data-ps="name" maxlength="20" value="${esc(u.name)}"></label><button type="button" class="dl-btn dl-sm" data-ps="nameGo">Save</button></div><p class="dl-small dl-muted">Shown on your card and on friends' boards. Use a nickname, not your full name.</p>`)}
   ${H.card('This device', `<p class="dl-small dl-muted">Clearing your browser data deletes your progress, so keep a recent sync link somewhere safe (emailing it to yourself is easiest).</p><div class="dl-row dl-between"><a class="dl-btn dl-ghost dl-sm" href="${href('privacy')}">Privacy and delete my data</a><a class="dl-small" href="${href('admin')}">Teacher tools</a></div>`)}</div>`;
  const q = x => R.querySelector(`[data-ps="${x}"]`); let cur = null;
  q('make').onclick = async () => { q('make').disabled = true; try { const pin = q('pin').value.trim(); if (pin && pin.length < 4) { toast('Use at least 4 digits for the PIN'); q('make').disabled = false; return; } cur = await Sync.make(pin || null); toast(cur.locked ? 'Link made and locked with your PIN. Copied.' : 'Link made without a PIN. Copied.'); ['copy', 'mail', 'code'].forEach(id => q(id).disabled = false); q('qr').innerHTML = qrSVG(cur.link, 'Scan with your phone camera') || '<p class="dl-small dl-muted">Too much progress to fit in a QR code. Copy or email the link instead.</p>'; copyText(cur.link); const st = q('stale'); if (st) st.remove(); } catch (e) { toast('Could not make the link: ' + e.message); } q('make').disabled = false; };
  q('copy').onclick = () => cur && copyText(cur.link); q('code').onclick = () => cur && copyText('sync:' + cur.code);
  q('mail').onclick = () => { if (!cur) return; location.href = 'mailto:?subject=' + encodeURIComponent('My Blueprint master link') + '&body=' + encodeURIComponent('Open this on any device to load my Design & Technology progress:\n\n' + cur.link); };
  q('load').onclick = () => { const v = q('in').value.trim(); if (!v) { toast('Paste the link or code first'); return; } Links.open(v); };
  q('view').onclick = () => Game.profile(u.uid);
  q('nameGo').onclick = async () => { try { Auth.apply(await Api.call('setName', { name: q('name').value })); toast('Name updated'); refreshAll('profile', 'progress'); } catch (e) { toast(e.message); } };
  if (arg && Pack.kindOf(arg)) Links.open(arg);
}));

/* ---------------- TEACHER TOOLS ---------------- */
const METRICS = { lessons: 'Lessons finished', quizzes: 'Quizzes completed', correct: 'Correct answers', perfect: 'Perfect 10/10 quizzes', syllabus: 'Syllabus points ticked', written: 'Written-question marks', xp: 'XP earned', streak: 'Day streak reached', challenge: 'Challenge completed' };
const SETGROUPS = [['Switches', { shopOn: ['Shop open', 'bool'], boardOn: ['Leaderboard on', 'bool'], challengeOn: ['Challenge open', 'bool'], allowRename: ['Students can change their display name', 'bool'] }], ['Wording', { banner: ['Banner on the progress page', 'text'], challengeTitle: ['Challenge name', 'text'], challengeMinutes: ['Challenge time limit (minutes)', 'num'] }]];
const COINDEF = { coinsPerCorrect: 2, perfectBonus: 10, dailyQuizCap: 8, syllabusCoin: 3, writtenCoin: 1, streakCoin: 5, challengeCoin: 5 };
const ADTABS = ['Overview', 'Announcements', 'Goals', 'Questions', 'Shop', 'Settings', 'Class board', 'Resets & gifts', 'Admins', 'Publish'];
const RESETS = { week: ['Weekly XP', 'Fresh "this week" board'], xp: ['All XP', 'Wipes everyone\'s total XP (coins kept)'], coins: ['GIS Points', 'Sets everyone\'s GIS Points to 0'], streaks: ['Streaks', 'Sets day streaks to 0'], goals: ['Goal progress', 'Everyone starts the goals again'], challenge: ['Challenge score', 'Lets everyone take the challenge again for a score'], cosmetics: ['Cosmetics', 'Takes back every shop item (no refund)'] };
const agoTxt = ts => { if (!ts) return 'never'; const d = Math.floor((Date.now() - ts) / 864e5); return d <= 0 ? 'today' : d === 1 ? 'yesterday' : d + ' days ago'; };
const toCSV = rows => rows.map(r => r.map(v => { v = String(v == null ? '' : v); if (/^[=+\-@]/.test(v)) v = "'" + v; return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(',')).join('\n');
const nid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function showExport(title, text) { const b = openModal(`<p class="dl-kicker">Export</p><h2>${esc(title)}</h2><p class="dl-small dl-muted">Copy this and paste it into Google Sheets or Excel.</p><textarea readonly class="dl-code" rows="10">${esc(text)}</textarea><div class="dl-row"><button type="button" class="dl-btn dl-sm" data-c>Copy all</button><button type="button" class="dl-btn dl-ghost dl-sm" data-x>Close</button></div>`, 'Export'); b.querySelector('[data-c]').onclick = () => copyText(text); b.querySelector('[data-x]').onclick = closeModal; }
const Draft = {
  get() {
    let d = lget(LKEY.draft, null); if (d) return d; const pk = lget(LKEY.pack, null), db = localCore().raw();
    if (pk && pk.data) d = JSON.parse(JSON.stringify(pk.data)); else d = {};
    const bool = v => v === true || v === 'true';
    d.announcements = d.announcements || []; d.goals = d.goals || []; d.questions = d.questions || []; d.board = (Array.isArray(d.board) ? d.board : []).map(cleanCard).filter(x => x && x.uid); d.hall = d.hall || []; d.resets = d.resets || []; d.gifts = d.gifts || []; d.admins = d.admins || lget(LKEY.trust, []);
    d.shop = d.shop || (db.shop || []).filter(r => !OWNER_ITEMS.some(o => o.id === r.id)).map(r => ({ id: r.id, name: r.name, type: r.type, value: r.value, price: +r.price, active: bool(r.active), desc: r.desc }));
    if (!d.settings) { d.settings = {}; (db.settings || []).forEach(r => { if (!/^(hall|maintenance|maintenanceMsg|signupOpen|bannedWords)$/.test(r.key)) d.settings[r.key] = r.value; }); }
    return d;
  },
  save(d) { d.edited = Date.now(); lset(LKEY.draft, d); },
  dirty(d) { const pk = lget(LKEY.pack, null); return !pk || (d.edited || 0) > pk.t; }
};
page('admin', 'Teacher tools', 'Write announcements, set goals, add questions, run points events and post a class board, then publish one signed link.', 'Me', ctx => meReady(ctx, async () => {
  const R = ctx.root; await Admin.load(); if (!ctx.alive) return; const K = Admin.mine;
  const head = H.head('Me · Teachers', 'Teacher tools', 'Write announcements, set goals, add questions, run points events and post a class board. When you are ready, publish: you get one link to post in Google Classroom, and every student who opens it gets the update.');
  const G = id => R.querySelector(`[data-ad="${id}"]`);
  if (!K || !K.trusted) {
    R.innerHTML = head + (K ? H.card('Your admin key is waiting for approval', `<p>Send this code to the site owner. They add it under <b>Admins</b> and publish an update. After that, your updates are accepted too.</p><textarea readonly class="dl-code" rows="3" data-ad="pub">${esc(K.name)} | ${esc(K.key)}</textarea><div class="dl-row"><button type="button" class="dl-btn dl-sm" data-ad="pkC">Copy</button><button type="button" class="dl-btn dl-ghost dl-sm" data-ad="pkF">Remove this key from this device</button></div>`)
      : `<div class="dl-grid dl-g2">${H.card('Set up admin on this device', '<p class="dl-small dl-muted">This makes a private signing key that stays in this browser. Updates you publish are signed with it, so students can tell they really came from you.</p><div class="dl-row"><label class="dl-grow"><span class="dl-vh">Your name</span><input type="text" data-ad="akN" placeholder="Your name, e.g. Ms Rivera or 000000" maxlength="40"></label><button type="button" class="dl-btn dl-sm" data-ad="akGo">Create my admin key</button></div>')}${H.card('Already an admin on another device?', '<p class="dl-small dl-muted">Paste the key backup you saved.</p><div class="dl-row"><label class="dl-grow"><span class="dl-vh">Key backup</span><input type="text" data-ad="akR" placeholder="RMKEY.…"></label><button type="button" class="dl-btn dl-ghost dl-sm" data-ad="akRgo">Restore</button></div>')}</div>`);
    if (G('akGo')) G('akGo').onclick = async () => { const n = G('akN').value.trim(); if (n.length < 2) { toast('Type your name first'); return; } try { await Admin.create(n); Game.notify(); refreshAll('admin'); } catch (e) { toast('This browser cannot make keys: ' + e.message); } };
    if (G('akRgo')) G('akRgo').onclick = async () => { try { await Admin.restore(G('akR').value); Game.notify(); refreshAll('admin'); toast('Admin key restored'); } catch (e) { toast(e.message); } };
    if (G('pkC')) G('pkC').onclick = () => copyText(G('pub').value); if (G('pkF')) G('pkF').onclick = () => askConfirm('Remove the admin key from this device?', 'Remove', () => { Admin.forget(); refreshAll('admin'); });
    return;
  }
  const tabs = ADTABS.filter(t => t !== 'Admins' || K.role === 'owner' || Admin.preview());
  R.innerHTML = head + `${H.seg('Teacher tools section', tabs.map(t => [t, t]), 'Overview', 'data-ad="tabs"')}<div class="dl-adstate" data-ad="state" aria-live="polite"></div><div data-ad="box"></div>`;
  let D = Draft.get(), tab = 'Overview', edit = null, LAST = null; const box = G('box');
  const state = () => { const pk = lget(LKEY.pack, null); G('state').innerHTML = Draft.dirty(D) ? `<span>Unpublished changes. Students will not see them until you publish.</span><button type="button" class="dl-btn dl-warm dl-sm" data-ad="stPub">Publish now</button>` : `<span class="dl-okt">Everything is published${pk ? ' (' + new Date(pk.t).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) + ')' : ''}.</span>`; const b = G('stPub'); if (b) b.onclick = () => setTab('Publish'); };
  const act = (fn, msg) => { try { fn(); Draft.save(D); if (msg) toast(msg); draw(); } catch (e) { toast(e.message); } };
  const inp = (id, v, ph, type) => `<input type="${type || 'text'}" data-ad="${id}" value="${esc(v == null ? '' : v)}" placeholder="${esc(ph || '')}">`;
  const chk = (id, v, l) => `<label class="dl-check-i"><input type="checkbox" data-ad="${id}" ${v ? 'checked' : ''}> ${l}</label>`;
  const fld = (l, h) => `<label class="dl-field"><span>${l}</span>${h}</label>`;
  const S = () => D.settings, isOn = k => S()[k] === true || S()[k] === 'true';
  const upsert = (list, item) => { const i = D[list].findIndex(x => x.id === item.id); if (i >= 0) D[list][i] = item; else D[list].push(item); };
  const del = (list, id) => { D[list] = D[list].filter(x => x.id !== id); };
  const editList = arr => box.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { edit = arr.find(a => a.id === b.dataset.e); draw(); R.scrollIntoView({ block: 'start' }); });
  const bars = (title, rows, unit) => { const mx = Math.max(1, ...rows.map(r => r[1])); return H.card(title, rows.map(([l, v]) => `<div class="dl-abar"><span>${esc(String(l))}</span><i><b style="width:${v / mx * 100}%"></b></i><em>${fmt(v)}${unit || ''}</em></div>`).join('') || '<p class="dl-muted dl-small">No data yet.</p>'); };
  const wk = x => x.wk === weekStamp() ? x.weekXp : 0;
  const row = (main, btns) => `<div class="dl-card dl-adrow"><div class="dl-grow">${main}</div><div class="dl-row dl-tight">${btns}</div></div>`;
  const T = {
    Overview() {
      const mu = +S().coinMultiplier || 1, ends = +S().multiplierEnds || 0, muOn = mu > 1 && (!ends || ends > Date.now()), B = D.board;
      box.innerHTML = `${Admin.preview() ? H.note(`<b>Last setup step.</b> Students only accept updates signed by a key listed in <code>config.js</code>. Paste this line into <code>ADMIN_KEYS</code> there, then upload the site again:</p><textarea readonly class="dl-code" rows="2" data-ad="cfgK">{ name: "${esc(K.name)}", key: "${esc(K.key)}" },</textarea><p><button type="button" class="dl-btn dl-ghost dl-sm" data-ad="cfgC">Copy</button>`, 'Setup') : ''}
       ${statTiles([[D.announcements.filter(a => a.active !== false).length, 'announcements'], [D.goals.filter(g => g.active !== false).length, 'goals'], [D.questions.filter(q => q.active !== false).length, 'your questions'], [B.length, 'students on the class board']])}
       <div class="dl-grid dl-g2">${H.card('Switches', [['shopOn', 'Shop'], ['boardOn', 'Leaderboard'], ['challengeOn', 'Challenge'], ['allowRename', 'Students can rename themselves']].map(([k, l]) => `<div class="dl-swrow"><b>${l}</b><button type="button" class="dl-sw" role="switch" data-sw="${k}" aria-checked="${isOn(k)}" aria-label="${l}"><i></i></button></div>`).join(''))}
        ${H.card('Points event', muOn ? `<p><b>${mu}× GIS Points</b>${ends ? ` until ${new Date(ends).toLocaleString([], { weekday: 'short', hour: '2-digit', minute: '2-digit' })}` : ' until you stop it'}.</p><button type="button" class="dl-btn dl-bad dl-sm" data-ad="evStop">Stop the event</button>` : `<p class="dl-small dl-muted">Multiply the points students earn for a while. Good for the week before mocks. Starts when students open the update. (In Fresh, shared GIS Points keep their own fair limits across every subject, so on students' devices an event does not multiply points.)</p><div class="dl-row"><select data-ad="evM" aria-label="Multiplier"><option value="1.5">1.5× GIS Points</option><option value="2" selected>2× GIS Points</option><option value="3">3× GIS Points</option></select><select data-ad="evD" aria-label="How long"><option value="24" selected>for 24 hours</option><option value="72">for 3 days</option><option value="168">for a week</option><option value="0">until I stop it</option></select><button type="button" class="dl-btn dl-sm" data-ad="evGo">Add to update</button></div>`)}</div>
       ${H.card('How this works', H.ol(['Make changes in these tabs. They save on this device as a draft.', 'Open <b>Publish</b>. You get one link (and a QR code).', 'Post the link in Google Classroom. Students open it once and the update loads on their device.', 'Each link carries everything: post a new link whenever you change something.']))}`;
      box.querySelectorAll('[data-sw]').forEach(b => b.onclick = () => act(() => { S()[b.dataset.sw] = !isOn(b.dataset.sw); }));
      if (G('cfgC')) G('cfgC').onclick = () => copyText(G('cfgK').value);
      if (G('evGo')) G('evGo').onclick = () => { const h = +G('evD').value; act(() => { S().coinMultiplier = G('evM').value; S().multiplierEnds = h ? String(Date.now() + h * 36e5) : ''; }, 'Points event added. Publish to start it'); };
      if (G('evStop')) G('evStop').onclick = () => act(() => { S().coinMultiplier = '1'; S().multiplierEnds = ''; }, 'Event stopped. Publish to tell students');
    },
    Announcements() {
      const e = edit || { active: true };
      box.innerHTML = H.card((e.id ? 'Edit' : 'New') + ' announcement', `${fld('Title', inp('aT', e.title, 'Title, e.g. Mocks start Monday'))}${fld('Message', `<textarea data-ad="aB" rows="4" placeholder="Message">${esc(e.body || '')}</textarea>`)}${fld('Hide after (optional)', inp('aE', e.expires ? new Date(+e.expires).toISOString().slice(0, 10) : '', '', 'date'))}<div class="dl-row">${chk('aP', e.pinned, 'Pin to top')}${chk('aU', e.popup, 'Pop up once when opened')}${chk('aA', e.active !== false, 'Visible')}<button type="button" class="dl-btn dl-sm" data-ad="aGo">${e.id ? 'Save' : 'Add'}</button>${e.id ? '<button type="button" class="dl-btn dl-ghost dl-sm" data-ad="aX">Cancel</button>' : ''}</div>`) +
        (D.announcements.slice().reverse().map(a => row(`<b>${esc(a.title)}</b> ${a.pinned ? '<span class="dl-pill">pinned</span>' : ''} ${a.active === false ? '<span class="dl-pill">hidden</span>' : ''} ${a.popup ? '<span class="dl-pill dl-pill-ok">pop-up</span>' : ''} ${a.expires ? `<span class="dl-pill">${+a.expires < Date.now() ? 'expired' : 'until ' + new Date(+a.expires).toLocaleDateString()}</span>` : ''}<p class="dl-small dl-muted">${esc(a.body)}</p>`, `<button type="button" class="dl-btn dl-ghost dl-sm" data-e="${a.id}">Edit</button><button type="button" class="dl-btn dl-ghost dl-sm" data-d="${a.id}">Delete</button>`)).join('') || '<p class="dl-muted">No announcements yet.</p>');
      G('aGo').onclick = () => { if (!G('aT').value.trim()) { toast('Give it a title'); return; } const it = { id: e.id || nid('a'), title: G('aT').value.trim().slice(0, 120), body: G('aB').value.slice(0, 1500), pinned: G('aP').checked, popup: G('aU').checked, active: G('aA').checked, created: e.created || Date.now(), by: K.name, expires: G('aE').value ? new Date(G('aE').value + 'T23:59:00').getTime() : '' }; edit = null; act(() => upsert('announcements', it), 'Saved to draft'); };
      if (G('aX')) G('aX').onclick = () => { edit = null; draw(); }; editList(D.announcements);
      box.querySelectorAll('[data-d]').forEach(b => b.onclick = () => askConfirm('Delete this announcement?', 'Delete', () => act(() => del('announcements', b.dataset.d), 'Deleted')));
    },
    Goals() {
      const e = edit || { active: true, metric: 'quizzes', target: 5, reward: 50 };
      box.innerHTML = H.card((e.id ? 'Edit' : 'New') + ' goal', `<div class="dl-grid dl-g2">${fld('Title', inp('gT', e.title, 'e.g. Finish 5 quizzes this week'))}${fld('What it counts', `<select data-ad="gM">${Object.entries(METRICS).map(([k, l]) => `<option value="${k}" ${e.metric === k ? 'selected' : ''}>${l}</option>`).join('')}</select>`)}${fld('Target', inp('gN', e.target, '', 'number'))}${fld('Reward (points)', inp('gR', e.reward, '', 'number'))}${fld('Ends (optional)', inp('gE', e.ends ? new Date(+e.ends).toISOString().slice(0, 10) : '', '', 'date'))}</div><div class="dl-row">${chk('gA', e.active !== false, 'Active')}<button type="button" class="dl-btn dl-sm" data-ad="gGo">${e.id ? 'Save' : 'Add goal'}</button>${e.id ? '<button type="button" class="dl-btn dl-ghost dl-sm" data-ad="gX">Cancel</button>' : ''}</div><p class="dl-small dl-muted">Progress counts from when a student first receives the goal. GIS Points are awarded automatically (in Fresh a goal pays at most 15 GIS Points).</p>`) +
        (D.goals.map(g => row(`<b>${esc(g.title)}</b> ${g.active === false ? '<span class="dl-pill">off</span>' : ''}<p class="dl-small dl-muted">${METRICS[g.metric] || g.metric}, target ${g.target}, +${g.reward} GIS Points${g.ends ? ', ends ' + new Date(+g.ends).toLocaleDateString() : ''}</p>`, `<button type="button" class="dl-btn dl-ghost dl-sm" data-e="${g.id}">Edit</button><button type="button" class="dl-btn dl-ghost dl-sm" data-d="${g.id}">Delete</button>`)).join('') || '<p class="dl-muted">No goals yet.</p>');
      G('gGo').onclick = () => { if (!G('gT').value.trim()) { toast('Give it a title'); return; } const it = { id: e.id || nid('g'), title: G('gT').value.trim().slice(0, 80), metric: G('gM').value, target: Math.max(1, +G('gN').value || 1), reward: Math.max(0, Math.min(5000, +G('gR').value || 0)), ends: G('gE').value ? new Date(G('gE').value + 'T23:59:00').getTime() : '', active: G('gA').checked }; edit = null; act(() => upsert('goals', it), 'Saved to draft'); };
      if (G('gX')) G('gX').onclick = () => { edit = null; draw(); }; editList(D.goals);
      box.querySelectorAll('[data-d]').forEach(b => b.onclick = () => askConfirm('Delete this goal?', 'Delete', () => act(() => del('goals', b.dataset.d), 'Deleted')));
    },
    Questions() {
      const e = edit || { target: 'quiz', active: true, answer: 0 }, Q = D.questions, L = ['A', 'B', 'C', 'D'];
      box.innerHTML = `<p class="dl-small dl-muted">The site already has ${QUIZ.length}+ quiz questions and ${CHALLENGE.length} challenge questions. Yours are added on top.</p>` +
        H.card((e.id ? 'Edit' : 'New') + ' question', `<div class="dl-grid dl-g2">${fld('Goes into', `<select data-ad="qG"><option value="quiz" ${e.target !== 'challenge' ? 'selected' : ''}>Quiz</option><option value="challenge" ${e.target === 'challenge' ? 'selected' : ''}>Challenge</option></select>`)}${fld('Topic', inp('qT', e.topic, "e.g. Teacher's picks"))}</div>${fld('Question', `<textarea data-ad="qQ" rows="3">${esc(e.q || '')}</textarea>`)}<div class="dl-grid dl-g2">${L.map(l => fld('Option ' + l + (l > 'B' ? ' (optional)' : ''), inp('q' + l, e[l.toLowerCase()], ''))).join('')}${fld('Correct answer', `<select data-ad="qAns">${L.map((l, i) => `<option value="${i}" ${+e.answer === i ? 'selected' : ''}>${l}</option>`).join('')}</select>`)}${fld('Explanation', inp('qE', e.explain, 'Why that answer is right'))}</div><div class="dl-row">${chk('qV', e.active !== false, 'In use')}<button type="button" class="dl-btn dl-sm" data-ad="qGo">${e.id ? 'Save' : 'Add question'}</button>${e.id ? '<button type="button" class="dl-btn dl-ghost dl-sm" data-ad="qX">Cancel</button>' : ''}</div>`) +
        `<details class="dl-card dl-details"><summary>Paste lots at once</summary><p class="dl-small dl-muted">One per line: <code>Question | A | B | C | D | correct letter | explanation</code>. C, D and the explanation can be empty.</p><textarea data-ad="qI" rows="5" placeholder="Which joint is strongest for a drawer front? | Butt | Dovetail | Dowel | Housing | B | Dovetails resist being pulled apart."></textarea><div class="dl-row"><select data-ad="qIg" aria-label="Import into"><option value="quiz">Into the quiz</option><option value="challenge">Into the challenge</option></select><label><span class="dl-vh">Topic</span><input type="text" data-ad="qIt" placeholder="Topic (optional)"></label><button type="button" class="dl-btn dl-sm" data-ad="qIgo">Import</button></div></details>` +
        (Q.slice().reverse().map(x => row(`<span class="dl-pill ${x.target === 'challenge' ? 'dl-pill-warm' : 'dl-pill-ok'}">${x.target === 'challenge' ? 'Challenge' : 'Quiz'}</span> <span class="dl-pill">${esc(x.topic)}</span> ${x.active === false ? '<span class="dl-pill">off</span>' : ''}<p><b>${esc(x.q)}</b></p><p class="dl-small dl-muted">${[x.a, x.b, x.c, x.d].filter(Boolean).map((o, i) => `${i === +x.answer ? '<u>' : ''}${L[i]}. ${esc(o)}${i === +x.answer ? '</u>' : ''}`).join(' &nbsp; ')}</p>`, `<button type="button" class="dl-btn dl-ghost dl-sm" data-t="${x.id}">${x.active === false ? 'Switch on' : 'Switch off'}</button><button type="button" class="dl-btn dl-ghost dl-sm" data-e="${x.id}">Edit</button><button type="button" class="dl-btn dl-ghost dl-sm" data-d="${x.id}">Delete</button>`)).join('') || '<p class="dl-muted">No questions added yet.</p>');
      const pack = (vals, ans) => { const o = vals.map(v => String(v || '').trim()), keep = o.map((v, i) => v ? i : -1).filter(i => i >= 0); if (!o[ans]) return null; return { o: keep.map(i => o[i]), answer: keep.indexOf(ans) }; };
      const mk = (src, p) => ({ id: src.id || nid('q'), target: src.target, topic: (src.topic || "Teacher's picks").slice(0, 40), q: src.q.slice(0, 400), a: p.o[0], b: p.o[1], c: p.o[2] || '', d: p.o[3] || '', answer: p.answer, explain: (src.explain || '').slice(0, 500), active: src.active !== false, by: K.name });
      G('qGo').onclick = () => { const p = pack(L.map(l => G('q' + l).value), +G('qAns').value); if (!G('qQ').value.trim()) { toast('Type the question'); return; } if (!p || p.o.length < 2) { toast('Fill at least two options and pick a filled one as correct'); return; } const it = mk({ id: e.id, target: G('qG').value, topic: G('qT').value, q: G('qQ').value.trim(), explain: G('qE').value, active: G('qV').checked }, p); edit = null; act(() => upsert('questions', it), 'Saved to draft'); };
      if (G('qX')) G('qX').onclick = () => { edit = null; draw(); }; editList(Q);
      G('qIgo').onclick = () => { const items = [], bad = []; G('qI').value.split('\n').map(l => l.trim()).filter(Boolean).forEach((l, n) => { const c = l.split('|').map(x => x.trim()), ans = 'ABCD'.indexOf((c[5] || '').toUpperCase().charAt(0)), p = c.length >= 6 && ans >= 0 ? pack(c.slice(1, 5), ans) : null; if (!p || p.o.length < 2 || !c[0]) { bad.push(n + 1); return; } items.push(mk({ target: G('qIg').value, topic: G('qIt').value, q: c[0], explain: c[6] || '' }, p)); });
        if (bad.length) { toast('Check line ' + bad.slice(0, 4).join(', ') + ': it needs 6 parts split by |'); return; } if (!items.length) { toast('Paste at least one question'); return; } act(() => items.forEach(it => D.questions.push(it)), items.length + ' added'); };
      box.querySelectorAll('[data-t]').forEach(b => b.onclick = () => act(() => { const x = Q.find(y => y.id === b.dataset.t); x.active = x.active === false; }));
      box.querySelectorAll('[data-d]').forEach(b => b.onclick = () => askConfirm('Delete this question?', 'Delete', () => act(() => del('questions', b.dataset.d), 'Deleted')));
    },
    Shop() {
      const e = edit || { type: 'avatar', active: true, price: 100 }, vals = { frame: ['bronze', 'silver', 'emerald', 'gold', 'neon', 'rainbow', 'walnut', 'copper', 'ice', 'carbonfibre', 'lava', 'holo', 'mythic', 'blackhole', 'plywood', 'steel', 'circuit', 'aurora', 'diamond', 'supernova'], theme: ['sunset', 'violet', 'carbon', 'gold', 'ocean', 'forest', 'rose', 'obsidian', 'galaxy', 'mint', 'crimson', 'arctic', 'molten', 'diamond'] };
      box.innerHTML = H.card((e.id ? 'Edit' : 'New') + ' item', `<div class="dl-grid dl-g2">${fld('Name', inp('sN', e.name, 'e.g. Welding Mask'))}${fld('Type', `<select data-ad="sT">${SHOPTYPES.map(([k, l]) => `<option value="${k}" ${e.type === k ? 'selected' : ''}>${l}</option>`).join('')}</select>`)}<div class="dl-field"><span data-ad="sVl">Value</span><div data-ad="sVbox"></div></div>${fld('Price (points)', inp('sP', e.price, '', 'number'))}${fld('Description', inp('sD', e.desc, 'Short line on the card'))}</div><div class="dl-row">${chk('sA', e.active !== false, 'On sale')}<button type="button" class="dl-btn dl-sm" data-ad="sGo">${e.id ? 'Save' : 'Add item'}</button>${e.id ? '<button type="button" class="dl-btn dl-ghost dl-sm" data-ad="sX">Cancel</button>' : ''}</div>`) +
        H.card('Sale', `<div class="dl-row"><select data-ad="saP" aria-label="Price change"><option value="0.9">10% off everything</option><option value="0.75">25% off</option><option value="0.5" selected>Half price</option><option value="2">Double (undo half price)</option></select><button type="button" class="dl-btn dl-ghost dl-sm" data-ad="saGo">Apply</button></div>`) +
        H.table(['Item', 'Type', 'Value', 'Price', 'On sale', ''], D.shop.map(s => [esc(s.name), s.type, esc(s.value), s.price, s.active !== false ? 'yes' : 'no', `<button type="button" class="dl-btn dl-ghost dl-sm" data-e="${s.id}">Edit</button> <button type="button" class="dl-btn dl-ghost dl-sm" data-d="${s.id}">Delete</button>`]), 'Shop items');
      const vb = () => { const t = G('sT').value; G('sVl').textContent = t === 'avatar' ? 'Emoji' : t === 'title' ? 'Title text' : 'Style'; G('sVbox').innerHTML = vals[t] ? `<select data-ad="sV">${vals[t].map(v => `<option ${e.value === v ? 'selected' : ''}>${v}</option>`).join('')}</select>` : inp('sV', e.type === t ? e.value : '', t === 'avatar' ? 'One emoji' : 'e.g. Forge Master'); }; vb(); G('sT').onchange = vb;
      G('sGo').onclick = () => { if (!G('sN').value.trim() || !G('sV').value.trim()) { toast('Fill the name and value'); return; } const it = { id: e.id || nid('s'), name: G('sN').value.trim().slice(0, 40), type: G('sT').value, value: G('sV').value.trim().slice(0, 30), price: Math.max(0, +G('sP').value || 0), desc: G('sD').value.slice(0, 80), active: G('sA').checked }; edit = null; act(() => upsert('shop', it), 'Saved to draft'); };
      G('saGo').onclick = () => { const f = +G('saP').value; act(() => D.shop.forEach(s => s.price = Math.max(0, Math.round(s.price * f / 5) * 5)), 'Prices changed'); };
      if (G('sX')) G('sX').onclick = () => { edit = null; draw(); }; editList(D.shop);
      box.querySelectorAll('[data-d]').forEach(b => b.onclick = () => askConfirm('Delete this item?', 'Delete', () => act(() => del('shop', b.dataset.d), 'Deleted')));
    },
    Settings() {
      box.innerHTML = SETGROUPS.map(([title, o]) => H.card(title, `<div class="dl-grid dl-g2">${Object.entries(o).map(([k, [l, t]]) => t === 'bool' ? `<div>${chk('st_' + k, isOn(k), l)}</div>` : fld(l, inp('st_' + k, S()[k], '', t === 'num' ? 'number' : 'text'))).join('')}</div>`)).join('') + `<div class="dl-row"><button type="button" class="dl-btn" data-ad="stGo">Save</button><button type="button" class="dl-btn dl-ghost" data-ad="stDef">Coin rules back to normal</button></div>`;
      G('stGo').onclick = () => act(() => SETGROUPS.forEach(([, g]) => Object.entries(g).forEach(([k, [, t]]) => { const el = G('st_' + k); S()[k] = t === 'bool' ? el.checked : el.value; })), 'Saved to draft');
      G('stDef').onclick = () => act(() => Object.assign(S(), COINDEF), 'Coin rules reset');
    },
    'Class board'() {
      const B = D.board, now = Date.now(), day = 864e5;
      box.innerHTML = H.card("Collect students' cards", `<p class="dl-small dl-muted">Ask students to copy their card link (Leaderboard, then "Copy my card link") into a Google Form or a private comment. Paste them here, as many as you like. Publishing then shows a class leaderboard on everyone's device. Only names, avatars and scores are shared. Nothing else.</p><textarea data-ad="cbIn" rows="4" placeholder="Paste card links, one per line"></textarea><div class="dl-row"><button type="button" class="dl-btn dl-sm" data-ad="cbGo">Add to board</button>${B.length ? '<button type="button" class="dl-btn dl-ghost dl-sm" data-ad="cbX">Export as spreadsheet</button><button type="button" class="dl-btn dl-ghost dl-sm" data-ad="cbClr">Clear the board</button>' : ''}</div>`) +
        (B.length ? statTiles([[B.length, 'students'], [B.filter(x => now - x.t < 7 * day).length, 'cards from this week'], [fmt(Math.round(B.reduce((a, x) => a + (+x.xp || 0), 0) / B.length)), 'average XP'], [B.filter(x => x.chal).length ? (B.filter(x => x.chal).reduce((a, x) => a + x.chal.score, 0) / B.filter(x => x.chal).length).toFixed(1) : '–', 'average challenge']]) +
          `<div class="dl-grid dl-g2">${bars('Syllabus points ticked', [['None', 0, 0], ['1–10', 1, 10], ['11–25', 11, 25], ['26+', 26, 1e9]].map(([l, a, b]) => [l, B.filter(x => { const v = (x.stats || {}).syllabus || 0; return v >= a && v <= b; }).length]))}${bars('Card age (when they last sent one)', [['This week', 0, 6], ['1–4 weeks', 7, 30], ['Older', 31, 1e9]].map(([l, a, b]) => [l, B.filter(x => { const d = Math.floor((now - x.t) / day); return d >= a && d <= b; }).length]))}</div>` +
          H.table(['#', 'Name', 'XP', 'This week', 'Streak', 'Quizzes', 'Syllabus', 'Challenge', 'Card', ''], B.slice().sort((a, b) => b.xp - a.xp).map((x, i) => [i + 1, `<b>${esc(x.name)}</b>`, fmt(x.xp), fmt(wk(x)), x.streak || 0, (x.stats || {}).quizzes || 0, (x.stats || {}).syllabus || 0, x.chal ? x.chal.score + '/' + x.chal.total : '–', agoTxt(x.t), `<button type="button" class="dl-btn dl-ghost dl-sm" data-d="${esc(x.uid)}">Remove</button>`]), 'Class board') : '');
      G('cbGo').onclick = async () => { const lines = G('cbIn').value.split(/\s+/).filter(l => /card[=:]/.test(l)); if (!lines.length) { toast('No card links found'); return; } let n = 0, bad = 0;
        for (const l of lines) { try { const c = await Pack.dec(l); if (c.k !== 'card' || !c.uid) throw 0; const i = D.board.findIndex(x => x.uid === c.uid); const { uid, name, eq, xp, weekXp, wk, streak, own, stats, chal, t } = cleanCard(c), o = { uid, name, eq, xp, weekXp, wk, streak, own, stats, chal, t }; if (i >= 0) { if (D.board[i].t <= o.t) D.board[i] = o; } else D.board.push(o); n++; } catch (e) { bad++; } }
        act(() => { }, `${n} card${n === 1 ? '' : 's'} added${bad ? `, ${bad} could not be read` : ''}`); };
      if (G('cbX')) G('cbX').onclick = () => showExport('Class board', toCSV([['Name', 'XP', 'This week', 'Streak', 'Quizzes', 'Perfect', 'Syllabus ticks', 'Written marks', 'Challenge', 'Card sent']].concat(B.map(x => { const s = x.stats || {}; return [x.name, x.xp, wk(x), x.streak, s.quizzes || 0, s.perfect || 0, s.syllabus || 0, s.written || 0, x.chal ? x.chal.score + '/' + x.chal.total : '', new Date(x.t).toISOString().slice(0, 10)]; }))));
      if (G('cbClr')) G('cbClr').onclick = () => askConfirm('Clear every card from the board?', 'Clear', () => act(() => { D.board = []; }, 'Board cleared'));
      box.querySelectorAll('[data-d]').forEach(b => b.onclick = () => act(() => { D.board = D.board.filter(x => x.uid !== b.dataset.d); }));
    },
    'Resets & gifts'() {
      const pend = D.resets.concat(D.gifts).sort((a, b) => b.t - a.t);
      box.innerHTML = H.card('End the season', `<p class="dl-small dl-muted">Puts the top 3 from the class board into a Hall of Fame on the leaderboard and resets everyone's XP when they open the update. GIS Points and cosmetics stay.</p><div class="dl-row"><label class="dl-grow"><span class="dl-vh">Season name</span><input type="text" data-ad="seN" placeholder="Season name, e.g. Autumn term" maxlength="40"></label><button type="button" class="dl-btn dl-bad dl-sm" data-ad="seGo">End season</button></div>${D.hall.length ? `<h4>Hall of Fame</h4>${D.hall.map((h, i) => `<div class="dl-adrow dl-flatrow"><span><b>${esc(h.name)}</b> <span class="dl-small dl-muted">${new Date(h.ended).toLocaleDateString()}: ${h.top.map((t, k) => (k + 1) + '. ' + esc(t.name)).join(', ') || 'no scores'}</span></span><button type="button" class="dl-btn dl-ghost dl-sm" data-h="${i}">Remove</button></div>`).join('')}` : ''}`) +
        H.card('Give GIS Points to everyone', `<div class="dl-row"><label><span class="dl-vh">Amount</span><input type="number" data-ad="gfA" value="50" class="dl-num"></label><label class="dl-grow"><span class="dl-vh">Reason</span><input type="text" data-ad="gfN" placeholder="Reason (shown to students)" maxlength="60"></label><button type="button" class="dl-btn dl-sm" data-ad="gfGo">Add to update</button></div><p class="dl-small dl-muted">In Fresh, a class gift adds at most 20 GIS Points to each student's shared balance, once.</p>`) +
        H.card('Reset something for everyone', `<p class="dl-small dl-muted">Happens once on each student's device when they open the update. Students who join later are not affected.</p><div class="dl-grid dl-g2">${Object.entries(RESETS).map(([k, [t, d]]) => `<div class="dl-adrow dl-flatrow"><div><b>${t}</b><p class="dl-small dl-muted">${d}</p></div><button type="button" class="dl-btn dl-ghost dl-sm" data-r="${k}">Reset</button></div>`).join('')}</div>`) +
        H.card('In this update', (pend.map(x => `<div class="dl-adrow dl-flatrow"><span>${x.amount != null ? `Give ${x.amount} GIS Points${x.note ? ': ' + esc(x.note) : ''}` : `Reset ${esc((RESETS[x.what] || ['season'])[0].toLowerCase())}${x.what === 'season' ? ' (end of season)' : ''}`} <span class="dl-small dl-muted">added ${agoTxt(x.t)}</span></span><button type="button" class="dl-btn dl-ghost dl-sm" data-x="${x.id}">Remove</button></div>`).join('') || '<p class="dl-muted dl-small">Nothing yet.</p>') + '<p class="dl-small dl-muted">These stay in your updates for 30 days so students who open a later link still get them once.</p>');
      G('seGo').onclick = () => askConfirm('End the season? Everyone\'s XP resets when they open the next update.', 'End season', () => act(() => { const top = D.board.slice().sort((a, b) => b.xp - a.xp).slice(0, 3).map(x => ({ name: x.name, xp: x.xp, eq: x.eq })); D.hall.unshift({ name: G('seN').value.trim() || 'Season ' + (D.hall.length + 1), ended: Date.now(), top }); D.hall = D.hall.slice(0, 6); D.resets.push({ id: nid('r'), what: 'season', t: Date.now() }); D.board = []; }, 'Season ended. Publish to send it'));
      G('gfGo').onclick = () => { const n = Math.round(+G('gfA').value); if (!n || n < 0 || n > 5000) { toast('Type an amount from 1 to 5000'); return; } act(() => D.gifts.push({ id: nid('c'), amount: n, note: G('gfN').value.trim(), t: Date.now() }), 'Added. Publish to send it'); };
      box.querySelectorAll('[data-r]').forEach(b => b.onclick = () => askConfirm(`Reset ${RESETS[b.dataset.r][0].toLowerCase()} for everyone?`, 'Add to update', () => act(() => D.resets.push({ id: nid('r'), what: b.dataset.r, t: Date.now() }), 'Added. Publish to send it')));
      box.querySelectorAll('[data-h]').forEach(b => b.onclick = () => act(() => D.hall.splice(+b.dataset.h, 1)));
      box.querySelectorAll('[data-x]').forEach(b => b.onclick = () => act(() => { D.resets = D.resets.filter(x => x.id !== b.dataset.x); D.gifts = D.gifts.filter(x => x.id !== b.dataset.x); }));
    },
    Admins() {
      box.innerHTML = H.card('Your key', `<p>Signed in as <b>${esc(K.name)}</b> (${K.role === 'owner' ? 'owner' : 'admin'}). Save the backup somewhere private, such as your school Google Drive. You need it to publish from another device. Anyone who has it can publish as you.</p><div class="dl-row"><button type="button" class="dl-btn dl-sm" data-ad="bkC">Copy key backup</button><button type="button" class="dl-btn dl-ghost dl-sm" data-ad="bkF">Remove key from this device</button></div>`) +
        H.card('Other admins', `<p class="dl-small dl-muted">A teacher opens Teacher tools on their own device, creates a key and sends you the code it shows. Paste it here and publish. From then on, students accept their updates too. Only the owner can change this list.</p><div class="dl-row"><label class="dl-grow"><span class="dl-vh">Admin code</span><input type="text" data-ad="amIn" placeholder="Name | key"></label><button type="button" class="dl-btn dl-sm" data-ad="amGo">Add admin</button></div>${D.admins.map((a, i) => `<div class="dl-adrow dl-flatrow"><span><b>${esc(a.name)}</b> <span class="dl-small dl-muted dl-mono">${esc(a.key.slice(0, 16))}…</span></span><button type="button" class="dl-btn dl-ghost dl-sm" data-a="${i}">Remove</button></div>`).join('') || '<p class="dl-muted dl-small">No other admins yet.</p>'}`);
      G('bkC').onclick = () => copyText(Admin.backup()); G('bkF').onclick = () => askConfirm('Remove your admin key from this device? Copy the backup first.', 'Remove', () => { Admin.forget(); Game.notify(); refreshAll('admin'); });
      G('amGo').onclick = () => { const [n, k] = G('amIn').value.split('|').map(s => s.trim()); if (!n || !k || !/^[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}$/.test(k)) { toast('Paste the whole code, like: Mr Tan | abc….xyz…'); return; } act(() => { D.admins = D.admins.filter(a => a.key !== k).concat([{ name: n.slice(0, 40), key: k }]); }, 'Added. Publish to make it count'); };
      box.querySelectorAll('[data-a]').forEach(b => b.onclick = () => act(() => D.admins.splice(+b.dataset.a, 1)));
    },
    Publish() {
      const hist = lget('rm_pubhist', []);
      box.innerHTML = H.card('Publish this update', `<p class="dl-small dl-muted">It includes ${D.announcements.length} announcements, ${D.goals.length} goals, ${D.questions.length} questions, ${D.shop.length} shop items, your settings${D.board.length ? `, a class board of ${D.board.length}` : ''}${D.resets.length + D.gifts.length ? ` and ${D.resets.length + D.gifts.length} resets or gifts` : ''}. Each link replaces the last one, so students only ever need the newest.</p><button type="button" class="dl-btn dl-warm" data-ad="pbGo">Publish and get the link</button>`) + `<div data-ad="pbOut">${LAST ? outHTML(LAST) : ''}</div>` +
        (hist.length ? H.card('Published before', hist.slice(0, 8).map(h => `<p class="dl-small">${new Date(h.t).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}: ${h.sum}</p>`).join('')) : '');
      G('pbGo').onclick = async () => {
        const cut = Date.now() - 30 * 864e5; D.resets = D.resets.filter(x => x.t > cut); D.gifts = D.gifts.filter(x => x.t > cut);
        const data = { announcements: D.announcements, goals: D.goals, shop: D.shop, questions: D.questions, settings: D.settings, board: D.board, hall: D.hall, resets: D.resets, gifts: D.gifts }; if (K.role === 'owner') data.admins = D.admins;
        try { LAST = await Classroom.publish(data, K.name); Draft.save(D); D.edited = lget(LKEY.pack, { t: Date.now() }).t; lset(LKEY.draft, D); hist.unshift({ t: Date.now(), sum: `${D.announcements.length} announcements, ${D.goals.length} goals, ${D.questions.length} questions` }); lset('rm_pubhist', hist.slice(0, 20)); toast('Published. Now post the link'); draw(); } catch (e) { toast(e.message); }
      };
      bindOut();
    }
  };
  const outHTML = L => H.card('Your link', `<div class="dl-synctop"><div class="dl-grow"><textarea readonly class="dl-code" rows="4" data-ad="pbL">${esc(L.link)}</textarea><div class="dl-row"><button type="button" class="dl-btn dl-sm" data-ad="pbC">Copy link</button><button type="button" class="dl-btn dl-ghost dl-sm" data-ad="pbM">Copy a message for Google Classroom</button><button type="button" class="dl-btn dl-ghost dl-sm" data-ad="pbK">Copy as text code</button></div><p class="dl-small dl-muted">${L.link.length > 2000 ? 'This is a long link. If it gets cut off when you post it, students can paste the text code into My Space instead.' : 'Students open it once and the update loads.'}</p></div><div class="dl-qr" data-ad="pbQR">${qrSVG(L.link, 'Show this on the board')}</div></div>`);
  const bindOut = () => { if (!LAST || !G('pbC')) return; G('pbC').onclick = () => copyText(LAST.link); G('pbK').onclick = () => copyText('class:' + LAST.code); G('pbM').onclick = () => copyText(`New Design & Technology class update. Open this link on the device you revise on:\n${LAST.link}`); };
  const draw = () => { T[tab](); state(); };
  const setTab = t => { tab = t; edit = null; setChoice(G('tabs'), t); draw(); };
  wireChoice(G('tabs'), v => setTab(v)); draw();
}));

/* ---------------- PRIVACY ---------------- */
page('privacy', 'Privacy & your data', 'What is saved in this browser, what is never collected, the links you share, and how to delete your data.', 'Me', ctx => {
  const R = ctx.root;
  R.innerHTML = `${H.head('Me · About', 'Privacy notice', `Short version: everything you do here is saved in your own browser and nowhere else. No accounts, no cookies, no adverts. Page visits are only counted anonymously. Last updated ${PRIV_UPDATED}.`)}
  <div class="dl-grid dl-g2">
   ${H.card('What is saved, and where', `<p>Only in this browser, on this device, using its built-in storage (localStorage). The site has no server or database, and your progress is never sent to the website, to the school, or to anyone else.</p>${H.ul(['<b>Your progress</b>: syllabus ticks, lessons done, quiz and challenge scores, written-question marks, sketches.', '<b>Your game stats</b>: XP, streak, cosmetics, and the display name you pick.', '<b>Friends you add</b>: their card (display name, avatar, scores).', '<b>Class updates</b> you open: your teacher\'s announcements, goals, questions and class board.'])}<p class="dl-small dl-muted">Tip: use a nickname as your display name. You are never asked for your real name, email, student number or password.</p>`)}
   ${H.card('What is not collected', `${H.ul(['No sign-in, email address, student number or password.', 'No cookies, tracking pixels or adverts.', 'Page visits are counted with GoatCounter, as on every Fresh page: the page address, the site you came from, your browser, screen size and approximate country. It sets no cookies, does not store your IP address and cannot identify you.', 'No location, camera, microphone or contacts.', 'The fonts and the 3D library are part of the site, so your browser does not contact Google while you revise.'])}<p class="dl-small dl-muted">The only outside links are to Cambridge (syllabus and past papers) and past-paper archives, and those open only when you click them.</p>`)}
   ${H.card('Links you share', `${H.ul(['<b>Master link</b>: holds a copy of all your Blueprint progress (lessons, questions, written answers, flashcards, papers, workshop ticks, cosmetics) so you can open it on your other devices. The data sits after the # in the link, and browsers never send that part to a website. Lock it with a PIN and the link is encrypted, so nobody can read it without the PIN; without a PIN, anyone with the link can copy your progress, though they cannot change yours.', '<b>Card link</b>: holds only your display name, avatar and scores. Share it with people you want on your leaderboard.', '<b>Class board</b>: your teacher only sees your card if you send it to them yourself.'])}<p class="dl-small dl-muted">A link you have already sent is a copy. Deleting data here cannot recall it, so ask the person to remove you (friends can tap your name, then "Remove from my leaderboard").</p>`)}
   ${H.card('Teachers and admins', '<p>Class updates are written on the admin\'s own device, signed with their admin key, and shared as a link. The site checks the signature so nobody can fake one. The admin key and drafts never leave the admin\'s device unless they copy the backup themselves.</p><p class="dl-small dl-muted">Questions about this notice: ask your D&amp;T teacher. RM Revise, where these tools began, was made by a student.</p>')}
   ${H.card('How the site is kept safe', `${H.ul(['<b>Links are treated as untrusted.</b> Anything that arrives in a master link, card link or class update is cleaned before it is used: no hidden code, nothing oversized. Class updates must also carry a valid admin signature.', '<b>No outside code.</b> A content security policy lets the pages run only the site\'s own files, over https.', '<b>No framing.</b> Blueprint will not show inside another website\'s frame, which stops click-tricking.', '<b>Copies are flagged.</b> If this page is ever served from an address that is not gisfresh.me, a red warning appears. The real site never asks for a password, your email or your real name.', '<b>The owner panel</b> is opened with a passphrase that is stored only as a slow salted hash, locks after wrong tries and locks itself when idle.'])}<p class="dl-small dl-muted">Stay safe: check the address bar says <b>gisfresh.me</b>, never send your PIN together with your master link, and only open master links you made yourself. Limits worth knowing: everything is stored in your own browser, so anyone who can use your unlocked device can see or change your progress there, and the site cannot scan files or protect your device from viruses.</p>`)}
  </div>
  <section class="dl-card dl-delbox" id="dl-del" data-sec="del"><h2 tabindex="-1">Delete my data</h2><p class="dl-muted">Choose what to remove from this browser. This cannot be undone. If you want to keep your progress, make a master link in My Space first and save it somewhere.</p><div data-pv="list"></div>
   <div class="dl-row"><button type="button" class="dl-btn dl-bad" data-pv="go">Delete selected</button><button type="button" class="dl-btn dl-ghost" data-pv="all">Select everything</button><a class="dl-btn dl-ghost" href="${href('profile')}">Make a master link first</a></div>
   <p class="dl-small dl-muted">After deleting, a fresh, empty profile starts straight away. Your shared GIS Points wallet belongs to all of Fresh and is not touched here. You can also delete everything with your browser's own setting: clear "site data" for this website. Using the site on another device? Delete it there too.</p></section>`;
  const box = R.querySelector('[data-pv="list"]');
  const draw = () => { box.innerHTML = Privacy.groups().map(g => `<label class="dl-delrow ${g.keys.length ? '' : 'dl-empty'}"><input type="checkbox" value="${g.id}" ${g.keys.length ? '' : 'disabled'} ${g.id === 'progress' && g.keys.length ? 'checked' : ''}><span><b>${g.t}</b><small>${g.d}</small></span><em>${g.keys.length ? Privacy.size(g.keys) : 'nothing saved'}</em></label>`).join(''); };
  draw();
  R.querySelector('[data-pv="all"]').onclick = () => box.querySelectorAll('input:not(:disabled)').forEach(i => i.checked = true);
  R.querySelector('[data-pv="go"]').onclick = () => { const ids = [...box.querySelectorAll('input:checked')].map(i => i.value); if (!ids.length) { toast('Tick what you want to delete'); return; } const names = Privacy.groups().filter(g => ids.includes(g.id)).map(g => g.t.toLowerCase()).join(', '); askConfirm(`Delete ${names} from this browser? This cannot be undone.`, 'Delete', () => Privacy.wipe(ids)); };
});

/* ---------------- OWNER PANEL (opened from the search box with the owner's passphrase) ----------------
   Only a slow salted hash of the passphrase is here (PBKDF2-SHA-256, 310 000 rounds), never the passphrase.
   Five wrong tries lock the check for 5 minutes, doubling each time (up to a day). The panel locks itself after
   10 minutes without a click, and keeps a short log of what was done. All of this is in this browser: the site has no server. */
const OWNER = { salt: '52472df2432ac0a341c990786384a265', hash: '35ec978e18f176f328b2f892b58694e8c66fc8b7ae99a8ccb564d23fde5ae9e1', len: 26, rounds: 310000 };
const OWNER_TRY = 'dt.owner.try', OWNER_LOG = 'dt.owner.log';
const ownerRead = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
const ownerWrite = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
const ownerNote = what => { const l = ownerRead(OWNER_LOG, []); l.unshift({ t: Date.now(), what: String(what).slice(0, 80) }); ownerWrite(OWNER_LOG, l.slice(0, 20)); };
async function ownerCheck(text) {
  text = String(text || '').toLowerCase().replace(/[\u2010-\u2015\u2212]/g, '-').replace(/\s+/g, '');
  if (!text || text.length !== OWNER.len || !(window.crypto && crypto.subtle)) return false;
  const tr = ownerRead(OWNER_TRY, {}), now = Date.now();
  if (tr.until > now) { toast(`Too many wrong tries. Try again in ${Math.ceil((tr.until - now) / 60000)} min.`); return false; }
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(text), 'PBKDF2', false, ['deriveBits']);
  const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(OWNER.salt), iterations: OWNER.rounds }, key, 256));
  const hex = [...bits].map(x => x.toString(16).padStart(2, '0')).join('');
  let diff = hex.length ^ OWNER.hash.length; for (let i = 0; i < hex.length; i++) diff |= hex.charCodeAt(i) ^ OWNER.hash.charCodeAt(i % OWNER.hash.length);   // same time whatever matches
  if (diff === 0) { ownerWrite(OWNER_TRY, {}); ownerNote('Unlocked'); return true; }
  const n = (tr.n || 0) + 1, locks = tr.locks || 0;
  if (n >= 5) { const mins = Math.min(1440, 5 * 2 ** locks); ownerWrite(OWNER_TRY, { n: 0, locks: locks + 1, until: now + mins * 60000 }); ownerNote(`Locked for ${mins} min after 5 wrong tries`); }
  else ownerWrite(OWNER_TRY, { n, locks, until: 0 });
  return false;
}
const OWNER_ITEMS = [
  { id: 'fr_admin', name: 'Admin frame', type: 'frame', value: 'admin', price: 0, active: 'false', desc: 'Only for the site owner.' },
  { id: 't_admin', name: 'Blueprint Admin', type: 'title', value: 'Blueprint Admin', price: 0, active: 'false', desc: 'Only for the site owner.' }
];
async function ownerPanel() {
  await Auth.boot(); if (!Auth.S.user) await Auth.reload();
  const SH = ['id', 'name', 'type', 'value', 'price', 'active', 'desc'];
  const core = () => localCore();
  const me = () => (core().raw().users || [])[0];
  const parse = (v, d) => { try { return typeof v === 'string' ? JSON.parse(v || 'null') || d : v || d; } catch (e) { return d; } };
  const ensureItems = () => { const rows = core().db.rows('shop'); OWNER_ITEMS.forEach(it => { if (!rows.some(r => r.id === it.id)) core().db.insert('shop', SH, it); }); };
  const setUser = patch => { const u = me(); if (u) core().db.update('users', 'uid', u.uid, patch); };
  const b = openModal(`<div class="dl-own-head"><span class="dl-own-shield" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3 5 6v5.5c0 4.3 2.9 7.6 7 9 4.1-1.4 7-4.7 7-9V6z"/><path d="m9 12 2.2 2.2L15.2 10"/></svg></span><div><p class="dl-kicker">Owner</p><h2>Admin panel</h2></div>
    <div class="dl-own-lock"><span class="dl-own-st"><i></i>Unlocked · locks in <b data-left>10:00</b></span><button type="button" class="dl-btn dl-ghost dl-sm" data-lock>Lock now</button></div></div><div data-own></div>`, 'Admin panel');
  const box = b.querySelector('[data-own]'), IDLE = 10 * 60000; let last = Date.now();
  const lock = why => { clearInterval(tick); if (b.isConnected) closeModal(); ownerNote(why); toast(why); };
  const tick = setInterval(() => { if (!b.isConnected) { clearInterval(tick); return; } const left = IDLE - (Date.now() - last); if (left <= 0) { lock('Admin panel locked'); return; } const el = b.querySelector('[data-left]'); if (el) el.textContent = `${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, '0')}`; }, 1000);
  b.addEventListener('pointerdown', () => { last = Date.now(); }); b.addEventListener('keydown', () => { last = Date.now(); });
  b.querySelector('[data-lock]').onclick = () => lock('Admin panel locked');
  const draw = () => {
    const bal = FP() ? FP().balance() : (Auth.S.user ? Auth.S.user.coins : 0);
    const rows = core().db.rows('shop'), u0 = me(), owned = u0 ? parse(u0.owned, []).length : 0, log = ownerRead(OWNER_LOG, []);
    box.innerHTML = `<div class="dl-own-stats"><div><span>GIS Points</span><b>${fmt(bal)}</b></div><div><span>Items owned</span><b>${owned} / ${rows.length}</b></div><div><span>Protection</span><b>On</b></div></div>
      <div class="dl-own-grid"><div class="dl-card dl-own"><span class="dl-kicker">GIS Points</span><b class="dl-points">${fmt(bal)}</b>
      <div class="dl-row">${[1000, 10000, 100000].map(n => `<button type="button" class="dl-btn dl-sm" data-add="${n}">+${fmt(n)}</button>`).join('')}</div>
      <div class="dl-row"><label class="dl-grow"><span class="dl-vh">Amount</span><input type="number" min="1" step="1" data-amt placeholder="Any amount"></label><button type="button" class="dl-btn dl-sm" data-addc>Add</button></div></div>
      <div class="dl-card dl-own"><span class="dl-kicker">Shop</span><p class="dl-small dl-muted">Own every avatar, frame, title and theme, then equip what you like in the shop.</p><div class="dl-row"><button type="button" class="dl-btn dl-sm" data-all>Unlock everything</button></div></div>
      <div class="dl-card dl-own"><span class="dl-kicker">Admin look</span><div class="dl-row">${Game.avatar({ frame: 'fr_admin' }, Auth.S.user ? Auth.S.user.name : 'A', 56)}<p class="dl-small dl-muted dl-grow">The Admin frame and the "Blueprint Admin" title. Nobody else can get them.</p></div>
      <div class="dl-row"><button type="button" class="dl-btn dl-sm" data-wear>Wear the Admin frame and title</button><button type="button" class="dl-btn dl-ghost dl-sm" data-off>Take them off</button></div></div>
      <div class="dl-card dl-own"><span class="dl-kicker">Security</span><ul class="dl-own-sec"><li>Passphrase kept only as a slow salted hash</li><li>5 wrong tries lock it for 5 minutes, then longer</li><li>This panel locks after 10 minutes idle</li><li>Nothing leaves this browser</li></ul></div></div>
      <div class="dl-card dl-own"><div class="dl-row dl-between"><span class="dl-kicker">Activity on this device</span><button type="button" class="dl-btn dl-ghost dl-sm" data-clearlog>Clear</button></div>
      <ol class="dl-own-log">${log.length ? log.slice(0, 8).map(x => `<li><time>${new Date(x.t).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</time><span>${esc(x.what)}</span></li>`).join('') : '<li><span>Nothing yet.</span></li>'}</ol></div>`;
  };
  const done = async msg => { ownerNote(msg); await Auth.reload(); Game.refresh(); refreshAll(); draw(); toast(msg); };
  ensureItems(); await Auth.reload(); draw();
  box.onclick = async e => {
    const t = e.target.closest('button'); if (!t) return;
    try {
      if (t.dataset.clearlog !== undefined) { ownerWrite(OWNER_LOG, []); draw(); return; }
      if (t.dataset.add || t.dataset.addc !== undefined) {
        const n = t.dataset.add ? +t.dataset.add : Math.floor(+box.querySelector('[data-amt]').value);
        if (!Number.isSafeInteger(n) || n < 1) { toast('Type a whole number'); return; }
        if (FP()) { const ok = await FP().transaction(SUBJECT, w => w.adjust(n, 'Owner top-up')); if (ok === false) { toast('That would be too many points'); return; } }
        await done(`+${fmt(n)} GIS Points`);
      } else if (t.dataset.all !== undefined) {
        ensureItems(); setUser({ owned: JSON.stringify([...new Set(core().db.rows('shop').map(r => r.id))]) }); await done('Everything unlocked');
      } else if (t.dataset.wear !== undefined) {
        ensureItems(); const u = me(), own = new Set(parse(u.owned, [])), eq = parse(u.equipped, {});
        OWNER_ITEMS.forEach(it => own.add(it.id)); eq.frame = 'fr_admin'; eq.title = 't_admin';
        setUser({ owned: JSON.stringify([...own]), equipped: JSON.stringify(eq) }); await done('Admin frame and title on');
      } else if (t.dataset.off !== undefined) {
        const u = me(), eq = parse(u.equipped, {}); if (eq.frame === 'fr_admin') delete eq.frame; if (eq.title === 't_admin') delete eq.title;
        setUser({ equipped: JSON.stringify(eq) }); await done('Admin look off');
      }
    } catch (err) { toast(err.message || 'That did not work'); }
  };
}
