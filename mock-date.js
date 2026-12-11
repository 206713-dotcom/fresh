/* Fresh · the GIS mock exam window (planner.html and the Business mock screen).
   The one place the school's mock dates are written down. The dates are calendar days in Kuala Lumpur
   (UTC+8, no DST), never the device's own timezone, so every page counts the same days. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else if (root) root.FreshMockDate = api;
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';
  // mocks start 11 January 2027 and end 22 January 2027
  const span = { from: '2027-01-11', to: '2027-01-22' };
  const isKey = (k) => typeof k === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(k);
  const pad = (n) => String(n).padStart(2, '0');
  // a calendar day as UTC midnight: the difference of two is whole days, whatever the device clock says
  const utc = (k) => { const [y, m, d] = k.split('-').map(Number); return Date.UTC(y, m - 1, d); };

  // the Kuala Lumpur date as YYYY-MM-DD. Intl knows the zone; without it, +8 hours on the UTC clock is the same day.
  function todayKey(now) {
    const d = now || new Date();
    try {
      const k = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kuala_Lumpur' }).format(d);
      if (isKey(k)) return k;
    } catch (e) { /* no Intl or no time zone data: fall through */ }
    const k = new Date(d.getTime() + 8 * 3600 * 1000);
    return `${k.getUTCFullYear()}-${pad(k.getUTCMonth() + 1)}-${pad(k.getUTCDate())}`;
  }
  // whole days from the Kuala Lumpur today to the first mock: 0 on the day, negative after
  function daysToMock(now) {
    return Math.round((utc(span.from) - utc(todayKey(now))) / 864e5);
  }
  function status(now) {
    if (!isKey(span.from)) return 'unset';
    const d = daysToMock(now);
    if (d > 0) return 'future';
    if (d === 0) return 'today';
    return isKey(span.to) && utc(todayKey(now)) <= utc(span.to) ? 'during' : 'past';
  }
  // the countdown the Planner band and the Business mock screen both show
  function label(now) {
    const s = status(now), d = daysToMock(now);
    if (s === 'future') return `${d} day${d === 1 ? '' : 's'} to mock`;
    if (s === 'today') return 'Today';
    if (s === 'during') return 'Mocks have started';
    if (s === 'past') return 'Mocks are over';
    return 'Mock dates not set';
  }

  return { span, todayKey, daysToMock, status, label };
});
