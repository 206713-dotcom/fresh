/* ================================================================================================
   GAME RULES: RM Revise's XP, streak, goal and shop rules for the one player on this device. The player
   record holds no name, email or password, and there is no leaderboard, roster or admin: nothing about
   anyone else. DEF_SHOP and DEF_GOALS (above) are RM Revise's own lists.
   ================================================================================================ */
function RMCore(env) {
  const db = env.db;
  const SCHEMA = {
    users: ['email', 'uid', 'coins', 'xp', 'weekXp', 'weekKey', 'streak', 'lastDay', 'joined', 'lastSeen', 'logins', 'owned', 'equipped', 'stats', 'goals', 'chal'],
    goals: ['id', 'title', 'metric', 'target', 'reward', 'ends', 'active'],
    shop: ['id', 'name', 'type', 'value', 'price', 'active', 'desc']
  };
  /* the Fresh reward rates (smaller than RM Revise's, because GIS Points are shared across the site) */
  const ST = { coinsPerCorrect: 1, perfectBonus: 2, dailyQuizCap: 2, syllabusCoin: 2, writtenCoin: 1, streakCoin: 0 };
  const GOAL_PTS = { g_start: 10, g_ticks: 10, g_perfect: 5 };
  const num = v => { const n = Number(v); return isFinite(n) ? n : 0; };
  const on = v => v === true || v === 'true' || v === 'TRUE' || v === 1 || v === '1';
  const J = (v, d) => { try { return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const fail = m => { const e = new Error(m); e.user = true; throw e; };
  const rows = t => db.rows(t, SCHEMA[t]);
  const find = (t, k, v) => rows(t).find(r => String(r[k]) === String(v)) || null;
  const TZ = 8 * 3600000;
  const dayKey = ms => new Date(ms + TZ).toISOString().slice(0, 10);
  const weekKey = ms => { const d = new Date(ms + TZ); d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7); return d.toISOString().slice(0, 10); };
  const goalReward = g => GOAL_PTS[g.id] ?? Math.min(15, Math.max(0, Math.floor(num(g.reward))));

  function seed() {
    if (!rows('shop').length) DEF_SHOP.forEach(s => db.insert('shop', SCHEMA.shop, { id: s[0], name: s[1], type: s[2], value: s[3], price: s[4], active: 'true', desc: s[5] }));
    if (!rows('goals').length) DEF_GOALS.forEach(g => db.insert('goals', SCHEMA.goals, { id: g[0], title: g[1], metric: g[2], target: g[3], reward: g[4], ends: '', active: 'true' }));
  }
  function self(u) {
    return { uid: u.uid, coins: env.balance(), xp: num(u.xp), weekXp: u.weekKey === weekKey(env.now()) ? num(u.weekXp) : 0, streak: num(u.streak),
      owned: J(u.owned, []), equipped: J(u.equipped, {}), stats: J(u.stats, {}), chal: J(u.chal, {}), joined: num(u.joined) };
  }
  function goalsFor(u) {
    const g = J(u.goals, {}), now = env.now();
    return rows('goals').filter(x => on(x.active) && (!x.ends || num(x.ends) > now)).map(x => { const p = g[x.id] || {}; return { id: x.id, title: x.title, metric: x.metric, target: num(x.target), reward: goalReward(x), ends: num(x.ends), p: num(p.p), done: !!p.done }; });
  }
  function state(u) {
    return { user: self(u), goals: goalsFor(u), shop: rows('shop').filter(s => on(s.active)).map(s => ({ id: s.id, name: s.name, type: s.type, value: s.value, price: num(s.price), desc: s.desc })) };
  }
  function me() {
    let u = rows('users')[0]; if (u) return u; const now = env.now();
    db.insert('users', SCHEMA.users, { email: 'me@device', uid: 'u' + env.uuid().replace(/-/g, '').slice(0, 12), coins: 0, xp: 0, weekXp: 0, weekKey: weekKey(now), streak: 0, lastDay: '', joined: now, lastSeen: now, logins: 1, owned: '[]', equipped: '{}', stats: '{}', goals: '{}', chal: '{}' });
    return rows('users')[0];
  }
  function saveUser(u, patch) { db.update('users', 'email', u.email, patch); for (const k in patch) u[k] = patch[k]; }

  function award(u, type, p) {
    const now = env.now(), today = dayKey(now), s = J(u.stats, {}), g = J(u.goals, {}), notes = [], inc = {}; let gained = 0;
    if (s.dayKey !== today) { s.dayKey = today; s.dayQuiz = 0; s.daySpeed = 0; s.dayWritten = 0; s.studyBonus = false; }
    let streak = num(u.streak), lastDay = u.lastDay;
    if (lastDay !== today) { streak = (lastDay === dayKey(now - 864e5)) ? streak + 1 : 1; lastDay = today; const sb = ST.streakCoin * Math.min(streak, 7); if (sb > 0) { gained += sb; notes.push('Day ' + streak + ' streak +' + sb); } }
    if (type === 'quiz') {
      const total = Math.min(10, Math.max(1, num(p.total))), score = Math.min(total, Math.max(0, num(p.score)));
      s.quizzes = num(s.quizzes) + 1; s.correct = num(s.correct) + score; inc.quizzes = 1; inc.correct = score;
      if (score === total && total >= 10) { s.perfect = num(s.perfect) + 1; inc.perfect = 1; }
      if (num(s.dayQuiz) < ST.dailyQuizCap) { s.dayQuiz = num(s.dayQuiz) + 1; gained += score * ST.coinsPerCorrect + (score === total && total >= 10 ? ST.perfectBonus : 0); } else notes.push('Daily quiz coin limit reached – come back tomorrow');
    } else if (type === 'speed') { const sc = Math.min(40, Math.max(0, num(p.score))); s.speedBest = Math.max(num(s.speedBest), sc); if (!num(s.daySpeed)) { s.daySpeed = 1; gained += Math.min(10, sc); } }
    else if (type === 'syllabus') { const n = Math.min(60, Math.max(0, num(p.count))), d = n - num(s.sylHigh); if (d > 0) { s.sylHigh = n; gained += d * ST.syllabusCoin; inc.syllabus = d; } }
    else if (type === 'lesson') { const n = Math.min(300, Math.max(0, num(p.count))), d = n - num(s.lessonHigh); if (d > 0) { s.lessonHigh = n; gained += d * 10; inc.lessons = d; } }
    else if (type === 'written') {
      const m = Math.min(200, Math.max(0, num(p.marks))), dm = m - num(s.wqHigh);
      if (dm > 0) { s.wqHigh = m; const r = Math.min(dm * ST.writtenCoin, Math.max(0, 10 - num(s.dayWritten))); s.dayWritten = num(s.dayWritten) + r; gained += r; inc.written = dm; }
    } else if (type === 'challenge') {
      const ch = J(u.chal, {}), tot = Math.min(60, Math.max(1, num(p.total))), scc = Math.min(tot, Math.max(0, num(p.score)));
      if (!ch.main) { ch.main = { score: scc, total: tot, secs: Math.max(0, num(p.secs)), at: now }; gained += Math.min(20, scc); inc.challenge = 1; notes.push('Challenge score locked in: ' + scc + '/' + tot); }
      else ch.main.best = Math.max(num(ch.main.best), scc);
      u.chal = JSON.stringify(ch);
    } else if (type !== 'visit') fail('Unknown event');
    if (gained > 0 && !s.studyBonus) { s.studyBonus = true; gained += 3; notes.push('First study reward today +3'); }
    inc.xp = gained; const rewards = [];
    rows('goals').forEach(x => {
      if (!on(x.active) || (x.ends && num(x.ends) < now)) return; const q = g[x.id] || { p: 0 }; if (q.done) return;
      if (x.metric === 'streak') q.p = streak; else if (inc[x.metric]) q.p = num(q.p) + inc[x.metric]; else if (!g[x.id]) return;
      if (num(q.p) >= num(x.target)) { q.done = 1; const reward = goalReward(x); gained += reward; rewards.push({ title: x.title, reward }); } g[x.id] = q;
    });
    const wk = weekKey(now), wx = (u.weekKey === wk ? num(u.weekXp) : 0) + gained;
    if (gained) env.points.adjust(gained, 'Study reward');
    saveUser(u, { coins: '', xp: num(u.xp) + gained, weekXp: wx, weekKey: wk, streak, lastDay, lastSeen: now, stats: JSON.stringify(s), goals: JSON.stringify(g), chal: u.chal });
    return { ok: true, gained, notes, rewards, user: self(u), goals: goalsFor(u) };
  }
  function buy(u, id) {
    const it = find('shop', 'id', id); if (!it || !on(it.active)) fail('That item is not in the shop');
    const owned = J(u.owned, []); if (owned.indexOf(id) >= 0) fail('You already own this');
    const price = num(it.price); if (price > 0 && !env.points.adjust(-price, 'Shop: ' + it.name)) fail('Not enough GIS Points yet');
    owned.push(id); saveUser(u, { coins: '', owned: JSON.stringify(owned) }); return { ok: true, user: self(u) };
  }
  function equip(u, type, id) {
    const eq = J(u.equipped, {}); if (['avatar', 'frame', 'title', 'theme'].indexOf(type) < 0) fail('Bad slot');
    if (!id) delete eq[type]; else { const it = find('shop', 'id', id); if (!it || it.type !== type) fail('Unknown item'); if (J(u.owned, []).indexOf(id) < 0) fail('Buy it first'); eq[type] = id; }
    saveUser(u, { equipped: JSON.stringify(eq) }); return { ok: true, user: self(u) };
  }

  return function handle(req) {
    try {
      seed(); const a = req.action;
      if (a === '_init') return { ok: true };
      const u = me();
      if (a === 'me') return Object.assign(state(u), { ok: true });
      if (a === 'event') return award(u, req.type, req.payload || {});
      if (a === 'buy') return buy(u, req.id); if (a === 'equip') return equip(u, req.slot, req.id);
      fail('Unknown action');
    } catch (e) { return { ok: false, error: e && e.user ? e.message : 'Something went wrong: ' + (e && e.message || e) }; }
  };
}
