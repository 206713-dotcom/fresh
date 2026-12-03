/* ================================================================================================
   GAME STATE: RM Revise's local player, run by RMCore (above) with the same rules. GIS Points go through
   window.FreshPoints, the shared wallet, under "Design & Technology". Nothing leaves this device.
   ================================================================================================ */
const FP = () => window.FreshPoints || null;
/* a stand-in wallet if gis-points.js is not on the page: progress still saves, points just are not counted */
const NO_WALLET = { balance: () => 0, adjust: a => a > 0, write: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
let CORE = null;
function localCore(points) {
  if (CORE && !points) return CORE; let S = lget(LKEY.db, {}) || {};
  const save = () => { if (points) { points.write(LKEY.db, S); return; } try { localStorage.setItem(LKEY.db, JSON.stringify(S)); } catch (e) { } };
  const str = v => v == null ? '' : String(v);
  const db = {
    rows: t => S[t] || (S[t] = []), insert(t, h, o) { const r = {}; h.forEach(k => r[k] = str(o[k])); (S[t] || (S[t] = [])).push(r); save(); },
    update(t, k, v, p) { (S[t] || []).forEach(r => { if (String(r[k]) === String(v)) for (const f in p) r[f] = str(p[f]); }); save(); },
    remove(t, k, v) { S[t] = (S[t] || []).filter(x => String(x[k]) !== String(v)); save(); }, clear(t) { S[t] = []; save(); }
  };
  const uuid = () => { try { return crypto.randomUUID(); } catch (e) { return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => (Math.random() * 16 | 0).toString(16)); } };
  const env = { db, points: points || NO_WALLET, balance: () => points ? points.balance() : (FP() ? FP().balance() : 0), now: () => Date.now(), uuid };
  const handle = RMCore(env); handle({ action: '_init' });
  const core = { handle, db, raw: () => S, replace(n) { S = n || {}; save(); CORE = null; } };
  if (!points) CORE = core;
  return core;
}
const Api = {
  async call(action, p) {
    const request = JSON.parse(JSON.stringify(Object.assign({ action }, p || {})));
    const run = points => { const result = localCore(points).handle(request); if (!result.ok) throw new Error(result.error || 'Something went wrong'); return result; };
    if (action !== 'event' && action !== 'buy') return run();
    const result = FP() ? await FP().transaction(SUBJECT, run) : run(NO_WALLET);
    CORE = null; return result;
  }
};

/* ---------- the sync link: JSON → deflate → base64url (the same format as RM Revise, so old sync links still open) ---------- */
const B64 = {
  enc(bytes) { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
  dec(t) { t = t.replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '='; const s = atob(t), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; }
};
const Pack = {
  async enc(obj) {
    const raw = new TextEncoder().encode(JSON.stringify(obj));
    if (typeof CompressionStream !== 'undefined') { try { const out = await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer(); return 'z' + B64.enc(new Uint8Array(out)); } catch (e) { } }
    return 'j' + B64.enc(raw);
  },
  async dec(t) {
    t = String(t || '').trim(); const m = t.match(/#sync=([A-Za-z0-9_-]+)/); if (m) t = m[1]; else t = t.replace(/^sync[:=]/, '');
    const kind = t[0], bytes = B64.dec(t.slice(1)); let txt;
    if (kind === 'z') { const out = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer(); txt = new TextDecoder().decode(out); }
    else if (kind === 'j') txt = new TextDecoder().decode(bytes); else throw new Error('That link or code is not complete');
    return JSON.parse(txt);
  },
  isSync(t) { return /#sync=|^sync[:=]/.test(String(t || '')); }
};

/* ---------- one player per device ---------- */
const Auth = {
  S: { user: null, goals: [], shop: [] }, ready: null,
  apply(j) { const S = this.S; ['user', 'goals', 'shop'].forEach(k => { if (j[k] !== undefined) S[k] = j[k]; }); Game.refresh(); },
  async reload() { this.apply(await Api.call('me')); },
  snapshot() { const o = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('rmrev_')) o[k.slice(6)] = JSON.parse(localStorage.getItem(k)); } } catch (e) { } return o; },
  async boot() {
    if (this.ready) return this.ready;
    this.ready = (async () => { try { await this.reload(); await catchLink(); Game.event('visit'); } catch (e) { console.warn('DTLabs: could not load progress', e); } })();
    return this.ready;
  }
};
/* a sync link opened straight from the address bar */
async function catchLink() {
  const h = location.hash || ''; if (!Pack.isSync(h)) return false;
  try { history.replaceState(null, '', location.pathname + location.search + href('profile')); window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) { }
  await Sync.open(h); return true;
}
if (FP()) window.addEventListener(FP().changeEvent, () => { if (!Auth.S.user) return; Auth.S.user.coins = FP().balance(); document.querySelectorAll('.dl-root [data-bal]').forEach(b => b.textContent = fmt(Auth.S.user.coins)); Game.notify(); });
(function () { const k = 'rmrev_'; window.addEventListener('storage', e => { if (e.key && (e.key.startsWith(k) || e.key === LKEY.db)) { CORE = null; } }); })();

