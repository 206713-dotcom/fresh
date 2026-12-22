/* Fresh Drama: reads an extract (src/extract<n>.txt) and numbers its lines the way the exam paper does.
   After the text, "@ 26 actor: note" (or director, designer) is a note on a line. The text is wrapped at 64 characters, so a line number means the same line on every screen, in the notes and in the mock papers.
   Changing the wording of an extract moves the numbers: run node subjects/drama/build.mjs, which checks every "line 12" quoted with words. */
(function (root) {
  'use strict';
  const W = 64;
  function wrap(s) { const out = []; let cur = ''; s.split(/\s+/).forEach(w => { if (cur && (cur + ' ' + w).length > W) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; }); if (cur) out.push(cur); return out; }
  function parse(text) {
    const X = { who: [], blocks: [], notes: [], n: 0 }; let on = false;
    String(text).replace(/\r/g, '').split('\n').forEach(L => {
      L = L.trim(); if (!L || L[0] === '#') return;
      const at = /^@ (\d+)(?:-(\d+))? (actor|director|designer): (.*)$/.exec(L); if (at) { X.notes.push({ a: +at[1], b: +(at[2] || at[1]), by: at[3], t: at[4] }); return; }
      if (L === '<<<') { on = true; return; } if (L === '>>>') { on = false; return; }
      if (!on) { const k = L.indexOf(':'), key = L.slice(0, k), v = L.slice(k + 1).trim(); if (key === 'who') X.who.push(v.split('|').map(s => s.trim())); else X[key] = v; return; }
      const m = L[0] === '[' ? null : /^([A-Z][A-Z .'-]+): (.*)$/.exec(L), lines = wrap(m ? m[2] : L).map(t => [++X.n, t]);
      X.blocks.push({ who: m ? m[1] : '', dir: !m, lines });
    });
    return X;
  }
  const api = { parse, W };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.DramaExtract = api;
})(typeof window !== 'undefined' ? window : globalThis);
