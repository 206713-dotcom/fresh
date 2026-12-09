/* ================================================================================================
   GAME STATE: RM Revise's local player, run by RMCore (above) with the same rules. GIS Points go through
   window.FreshPoints, the shared wallet, under "Design & Technology". Nothing leaves this device.
   ================================================================================================ */
const FP = () => window.FreshPoints || null;
/* a stand-in wallet if gis-points.js is not on the page: progress still saves, points just are not counted */
const NO_WALLET = { balance: () => 0, adjust: a => a > 0, write: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
let CORE = null;
/* more to buy: tools, frames, titles, themes, and a few legendary pieces for the very top of the board */
const EXTRA_SHOP = [
  ['av_ruler', 'Set Square', 'avatar', '📐', 50, 'Exactly 90 degrees.'], ['av_hammer', 'Hammer', 'avatar', '🔨', 70, 'Hit the target.'], ['av_brick', 'Brick', 'avatar', '🧱', 70, 'Strong in compression.'],
  ['av_magnet', 'Magnet', 'avatar', '🧲', 90, 'Ferrous only.'], ['av_bulb', 'Bright Idea', 'avatar', '💡', 110, 'Design brief solved.'], ['av_chain', 'Chain', 'avatar', '⛓️', 130, 'Strong in tension.'],
  ['av_atom', 'Atom', 'avatar', '⚛️', 180, 'Smart materials.'], ['av_ufo', 'Prototype', 'avatar', '🛸', 260, 'Rapid prototyped.'], ['av_dragon', 'Dragon', 'avatar', '🐉', 420, 'Breathes brazing flame.'],
  ['av_trophy', 'Trophy', 'avatar', '🏆', 600, 'Top of the year.'],
  ['fr_walnut', 'Walnut frame', 'frame', 'walnut', 160, 'Polished hardwood.'], ['fr_copper', 'Copper frame', 'frame', 'copper', 220, 'Annealed and bright.'],
  ['fr_ice', 'Ice frame', 'frame', 'ice', 320, 'Cool under pressure.'], ['fr_carbonfibre', 'Carbon fibre frame', 'frame', 'carbonfibre', 450, 'Woven composite.'],
  ['fr_lava', 'Lava frame', 'frame', 'lava', 700, 'Fresh from the furnace.'], ['fr_holo', 'Holographic frame', 'frame', 'holo', 1200, 'Shifts with the light.'],
  ['ti_grain', 'Grain Whisperer', 'title', 'Grain Whisperer', 120, ''], ['ti_tol', 'Tolerance Tamer', 'title', 'Tolerance Tamer', 160, ''], ['ti_heat', 'Heat Treat Hero', 'title', 'Heat Treat Hero', 180, ''],
  ['ti_mock', 'Mock Slayer', 'title', 'Mock Slayer', 250, ''], ['ti_dove', 'Dovetail Duke', 'title', 'Dovetail Duke', 300, ''], ['ti_arch', 'Blueprint Architect', 'title', 'Blueprint Architect', 450, ''],
  ['th_ocean', 'Ocean theme', 'theme', 'ocean', 350, 'Deep sea teal.'], ['th_forest', 'Forest theme', 'theme', 'forest', 350, 'FSC-certified green.'], ['th_rose', 'Rose theme', 'theme', 'rose', 350, 'Soft pink and plum.'],
  ['fr_mythic', 'Mythic Forge frame', 'frame', 'mythic', 25000, 'Legendary. Forged from every metal in the workshop.'],
  ['ti_legend', 'Legend of the Workshop', 'title', 'Legend of the Workshop', 15000, 'Legendary. For students who have done it all.'],
  ['th_obsidian', 'Obsidian theme', 'theme', 'obsidian', 50000, 'Legendary. Black volcanic glass with molten gold.'],
  ['av_satellite', 'Satellite', 'avatar', '🛰️', 8000, 'Legendary. Designed for orbit.'], ['av_volcano', 'Volcano', 'avatar', '🌋', 12000, 'Legendary. Molten metal, straight from the earth.'],
  ['av_planet', 'Ringed Planet', 'avatar', '🪐', 20000, 'Legendary. A whole world of your own.'],
  ['ti_grandmaster', 'Grandmaster Engineer', 'title', 'Grandmaster Engineer', 60000, 'Legendary. The rarest title on the board.'],
  ['fr_blackhole', 'Event Horizon frame', 'frame', 'blackhole', 100000, 'Legendary. Nothing escapes it.'],
  ['th_galaxy', 'Galaxy theme', 'theme', 'galaxy', 150000, 'Legendary. Deep space violet with starlight.'],
  ['av_pencil', 'Pencil', 'avatar', '✏️', 30, 'Every design starts here.'], ['av_screwdriver', 'Screwdriver', 'avatar', '🪛', 45, 'Righty tighty.'],
  ['av_axe', 'Axe', 'avatar', '🪓', 85, 'Splits along the grain.'], ['av_compass', 'Compass', 'avatar', '🧭', 100, 'Always finds north.'],
  ['av_microscope', 'Microscope', 'avatar', '🔬', 140, 'Grain structure up close.'], ['av_plane', 'Jet', 'avatar', '✈️', 230, 'Aluminium alloy airframe.'],
  ['av_bolt2', 'Lightning', 'avatar', '⚡', 300, 'Fully charged.'], ['av_comet', 'Comet', 'avatar', '☄️', 2500, 'Legendary. Burns bright.'],
  ['av_unicorn', 'Unicorn', 'avatar', '🦄', 5000, 'Legendary. One of a kind.'], ['av_moon', 'Full Moon', 'avatar', '🌕', 40000, 'Legendary. Shines all night.'],
  ['av_sun', 'Sun', 'avatar', '☀️', 75000, 'Legendary. The centre of it all.'], ['av_galaxy', 'Galaxy', 'avatar', '🌌', 150000, 'Legendary. A hundred billion stars.'],
  ['av_infinity', 'Infinity', 'avatar', '♾️', 500000, 'Legendary. No limits.'],
  ['fr_plywood', 'Plywood frame', 'frame', 'plywood', 90, 'Cross-grain layers.'], ['fr_steel', 'Brushed steel frame', 'frame', 'steel', 120, 'Satin finish.'],
  ['fr_circuit', 'Circuit board frame', 'frame', 'circuit', 900, 'Copper tracks on green.'], ['fr_aurora', 'Aurora frame', 'frame', 'aurora', 3500, 'Legendary. Northern lights.'],
  ['fr_diamond', 'Diamond frame', 'frame', 'diamond', 250000, 'Legendary. Cut and polished.'], ['fr_supernova', 'Supernova frame', 'frame', 'supernova', 1000000, 'Legendary. The rarest thing in the shop.'],
  ['ti_sketch', 'Sketch Artist', 'title', 'Sketch Artist', 60, ''], ['ti_weld', 'Weld Wizard', 'title', 'Weld Wizard', 220, ''], ['ti_cnc', 'CNC Commander', 'title', 'CNC Commander', 350, ''],
  ['ti_ergo', 'Ergonomics Expert', 'title', 'Ergonomics Expert', 500, ''], ['ti_proto', 'Prototype Pioneer', 'title', 'Prototype Pioneer', 900, ''],
  ['ti_ace', 'Exam Ace', 'title', 'Exam Ace', 5000, 'Legendary.'], ['ti_titan', 'Titan of Tolerances', 'title', 'Titan of Tolerances', 30000, 'Legendary.'],
  ['ti_mythic', 'Mythic Maker', 'title', 'Mythic Maker', 120000, 'Legendary.'], ['ti_goat', 'G.O.A.T. of D&T', 'title', 'G.O.A.T. of D&T', 500000, 'Legendary.'],
  ['ti_final', 'The Final Blueprint', 'title', 'The Final Blueprint', 1000000, 'Legendary. The most expensive title there is.'],
  ['th_mint', 'Mint theme', 'theme', 'mint', 400, 'Fresh and cool.'], ['th_crimson', 'Crimson theme', 'theme', 'crimson', 800, 'Deep red and charcoal.'],
  ['th_arctic', 'Arctic theme', 'theme', 'arctic', 25000, 'Legendary. Glacier blue and ice white.'], ['th_molten', 'Molten theme', 'theme', 'molten', 300000, 'Legendary. Fresh from the crucible.'],
  ['th_diamond', 'Diamond theme', 'theme', 'diamond', 1000000, 'Legendary. The most expensive theme there is.']
];
function localCore(points) {
  if (CORE && !points) return CORE; let S = lget(LKEY.db, {}) || {};
  const save = () => { if (points) { points.write(LKEY.db, S); return; } try { localStorage.setItem(LKEY.db, JSON.stringify(S)); } catch (e) { } };
  const str = v => v == null ? '' : String(v);
  const db = {
    rows: t => S[t] || (S[t] = []), insert(t, h, o) { const r = {}; h.forEach(k => r[k] = str(o[k])); (S[t] || (S[t] = [])).push(r); save(); },
    update(t, k, v, p) { (S[t] || []).forEach(r => { if (String(r[k]) === String(v)) for (const f in p) r[f] = str(p[f]); }); save(); },
    remove(t, k, v) { S[t] = (S[t] || []).filter(x => String(x[k]) !== String(v)); save(); }, clear(t) { S[t] = []; save(); }
  };
  const hash = s => { let a = 0x811c9dc5, b = 0x1b873593; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 16777619); b = Math.imul(b + c, 2246822519) ^ (a >>> 13); } let o = ''; for (let i = 0; i < 4; i++) { a = Math.imul(a ^ (b >>> 7), 2654435761); b = Math.imul(b ^ (a >>> 11), 1597334677); o += ('00000000' + (a >>> 0).toString(16)).slice(-8) + ('00000000' + (b >>> 0).toString(16)).slice(-8); } return o; };
  const uuid = () => { try { return crypto.randomUUID(); } catch (e) { return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => (Math.random() * 16 | 0).toString(16)); } };
  const env = { db, local: true, demo: false, points, balance: () => points ? points.balance() : (FP() ? FP().balance() : 0), now: () => Date.now(), uuid, hash, sendMail() { }, cfg: { SITE_NAME: 'RM Revise', SITE_URL: '', DOMAIN: 'device', OWNER_EMAILS: [], SESSION_DAYS: 30, TZ_HOURS: 8 } };
  const handle = RMCore(env); handle({ action: '_init' });
  /* items added after the original shop: put into every device's shop once, without touching what students own */
  if (!points) { const have = new Set(db.rows('shop').map(r => r.id)); EXTRA_SHOP.forEach(([id, name, type, value, price, desc]) => { if (!have.has(id)) db.insert('shop', ['id', 'name', 'type', 'value', 'price', 'active', 'desc'], { id, name, type, value, price, active: 'true', desc }); }); }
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