/* ---------- personal sync link: your own progress, carried between your own devices ---------- */
/* fields older versions kept on the player (a display name, sign-in details): never saved, never put in a link */
const OLD_FIELDS = ['name', 'role', 'banned', 'pass', 'pwFails', 'pwLock'];
const bareUser = u => { if (!u) return null; const c = Object.assign({}, u); delete c.coins; OLD_FIELDS.forEach(k => delete c[k]); return c; };
const Sync = {
  async open(code) {
    let d; try { d = await Pack.dec(code); } catch (e) { toast('That link or code is not complete. Copy the whole thing.'); return; }
    if (d && d.k === 'sync') return this.ask(d);
    toast('That is not a Blueprint sync link');
  },
  async make() {
    const d = { k: 'sync', v: 1, t: Date.now(), user: bareUser((localCore().raw().users || [])[0]), prog: this.progress() };
    const code = await Pack.enc(d); lset(LKEY.lastSync, Date.now()); return { code, link: SITE() + '#sync=' + code };
  },
  progress() { const p = Auth.snapshot(); if (p.sketch && JSON.stringify(p.sketch).length > 6000) delete p.sketch; return p; },
  summary(user, prog) { const s = user ? JSON.parse(user.stats || '{}') : {}; return { xp: user ? +user.xp : 0, syl: Object.values((prog || {}).syl || {}).filter(Boolean).length, quizzes: +s.quizzes || 0 }; },
  ask(d) {
    const here = this.summary((localCore().raw().users || [])[0], Auth.snapshot()), there = this.summary(d.user, d.prog);
    const b = openModal(`<p class="dl-kicker">Sync link</p><h2>Load progress from another device?</h2><p class="dl-small dl-muted">Saved ${new Date(d.t).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}.</p>
     ${H.table(['', 'From the link', 'On this device'], [['XP', fmt(there.xp), fmt(here.xp)], ['Syllabus ticks', there.syl, here.syl], ['Quizzes', there.quizzes, here.quizzes]], 'Compare progress')}
     <div class="dl-row"><button type="button" class="dl-btn" data-m autofocus>Combine both</button><button type="button" class="dl-btn dl-ghost" data-r>Replace this device</button><button type="button" class="dl-btn dl-ghost" data-x>Cancel</button></div>
     <p class="dl-small dl-muted"><b>Combine</b> keeps every tick, the higher scores and all cosmetics. Your shared GIS Points stay as they are.</p>`, 'Load progress');
    b.querySelector('[data-x]').onclick = closeModal;
    b.querySelector('[data-r]').onclick = () => { closeModal(); this.load(d, false); };
    b.querySelector('[data-m]').onclick = () => { closeModal(); this.load(d, true); };
  },
  mergeVal(a, b) {
    if (a == null) return b; if (b == null) return a; if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b); if (typeof a === 'boolean' || typeof b === 'boolean') return !!(a || b);
    if (Array.isArray(a) && Array.isArray(b)) { const n = Math.max(a.length, b.length), o = []; for (let i = 0; i < n; i++) o[i] = this.mergeVal(a[i], b[i]); return o; }
    if (typeof a === 'object' && typeof b === 'object') { const o = Object.assign({}, a); Object.keys(b).forEach(k => o[k] = this.mergeVal(a[k], b[k])); return o; } return b;
  },
  mergeUser(a, b) {
    if (!a) return b; if (!b) return a; const base = Object.assign({}, (+b.xp >= +a.xp) ? b : a), J = v => { try { return JSON.parse(v || ''); } catch (e) { return null; } };
    base.owned = JSON.stringify([...new Set([].concat(J(a.owned) || [], J(b.owned) || []))]); base.stats = JSON.stringify(this.mergeVal(J(a.stats) || {}, J(b.stats) || {}));
    const ga = J(a.goals) || {}, gb = J(b.goals) || {}; Object.keys(gb).forEach(k => { if (!ga[k] || gb[k].done || +gb[k].p > +ga[k].p) ga[k] = gb[k]; }); base.goals = JSON.stringify(ga);
    const ca = J(a.chal) || {}, cb = J(b.chal) || {}; base.chal = JSON.stringify(ca.main ? ca : cb); base.joined = String(Math.min(+a.joined || Date.now(), +b.joined || Date.now())); base.uid = (+a.joined || 9e15) <= (+b.joined || 9e15) ? (a.uid || b.uid) : (b.uid || a.uid); return base;
  },
  async load(d, merge) {
    const S = JSON.parse(JSON.stringify(localCore().raw())); const mine = (S.users || [])[0], theirs = bareUser(d.user);
    S.users = [merge ? this.mergeUser(mine, theirs) : (theirs || mine)].filter(Boolean).map(bareUser);
    if (merge) { const cur = Auth.snapshot(); Object.keys(d.prog || {}).forEach(k => { try { localStorage.setItem('rmrev_' + k, JSON.stringify(this.mergeVal(cur[k], d.prog[k]))); } catch (e) { } }); }
    else { Object.keys(localStorage).filter(k => k.startsWith('rmrev_')).forEach(k => localStorage.removeItem(k)); Object.keys(d.prog || {}).forEach(k => { try { localStorage.setItem('rmrev_' + k, JSON.stringify(d.prog[k])); } catch (e) { } }); }
    localCore().replace(S); await Auth.reload(); toast(merge ? 'Progress combined on this device' : 'Progress loaded on this device'); refreshAll();
  },
  stale() { return (lget(LKEY.changed, 0) || 0) > (lget(LKEY.lastSync, 0) || 0); }
};

