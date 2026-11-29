// Spaced-review scheduler (spec §8). Pure module: no DOM, runs in Node and the browser.
//
// A review card is a plain JSON object {i, due, last}:
//   i    — index into GAPS (how far up the ladder the card has climbed)
//   due  — epoch ms when the card should next be reviewed
//   last — epoch ms of the review that produced this card
// The store keeps cards as review:{[topicId]: card}. All times are milliseconds.

/** Review intervals in days: each pass climbs one rung, a fail goes back to the first. */
export const GAPS = Object.freeze([1, 3, 7, 16, 35, 80]);

/** One day in milliseconds. */
export const DAY = 24 * 60 * 60 * 1000;

const isCard = c => c != null && typeof c === 'object' && Number.isFinite(c.due);

/**
 * Next state of a card after a review.
 * A brand-new card (null) starts on the first rung whether it passed or not; after that a pass climbs
 * one rung (capped at the last gap) and a fail resets to the first rung.
 * @param {{i:number, due:number}|null} card current card, or null for a topic never reviewed
 * @param {boolean} passed whether the review was passed
 * @param {number} now epoch ms
 * @returns {{i:number, due:number, last:number}} a new card (the input is not modified)
 */
export function schedule(card, passed, now) {
  const prev = card != null && Number.isInteger(card.i) ? Math.max(0, card.i) : null;
  const i = prev === null || !passed ? 0 : Math.min(prev + 1, GAPS.length - 1);
  return {i, due: now + GAPS[i] * DAY, last: now};
}

/**
 * Ids of the cards due at `now`, most overdue first (ties by id, so the order is stable).
 * Entries that are not valid cards are ignored.
 * @param {{[id:string]: {due:number}}} cards
 * @param {number} now epoch ms
 * @returns {string[]}
 */
export function dueCards(cards, now) {
  return Object.entries(cards ?? {})
    .filter(([, c]) => isCard(c) && c.due <= now)
    .sort(([a, x], [b, y]) => x.due - y.due || (a < b ? -1 : a > b ? 1 : 0))
    .map(([id]) => id);
}

/**
 * Earliest due time over all cards (for "next review in …" messages), or null when there are none.
 * @param {{[id:string]: {due:number}}} cards
 * @returns {number|null}
 */
export function nextDueAt(cards) {
  let best = null;
  for (const c of Object.values(cards ?? {})) if (isCard(c) && (best === null || c.due < best)) best = c.due;
  return best;
}