/* ---------- compact links: JSON → deflate → base64url (identical to RM Revise, so old links still open) ---------- */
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
  // a link locked with a PIN: the packed data is encrypted (AES-GCM, key from the PIN by PBKDF2), so the link alone shows nothing
  async key(pin, salt) { const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(String(pin)), 'PBKDF2', false, ['deriveKey']); return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 200000 }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); },
  async lock(code, pin) {
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await this.key(pin, salt), new TextEncoder().encode(code)));
    const all = new Uint8Array(28 + ct.length); all.set(salt); all.set(iv, 16); all.set(ct, 28); return 'e' + B64.enc(all);
  },
  async unlock(t, pin) { const b = B64.dec(t.slice(1)); const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(16, 28) }, await this.key(pin, b.slice(0, 16)), b.slice(28)); return new TextDecoder().decode(pt); },
  askPin() {
    return new Promise(res => {
      const b = openModal(`<p class="dl-kicker">Master link</p><h2>This link is locked</h2><p class="dl-small dl-muted">Type the PIN you chose when you made it.</p><form class="dl-row" data-pinf><label class="dl-grow"><span class="dl-vh">PIN</span><input type="password" inputmode="numeric" autocomplete="off" data-pin autofocus></label><button class="dl-btn dl-sm" type="submit">Unlock</button></form>`, 'Locked link');
      let done = false; const fin = v => { if (done) return; done = true; res(v); };
      b.querySelector('[data-pinf]').onsubmit = e => { e.preventDefault(); const v = b.querySelector('[data-pin]').value; fin(v); closeModal(); };
      const iv = setInterval(() => { if (!b.isConnected) { clearInterval(iv); fin(null); } }, 300);
    });
  },
  async dec(t) {
    t = String(t || '').trim(); const m = t.match(/#(?:sync|card|class)=([A-Za-z0-9_-]+)/); if (m) t = m[1]; else t = t.replace(/^(sync|card|class)[:=]/, '');
    if (t[0] === 'e') { const pin = await this.askPin(); if (pin == null || pin === '') throw new Error('cancelled'); try { t = await this.unlock(t, pin); } catch (e) { throw new Error('wrong PIN'); } }
    const kind = t[0], bytes = B64.dec(t.slice(1)); let txt;
    if (bytes.length > 400000) throw new Error('too big');
    if (kind === 'z') {   // unpacked a piece at a time and stopped at 3 MB, so a link made to swell up cannot freeze the page
      const rd = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(), parts = []; let n = 0;
      for (;;) { const { done, value } = await rd.read(); if (done) break; n += value.length; if (n > 3e6) { try { rd.cancel(); } catch (e) { } throw new Error('too big'); } parts.push(value); }
      txt = await new Blob(parts).text();
    }
    else if (kind === 'j') txt = new TextDecoder().decode(bytes); else throw new Error('That link or code is not complete');
    const raw = JSON.parse(txt), out = this.clean(raw, 0);
    // a class update is signed: its signed text must stay exactly as written or the signature check would fail (it is checked, then cleaned when read)
    const keep = (r, o) => { if (r && o && typeof r.p === 'string' && typeof r.s === 'string') { o.p = r.p.slice(0, 400000); o.s = r.s.slice(0, 400); } };
    keep(raw, out); if (raw && out) keep(raw.pack, out.pack);
    return out;
  },
  // everything that arrives in a link is treated as untrusted: no markup characters in any text, no keys that reach an object's prototype,
  // nothing nested too deep or too long. A link someone else made can then only ever carry plain progress data.
  clean(v, depth) {
    if (depth > 12) return null;
    if (typeof v === 'string') return v.slice(0, 20000).replace(/[<>]/g, c => c === '<' ? '\u2039' : '\u203a').replace(/javascript:/gi, '');
    if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
    if (v === null || typeof v === 'boolean') return v;
    if (Array.isArray(v)) return v.slice(0, 5000).map(x => this.clean(x, depth + 1));
    if (typeof v === 'object') { const o = {}; Object.keys(v).slice(0, 5000).forEach(k => { if (k === '__proto__' || k === 'constructor' || k === 'prototype') return; o[String(k).slice(0, 200).replace(/[<>"'`]/g, '')] = this.clean(v[k], depth + 1); }); return o; }
    return null;
  },
  kindOf(t) { const m = String(t || '').match(/#(sync|card|class)=/) || String(t || '').match(/^(sync|card|class)[:=]/); return m ? m[1] : ''; }
};

/* ---------- one player per device ---------- */
const Auth = {
  S: { user: null, isAdmin: false, announcements: [], goals: [], shop: [], settings: {}, questions: [] }, ready: null,
  apply(j) {
    const S = this.S; if (j.user) S.user = j.user; ['announcements', 'goals', 'shop', 'settings', 'questions'].forEach(k => { if (j[k] !== undefined) S[k] = j[k]; });
    const p = lget(LKEY.pack, null); S.settings.board = (p && p.data && Array.isArray(p.data.board) ? p.data.board : []).map(cleanCard).filter(x => x && x.uid); S.settings.hall = p && p.data && p.data.hall || []; S.packInfo = p ? { by: p.by, t: p.t } : null;
    S.isAdmin = !!Admin.mine; Game.refresh();
  },
  async reload() { this.apply(await Api.call('me')); },
  snapshot() { const o = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('rmrev_')) o[k.slice(6)] = JSON.parse(localStorage.getItem(k)); } } catch (e) { } return o; },
  async boot() {
    if (this.ready) return this.ready;
    this.ready = (async () => { try { await Admin.load(); await this.reload(); await catchLink(); Game.event('visit'); } catch (e) { console.warn('DTLabs: could not load progress', e); } })();
    return this.ready;
  }
};
/* a link opened straight from the address bar: #sync=, #card= or #class= */
async function catchLink() {
  const h = location.hash || '', kind = Pack.kindOf(h); if (!kind) return false;
  try { history.replaceState(null, '', location.pathname + location.search + href(kind === 'class' ? 'progress' : kind === 'card' ? 'leaderboard' : 'profile')); window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) { }
  await Links.open(h); return true;
}
if (FP()) window.addEventListener(FP().changeEvent, () => { if (!Auth.S.user) return; Auth.S.user.coins = FP().balance(); document.querySelectorAll('.dl-root [data-bal]').forEach(b => b.textContent = fmt(Auth.S.user.coins)); Game.notify(); });
(function () { const k = 'rmrev_'; window.addEventListener('storage', e => { if (e.key && (e.key.startsWith(k) || e.key === LKEY.db)) { CORE = null; } }); })();

/* ---------- opening any link or pasted code ---------- */
const Links = {
  async open(code) {
    const kind = Pack.kindOf(code); let d;
    try { d = await Pack.dec(code); } catch (e) { toast(e.message === 'wrong PIN' ? 'Wrong PIN. Open the link again to retry.' : e.message === 'cancelled' ? 'Link not opened' : 'That link or code is not complete. Copy the whole thing.'); return; }
    const k = d.k || kind; if (k === 'sync') return Sync.ask(d); if (k === 'card') return Friends.add(d); if (k === 'class') return Classroom.receive(d);
    toast('That is not an RM Revise or Blueprint link');
  }
};

/* ---------- personal sync link ---------- */
const Sync = {
  // Blueprint's own progress (lessons read, questions, written answers, flashcards, papers, mocks, Today's 10), packed small
  SITE_KEYS: ['read', 'mcq', 'written', 'cards', 'papers', 'mocks', 'daily', 'edition', 'mockdate'],
  site() {
    const o = {}; this.SITE_KEYS.forEach(k => { const v = lget('dt.' + k, null); if (v != null) o[k] = v; });
    if (o.mcq) { const m = {}; Object.keys(o.mcq).forEach(id => { const r = o.mcq[id]; m[id] = [r.n | 0, r.ok | 0, r.lastOk ? 1 : 0, Math.round((r.last || 0) / 60000)]; }); o.mcq = m; }
    if (o.written) { const w = {}; Object.keys(o.written).forEach(id => { w[id] = (o.written[id] || []).slice(-2).map(a => { const c = Object.assign({}, a); if (typeof c.text === 'string' && c.text.length > 600) c.text = c.text.slice(0, 600); return c; }); }); o.written = w; }
    if (Array.isArray(o.papers)) o.papers = o.papers.slice(-10); if (Array.isArray(o.mocks)) o.mocks = o.mocks.slice(-10);
    return o;
  },
  siteCount(site) { const s = site || {}; return { read: Object.keys(s.read || {}).length, mcq: Object.keys(s.mcq || {}).length, written: Object.keys(s.written || {}).length }; },
  loadSite(site, merge) {
    if (!site || typeof site !== 'object') return false;
    const get = k => lget('dt.' + k, null), put = (k, v) => { try { localStorage.setItem('dt.' + k, JSON.stringify(v)); } catch (e) { } };
    const mcq = {}; Object.keys(site.mcq || {}).forEach(id => { const a = site.mcq[id]; if (Array.isArray(a)) mcq[id] = { n: a[0] | 0, ok: a[1] | 0, lastOk: !!a[2], last: (a[3] || 0) * 60000 }; });
    const byT = (a, b) => { const seen = new Set(), out = []; [].concat(a || [], b || []).forEach(x => { const key = JSON.stringify([x && x.t, x && x.id, x && x.score]); if (!seen.has(key)) { seen.add(key); out.push(x); } }); return out.sort((x, y) => ((x && x.t) || 0) - ((y && y.t) || 0)); };
    if (!merge) { this.SITE_KEYS.forEach(k => localStorage.removeItem('dt.' + k)); Object.keys(site).forEach(k => { if (this.SITE_KEYS.includes(k)) put(k, k === 'mcq' ? mcq : site[k]); }); return true; }
    if (site.read) { const R = get('read') || {}; Object.keys(site.read).forEach(id => { if (!R[id]) R[id] = site.read[id]; }); put('read', R); }
    if (site.mcq) { const M = get('mcq') || {}; Object.keys(mcq).forEach(id => { if (!M[id] || (mcq[id].last || 0) > (M[id].last || 0)) M[id] = mcq[id]; }); put('mcq', M); }
    if (site.written) { const W = get('written') || {}; Object.keys(site.written).forEach(id => { W[id] = byT(W[id], site.written[id]).slice(-8); }); put('written', W); }
    if (site.cards) put('cards', this.mergeVal(get('cards'), site.cards));
    if (site.papers) put('papers', byT(get('papers'), site.papers).slice(-50)); if (site.mocks) put('mocks', byT(get('mocks'), site.mocks).slice(-60));
    if (site.daily) { const d = get('daily') || {}; put('daily', { days: [...new Set([].concat(d.days || [], site.daily.days || []))].sort().slice(-120) }); }
    ['edition', 'mockdate'].forEach(k => { if (site[k] != null && get(k) == null) put(k, site[k]); });
    return true;
  },
  async make(pin) {
    const u = localCore().raw().users || []; const pk = lget(LKEY.pack, null); const user = u[0] ? Object.assign({}, u[0]) : null; if (user) delete user.coins;
    const d = { k: 'sync', v: 1, t: Date.now(), user, prog: this.progress(), site: this.site(), friends: lget(LKEY.friends, []), applied: lget(LKEY.applied, []), pack: pk && pk.raw || null };
    let code = await Pack.enc(d); if (code.length > 6000 && d.pack) { d.pack = null; code = await Pack.enc(d); }
    if (pin) code = await Pack.lock(code, pin);
    lset(LKEY.lastSync, Date.now()); return { code, link: SITE() + '#sync=' + code, locked: !!pin };
  },
  progress() { const p = Auth.snapshot(); if (p.sketch && JSON.stringify(p.sketch).length > 6000) delete p.sketch; return p; },
  summary(user, prog) { const s = user ? JSON.parse(user.stats || '{}') : {}; return { name: user ? user.name : '–', xp: user ? +user.xp : 0, syl: Object.values((prog || {}).syl || {}).filter(Boolean).length, quizzes: +s.quizzes || 0 }; },
  ask(d) {
    const here = this.summary((localCore().raw().users || [])[0], Auth.snapshot()), there = this.summary(d.user, d.prog);
    const sc = this.siteCount(d.site), hc = this.siteCount(this.site());
    const b = openModal(`<p class="dl-kicker">Master link</p><h2>Load progress from another device?</h2><p class="dl-small dl-muted">Saved ${new Date(d.t).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}.</p>
     ${H.table(['', 'From the link', 'On this device'], [['Name', esc(there.name), esc(here.name)], ['XP', fmt(there.xp), fmt(here.xp)], ['Lessons read', sc.read, hc.read], ['Questions answered', sc.mcq, hc.mcq], ['Written answers', sc.written, hc.written], ['Syllabus ticks', there.syl, here.syl], ['Quizzes', there.quizzes, here.quizzes]], 'Compare progress')}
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
    const S = JSON.parse(JSON.stringify(localCore().raw())); const mine = (S.users || [])[0];
    S.users = [merge ? this.mergeUser(mine, d.user) : (d.user || mine)].filter(Boolean).map(user => { const copy = Object.assign({}, user); delete copy.coins; return copy; });
    if (merge) { const cur = Auth.snapshot(); Object.keys(d.prog || {}).forEach(k => { try { localStorage.setItem('rmrev_' + k, JSON.stringify(this.mergeVal(cur[k], d.prog[k]))); } catch (e) { } }); }
    else { Object.keys(localStorage).filter(k => k.startsWith('rmrev_')).forEach(k => localStorage.removeItem(k)); Object.keys(d.prog || {}).forEach(k => { try { localStorage.setItem('rmrev_' + k, JSON.stringify(d.prog[k])); } catch (e) { } }); }
    localCore().replace(S); const fr = merge ? lget(LKEY.friends, []) : []; (d.friends || []).forEach(f => { const i = fr.findIndex(x => x.uid === f.uid); if (i < 0) fr.push(f); else if (f.t > fr[i].t) fr[i] = f; }); lset(LKEY.friends, fr);
    lset(LKEY.applied, [...new Set((merge ? lget(LKEY.applied, []) : []).concat(d.applied || []))]);
    if (d.pack) { const cur = lget(LKEY.pack, null); if (!cur || cur.t < (d.pack.t || 0)) await Classroom.receive(d.pack, true); }
    const site = this.loadSite(d.site, merge);
    await Auth.reload(); toast(merge ? 'Progress combined on this device' : 'Progress loaded on this device'); refreshAll();
    if (site) setTimeout(() => location.reload(), 900);   // the lesson pages read their progress when they open
  },
  stale() { return (lget(LKEY.changed, 0) || 0) > (lget(LKEY.lastSync, 0) || 0); }
};

/* ---------- friend cards ---------- */
function weekStamp() { const d = new Date(Date.now() + 8 * 36e5); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10); }
/* a card arrives from someone else's code: keep only plain text and real numbers, so nothing in it can become markup */
function cleanTxt(v, n) { return String(v == null ? '' : v).replace(/[<>"'`&]/g, '').slice(0, n); }
function cleanId(v) { return String(v == null ? '' : v).replace(/[^\w.:-]/g, '').slice(0, 64); }
function cleanNum(v) { return Number.isFinite(+v) ? +v : 0; }
function cleanCard(c) {
  if (!c || typeof c !== 'object') return null;
  const s = c.stats && typeof c.stats === 'object' ? c.stats : {}, ch = c.chal && typeof c.chal === 'object' ? c.chal : null, eq = {};
  if (c.eq && typeof c.eq === 'object') for (const [k, v] of Object.entries(c.eq).slice(0, 20)) eq[cleanId(k)] = typeof v === 'number' ? cleanNum(v) : cleanId(v);
  return { k: 'card', v: cleanNum(c.v) || 1, t: cleanNum(c.t) || Date.now(), uid: cleanId(c.uid), name: cleanTxt(c.name, 20), eq, xp: cleanNum(c.xp), weekXp: cleanNum(c.weekXp), wk: cleanId(c.wk), streak: cleanNum(c.streak), joined: cleanNum(c.joined), own: cleanNum(c.own),
    stats: { quizzes: cleanNum(s.quizzes), perfect: cleanNum(s.perfect), syllabus: cleanNum(s.syllabus), written: cleanNum(s.written), speedBest: cleanNum(s.speedBest) },
    chal: ch ? { score: cleanNum(ch.score), total: cleanNum(ch.total), secs: cleanNum(ch.secs) } : null };
}
const Friends = {
  list() { return lget(LKEY.friends, []).map(cleanCard).filter(x => x && x.uid); },
  cardOf(u) { const s = u.stats || {}; return { k: 'card', v: 1, t: Date.now(), uid: u.uid, name: u.name, eq: u.equipped || {}, xp: u.xp, weekXp: u.weekXp, wk: weekStamp(), streak: u.streak, joined: u.joined, own: (u.owned || []).length, stats: { quizzes: s.quizzes || 0, perfect: s.perfect || 0, syllabus: s.sylHigh || 0, written: s.wqHigh || 0, speedBest: s.speedBest || 0 }, chal: u.chal && u.chal.main || null }; },
  async myLink() { const c = await Pack.enc(this.cardOf(Auth.S.user)); return { code: c, link: SITE() + '#card=' + c }; },
  add(d) {
    d = cleanCard(d) || {}; const me = Auth.S.user; if (!d.uid || !d.name) { toast('That card is not complete'); return; } if (me && d.uid === me.uid) { toast('That is your own card'); return; }
    const fr = this.list(), i = fr.findIndex(x => x.uid === d.uid); if (i >= 0 && fr[i].t >= d.t) { toast(d.name + ' is already up to date'); return; }
    if (i >= 0) fr[i] = d; else fr.push(d); lset(LKEY.friends, fr.slice(-60)); toast(i >= 0 ? `Updated ${d.name}` : `Added ${d.name} to your leaderboard`); refreshAll('leaderboard');
  },
  remove(uid) { lset(LKEY.friends, this.list().filter(x => x.uid !== uid)); }
};

/* ---------- admin keys: ECDSA P-256 signatures (config.js lists the trusted keys) ---------- */
const Admin = {
  mine: null,
  pubId(jwk) { return jwk.x + '.' + jwk.y; },
  trusted() { const t = (CFG.ADMIN_KEYS || []).map(k => ({ name: k.name, key: k.key, owner: true })); const extra = lget(LKEY.trust, []).map(k => ({ name: k.name, key: k.key, owner: false })); return t.concat(extra.filter(e => !t.some(o => o.key === e.key))); },
  preview() { return !(CFG.ADMIN_KEYS || []).length; },
  roleOf(key) { const t = this.trusted().find(k => k.key === key); if (t) return t.owner ? 'owner' : 'admin'; return this.preview() && (lget(LKEY.adminKey, null) || {}).key === key ? 'owner' : ''; },
  async load() { const k = lget(LKEY.adminKey, null); this.mine = null; if (!k || !window.crypto || !crypto.subtle) return; const role = this.roleOf(k.key); this.mine = Object.assign({}, k, { role, trusted: !!role }); },
  async create(name) { const kp = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']); const priv = await crypto.subtle.exportKey('jwk', kp.privateKey); const k = { name: String(name || 'Admin').slice(0, 40), key: this.pubId(priv), priv }; lset(LKEY.adminKey, k); await this.load(); Auth.S.isAdmin = true; return k; },
  backup() { const k = lget(LKEY.adminKey, null); return k ? 'RMKEY.' + B64.enc(new TextEncoder().encode(JSON.stringify(k))) : ''; },
  async restore(txt) { const t = String(txt || '').trim().replace(/^RMKEY\./, ''); const k = JSON.parse(new TextDecoder().decode(B64.dec(t))); if (!k.priv || !k.key) throw new Error('That is not an admin key'); lset(LKEY.adminKey, k); await this.load(); Auth.S.isAdmin = true; },
  forget() { lset(LKEY.adminKey, null); this.mine = null; Auth.S.isAdmin = false; },
  async sign(text) { const k = lget(LKEY.adminKey, null); const key = await crypto.subtle.importKey('jwk', k.priv, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']); return B64.enc(new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(text)))); },
  async verify(text, sig, pub) { const [x, y] = String(pub).split('.'); const key = await crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', x, y, ext: true }, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']); return crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, B64.dec(sig), new TextEncoder().encode(text)); }
};

/* ---------- class updates from admins ---------- */
const Classroom = {
  async publish(data, by) { const body = { id: 'p' + Date.now().toString(36), t: Date.now(), by: by || Admin.mine.name, data }; const text = JSON.stringify(body); const raw = { k: 'class', p: text, s: await Admin.sign(text), key: Admin.mine.key }; await this.receive(raw, true); const code = await Pack.enc(raw); return { code, link: SITE() + '#class=' + code }; },
  async receive(raw, quiet) {
    try {
      if (!raw || !raw.p || !raw.s || !raw.key) throw new Error('This class update is not complete');
      if (!window.crypto || !crypto.subtle) throw new Error('This browser cannot check class updates');
      const role = Admin.roleOf(raw.key); if (!role) throw new Error('This class update was not made by an admin of this site, so it was ignored');
      if (!(await Admin.verify(raw.p, raw.s, raw.key))) throw new Error('This class update has been changed since it was made, so it was ignored');
      const body = Pack.clean(JSON.parse(raw.p), 0), cur = lget(LKEY.pack, null); if (cur && cur.t >= body.t) { if (!quiet) toast('You already have this class update (or a newer one)'); return; }
      const msgs = this.apply(body, role) || []; lset(LKEY.pack, { id: body.id, t: body.t, by: body.by, data: body.data, raw }); await Auth.reload();
      if (!quiet) toast(`Class update from ${body.by} loaded`); msgs.forEach((m, i) => setTimeout(() => toast(m), 1500 * (i + 1))); if (!quiet) refreshAll();
      Game.popups();
    } catch (e) { if (!quiet) toast(e.message); else console.warn(e); }
  },
  apply(body, role) {
    const d = body.data || {}, C = localCore(), db = C.db, S = C.raw();
    const put = (t, list, cols) => { if (!Array.isArray(list)) return; db.clear(t); list.forEach(o => db.insert(t, cols, o)); };
    put('announcements', d.announcements, ['id', 'title', 'body', 'created', 'by', 'active', 'pinned', 'expires', 'popup']);
    put('goals', d.goals, ['id', 'title', 'metric', 'target', 'reward', 'ends', 'active']);
    put('shop', d.shop, ['id', 'name', 'type', 'value', 'price', 'active', 'desc']);
    put('questions', d.questions, ['id', 'topic', 'q', 'a', 'b', 'c', 'd', 'answer', 'explain', 'target', 'active', 'by']);
    if (d.settings) Object.keys(d.settings).forEach(k => { if (/^(hall|maintenance|signupOpen|bannedWords)$/.test(k)) return; const v = String(d.settings[k]); if ((S.settings || []).some(r => r.key === k)) db.update('settings', 'key', k, { value: v }); else db.insert('settings', ['key', 'value'], { key: k, value: v }); });
    if (role === 'owner' && Array.isArray(d.admins)) lset(LKEY.trust, d.admins.filter(a => a && a.key));
    const done = lget(LKEY.applied, []), u = (S.users || [])[0], msgs = [];
    if (u) {
      const patch = {}; const old = x => (+u.joined || 0) < (+x.t || 0);
      (d.resets || []).forEach(r => { if (!r.id || done.includes(r.id)) return; done.push(r.id); if (!old(r)) return; const w = r.what; if (w === 'week' || w === 'xp' || w === 'season') patch.weekXp = 0; if (w === 'xp' || w === 'season') patch.xp = 0; if (w === 'streaks') patch.streak = 0; if (w === 'goals') patch.goals = '{}'; if (w === 'challenge') patch.chal = '{}'; if (w === 'cosmetics') { patch.owned = '[]'; patch.equipped = '{}'; } });
      (d.gifts || []).forEach(g => { if (!g.id || done.includes(g.id)) return; done.push(g.id); if (old(g) && Number.isSafeInteger(+g.amount) && +g.amount > 0 && FP()) { void FP().earn(SUBJECT, Math.min(20, +g.amount), 'Class reward', 'class-gift:' + g.id); } });
      if (Object.keys(patch).length) db.update('users', 'email', u.email, patch);
    }
    lset(LKEY.applied, done.slice(-300)); return msgs;
  }
};

/* ---------- coins, avatars, goals, announcements ---------- */
const Game = {
  _pend: {},
  item(id) { return (Auth.S.shop || []).find(x => x.id === id) || OWNER_ITEMS.find(x => x.id === id) || null; },
  val(eq, slot) { const it = this.item((eq || {})[slot]); return it ? it.value : ''; },
  avatar(eq, name, size) { const av = this.val(eq, 'avatar'), fr = this.val(eq, 'frame'); return `<span class="dl-ava dl-fr-${esc(fr || 'none')}" style="--s:${size || 36}px" aria-hidden="true"><span class="${av ? 'dl-emo' : ''}">${av ? esc(av) : esc(String(name || '?').trim()[0] || '?').toUpperCase()}</span></span>`; },
  title(eq) { const t = this.val(eq, 'title'); return t ? `<span class="dl-ttl">${esc(t)}</span>` : ''; },
  theme() { const u = Auth.S.user; return u ? this.val(u.equipped, 'theme') || '' : ''; },
  refresh() {
    const th = this.theme(); document.documentElement.setAttribute('data-dl-theme', th);
    document.querySelectorAll('.dl-root').forEach(r => r.setAttribute('data-theme', th));
    this.notify();
  },
  notify() { try { const u = Auth.S.user; window.dispatchEvent(new CustomEvent('dtlabs:state', { detail: { coins: u ? u.coins : 0, xp: u ? u.xp : 0, streak: u ? u.streak : 0, name: u ? u.name : '', theme: this.theme(), isAdmin: !!Auth.S.isAdmin, multiplier: (Auth.S.settings || {}).multiplier || 1 } })); } catch (e) { } },
  popups() {
    let seen = []; try { seen = JSON.parse(localStorage.getItem('rmpop') || '[]'); } catch (e) { }
    const a = (Auth.S.announcements || []).find(x => x.popup && !seen.includes(x.id)); if (!a || MODAL) return;
    seen.push(a.id); try { localStorage.setItem('rmpop', JSON.stringify(seen.slice(-50))); } catch (e) { }
    const b = openModal(`<p class="dl-kicker">Announcement</p><h2>${esc(a.title)}</h2><p class="dl-pre">${esc(a.body)}</p><button type="button" class="dl-btn" data-ok autofocus>Got it</button>`, 'Announcement');
    b.querySelector('[data-ok]').onclick = closeModal;
  },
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
  },
  annHTML(max) { const a = (Auth.S.announcements || []).slice(0, max || 9); return a.map(x => `<div class="dl-ann ${x.pinned ? 'dl-pin' : ''}"><p class="dl-kicker">${x.pinned ? 'Pinned · ' : ''}${new Date(x.created).toLocaleDateString()}</p><b>${esc(x.title)}</b><p class="dl-pre">${esc(x.body)}</p></div>`).join(''); },
  /* a player's card, with a compare table against yours */
  profile(uid) {
    const me = Auth.S.user; let p = null;
    if (me && uid === me.uid) p = Friends.cardOf(me); else p = Friends.list().find(f => f.uid === uid) || ((Auth.S.settings.board || []).find(b => b.uid === uid));
    if (!p) { toast('No card for that player'); return; }
    const wk = x => x.wk === weekStamp() ? x.weekXp : 0; const mine = me ? Friends.cardOf(me) : null, other = !mine || mine.uid !== p.uid;
    const pick = x => ({ xp: x.xp, weekXp: wk(x), streak: x.streak, q: (x.stats || {}).quizzes, pf: (x.stats || {}).perfect, sy: (x.stats || {}).syllabus, sp: (x.stats || {}).speedBest, ch: x.chal ? x.chal.score : null, own: x.own });
    const A = pick(p), B = mine ? pick(mine) : null;
    const rowsC = [['Total XP', 'xp'], ['XP this week', 'weekXp'], ['Day streak', 'streak'], ['Quizzes done', 'q'], ['Perfect 10/10s', 'pf'], ['Syllabus ticks', 'sy'], ['Speed-round best', 'sp'], ['Challenge score', 'ch'], ['Cosmetics owned', 'own']];
    const fr = Friends.list().some(f => f.uid === p.uid), sh = v => v == null ? '–' : fmt(v);
    const b = openModal(`<div class="dl-pcard">${this.avatar(p.eq, p.name, 84)}<h2>${esc(p.name)}</h2>${this.title(p.eq)}<p class="dl-small dl-muted">${other ? `Card updated ${new Date(p.t).toLocaleDateString()}` : 'This is how your card looks to friends'}</p></div>
     <div class="dl-tw"><table class="dl-table dl-cmp"><thead><tr><th scope="col"></th><th scope="col">${esc(String(p.name).split(' ')[0])}</th>${other && B ? '<th scope="col">You</th>' : ''}</tr></thead><tbody>${rowsC.map(([l, k]) => { const a = A[k], c = B ? B[k] : null; return `<tr><th scope="row">${l}</th><td class="${other && B && (a || 0) > (c || 0) ? 'dl-win' : ''}">${sh(a)}</td>${other && B ? `<td class="${(c || 0) > (a || 0) ? 'dl-win' : ''}">${sh(c)}</td>` : ''}</tr>`; }).join('')}</tbody></table></div>
     ${fr ? `<button type="button" class="dl-btn dl-ghost dl-sm" data-del>Remove from my leaderboard</button>` : ''}`, 'Player card');
    const d = b.querySelector('[data-del]'); if (d) d.onclick = () => { Friends.remove(p.uid); closeModal(); toast('Removed'); refreshAll('leaderboard'); };
  }
};

/* ---------- privacy: what is saved, and deleting it ---------- */
const PRIV_UPDATED = '9 December 2026';
const Privacy = {
  groups() {
    let all = []; try { all = Object.keys(localStorage).filter(k => /^(rm|dt\.)/.test(k)); } catch (e) { } const has = re => all.filter(k => re.test(k));
    return [
      { id: 'progress', t: 'Progress and profile', d: 'Lessons read, question and written-answer results, flashcards, papers, ticks, XP, cosmetics, your display name, sketches and settings.', keys: has(/^(rmrev_|rmlocal_db|rm_changed|rm_lastsync|rm_applied|rmpop|rmdemo|rmauth|dt\.)/) },
      { id: 'friends', t: 'Friends you added', d: 'The cards (names and scores) of friends you added to your leaderboard.', keys: has(/^rm_friends$/) },
      { id: 'class', t: 'Class updates', d: 'Announcements, goals, questions and the class board from your teacher.', keys: has(/^(rm_pack|rm_trust)$/) },
      { id: 'admin', t: 'Admin key and drafts', d: 'Only on a teacher\'s or admin\'s device: the signing key, unpublished drafts and publish history.', keys: has(/^(rm_adminkey|rm_draft|rm_pubhist)$/) },
      { id: 'notice', t: 'This privacy notice being dismissed', d: 'So the notice does not show again.', keys: has(/^rm_privacy_ok$/) }];
  },
  size(keys) { let n = 0; keys.forEach(k => { try { n += (localStorage.getItem(k) || '').length; } catch (e) { } }); return n < 1024 ? n + (n === 1 ? ' byte' : ' bytes') : (n / 1024).toFixed(1) + ' KB'; },
  async wipe(ids) {
    const G = this.groups(); G.filter(g => ids.includes(g.id)).forEach(g => g.keys.forEach(k => { try { localStorage.removeItem(k); } catch (e) { } }));
    try { Object.keys(sessionStorage).filter(k => /^rm/.test(k)).forEach(k => sessionStorage.removeItem(k)); } catch (e) { }
    CORE = null; Auth.S = { user: null, isAdmin: false, announcements: [], goals: [], shop: [], settings: {}, questions: [] };
    try { await Admin.load(); await Auth.reload(); } catch (e) { }
    toast('Deleted from this browser'); refreshAll();
  }
};