/* ---------- once per load: remove what older versions saved about people (display name, friends' cards,
   class boards, teacher keys and drafts, sign-in details). Only your own progress is kept. ---------- */
(function scrub() {
  ['rm_friends', 'rm_pack', 'rm_draft', 'rm_adminkey', 'rm_trust', 'rm_pubhist', 'rm_applied', 'rmpop', 'rmauth', 'rmdemo'].forEach(k => { try { localStorage.removeItem(k); } catch (e) { } });
  const S = lget(LKEY.db, null); if (!S || typeof S !== 'object') return; let dirty = false;
  ['announcements', 'questions', 'settings', 'progress', 'sessions', 'codes', 'log'].forEach(t => { if (t in S) { delete S[t]; dirty = true; } });
  if (Array.isArray(S.users)) { if (S.users.length > 1) { S.users = S.users.slice(0, 1); dirty = true; } S.users.forEach(u => OLD_FIELDS.forEach(k => { if (u && k in u) { delete u[k]; dirty = true; } })); }
  if (dirty) lset(LKEY.db, S);
})();

/* ---------- coins, avatars, goals ---------- */
const Game = {
  _pend: {},
  item(id) { return (Auth.S.shop || []).find(x => x.id === id) || null; },
  val(eq, slot) { const it = this.item((eq || {})[slot]); return it ? it.value : ''; },
  avatar(eq, size) { const av = this.val(eq, 'avatar'), fr = this.val(eq, 'frame'); return `<span class="dl-ava dl-fr-${esc(fr || 'none')}" style="--s:${size || 36}px" aria-hidden="true"><span class="dl-emo">${av ? esc(av) : '👤'}</span></span>`; },
  title(eq) { const t = this.val(eq, 'title'); return t ? `<span class="dl-ttl">${esc(t)}</span>` : ''; },
  theme() { const u = Auth.S.user; return u ? this.val(u.equipped, 'theme') || '' : ''; },
  refresh() {
    const th = this.theme(); document.documentElement.setAttribute('data-dl-theme', th);
    document.querySelectorAll('.dl-root').forEach(r => r.setAttribute('data-theme', th));
    this.notify();
  },
  notify() { try { const u = Auth.S.user; window.dispatchEvent(new CustomEvent('dtlabs:state', { detail: { coins: u ? u.coins : 0, xp: u ? u.xp : 0, streak: u ? u.streak : 0, theme: this.theme() } })); } catch (e) { } },
  async event(type, payload) {
    await Auth.boot(); if (!Auth.S.user) return null;
    try {
      const j = await Api.call('event', { type, payload: payload || {} }); Auth.apply(j);
      if (j.gained > 0) { coinPop(j.gained); document.querySelectorAll('.dl-root [data-bal]').forEach(b => { b.textContent = fmt(Auth.S.user.coins); b.classList.remove('dl-bump'); void b.offsetWidth; b.classList.add('dl-bump'); }); }
      (j.rewards || []).forEach((r, i) => setTimeout(() => toast(`Goal complete: ${r.title} +${r.reward} GIS Points`), 1400 * (i + 1)));
      (j.notes || []).forEach((n, i) => setTimeout(() => toast(n), 1400 * ((j.rewards || []).length + i + 1)));
      refreshAll('progress', 'profile'); return j;
    } catch (e) { if (type !== 'visit') toast(e.message); return null; }
  },
  soon(type, payload) { clearTimeout(this._pend[type]); this._pend[type] = setTimeout(() => this.event(type, payload), 1500); },
  goalsHTML() {
    const g = Auth.S.goals || []; if (!g.length) return '<p class="dl-muted dl-small">No goals set right now.</p>';
    return g.map(x => `<div class="dl-goal ${x.done ? 'dl-done' : ''}"><div class="dl-row dl-between"><b>${esc(x.title)}</b><span class="dl-pill dl-pts">+${x.reward} GIS Points</span></div>${H.bar(Math.min(100, x.p / x.target * 100))}<span class="dl-small dl-muted">${x.done ? 'Complete' : `${Math.min(x.p, x.target)} / ${x.target}`}${x.ends ? ` · ends ${new Date(x.ends).toLocaleDateString()}` : ''}</span></div>`).join('');
  }
};

