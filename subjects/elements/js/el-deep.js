/* Elements — Think first, Formulas taken apart, and Solved in full.
   Every lesson has an entry in js/deep/<course>-<unit>.js (e.g. js/deep/ma-p1.js), loaded only when the lesson opens:
     tw  Think first, before the lecture: { q: question, h: hint, a: answer (TeX), y: why }
     tl  Think first, before the notes:   { q, h, a, y }
     f   formulas, taken apart: [{ n: name, f: the formula in TeX with its parts marked \pa{…} \pb{…} \pc{…} \pd{…},
         p: [[part (TeX), what it means], …] in the same order as the marks, d: where it comes from (text, or
         [[step TeX, why], …]), u: when to use it }]
     s   solved in full: { q: question, st: [[step TeX, why the step], …], a: answer (TeX) }, or a list of them
   q, h, y, p meanings, d, u and the reasons are text with $…$ maths; f, a and the steps are plain TeX.
   Think first comes before the lesson because trying first, even wrongly, and then checking makes the lesson
   stick (the pretesting effect). What a student writes stays in this browser (el-think). */
(function () {
  const EL = window.EL;
  const D = (EL.deep = { data: {} }), files = {};
  D.add = (o) => Object.assign(D.data, o);
  D.load = (id) => {
    const t = EL.byId[id]; if (!t) return Promise.resolve(null);
    const f = t.b + '-' + t.ch;
    if (!files[f]) files[f] = EL.script(`js/deep/${f}.js?v=${EL.V}`).catch(() => { delete files[f]; });
    return files[f].then(() => D.data[id] || null);
  };

  /* maths with coloured parts: \pa{…} to \pd{…} become spans of class fxa to fxd, which the page colours */
  const PART = ['\\pa', '\\pb', '\\pc', '\\pd'];
  const MAC = { '\\pa': '\\htmlClass{fxa}{#1}', '\\pb': '\\htmlClass{fxb}{#1}', '\\pc': '\\htmlClass{fxc}{#1}', '\\pd': '\\htmlClass{fxd}{#1}' };
  const tx = (s, d) => { try { return katex.renderToString(s, { displayMode: !!d, throwOnError: false, strict: false, trust: (c) => c.command === '\\htmlClass', macros: Object.assign({}, MAC) }); } catch (e) { return EL.esc(s); } };
  /* text with $…$ maths; punctuation straight after the maths stays on its line. pf, when given, colours a formula's
     symbols inside the maths */
  const mt = (s, pf) => String(s || '').replace(/(\$[^$]+\$)([.,;:?!)]+)/g, '\u0002$1$2\u0003').replace(/\$([^$]+)\$/g, (m, t) => tx(pf ? pf(t) : t)).replace(/\u0002/g, '<span style="white-space:nowrap">').replace(/\u0003/g, '</span>');
  /* a step of working: displayed size, but inline so that a long line can wrap on a phone */
  const step = (s) => tx('\\displaystyle ' + s, false);
  /* a symbol keeps its colour all over its card: in the formula, the list of parts, the derivation and the note on when
     to use it. Colour that ties a symbol to its meaning is the signalling that research finds helps, above all for
     beginners; each colour means one symbol on a card, never decoration. Only plain symbols are painted (x, u_1, v',
     λ, a bold vector); commands and \text{…} are set aside first, so the n in \sin or a letter in a word is never
     touched, while ax still reads as a times x. Each painted symbol is braced, so \frac1x and x^n stay valid. */
  const SIMPLE = /^(?:[A-Za-z](?:_\{?[A-Za-z0-9]+\}?|'{1,2})?|\\(?:alpha|beta|gamma|delta|theta|lambda|mu|sigma|omega|phi|varphi|rho|tau|epsilon|varepsilon|Delta|Sigma|Omega|Phi)(?:_\{?[A-Za-z0-9]+\}?)?|\\mathbf\s*\{?[a-zA-Z]\}?)$/;
  const reEsc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  D.painter = (parts) => {
    const list = (parts || []).slice(0, 4).map(([p], i) => ({ p: String(p).trim(), m: PART[i] })).filter((x) => SIMPLE.test(x.p)).sort((a, b) => b.p.length - a.p.length);
    if (!list.length) return null;
    const keep = [], hold = (v) => { keep.push(v); return '\u0000' + (keep.length - 1) + '\u0000'; };
    /* a command-like part (λ, a bold vector) is matched before the commands are set aside */
    const cmd = list.filter((x) => x.p[0] === '\\').map(({ p, m }) => ({ m, re: new RegExp(reEsc(p) + '(?![A-Za-z])' + (/_/.test(p) ? '' : '(?!_)'), 'g') }));
    const sym = list.filter((x) => x.p[0] !== '\\').map(({ p, m }) => ({ m, re: new RegExp(reEsc(p) + (/_|'/.test(p) ? '(?![A-Za-z0-9])' : "(?![_'])"), 'g') }));
    return (tex) => {
      if (/\\p[a-d]\{/.test(tex)) return tex;
      keep.length = 0;
      let t = String(tex).replace(/\\(?:text|mathrm|operatorname|textbf|textit|mathbb|begin|end)\s*\{[^{}]*\}/g, hold);
      cmd.forEach(({ m, re }) => { t = t.replace(re, (v) => hold('{' + m + '{' + v + '}}')); });
      t = t.replace(/\\[A-Za-z]+/g, hold);
      sym.forEach(({ m, re }) => { t = t.replace(re, (v) => hold('{' + m + '{' + v + '}}')); });
      for (let k = 0; k < 3 && /\u0000/.test(t); k++) t = t.replace(/\u0000(\d+)\u0000/g, (v, i) => keep[+i]);
      return t;
    };
  };

  const chev = '<span aria-hidden="true">›</span>';

  /* ---------- what the student wrote ---------- */
  const KEY = 'el-think';
  D.said = (id, k) => { const m = EL.get(KEY, {}); return m[id] && m[id][k] != null ? m[id][k] : null; };
  D.say = (id, k, v) => { const m = EL.get(KEY, {}); (m[id] = m[id] || {})[k] = String(v || '').trim().slice(0, 600); EL.put(KEY, m); };

  /* ---------- Think first: a question, a box for the student's answer, a hint, then on to the lesson ----------
     k is 'w' (before the lecture) or 'l' (before the notes). Once answered, the card shows what they wrote and
     an answer to check it against; opts.onGo runs when they move on. */
  D.think = (box, id, k, q, opts = {}) => {
    const hk = 'tf-' + k;
    const done = () => {
      const you = D.said(id, k);
      box.innerHTML = `<section class="tf done" aria-labelledby="${hk}">
        <p class="tf-k" id="${hk}">Think first</p>
        <div class="tf-q">${mt(q.q)}</div>
        <p class="tf-you"><b>You wrote</b> ${you ? EL.esc(you) : '<i>nothing, and that is fine</i>'}</p>
        <details class="tf-a"><summary>${opts.check || 'Check your answer'}</summary><div class="tf-ans">${tx(q.a)}</div><p class="tf-y">${mt(q.y)}</p></details>
      </section>`;
    };
    if (D.said(id, k) != null) { done(); return { open: () => { const d = box.querySelector('.tf-a'); if (d) d.open = true; } }; }
    box.innerHTML = `<section class="tf" aria-labelledby="${hk}">
      <p class="tf-k" id="${hk}">Think first</p>
      <div class="tf-q">${mt(q.q)}</div>
      <textarea class="tf-in" rows="2" placeholder="Your answer. A guess is fine." aria-labelledby="${hk}"></textarea>
      <div class="tf-row"><button type="button" class="pill tf-go">${opts.go || 'Continue'}</button>${q.h ? `<button type="button" class="ax-link dark tf-hb" aria-expanded="false">Hint ${chev}</button>` : ''}</div>
      ${q.h ? `<p class="tf-h" hidden>${mt(q.h)}</p>` : ''}
      <p class="tf-note">Trying first, even if you get it wrong, helps the lesson stick.</p>
    </section>`;
    const inp = box.querySelector('.tf-in'), hb = box.querySelector('.tf-hb');
    if (hb) hb.onclick = () => { const h = box.querySelector('.tf-h'); h.hidden = !h.hidden; hb.setAttribute('aria-expanded', !h.hidden); };
    const go = () => { D.say(id, k, inp.value); done(); opts.onGo && opts.onGo(); };
    box.querySelector('.tf-go').onclick = go;
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); go(); } });
    return { open: () => { const d = box.querySelector('.tf-a'); if (d) d.open = true; } };
  };

  /* ---------- Formulas, taken apart ---------- */
  const derive = (d, pf) => (Array.isArray(d)
    ? `<ol class="fx-d">${d.map(([s, w]) => `<li><div class="fx-dm">${step(pf ? pf(s) : s)}</div>${w ? `<p>${mt(w, pf)}</p>` : ''}</li>`).join('')}</ol>`
    : `<p>${mt(d, pf)}</p>`);
  D.formulas = (fs) => fs.map((f) => { const pf = D.painter(f.p); return `<article class="card fx">
      <h3 class="fx-n">${mt(f.n)}</h3>
      <div class="fx-f">${tx(f.f, true)}</div>
      ${f.p && f.p.length ? `<ul class="fx-p">${f.p.map(([p, m], i) => `<li><span class="fx-pt">${tx(PART[i] + '{' + p + '}')}</span><span class="fx-pm">${mt(m, pf)}</span></li>`).join('')}</ul>` : ''}
      ${f.d ? `<div class="fx-b"><h4>Where it comes from</h4>${derive(f.d, pf)}</div>` : ''}
      ${f.u ? `<div class="fx-b"><h4>When to use it</h4><p>${mt(f.u, pf)}</p></div>` : ''}
    </article>`; }).join('');
  D.tx = tx;

  /* ---------- Solved in full: every step with the reason for it ---------- */
  D.solved = (s) => [].concat(s).map((x, n, all) => `<article class="card sv">
      ${all.length > 1 ? `<p class="ex-k">Question ${n + 1}</p>` : ''}
      <div class="sv-q">${mt(x.q)}</div>
      <button type="button" class="pill quiet sv-go">Show the full solution</button>
      <ol class="sv-s" hidden>${x.st.map(([m, w]) => `<li><div class="sv-m">${step(m)}</div>${w ? `<p class="sv-w">${mt(w)}</p>` : ''}</li>`).join('')}<li class="sv-a"><b>Answer</b> ${tx(x.a)}</li></ol>
    </article>`).join('');
  D.wire = (root) => root.querySelectorAll('.sv').forEach((c) => {
    const b = c.querySelector('.sv-go'); if (!b) return;
    b.onclick = () => { c.querySelector('.sv-s').hidden = false; b.hidden = true; };
  });
})();
