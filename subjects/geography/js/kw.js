/* Fresh Geography (copied from IELTS, Quilio's rules): key-word marking for the short written questions in Check yourself (Quilio's rules).
   A mark point's keys: "a|b" either word, "x & y" both groups, "!x" must not appear, "=x" as a whole word. */
(function (root) {
  'use strict';
  const norm = s => ' ' + String(s).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9%]+/g, ' ').replace(/(\d)(?=[a-z%])/g, '$1 ').trim() + ' ';   // 62% and 15km read as "62 %" and "15 km", in answers and keys alike
  function hit(text, keys) {
    if (!keys) return false;
    return keys.split(' & ').every(grp => { grp = grp.trim(); const neg = grp[0] === '!'; if (neg) grp = grp.slice(1);
      const any = grp.split('|').some(k => { k = k.trim(); const whole = k[0] === '='; if (whole) k = k.slice(1); const kn = norm(k).trim(); return kn && (whole ? text.includes(' ' + kn + ' ') : text.includes(kn)); });
      return neg ? !any : any; });
  }
  const api = { norm, hit };
  root.GeoKw = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