/* ---------- privacy: what is saved, and deleting it ---------- */
const PRIV_UPDATED = '3 December 2026';
const Privacy = {
  groups() {
    let all = []; try { all = Object.keys(localStorage).filter(k => /^rm/.test(k)); } catch (e) { } const has = re => all.filter(k => re.test(k));
    return [
      { id: 'progress', t: 'Progress', d: 'Ticks, quiz scores, lessons done, XP, streak, cosmetics, sketches and settings.', keys: has(/^(rmrev_|rmlocal_db|rm_changed|rm_lastsync)/) },
      { id: 'notice', t: 'This privacy notice being dismissed', d: 'So the notice does not show again.', keys: has(/^rm_privacy_ok$/) }];
  },
  size(keys) { let n = 0; keys.forEach(k => { try { n += (localStorage.getItem(k) || '').length; } catch (e) { } }); return n < 1024 ? n + (n === 1 ? ' byte' : ' bytes') : (n / 1024).toFixed(1) + ' KB'; },
  async wipe(ids) {
    const G = this.groups(); G.filter(g => ids.includes(g.id)).forEach(g => g.keys.forEach(k => { try { localStorage.removeItem(k); } catch (e) { } }));
    try { Object.keys(sessionStorage).filter(k => /^rm/.test(k)).forEach(k => sessionStorage.removeItem(k)); } catch (e) { }
    CORE = null; Auth.S = { user: null, goals: [], shop: [] };
    try { await Auth.reload(); } catch (e) { }
    toast('Deleted from this browser'); refreshAll();
  }
};
