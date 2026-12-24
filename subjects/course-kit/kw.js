/* Fresh course kit: marking. norm() folds case, accents and punctuation; hit() finds a mark point's key words ("a|b" either, "x & y" both groups,
   "!x" must not appear, "=x" a whole word, "~x" a word that ends in x); gap() marks a typed answer: 'yes', 'accent' (right but for its accents) or 'no'. */
(function (root) {
  'use strict';
  const bare = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/gi, 'oe').replace(/æ/gi, 'ae');
  const norm = s => ' ' + bare(s).toLowerCase().replace(/[’']/g, ' ').replace(/[^a-z0-9%]+/g, ' ').replace(/(\d)(?=[a-z%])/g, '$1 ').trim() + ' ';
  function hit(text, keys) {
    if (!keys) return false;
    return keys.split(' & ').every(grp => { grp = grp.trim(); const neg = grp[0] === '!'; if (neg) grp = grp.slice(1);
      const any = grp.split('|').some(k => { k = k.trim(); if (k[0] === '~') return text.includes(norm(k.slice(1)).trim() + ' '); const whole = k[0] === '='; if (whole) k = k.slice(1); const kn = norm(k).trim(); return kn && (whole ? text.includes(' ' + kn + ' ') : text.includes(' ' + kn)); });
      return neg ? !any : any; });
  }
  const tidy = s => String(s).toLowerCase().normalize('NFC').replace(/[’‘]/g, "'").replace(/[.!?¿¡,;:«»“”"]/g, ' ').replace(/\s+/g, ' ').trim();
  function gap(typed, answers) { const t = tidy(typed); if (!t) return ''; if (answers.some(a => tidy(a) === t)) return 'yes'; return answers.some(a => bare(tidy(a)) === bare(t)) ? 'accent' : 'no'; }
  const api = { norm, hit, gap, tidy };
  root.CKKw = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
