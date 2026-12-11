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

  const api = { FIRST, LAST, STEP, SLOTS, isSlot, clock, say, times, place, inOrder };
  if (typeof module !== 'undefined') module.exports = api; else window.FreshSlots = api;
})();
