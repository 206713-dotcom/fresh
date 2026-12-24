/* Fresh Planner · time slots (planner.html).
   Every day has the same slots: one an hour, from 07:00 to 23:00, so the last one ends at midnight. A session sits in
   one slot: it starts on the hour and the rest of the hour is its break.

   A session the student has placed remembers its slot (x.at, minutes from midnight). Every other session takes the
   free slots in order from the day's start time, so a new plan already has times and nothing has to be placed by hand.
   The Overview's day, the Schedule tab, the calendar file and the reminders all ask this file for the times. */
(function () {
  'use strict';
  const FIRST = 7 * 60, LAST = 23 * 60, STEP = 60;
  const SLOTS = []; for (let m = FIRST; m <= LAST; m += STEP) SLOTS.push(m);
  const isSlot = (m) => Number.isInteger(m) && SLOTS.includes(m);
  const clock = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  // "4pm", for talking about a slot
  const say = (m) => { const h = Math.floor(m / 60) % 24; return `${h % 12 || 12}${h < 12 ? 'am' : 'pm'}`; };

  // the slot of every session on a day: { id: minutes }. `start` is the day's start time in minutes.
  function times(plan, day, start) {
    const xs = (plan || []).filter((x) => x && x.d === day), out = {}, taken = new Set();
    xs.forEach((x) => { if (isSlot(x.at) && !taken.has(x.at)) { out[x.id] = x.at; taken.add(x.at); } });
    const from = Math.min(LAST, Math.max(FIRST, Math.ceil((+start || 0) / STEP) * STEP));
    // free slots from the start time to the end of the day, then the ones before it
    const free = SLOTS.filter((m) => m >= from).concat(SLOTS.filter((m) => m < from)).filter((m) => !taken.has(m));
    xs.forEach((x) => { if (out[x.id] == null) out[x.id] = free.length ? free.shift() : LAST; });
    return out;
  }
  // the same after moving one session to a slot; the session that was there takes the slot it left
  function place(plan, day, start, id, at) {
    const out = times(plan, day, start);
    if (!isSlot(at) || out[id] == null) return out;
    const there = Object.keys(out).find((k) => k !== id && out[k] === at);
    if (there) out[there] = out[id];
    out[id] = at;
    return out;
  }
  // a day's sessions in the order of their slots
  const inOrder = (xs, at) => xs.slice().sort((a, b) => (at[a.id] ?? 1e9) - (at[b.id] ?? 1e9));

  /* How much time each topic gets, in sessions. The subject's rating sets it (1 Confident: half, 2 Getting there: one,
     3 Need work: two), the topic's own rating doubles it (1 stuck) or halves it (2 nearly there; 0 is not
     rated), and the subject's size evens subjects out: a long topic list (n topics) gets a little less per topic and a
     short one a little more, so subjects rated the same get about the same time. Topics rated the same in a subject
     always get the same time. */
  const BASE = { 1: 0.5, 2: 1, 3: 2 }, BY_STATE = [1, 2, 0.5];
  const scale = (n) => Math.min(1.6, Math.max(0.6, Math.sqrt(18 / Math.max(1, +n || 18))));
  const per = (pri, state, n) => (BASE[pri] || 1) * (BY_STATE[state] ?? 1) * scale(n);
  // a subject's topic sessions, in order. items: [{ id, state, had }] (had: sessions it already has). A topic gets its
  // whole sessions to itself (the first to learn, the rest 'more'), and what is left over is a share of a session with
  // other topics (up to four together): a first look if it had none of its own, a second look if it had.
  function topicPlan(pri, items, n) {
    const learn = [], more = [], g = { learn: { t: [], u: 0 }, more: { t: [], u: 0 } };
    const flush = (k) => { if (g[k].t.length) (k === 'learn' ? learn : more).push(g[k].t); g[k] = { t: [], u: 0 }; };
    for (const x of items || []) {
      const u = Math.max(0, per(pri, x.state, n) - (+x.had || 0)), whole = Math.floor(u + 0.25), part = u - whole;   // three quarters of a session or more is a whole one
      if (whole) { learn.push([x.id]); for (let i = 1; i < whole; i++) more.push([x.id]); }
      if (part < 0.1) continue;
      const k = whole ? 'more' : 'learn';
      g[k].t.push(x.id); g[k].u += part;
      if (g[k].u >= 0.999 || g[k].t.length >= 4) flush(k);
    }
    flush('learn'); flush('more');
    return { learn, more };
  }
  const topicSessions = (pri, items, n) => { const p = topicPlan(pri, items, n); return p.learn.length + p.more.length; };

  const api = { FIRST, LAST, STEP, SLOTS, isSlot, clock, say, times, place, inOrder, per, topicPlan, topicSessions };
  if (typeof module !== 'undefined') module.exports = api; else window.FreshSlots = api;
})();
