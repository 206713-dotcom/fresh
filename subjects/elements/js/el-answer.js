/* Elements — the answer row of a question (js/el-q.js and the quick practice in js/el-app.js).
   An answer is still checked as one line of typed text (EL.checkPart): the row only writes that line for the student.
   In the IGCSE courses (EL.boxed) each number of the written answer (p.a) becomes a box and the rest of it is printed
   round the boxes, like the answer line of a Cambridge paper: x = ▢ or x = ▢, ▢ cm², (▢, ▢), ▢ : ▢, a fraction as ▢
   over ▢, standard form as ▢ × 10^▢, a column vector as two boxes in brackets. A sign between terms is printed as +
   and the box takes the sign: (x + ▢)² + ▢, the form the question asks for. An expression, or an answer whose numbers
   cannot be lined up with boxes, keeps one box, with a row of maths keys and a preview of what was typed, drawn as
   maths. Every other course keeps the plain box. */
(function () {
  const EL = window.EL, esc = EL.esc;
  EL.boxed = (b) => b === 'ig' || b === 'ic';

  /* ---------- the written answer as boxes ---------- */
  const close = (t, w) => Math.abs(t - w) <= 5e-3 + 6e-3 * Math.abs(w);
  /* a number of the written answer: a mixed number, a fraction or a decimal, not an exponent, index or subscript */
  const NUM = /(\d+(?:\.\d+)?)\s*\\[dt]?frac\{(\d+)\}\{(\d+)\}|\\[dt]?frac\{(\d+(?:\.\d+)?)\}\{(\d+(?:\.\d+)?)\}|\\[dt]?frac(\d)(\d)|(\d+(?:\.\d+)?)/g;
  function cut(a) {
    const segs = [], toks = []; let last = 0, m;
    NUM.lastIndex = 0;
    while ((m = NUM.exec(a))) {
      const before = a.slice(0, m.index);
      if (/(\^|_|\^\{|_\{|\[)\s*$/.test(before) || /\\[a-z]*$/i.test(before)) continue;
      let tok;
      if (m[1] != null) tok = { k: 'mixed', v: +m[1] + m[2] / m[3], r: [m[1], m[2], m[3]] };
      else if (m[4] != null) tok = { k: 'frac', v: m[4] / m[5], r: [m[4], m[5]] };
      else if (m[6] != null) tok = { k: 'frac', v: m[6] / m[7], r: [m[6], m[7]] };
      else tok = { k: 'num', v: +m[8], r: [m[8]] };
      let seg = a.slice(last, m.index);
      /* a minus in front: a sign (into the box) after = ( , : ≤ or at the start; between terms it stays printed */
      const sm = /(-|−)\s*$/.exec(seg);
      if (sm) {
        const pre = (a.slice(0, m.index - sm[0].length)).replace(/\s+$/, '');
        if (!pre || /[=(,{&<>:;]$|\\(?:le|ge|leq|geq|lt|gt|leqslant|geqslant)$|\\text\{[^{}]*\}$|\\\\$|\\[,;! ]$/.test(pre)) { seg = seg.slice(0, seg.length - sm[0].length); tok.v = -tok.v; tok.r[0] = '-' + tok.r[0]; }
        /* between terms, (x − 3)² − 14: printed as + with the sign in the box, the question's own (x + p)² + q */
        else { seg = seg.slice(0, seg.length - sm[0].length) + '+ '; tok.v = -tok.v; tok.r[0] = '-' + tok.r[0]; }
      }
      segs.push(seg); toks.push(tok); last = m.index + m[0].length;
    }
    segs.push(a.slice(last));
    return { segs, toks };
  }
  function fits(toks, p) {
    const n = p.n; if (toks.length !== n.length) return false;
    const v = toks.map((t) => t.v);
    if (p.ord) return v.every((x, k) => close(x, n[k]));
    const used = n.map(() => false);
    return v.every((x) => { const j = n.findIndex((w, k) => !used[k] && close(x, w)); if (j < 0) return false; used[j] = true; return true; });
  }
  /* TeX round the boxes, as plain text */
  function plain(s) {
    let t = String(s).replace(/\\\{/g, '\u0005').replace(/\\\}/g, '\u0006').replace(/\\(?:text|mathrm|textrm|textit|operatorname)\{([^{}]*)\}/g, '\u0001$1\u0002');
    t = t.replace(/\\left|\\right|\\displaystyle/g, '').replace(/\^\{?\\circ\}?/g, '°').replace(/\^(?:2|\{2\})/g, '²').replace(/\^(?:3|\{3\})/g, '³')
      .replace(/\\(?:leqslant|leq|le)(?![a-z])/g, '≤').replace(/\\(?:geqslant|geq|ge)(?![a-z])/g, '≥').replace(/\\lt(?![a-z])/g, '<').replace(/\\gt(?![a-z])/g, '>')
      .replace(/\\times/g, '×').replace(/\\div/g, '÷').replace(/\\pi/g, 'π').replace(/\\sqrt/g, '√').replace(/\\pm/g, '±').replace(/\\%/g, '%').replace(/\\cdot/g, '·')
      .replace(/\\(?:quad|qquad)|\\[,;:! ]|~/g, ' ').replace(/\\[a-zA-Z]+/g, '').replace(/[{}]/g, '').replace(/\u0005/g, '{').replace(/\u0006/g, '}').replace(/\s+/g, ' ');
    return t.split(/(\u0001[^\u0002]*\u0002)/).map((x) => (x[0] === '\u0001' ? esc(x.slice(1, -1)) : esc(x.replace(/-/g, '−')).replace(/(^|[^A-Za-z&])([A-Za-z])(?![A-Za-z;])/g, '$1<i>$2</i>'))).join('');
  }
  /* an answer that is one inequality for a letter, such as x > 4 or x ≤ -3: { v: 'x', r: '>' }, else null */
  const RELS = [['<', '<'], ['>', '>'], ['≤', '\\\\le(?:q|qslant)?(?![a-z])'], ['≥', '\\\\ge(?:q|qslant)?(?![a-z])']];
  const relOf = EL.relOf = (p) => {
    const a = String((p && p.a) || ''); if (!p || !p.n || p.n.length !== 1 || !/inequalit|solve/i.test(p.q || '')) return null;
    for (const [r, x] of RELS) { const m = new RegExp(`^\\s*([a-z])\\s*${x}([^<>]*)$`).exec(a); if (m && !/\\[lg]e/.test(m[2])) return { v: m[1], r }; }
    return null;
  };
  /* what the row looks like: { k: 'boxes', segs, boxes } or { k: 'line', pre } */
  function shapeOf(p, boxed) {
    if (!boxed) return { k: 'plain' };
    const a = String(p.a || '').replace(/\\left|\\right|\\displaystyle/g, '').replace(/(\d)(?:\\,|\{,\}|\\ )(?=\d{3}(?!\d))/g, '$1').replace(/\\[,;:! ]|~/g, ' ');
    if (p.e) { const m = /^\s*([a-zA-Z](?:\s*\(\s*[a-z]\s*\))?)\s*=/.exec(a); return { k: 'line', pre: m ? plain(m[1]) + ' =' : '', expr: true }; }
    if (!p.n || !p.n.length) return { k: 'line', pre: '' };
    if (p.n.length === 1) {
      const sf = /^\s*(-?)\s*(\d+(?:\.\d+)?)\s*\\times\s*10\^\{?\s*-?\d+\s*\}?(.*)$/.exec(a);
      if (sf) return { k: 'boxes', segs: ['', sf[3]], boxes: [{ k: 'std', r: [sf[1] + sf[2], (/10\^\{?\s*(-?\d+)/.exec(a) || [])[1]] }] };
    }
    if (p.n.length === 2 && /\\begin\{pmatrix\}/.test(a)) return { k: 'boxes', segs: ['', ''], boxes: [{ k: 'vec', r: (a.match(/-?\d+(?:\.\d+)?/g) || []).slice(0, 2) }] };
    const c = cut(a);
    /* x > 4: the student chooses the sign as well, as on paper (printing it would give half the answer away) */
    const rel = relOf(p); if (rel && c.toks.length === 1 && fits(c.toks, p)) return { k: 'boxes', segs: [rel.v, '', ''], boxes: [{ k: 'rel', r: [rel.r] }, c.toks[0]] };
    if (c.toks.length && fits(c.toks, p)) return { k: 'boxes', segs: c.segs, boxes: c.toks };
    return { k: 'line', pre: '' };
  }

  /* ---------- a typed line, drawn as maths (the preview) ---------- */
  const FNS = ['arcsin', 'arccos', 'arctan', 'sqrt', 'cbrt', 'sin', 'cos', 'tan', 'sec', 'cot', 'log', 'exp', 'abs', 'ln'];
  function texOf(src) {
    const s = EL.norm(src).trim().replace(/(\d)\s+(?=\d{3}(?!\d))/g, '$1');
    if (!s) return '';
    const tk = []; let i = 0, n0 = 0, gap = false;
    while (i < s.length) {
      if (tk.length > n0) { tk[n0].sp = gap; n0 = tk.length; gap = false; }
      const c = s[i];
      if (/\s/.test(c)) { gap = true; i++; continue; }
      if (/[0-9.]/.test(c)) { const m = /^\d*\.?\d+|^\d+\./.exec(s.slice(i)); if (!m) return null; tk.push({ t: 'n', v: m[0] }); i += m[0].length; continue; }
      if (/[a-z]/i.test(c)) {
        let j = i; while (j < s.length && /[a-z]/i.test(s[j])) j++; let w = s.slice(i, j);
        while (w.length) {
          const f = FNS.find((k) => w.toLowerCase().startsWith(k));
          if (f) { tk.push({ t: 'f', v: f }); w = w.slice(f.length); continue; }
          if (w.toLowerCase().startsWith('pi')) { tk.push({ t: 'n', v: '\\pi' }); w = w.slice(2); continue; }
          tk.push({ t: 'v', v: w[0] }); w = w.slice(1);
        }
        i = j; continue;
      }
      if ('+-*/^()'.includes(c)) { tk.push({ t: c }); i++; continue; }
      return null;
    }
    let p = 0; const peek = () => tk[p], eat = (t) => (tk[p] && tk[p].t === t ? tk[p++] : null);
    const bare = (x) => (x.br ? x.in : x.tex);
    function expr() { let a = term().tex; for (;;) { if (eat('+')) a += '+' + term().tex; else if (eat('-')) a += '-' + term().tex; else return { tex: a }; } }
    function term() {
      let a = unary();
      for (;;) {
        if (eat('*')) { const b = unary(); a = { tex: a.tex + '\\times ' + b.tex }; continue; }
        if (eat('/')) { const b = unary(); a = { tex: `\\frac{${bare(a)}}{${bare(b)}}` }; continue; }
        const k = peek(); if (k && (k.t === 'n' || k.t === 'v' || k.t === 'f' || k.t === '(')) { const b = unary(); a = { tex: a.tex + (k.t === 'n' && /\d$/.test(a.tex) ? '\\times ' : '') + b.tex }; continue; }
        return a;
      }
    }
    function unary() { if (eat('-')) { const a = unary(); return { tex: '-' + a.tex }; } if (eat('+')) return unary(); return power(); }
    function power() { const b = atom(); if (eat('^')) { const e = unary(); return { tex: `{${b.tex}}^{${bare(e)}}` }; } return b; }
    function atom() {
      const k = peek(); if (!k) throw 0;
      if (k.t === 'n' || k.t === 'v') { p++; return { tex: k.v }; }
      if (k.t === 'f') {
        p++; let pw = ''; if (eat('^')) pw = `^{${eat('-') ? '-' : ''}${bare(atom())}}`;
        const br = peek() && peek().t === '(', num = peek() && peek().t === 'n', a = br ? atom() : power();
        /* cos 4x is cos(4x), as it is marked */
        if (num && !/^(sqrt|cbrt|abs)$/.test(k.v)) while (peek() && !peek().sp && (peek().t === 'v' && peek().v !== 'e' || peek().v === '\\pi')) a.tex += power().tex;
        if (k.v === 'sqrt') return { tex: `\\sqrt{${bare(a)}}` };
        if (k.v === 'cbrt') return { tex: `\\sqrt[3]{${bare(a)}}` };
        if (k.v === 'abs') return { tex: `\\left|${bare(a)}\\right|` };
        return { tex: `\\${['arcsin', 'arccos', 'arctan', 'sec', 'cot'].includes(k.v) ? 'operatorname{' + k.v + '}' : k.v}${pw} ${a.br ? a.tex : '{' + a.tex + '}'}` };
      }
      if (eat('(')) { const a = expr(); eat(')'); return { tex: `\\left(${a.tex}\\right)`, br: true, in: a.tex }; }
      throw 0;
    }
    try { const r = expr(); return p === tk.length ? r.tex : null; } catch (e) { return null; }
  }
  /* "y = 2x + 3", "2, -3", "x = 2 or x = -3": each piece drawn, the words and signs between kept */
  EL.typedTex = function (src) {
    const out = []; let bad = false;
    String(src).split(/(,|;|\bor\b|\band\b)/i).forEach((piece, k) => {
      if (k % 2) { out.push(/,|;/.test(piece) ? ',\\ ' : `\\text{ ${piece.toLowerCase()} }`); return; }
      const sides = piece.split('='), tex = sides.map((x) => (x.trim() ? texOf(x) : ''));
      if (tex.some((x) => x == null)) bad = true; else out.push(tex.join(' = '));
    });
    return bad ? null : out.join('');
  };

  /* ---------- the row ---------- */
  const NUM_KEYS = [['−', '-'], ['√', '√'], ['π', 'π']];
  const EXPR_KEYS = [['a²', '^2'], ['aⁿ', '^'], ['√', '√('], ['π', 'π'], ['(', '('], [')', ')'], ['/', '/']];
  const box = (cls, label, id) => `<input class="q-in qa-b${cls ? ' ' + cls : ''}"${id ? ` id="${id}"` : ''} inputmode="decimal" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(label)}">`;
  /* the row of keys shows while its box is in use. Pressing a button elsewhere takes the focus before the click lands, and
     hiding the row at that moment moved the button away from under the mouse, so the row stays until the press is over */
  if (document.addEventListener) {
    let held = null;
    const open = () => { const a = document.activeElement; held = a && a.closest && a.closest('.qa-f, .q-form'); if (held) held.classList.add('qa-open'); };
    const shut = () => { const h = held; held = null; if (h) setTimeout(() => h.classList.remove('qa-open'), 80); };
    document.addEventListener('pointerdown', open, true);
    ['pointerup', 'pointercancel'].forEach((ev) => document.addEventListener(ev, shut, true));
  }
  const keys = (list, focusOnly) => `<span class="qa-keys${focusOnly ? ' qa-fo' : ''}" role="group" aria-label="Maths keys">${list.map(([l, v]) => `<button type="button" tabindex="-1" data-ins="${esc(v)}" aria-label="Type ${esc(l)}">${esc(l)}</button>`).join('')}</span>`;
  /* o: { id, boxed } → { kind, html, mount(form, raw, typed) → control } */
  EL.ansRow = function (p, o = {}) {
    const sh = shapeOf(p, o.boxed), id = o.id || '';
    if (sh.k === 'plain') {
      return { kind: 'plain', html: `<input class="q-in" id="${id}" spellcheck="false" autocomplete="off" placeholder="Your answer">`, mount: (f, raw, typed) => control(f, sh, raw, typed) };
    }
    if (sh.k === 'line') {
      return { kind: 'line', html: `<span class="qa qa-line">${sh.pre ? `<span class="qa-t">${sh.pre}</span>` : ''}<input class="q-in qa-tx" id="${id}" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="Your answer">${keys(sh.expr ? EXPR_KEYS : EXPR_KEYS.filter(([l]) => !/a/.test(l)), false)}<span class="qa-pv" aria-hidden="true"></span></span>`, mount: (f, raw, typed) => control(f, sh, raw, typed) };
    }
    const n = sh.boxes.reduce((s, b) => s + width(b), 0);
    let k = 0; const lab = (what) => (n === 1 ? 'Answer' : `Answer, box ${++k} of ${n}`) + (what ? ` (${what})` : ''), first = () => (k === 0 ? id : '');
    const parts = sh.boxes.map((b) => {
      const f0 = first();
      if (b.k === 'rel') return `<select class="q-in qa-rel"${f0 ? ` id="${f0}"` : ''} aria-label="${esc(lab('sign'))}"><option value="">?</option>${RELS.map(([r]) => `<option value="${esc(r)}">${esc(r)}</option>`).join('')}</select>`;
      if (b.k === 'num') return box('', lab(''), f0);
      if (b.k === 'frac') return `<span class="qa-fr">${box('', lab('top of the fraction'), f0)}<i aria-hidden="true"></i>${box('', lab('bottom of the fraction'), '')}</span>`;
      if (b.k === 'mixed') return `${box('qa-w', lab('whole number'), f0)}<span class="qa-fr">${box('', lab('top of the fraction'), '')}<i aria-hidden="true"></i>${box('', lab('bottom of the fraction'), '')}</span>`;
      if (b.k === 'std') return `${box('', lab('number'), f0)}<span class="qa-t">× 10</span><sup class="qa-sup">${box('qa-e', lab('power of 10'), '')}</sup>`;
      return `<span class="qa-vec">${box('', lab('top'), f0)}${box('', lab('bottom'), '')}</span>`;
    });
    /* each box keeps the words in front of it (x =, or x =) on its line */
    const html = `<span class="qa">${sh.segs.map((s, j) => { const t = plain(s).trim(), w = t ? `<span class="qa-t">${t}</span>` : ''; return j < parts.length ? `<span class="qa-g">${w}${parts[j]}</span>` : w; }).join('')}${keys(NUM_KEYS, true)}</span>`;
    return { kind: 'boxes', html, mount: (f, raw, typed) => control(f, sh, raw, typed) };
  };
  const width = (b) => (b.k === 'mixed' ? 3 : b.k === 'num' || b.k === 'rel' ? 1 : 2);
  const clean = (r) => String(r || '').trim().replace(/[−–]/g, '-').replace(/(\d)[,\s](?=\d{3}(?!\d))/g, '$1');
  function line(sh, raw) {
    const out = []; let i = 0, missing = false;
    sh.boxes.forEach((b) => {
      const r = raw.slice(i, (i += width(b))).map(clean); let v;
      if (b.k === 'rel') { if (r[0]) out.push(r[0]); else missing = true; return; }
      if (b.k === 'num') v = r[0];
      else if (b.k === 'frac') v = r[0] && r[1] ? `(${r[0]})/(${r[1]})` : r[0];
      else if (b.k === 'mixed') { const fr = r[1] && r[2] ? `(${r[1]})/(${r[2]})` : r[1]; v = !r[0] ? fr : !fr ? r[0] : /^-/.test(r[0]) ? `-(${r[0].slice(1)}+${fr})` : `${r[0]}+${fr}`; }
      else if (b.k === 'std') v = r[0] && r[1] ? `${r[0]} x 10^${r[1]}` : r[0];
      else { if (!r[0] || !r[1]) missing = true; out.push(r[0], r[1]); return; }
      if (!v) missing = true;
      out.push(v);
    });
    return { text: missing ? '' : sh.boxes[0] && sh.boxes[0].k === 'rel' ? `${sh.segs[0]} ${out.join(' ')}` : out.join(', '), any: raw.some((r) => String(r || '').trim()), missing };
  }
  EL._ans = { shapeOf, line };
  /* the control the question card uses */
  function control(f, sh, raw, typed) {
    const ins = [...f.querySelectorAll('.q-in')], pv = f.querySelector('.qa-pv');
    let at = ins[0], locked = false;
    if (Array.isArray(raw)) raw.forEach((v, j) => { if (ins[j]) ins[j].value = v || ''; });
    else if (typed && sh.k !== 'boxes') ins[0].value = typed;
    else if (typed && ins.length === 1) ins[0].value = typed;
    const draw = () => {
      if (!pv) return;
      const v = ins[0].value.trim(), t = v && /[\^/*()a-zA-Zπ√]/.test(v) ? EL.typedTex(v) : null;
      pv.innerHTML = t ? '<span>Reads as</span> ' + EL.tex(t) : '';
    };
    f.addEventListener('focusin', (e) => { if (e.target.classList.contains('q-in')) at = e.target; });
    f.addEventListener('input', draw);
    f.querySelectorAll('.qa-keys button').forEach((b) => {
      b.addEventListener('pointerdown', (e) => e.preventDefault());
      b.addEventListener('click', () => {
        if (locked || !at || !at.setRangeText) return; const s = b.dataset.ins, a = at.selectionStart ?? at.value.length, z = at.selectionEnd ?? a;
        at.setRangeText(s, a, z, 'end'); at.focus({ preventScroll: true }); at.dispatchEvent(new Event('input', { bubbles: true }));
      });
    });
    draw();
    return {
      kind: sh.k,
      value: () => (sh.k === 'boxes' ? line(sh, ins.map((x) => x.value)).text : ins[0].value.trim()),
      raw: () => ins.map((x) => x.value),
      partial: () => sh.k === 'boxes' && line(sh, ins.map((x) => x.value)).any && line(sh, ins.map((x) => x.value)).missing,
      lock: () => { locked = true; ins.forEach((x) => (x.disabled = true)); f.classList.add('qa-done'); },
      locked: () => locked,
      focus: () => at && at.focus({ preventScroll: true }),
      onInput: (fn) => f.addEventListener('input', fn),
    };
  }
})();
