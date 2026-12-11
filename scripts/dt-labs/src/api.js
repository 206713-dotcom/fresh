/* ================================================================================================
   PUBLIC API: window.DTLabs
   ================================================================================================ */
const ACTIVE = new Set();
function renderInto(rec) {
  if (rec.ctx) rec.ctx.kill();
  const L = LABS[rec.name];
  const root = document.createElement('div'); root.className = 'dl-root'; root.setAttribute('data-lab', L.name); root.setAttribute('data-theme', Game.theme());
  if (rec.root && rec.root.parentNode === rec.host) rec.host.replaceChild(root, rec.root); else { rec.host.innerHTML = ''; rec.host.appendChild(root); }
  rec.root = root; rec.ctx = makeCtx(root, L.name);
  try { L.fn(rec.ctx, rec.arg); } catch (e) { console.error('DTLabs: ' + L.name + ' failed', e); root.innerHTML = H.warn('This lab could not start. Reload the page to try again.'); }
}
/* re-draw open pages after the player's state changes (all "Me" pages when no names are given) */
function refreshAll(...names) {
  ACTIVE.forEach(rec => {
    const g = LABS[rec.name].group;
    if (names.length ? names.includes(rec.name) : (g === 'Me')) { if (rec.name === 'challenge' && rec.root && rec.root.querySelector('[data-t]')) return; renderInto(rec); }
  });
}
const API = {
  /* [[name, title, blurb, group]] in menu order */
  list: ORDER.map(n => [n, LABS[n].title, LABS[n].blurb, LABS[n].group]),
  groups: ['Workshop', 'Exam kit', 'Me'],
  has: name => !!LABS[name],
  /* draw a page into host; returns a cleanup function */
  render(name, host, arg) {
    if (!host) throw new Error('DTLabs.render needs a host element');
    if (!LABS[name]) { host.innerHTML = `<div class="dl-root">${H.warn('There is no lab called "' + esc(name) + '".')}</div>`; return () => { host.innerHTML = ''; }; }
    if (arg != null && typeof arg !== 'string') arg = String(arg);
    if (arg) { try { arg = decodeURIComponent(arg); } catch (e) { } }
    const rec = { name: LABS[name].name, host, arg: arg || '', root: null, ctx: null };
    ACTIVE.forEach(r => { if (r.host === host) { r.ctx && r.ctx.kill(); ACTIVE.delete(r); } });
    ACTIVE.add(rec); renderInto(rec);
    if (!Auth.ready) Auth.boot();
    let done = false;
    return () => { if (done) return; done = true; ACTIVE.delete(rec); if (rec.ctx) rec.ctx.kill(); if (MODAL && !ACTIVE.size) closeModal(); if (rec.root && rec.root.parentNode) rec.root.remove(); };
  },
  /* the hash used for links between pages; the shell may replace this (e.g. to route Me pages elsewhere) */
  href: null,
  /* open a #sync= / #card= / #class= link or a pasted code (true if it was one) */
  async openLink(code) { await Auth.boot(); if (!Pack.kindOf(code) && !/^[zj][A-Za-z0-9_-]{20,}$/.test(String(code || '').trim())) return false; await Links.open(code); return true; },
  /* tell the game about progress made elsewhere on the site, e.g. event('lesson', {count: lessonsDone}) or event('quiz', {score, total}) */
  event: (type, payload) => Game.event(type, payload),
  /* read-only snapshot of the player */
  state() { const u = Auth.S.user; return u ? { name: u.name, coins: u.coins, xp: u.xp, weekXp: u.weekXp, streak: u.streak, equipped: Object.assign({}, u.equipped), theme: Game.theme(), isAdmin: !!Auth.S.isAdmin, syllabus: sylCount(), goals: (Auth.S.goals || []).map(g => Object.assign({}, g)), announcements: (Auth.S.announcements || []).length } : null; },
  avatarHTML: size => { const u = Auth.S.user; return u ? Game.avatar(u.equipped, u.name, size || 32) : ''; },
  ready: () => Auth.boot(),
  /* the owner's search-box passphrase: true when it matches, and then the admin panel opens */
  async owner(text) { if (!(await ownerCheck(text))) return false; ownerPanel(); return true; },
  loadThree
};
window.DTLabs = API;
/* start the player as soon as the page has loaded: counts the visit for the streak and opens #sync=/#card=/#class= links */
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => Auth.boot(), { once: true }); else setTimeout(() => Auth.boot(), 0);
window.addEventListener('hashchange', () => { if (Pack.kindOf(location.hash)) catchLink(); });
