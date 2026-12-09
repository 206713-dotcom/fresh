/* Fresh Planner · reminders (planner.html).
   When a session's time slot starts, a card pops up on the page and, if the student allowed it, the device shows a
   notification too. It works while the Planner is open in a tab (the tab can be in the background); there is no
   server, so nothing can be sent to a closed browser. For that there is "Add to my calendar" in the Schedule tab.

   On from the start; the switch on the Overview's day turns it off. The card on the page needs no permission. The
   device's own notification does, and a browser only lets a page ask after a click, so the day has an "Allow
   notifications" button for that. Saved in this browser only:
     fresh:plan-remind     '0' when the student turned it off
     fresh:plan-reminded   the sessions already announced today, so a reload or a second tab does not repeat them
   The day's sessions and their slots come from planner-start.js (FreshStart.todays). */
(function () {
  'use strict';
  const KEY = 'fresh:plan-remind', SEEN = 'fresh:plan-reminded';
  const GRACE = 10, SNOOZE = 10;   // minutes: how late a reminder may still show, and how long "In 10 minutes" waits
  const pad = (n) => String(n).padStart(2, '0');
  const clock = (m) => `${pad(Math.floor(m / 60) % 24)}:${pad(m % 60)}`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const can = 'Notification' in window;
  let on = true; try { on = localStorage.getItem(KEY) !== '0'; } catch { /* storage is blocked: reminders stay on */ }

  // 'off', 'system' (the device shows a notification as well) or 'page' (the card on the page only)
  const state = () => (!on ? 'off' : can && Notification.permission === 'granted' ? 'system' : 'page');

  // A phone's browser lets only a service worker show a notification, so one is registered for this page alone.
  // It shows notifications and nothing else (planner-sw.js): no fetch, no cache.
  let reg = null;
  function worker() {
    if (reg || !('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('planner-sw.js', { scope: './planner.html' }).then((r) => { reg = r; }).catch(() => { /* the page shows its own */ });
  }

  // whether the browser can still be asked to show notifications
  const canAsk = () => on && can && Notification.permission === 'default';
  async function ask() {
    if (canAsk()) { try { await Notification.requestPermission(); } catch { /* the card still shows */ } }
    if (state() === 'system') worker();
    return state();
  }
  async function set(value) {
    on = !!value;
    try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { /* it lasts for this visit */ }
    if (on) await ask(); else close();
    check();
    return state();
  }

  const day = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  function seen(today) {
    let o = null; try { o = JSON.parse(localStorage.getItem(SEEN)); } catch { /* start again */ }
    return o && o.d === today && Array.isArray(o.ids) && o.later && typeof o.later === 'object' ? o : { d: today, ids: [], later: {} };
  }
  const keep = (o) => { try { localStorage.setItem(SEEN, JSON.stringify(o)); } catch { /* it may show again after a reload */ } };

  /* ---------- the card on the page ---------- */
  let card = null, title = '';
  function close() {
    if (card) { card.remove(); card = null; }
    if (title) { document.title = title; title = ''; }
  }
  function pop(x) {
    close();
    card = document.createElement('div');
    card.className = 'pr-pop'; card.setAttribute('role', 'alert'); card.style.setProperty('--hue', x.hue || '');
    card.innerHTML = `<button type="button" class="pr-x" data-pr="close" aria-label="Close this reminder">×</button>
      <small>Time to revise · ${clock(x.at)}</small><b>${esc(x.subject)}</b><span>${esc(x.label)}</span>
      <p><button type="button" class="pr-go" data-pr="go">Start</button><button type="button" class="pr-later" data-pr="later">In ${SNOOZE} minutes</button></p>`;
    card.addEventListener('click', (e) => {
      const b = e.target.closest('[data-pr]'); if (!b) return;
      if (b.dataset.pr === 'later') { const now = new Date(), o = seen(day(now)); o.later[x.id] = now.getHours() * 60 + now.getMinutes() + SNOOZE; keep(o); }
      if (b.dataset.pr === 'go' && window.FreshStart && window.FreshStart.showDay) window.FreshStart.showDay(x.id);
      close(); check();
    });
    document.body.append(card);
    // a tab in the background says so in its title until the student comes back
    if (document.hidden) { title = document.title; document.title = `Time to revise: ${x.subject}`; }
  }
  function notify(x) {
    if (state() !== 'system') return;
    const head = `Time to revise: ${x.subject}`, opts = { body: `${x.label}\n${clock(x.at)} · ${x.len} minutes`, tag: `fresh-${x.id}` };
    const plain = () => { try { const n = new Notification(head, opts); n.onclick = () => { window.focus(); n.close(); }; } catch { /* the card on the page is enough */ } };
    if (reg && reg.active) reg.showNotification(head, opts).catch(plain); else plain();
  }

  /* ---------- the clock ---------- */
  let timer = 0;
  function check() {
    clearTimeout(timer);
    if (!on || !window.FreshStart || !window.FreshStart.todays) return;
    const now = new Date(), mins = now.getHours() * 60 + now.getMinutes(), o = seen(day(now));
    let due = null;
    window.FreshStart.todays().forEach((x) => {
      if (x.done || x.at == null) return;
      const at = o.later[x.id] > x.at ? o.later[x.id] : x.at, mark = `${x.id}@${at}`;
      if (mins < at || mins >= at + GRACE || o.ids.includes(mark)) return;
      o.ids.push(mark); due = x;
    });
    if (due) { keep(o); pop(due); notify(due); }
    // look again at the start of the next minute
    timer = setTimeout(check, (60 - now.getSeconds()) * 1000 + 250);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { if (title) { document.title = title; title = ''; } check(); } });
  window.addEventListener('storage', (e) => { if (e.key === KEY) { on = e.newValue !== '0'; if (!on) close(); document.dispatchEvent(new CustomEvent('planner:data')); } if (e.key === KEY || e.key === 'fresh:revision') check(); });
  document.addEventListener('DOMContentLoaded', () => { if (state() === 'system') worker(); check(); });

  window.FreshRemind = { state, set, check, canAsk, ask };
})();
