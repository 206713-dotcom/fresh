/* Fresh Mathematics: shell, router and views. The same engine as Quilio (Fresh Chemistry), re-made for maths:
   no AI tutor, no homework, three stages (IGCSE, AS Level, A Level), Core and Extended inside IGCSE, and a practice section. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FRESH_HOME = '../../';
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const view = $('#view'), bar = $('#bar'), startEl = $('#start');
  let IDX = null, ALL = [], BY = {}, STAGE = {}, TOPIC = {}, SEARCH = [], files = {}, CUR = null, cleanups = [];
  const done = new Set(store.get('mq.done', []));
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const hue = S => `--hue:var(--${S.id})`;
  const LOGO = '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><circle cx="16" cy="16" r="12.6" stroke="#0a2440" stroke-width="1.6"/><path d="M4.6 20.5c6.2-9.4 15.2-12.6 23.4-9.2" stroke="#f09a2e" stroke-width="2.1" stroke-linecap="round"/><path d="M6.4 24.4c6.8-7.3 13.9-9.4 20.6-8.3" stroke="#1673dc" stroke-width="2.1" stroke-linecap="round"/></svg>';
  const TICK = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.4 5 8.8l4.5-5.4"/></svg>';
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    number: '<path d="M9 4 7 20M17 4l-2 16M4.5 9h16M3.5 15h16"/>',
    algebra: '<path d="M4 6.5 11 17.5M11 6.5 4 17.5"/><path d="M14 12h6.5M14 8.5h6.5" />',
    coord: '<path d="M4 4v16h16"/><path d="M6.5 17.5 18.5 6.5"/><circle cx="10" cy="14.3" r="1.3" fill="currentColor"/><circle cx="15.5" cy="9.2" r="1.3" fill="currentColor"/>',
    geom: '<path d="M4 19.5h16L9 5z"/><path d="M7.4 19.5a4 4 0 0 0-1-3.2"/>',
    mens: '<path d="M3.5 15.5 15.5 3.5l5 5-12 12z"/><path d="M7 12l1.6 1.6M9.8 9.2l1.6 1.6M12.6 6.4l1.6 1.6"/>',
    trig: '<path d="M4 19.5h16V6z"/><path d="M16.5 19.5v-3.5H20"/><path d="M8.6 19.5a4.6 4.6 0 0 0-1.1-2.9"/>',
    vec: '<path d="M4.5 19.5 19 5"/><path d="M12.5 5H19v6.5"/><path d="M4.5 19.5h9" stroke-dasharray="2 3"/>',
    prob: '<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="8.6" cy="8.6" r="1.2" fill="currentColor"/><circle cx="15.4" cy="15.4" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
    stat: '<path d="M3.5 19.5h17"/><path d="M6 19.5V11M10 19.5v-5M14 19.5V5M18 19.5v-7.5"/>',
    calc: '<path d="M3.5 20V4M3.5 20h17"/><path d="M5.5 17c4.5 0 6-11 13.5-11"/><path d="M9 16.5 17.5 6" stroke-dasharray="2 3"/>',
    fn: '<path d="M3.5 12h17M12 3.5v17"/><path d="M5 18c3-.5 5.5-3.5 7-6s4-5.500 7-6"/>',
    series: '<circle cx="5" cy="17" r="1.6"/><circle cx="10" cy="14" r="1.6"/><circle cx="15" cy="10" r="1.6"/><circle cx="20" cy="5" r="1.6"/>',
    circle: '<circle cx="12" cy="12" r="8.2"/><path d="M12 12 18 6.5M12 12h8.2"/>',
    log: '<path d="M3.5 20V4M3.5 20h17"/><path d="M5 19c1-9 5-12 14.5-13"/>',
    mech: '<path d="M3.5 19.5h17"/><rect x="7" y="11.5" width="8" height="8" rx="1"/><path d="M15 15.5h5.500M18 13l2.500 2.500-2.500 2.500"/>',
    complex: '<path d="M3.5 12h17M12 3.5v17"/><circle cx="16.500" cy="7.500" r="1.500" fill="currentColor"/><path d="M12 12l4.500-4.500" />',
    de: '<path d="M4 18c2-8 4-8 6-4s4 4 6-2 3-5 4-5"/><path d="M4 20.500h16"/>',
  };
  const icon = d => ico(ICON[d] || ICON.number);

  /* ---------- text ---------- */
  // If the KaTeX script could not load (a blocked network), equations are still shown, in a simpler form.
  function plainTex(src) {
    let s = esc(src); const grp = '\\{((?:[^{}]|\\{[^{}]*\\})*)\\}';
    for (let k = 0; k < 4; k++) s = s.replace(new RegExp('\\\\[dt]?frac' + grp + grp, 'g'), '($1) ÷ ($2)').replace(new RegExp('\\\\(?:mathrm|text|mathbf|mathit)' + grp, 'g'), '$1').replace(new RegExp('\\\\sqrt' + grp, 'g'), '√($1)').replace(new RegExp('\\\\overset' + grp + grp, 'g'), '$2');
    const MAP = { rightarrow: '→', rightleftharpoons: '⇌', times: '×', Delta: 'Δ', delta: 'δ', sum: 'Σ', ominus: '⦵', bullet: '•', cdot: '·', propto: '∝', ll: '≪', div: '÷', log: 'log', qquad: '   ', left: '', right: '', '%': '%' };
    s = s.replace(/\\([a-zA-Z]+|%)/g, (m, c) => MAP[c] !== undefined ? MAP[c] : c).replace(/\\[ ,;]/g, ' ');
    s = s.replace(new RegExp('_' + grp, 'g'), '<sub>$1</sub>').replace(new RegExp('\\^' + grp, 'g'), '<sup>$1</sup>').replace(/_(\w)/g, '<sub>$1</sub>').replace(/\^([\w+\-−])/g, '<sup>$1</sup>').replace(/[{}]/g, '');
    return `<span class="ptex">${s}</span>`;
  }
  function tex(src, display) { if (!window.katex) return plainTex(src); try { return katex.renderToString(src, { displayMode: !!display, throwOnError: false, strict: false }); } catch (e) { return plainTex(src); } }
  // \mathrm{A + B \rightarrow C} becomes \mathrm{A} + \mathrm{B} \rightarrow \mathrm{C}, so a long equation in a sentence can wrap on a phone
  function splitRm(src) {
    const m = /^\\mathrm\{([\s\S]*)\}$/.exec(src.trim()); if (!m) return src;
    const inner = m[1], ops = [' + ', ' \\rightarrow ', ' \\rightleftharpoons ', ' = '], parts = []; let depth = 0, cur = '', i = 0;
    while (i < inner.length) {
      const ch = inner[i]; if (ch === '{') depth++; else if (ch === '}') { depth--; if (depth < 0) return src; }
      if (depth === 0) { const op = ops.find(o => inner.startsWith(o, i)); if (op) { parts.push(cur, op); cur = ''; i += op.length; continue; } }
      cur += ch; i++;
    }
    if (depth !== 0 || !parts.length) return src; parts.push(cur);
    return parts.map((p, k) => k % 2 ? p : `\\mathrm{${p}}`).join('');
  }
  function inline(s) {
    if (!s) return ''; const math = [];
    s = String(s).replace(/\$([^$]+)\$/g, (m, t) => { math.push(t); return '\u0001' + (math.length - 1) + '\u0002'; });
    s = esc(s).replace(/\^\(((?:[^()]|\([^()]*\))*)\)/g, '<sup>$1</sup>').replace(/([A-Za-zΔδ\])])_(?:\{([^{}]+)\}|([A-Za-z0-9]+))/g, (m, a, b, c) => a + '<sub>' + (b || c) + '</sub>').replace(/\^(δ[+−-]|[−-]?[A-Za-z0-9]+)/g, '<sup>$1</sup>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, '$1<em>$2</em>');
    s = paper(s);
    return s.replace(/\u0001(\d+)\u0002([.,;:!?)]+)?/g, (m, i, p) => p && math[+i].length < 28 ? '<span class="nw">' + tex(math[+i], false) + p + '</span>' : tex(math[+i], false));
  }
  /* Past-paper layouts. In a question: "§1 … §2 …" gives numbered statements, and "⟦a ¦ b⟧" gives the column heads of a
     "Which row" table. In an option: "x ¦ y" gives that row's cells. Plain text gets "(1) …" and "x / y". */
  function paper(s) {
    let head = '';
    s = s.replace(/\s*⟦(.+?)⟧/, (m, t) => { const c = t.split('¦').map(x => x.trim()); head = `<span class="qrh" style="--n:${c.length}">${c.map(x => `<span>${x}</span>`).join('')}</span>`; return ''; });
    if (/§\d/.test(s)) { const p = s.split(/\s*§(?=\d)/); s = p[0] + `<span class="qst-list">${p.slice(1).map(x => { const m = /^(\d+)\s*(.*)$/.exec(x); return `<span class="qst"><b>${m[1]}</b><span>${m[2]}</span></span>`; }).join('')}</span>`; }
    else if (s.includes('¦')) { const c = s.split(/\s*¦\s*/); s = `<span class="qr" style="--n:${c.length}">${c.map(x => `<span>${x}</span>`).join('<i> · </i>')}</span>`; }
    return s + head;
  }
  const plain = s => String(s || '').replace(/\s*⟦(.+?)⟧/g, (m, t) => ' (' + t.replace(/\s*¦\s*/g, ' / ') + ')').replace(/\s*¦\s*/g, ' / ').replace(/\s*§(\d+)\s*/g, ' ($1) ').replace(/\$([^$]+)\$/g, '$1').replace(/\*\*/g, '').replace(/\\[a-zA-Z]+/g, ' ').replace(/[{}_^]/g, '');
  const LBL = { key: 'Key idea', warn: 'Watch out', exam: 'Exam tip', note: 'Note', analogy: 'Picture it', ext: 'Extended', tip: 'Tip' };
  function table(rows) {
    const head = rows[0], body = rows.slice(1), rh = head[0] === '';
    return `<div class="tb-wrap"><table class="${rh ? 'rowhead' : ''}"><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  const secName = s => String(s).replace(/\s*\[E\]\s*$/, ''), secExt = s => /\[E\]\s*$/.test(String(s));
  const EXT = '<em class="tier tier-e" title="Extended only">Extended</em>';
  function blocks(B) {
    let h = '', sec = 0;
    for (const b of B) {
      switch (b[0]) {
        case 'h2': sec++; h += `<h2 id="sec-${sec}" data-secno="${sec}"><i>${sec}</i><span>${inline(secName(b[1]))}${secExt(b[1]) ? ' ' + EXT : ''}</span></h2>`; break;
        case 'h3': h += `<h3>${inline(b[1])}</h3>`; break;
        case 'p': h += `<p>${inline(b[1])}</p>`; break;
        case 'ul': h += `<ul>${b[1].map(x => `<li>${inline(x)}</li>`).join('')}</ul>`; break;
        case 'ol': h += `<ol class="nl">${b[1].map(x => `<li>${inline(x)}</li>`).join('')}</ol>`; break;
        case 'tb': h += table(b[1]); break;
        case 'eq': h += `<div class="eq">${tex(b[1], true)}</div>`; break;
        case 'def': h += `<div class="call def"><span class="lbl">Definition</span><b class="term">${inline(b[1])}</b>${inline(b[2])}</div>`; break;
        case 'mol': h += `<figure class="mol"><pre>${esc(b[2])}</pre><figcaption>${inline(b[1])}</figcaption></figure>`; break;
        case 'ex': h += `<div class="wex"><div class="wex-q"><span class="lbl">Worked example</span><p>${inline(b[1])}</p><button type="button" class="chip wex-mode" data-act="wex-step">Try it first: reveal one step at a time</button></div><ol class="wex-steps">${b[2].map(s => `<li><span>${inline(s[0])}</span>${s[1] ? `<span class="wex-m">${inline(s[1])}</span>` : ''}${s[2] ? `<details class="wex-why"><summary>Why? Show the small steps</summary><ol>${s[2].map(x => `<li>${inline(x)}</li>`).join('')}</ol></details>` : ''}</li>`).join('')}</ol>${b[3] ? `<div class="wex-a"><b>Answer</b><span>${inline(b[3])}</span></div>` : ''}</div>`; break;
        case 'plot': h += window.Plot ? Plot.svg(b[1]) : ''; break;
        case 'try': h += `<div class="call try"><span class="lbl">Your turn</span>${inline(b[1])}<details><summary>Show the answer</summary><div>${inline(b[2])}</div></details></div>`; break;
        default: h += `<div class="call ${b[0]}"><span class="lbl">${LBL[b[0]] || 'Note'}</span>${inline(b[1])}</div>`;
      }
    }
    return h;
  }

  /* ---------- data ---------- */
  // The lecture text of a stage lives in a few text files. They are fetched and read the first time the stage is needed.
  const texts = {}, parts = {};
  const fileText = f => texts[f] || (texts[f] = fetch(f).then(r => { if (!r.ok) { console.warn('Fresh Maths: missing', f, r.status); return ''; } return r.text(); }).catch(e => { console.warn('Fresh Maths: failed', f, e); delete texts[f]; return ''; }));
  function apply(S, G) {
    S.all.forEach(L => { const g = G[L.id]; if (!g || L.applied) return; L.applied = true; const hs = g.b.filter(b => b[0] === 'h2').map(b => b[1]); L.secs = hs.map(secName); L.secE = hs.map(secExt); L.defs = g.b.filter(b => b[0] === 'def').map(b => [b[1], b[2]]); L.forms = g.f;
      L.secs.forEach(x => SEARCH.push({ L, t: x, k: 1, hay: plain(x).toLowerCase() })); L.defs.forEach(d => SEARCH.push({ L, t: d[0], k: 2, hay: plain(d[0]).toLowerCase() })); });
  }
  function stageData(S) {
    return files[S.id] || (files[S.id] = Promise.all(S.files.map(fileText)).then(texts => {
      const G = {}; texts.forEach(t => Guide.parseGuides(t, G)); apply(S, G);
      return G;
    }).catch(e => { delete files[S.id]; throw e; }));
  }
  // only the files that hold these lectures (a lecture page or a homework link needs 2 files, not the whole stage)
  function lectData(Ls) {
    Ls = Ls.filter(Boolean); const out = {};
    return Promise.all([...new Set(Ls.map(L => L.stage))].map(S => {
      const mine = Ls.filter(L => L.stage === S), idx = [...new Set(mine.flatMap(L => L.f || []))].sort((a, b) => a - b);
      if (files[S.id] || !idx.length || mine.some(L => !L.f)) return stageData(S).then(G => { out[S.id] = G; });
      const key = S.id + ':' + idx.join(',');
      return (parts[key] || (parts[key] = Promise.all(idx.map(i => fileText(S.files[i]))).then(ts => { const G = {}; ts.forEach(t => Guide.parseGuides(t, G)); apply(S, G); return G; }))).then(G => { out[S.id] = G; });
    })).then(() => out);
  }
  const here = h => decodeURIComponent(location.hash.slice(1)) === h;
  const stageDone = S => S.all.filter(l => done.has(l.id)).length;
  const pc = (a, b) => b ? Math.round(a / b * 100) : 0;
  const tierPref = () => store.get('mq.tier', 'all');
  const tierTag = l => l.stage.id !== 'igcse' ? '' : l.tier === 'e' ? '<em class="tier tier-e" title="Extended only">E</em>' : '<em class="tier tier-c" title="Core and Extended">C</em>';
  const PR = () => window.Practice;

  /* ---------- start screen ---------- */
  let orb = null, orbTimer = 0, orbHold = 0;
  function orbLabel(id, o) {
    $('#orbName').innerHTML = `<b>${esc(o.label)}</b><span class="orb-eq">${esc(o.eq)}</span>${esc(o.say)}`;
    $$('#orbChips button').forEach(b => b.classList.toggle('is-on', b.dataset.v === id));
  }
  function orbCycle() { clearTimeout(orbTimer); if (!orb || orb.reduce) return; orbTimer = setTimeout(() => { if (startEl.hidden) return; if (Date.now() > orbHold && !orb.drag) orb.next(); orbCycle(); }, 8500); }
  function startShow() {
    startEl.hidden = false; bar.hidden = true; view.hidden = true; view.innerHTML = ''; startEl.scrollTop = 0; homeMore();
    if (!orb && window.MathHero) {
      const wide = window.innerWidth >= 980;
      orb = new MathHero.View($('#orb'), { dpr: 1.25, n: window.innerWidth < 700 ? 8000 : 14000, zoom: wide ? 1.45 : 1.15, centre: wide ? [0.4, 0.1] : [0, 0.74], onChange: orbLabel }); if (!wide) orb.alpha = 0.6;
      $('#orbN').textContent = orb.N.toLocaleString('en-GB');
      $('#orbChips').innerHTML = MathHero.ORDER.map(k => `<button type="button" data-v="${k}">${esc(MathHero.SHAPES[k].label)}</button>`).join('');
      $('#orbChips').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; orbHold = Date.now() + 40000; orb.set(b.dataset.v); Snd.tick(); });
      orb.set('ripple', true); MathHero.main = orb;
      const note = $('.live-note'); note.addEventListener('toggle', () => { if (note.open) note.scrollIntoView({ block: 'end', behavior: orb.reduce ? 'auto' : 'smooth' }); });
    }
    if (orb) { orb.start(); orbCycle(); }
  }
  function startHide() { startEl.hidden = true; bar.hidden = false; view.hidden = false; if (orb) orb.stop(); clearTimeout(orbTimer); }

  /* ---------- home: everything the site does, live, under the model ---------- */
  let homeBuilt = false, labAt = 0, LAB = [];
  function labMount() {
    const host = $('#hmFig'); if (!host || !LAB.length) return; const m = LAB[labAt], L = BY[m.lectures[0]];
    host.innerHTML = '<div></div>'; Widgets.mount(m.name, host.firstChild);
    $('#hmFigLink').innerHTML = L ? `This model lives in <a href="#${L.id}">${L.stage.label} ${L.code} · ${esc(L.title)}</a>, with the notes that explain it.` : '';
    $$('#hmLabTabs button').forEach((b, i) => b.classList.toggle('is-on', i === labAt));
  }
  async function hmFormula() {
    const box = $('#hmEl'); if (!box) return; const last = BY[store.get('mq.last', '')], S = (last && last.stage) || IDX.stages[0];
    try {
      await stageData(S); const pool = S.all.filter(l => l.forms && l.forms.length); if (!pool.length) { box.innerHTML = '<p class="def-wait">Formulas appear here as the lectures load.</p>'; return; }
      const L = pool[Math.random() * pool.length | 0], f = L.forms[Math.random() * L.forms.length | 0];
      box.innerHTML = `<div class="hm-formula"><div class="hm-f-eq">${tex(f[0], true)}</div><p>${inline(f[1])}</p><p class="hm-q-from" style="${hue(S)}"><a href="#${L.id}">${S.label} ${L.code} · ${esc(L.title)}</a></p></div>`;
    } catch (e) { box.innerHTML = '<p class="def-wait">The formula did not load. Check your connection.</p>'; }
  }
  function homeMore() {
    const host = $('#homeMore'); if (!IDX) return;
    if (homeBuilt) { labMount(); homeProgress(); return; }
    homeBuilt = true;
    const nT = IDX.stages.reduce((a, s) => a + s.topics.length, 0), nS = ALL.reduce((a, l) => a + l.ns, 0), nQ = ALL.reduce((a, l) => a + l.q, 0), nP = PR() ? PR().count : 0;
    LAB = Widgets.all().slice(0, 12);
    host.innerHTML = `
      <section class="hm-strip" aria-label="The site in numbers">${[[ALL.length, 'lectures'], [nT, 'topics, in syllabus order'], [nS, 'concepts explained'], [nQ, 'questions, marked here'], [nP, 'practice skills, new numbers every time'], [Widgets.count, 'live models']].map(f => `<div><b>${f[0].toLocaleString('en-GB')}</b><span>${f[1]}</span></div>`).join('')}</section>
      ${LAB.length ? `<section class="hm-sec" id="hm-lab"><header><p class="kicker">Live models</p><h2>Do not just read about it. Change it.</h2><p>Every model below is running now. Move a control and watch what the graph or the shape does.</p></header>
        <div class="seg" id="hmLabTabs" role="group" aria-label="Choose a live model">${LAB.map((l, i) => `<button type="button" data-lab="${i}">${esc(l.title)}</button>`).join('')}</div>
        <div id="hmFig"></div><p class="hm-note" id="hmFigLink"></p><div class="hm-row"><a class="chip" href="#simulations">See all ${Widgets.count} simulations ${ARROW}</a></div></section>` : ''}
      <section class="hm-sec hm-two">
        <div class="hm-card panel"><header><p class="kicker">One question</p><h2>Can you get this one?</h2></header><div id="hmQ"></div></div>
        <div class="hm-card panel"><header><p class="kicker">One formula</p><h2>Meet a formula.</h2></header><div id="hmEl" class="hm-el"></div><div class="hm-row"><button type="button" class="chip" data-hm="el">Another formula</button><a class="chip" href="#formulas">Open the formula sheet</a></div></div>
      </section>
      <section class="hm-sec">
        <div class="hm-card panel hm-olympiad"><header><p class="kicker">Practice</p><h2>Maths is learned by doing it.</h2><p>${nP} skills, each one a question machine: every press gives new numbers, marks your answer here and shows the full working. Drill one skill until it is easy, mix a whole stage, race the clock, or redo the ones you got wrong.</p></header>
          <div class="hm-row"><a class="chip" href="#practice-mix-igcse-c">IGCSE Core mix</a><a class="chip" href="#practice-mix-igcse">IGCSE Extended mix</a><a class="chip" href="#practice-mix-as">AS Level mix</a><a class="chip" href="#practice-mix-a2">A Level mix</a><a class="chip" href="#practice-speed">Speed round</a></div><div class="hm-row"><a class="btn small" href="#practice">Open Practice ${ARROW}</a></div></div>
      </section>
      <section class="hm-sec"><header><p class="kicker">Inside every lecture</p><h2>How a lecture works.</h2></header>
        <ol class="hm-how">${[['First look', 'The whole lecture in a few sentences, before any detail.'], ['Notes', 'Every idea from zero, in small steps, numbered the way your syllabus numbers it.'], ['Worked examples', 'Each method shown line by line, with the reason for every line.'], ['Check yourself', 'Exam-style questions, marked here on your device, with the working.'], ['Practise', 'Question machines for the skills of the lecture. They never run out.']].map((x, i) => `<li><b>${i + 1}</b><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('')}</ol></section>
      <section class="hm-sec"><header><p class="kicker">Three stages, one straight path</p><h2>Start where you are.</h2></header><div id="hmResume"></div>
        <div class="hm-stages" id="hmStages"></div></section>
      <section class="hm-sec"><header><p class="kicker">More maths on Fresh</p><h2>Made by other students.</h2></header>
        <div class="toolrow"><a class="toolcard panel" href="../igcse-maths.html"><b>IGCSE Maths video course</b><span>MathQuest: narrated lessons for Cambridge IGCSE Mathematics.</span></a><a class="toolcard panel" href="../competition-maths.html"><b>Competition Maths</b><span>Vertex Maths: problems and training for maths competitions.</span></a></div></section>
      <footer class="hm-foot"><a href="#maths">All lectures</a><a href="#practice">Practice</a><a href="#arcade">Games</a><a href="#olympiad">Olympiad</a><a href="#level-test">Level Test</a><a href="#simulations">Simulations</a><a href="#record">Your record</a><a href="#formulas">Formula sheet</a><a href="#definitions">Definitions</a><a href="#about-us">About this site</a><a href="${FRESH_HOME}">Fresh home</a></footer>`;
    host.addEventListener('click', e => {
      const lab = e.target.closest('[data-lab]'); if (lab) { labAt = +lab.dataset.lab; Widgets.clear(); labMount(); Snd.tick(); return; }
      const hm = e.target.closest('[data-hm]'); if (hm) { hmFormula(); Snd.tick(); }
    });
    labMount(); hmFormula(); homeProgress();
    if (PR() && $('#hmQ')) PR().drill($('#hmQ'), { mix: 'igcse', mini: true });
  }
  function homeProgress() {
    const last = BY[store.get('mq.last', '')];
    $('#hmResume').innerHTML = last ? `<div class="resume panel" style="${hue(last.stage)}"><div><span class="kicker">Carry on where you stopped</span><b>${last.stage.label} ${last.code} · ${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Open lecture ${ARROW}</a></div>` : '';
    $('#hmStages').innerHTML = IDX.stages.map(S => { const d = stageDone(S); return `<a class="hm-stage panel" href="#${S.hash}" style="${hue(S)}"><b>${S.label}</b><span>${S.years} · ${esc(S.spec)}</span><div class="meter"><i style="--v:${pc(d, S.all.length)}%"></i></div><small>${plural(S.topics.length, 'topic')} · ${plural(S.all.length, 'lecture')} · ${d} done</small></a>`; }).join('');
  }

  /* ---------- views ---------- */
  function crumbs(parts) { return `<nav class="crumbs" aria-label="Breadcrumb">${parts.map((p, i) => i === 0 ? `<a href="${p[0]}">${p[1]}</a>` : `<span>${p[0] ? `<a href="${p[0]}">${p[1]}</a>` : esc(p[1])}</span>`).join('')}</nav>`; }

  function vAbout() {
    const nT = IDX.stages.reduce((a, s) => a + s.topics.length, 0), nS = ALL.reduce((a, l) => a + l.ns, 0), nQ = ALL.reduce((a, l) => a + l.q, 0);
    view.innerHTML = `<div class="page">${crumbs([['#maths', 'Mathematics'], ['', 'About this site']])}
      <header class="page-head"><h1>About this site</h1><p>Fresh Mathematics is a maths learning site made by a student, for students. The idea: start from zero, skip nothing, and practise until it is easy.</p></header>
      <div class="facts" style="margin-bottom:26px">${[[IDX.stages.length, 'stages, IGCSE to A Level'], [nT, 'topics in syllabus order'], [ALL.length, 'lectures'], [nS, 'concepts explained']].map(f => `<div class="fact panel"><b>${f[0].toLocaleString('en-GB')}</b><span>${f[1]}</span></div>`).join('')}</div>
      <div class="prose">
        <h2>How Mathematics is organised</h2>
        <ul>${IDX.stages.map(s => `<li><a href="#${s.hash}"><strong>${s.label}</strong></a> (${s.years}): ${s.sub}. ${plural(s.topics.length, 'topic')}, ${plural(s.all.length, 'lecture')}.</li>`).join('')}</ul>
        <p>Every stage is a list of numbered topics. Every topic is a list of numbered lectures. In IGCSE the numbers match the Cambridge syllabus, so 2.5 here is 2.5 in your syllabus. A lecture marked <strong>C</strong> is for Core and Extended students. A lecture marked <strong>E</strong>, and any section tagged Extended, is for Extended students only.</p>
        <h2>What is inside a lecture</h2>
        <ul><li><strong>First look:</strong> the whole lecture in a few sentences.</li><li><strong>Notes:</strong> every idea in small steps, with worked examples that give a reason for every line.</li><li><strong>Live figures:</strong> graphs and shapes you can change, on the lectures marked Live.</li><li><strong>Formulas to know</strong> and <strong>Watch out:</strong> what to memorise and what people get wrong.</li><li><strong>What earns the marks:</strong> what the examiner wants to see in your working.</li><li><strong>Check yourself:</strong> ${nQ.toLocaleString('en-GB')} fixed questions across the site, marked on your own device.</li><li><strong>Practise:</strong> question machines that make new numbers every time, so the practice never runs out.</li></ul>
        <h2>Honest notes</h2>
        <ul><li>IGCSE follows Cambridge IGCSE Mathematics 0580 for exams in 2025 to 2027. AS and A Level follow Cambridge International AS and A Level Mathematics 9709.</li><li>The questions are original, written in the Cambridge style. They are not past-paper questions.</li><li>Typed answers are marked by a program. It accepts fractions, decimals and equivalent algebra, but it cannot give method marks, so always check your working against the steps shown.</li><li>Your ticks and practice scores are saved in this browser only. There are no accounts.</li><li>The same engine runs Quilio, the chemistry site on Fresh.</li></ul>
      </div></div>`;
  }

  function vMaths() {
    const last = BY[store.get('mq.last', '')];
    view.innerHTML = `<div class="page">
      <header class="page-head"><p class="kicker">Fresh Mathematics</p><h1>Three stages, one straight path.</h1><p>Pick a stage, then a topic, then a lecture. Everything is numbered the way your syllabus numbers it.</p></header>
      ${last ? `<div class="resume panel" style="${hue(last.stage)}"><div><span class="kicker">Carry on where you stopped</span><b>${last.stage.label} ${last.code} · ${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Open lecture ${ARROW}</a></div>` : ''}
      <div class="board board-3">${IDX.stages.map(S => { const d = stageDone(S); return `<section class="col panel" style="${hue(S)}" aria-label="${S.label}">
        <div class="col-head"><h2><a href="#${S.hash}">${S.label}</a></h2><p>${S.years} · ${esc(S.spec)} ${S.code}</p></div>
        <div class="meter"><i style="--v:${pc(d, S.all.length)}%"></i></div>
        <div class="col-stat"><span>${plural(S.topics.length, 'topic')} · ${plural(S.all.length, 'lecture')}</span><span>${d} done</span></div>
        <ol>${S.topics.map(T => `<li><a href="#${T.hash}"><b>${T.n}</b><span>${esc(T.title)}</span><i>${T.lectures.length}</i></a></li>`).join('')}</ol></section>`; }).join('')}</div>
      <div class="toolrow"><a class="toolcard panel" href="#start"><b>Maths home</b><span>The live model, a question and a formula, on one page.</span></a><a class="toolcard panel" href="#arcade"><b>Games</b><span>Ten maths games: Make 24, Graph Match, Equation Ladder, Boss Battle and more.</span></a><a class="toolcard panel" href="#olympiad"><b>Olympiad</b><span>Training for UKMT, AMC, AIME, BMO and more, with worked problems.</span></a><a class="toolcard panel" href="#practice"><b>Practice</b><span>Question machines for every skill. New numbers each time, marked here, with full working.</span></a><a class="toolcard panel" href="#level-test"><b>Level Test</b><span>40 questions from IGCSE Core to A Level. Find where to start and what to fix.</span></a><a class="toolcard panel" href="#formulas"><b>Formula sheet</b><span>Every formula from every lecture, by topic, with a link to where it is explained.</span></a><a class="toolcard panel" href="#definitions"><b>Definitions</b><span>Every key word from every lecture. Searchable.</span></a></div>
    </div>`;
  }

  const lectRow = l => `<li><a href="#${l.id}" class="${done.has(l.id) ? 'is-done' : ''}"><span class="tick">${TICK}</span><b>${l.code}</b><span>${esc(l.title)} ${tierTag(l)}</span><i>${Widgets.has(l.id) ? '<span class="live-dot">Live</span>' : `${l.mins} min`}</i></a></li>`;
  function vStage(S) {
    const d = stageDone(S), core = S.id === 'igcse' && tierPref() === 'c', show = l => !core || l.tier !== 'e', nC = S.all.filter(l => l.tier !== 'e').length;
    view.innerHTML = `<div class="page" style="${hue(S)}">${crumbs([['#maths', 'Mathematics'], ['', S.label]])}
      <div class="stage-head"><header class="page-head" style="margin:0"><p class="kicker">${S.years}</p><h1>${S.label} Mathematics</h1><p>${esc(S.sub)}. ${esc(S.source)}</p></header>
        <div class="stage-meta"><span>${d} of ${S.all.length} lectures done</span><div class="meter"><i style="--v:${pc(d, S.all.length)}%"></i></div><span>${plural(S.topics.length, 'topic')} · ${S.all.reduce((a, l) => a + l.ns, 0)} concepts · ${S.all.reduce((a, l) => a + l.q, 0)} questions</span></div></div>
      ${S.id === 'igcse' ? `<div class="tier-bar panel"><div><b>Which course are you taking?</b><span>Core has ${nC} lectures. Extended has all ${S.all.length}: the Core lectures plus the ones marked <em class="tier tier-e">E</em>, and the sections tagged Extended inside the others.</span></div><div class="seg" role="group" aria-label="Core or Extended"><button type="button" data-tier="c" class="${core ? 'is-on' : ''}">Core</button><button type="button" data-tier="all" class="${core ? '' : 'is-on'}">Extended</button></div></div>` : ''}
      ${S.topics.map(T => { const ls = T.lectures.filter(show); return ls.length ? `<section class="topic panel"><div class="topic-no"><b>${T.n}</b>${icon(T.domain)}</div><div class="topic-main"><h2><a href="#${T.hash}">${esc(T.title)}</a><small>${plural(ls.length, 'lecture')}</small></h2><ol class="lect-list">${ls.map(lectRow).join('')}</ol></div></section>` : ''; }).join('')}
    </div>`;
  }

  function vTopic(T) {
    const S = T.stage, i = S.topics.indexOf(T), prev = S.topics[i - 1], next = S.topics[i + 1], nP = PR() ? PR().forTopic(T).length : 0;
    view.innerHTML = `<div class="page" style="${hue(S)}">${crumbs([['#maths', 'Mathematics'], ['#' + S.hash, S.label], ['', 'Topic ' + T.n]])}
      <header class="page-head"><p class="kicker">${S.label} · Topic ${T.n}</p><h1>${esc(T.title)}</h1><p>${plural(T.lectures.length, 'lecture')} and ${T.lectures.reduce((a, l) => a + l.ns, 0)} concepts. Work through them in order.${nP ? ` <a href="#practice-topic-${T.hash}">Practise this topic: ${plural(nP, 'skill')} ${ARROW}</a>` : ''}</p></header>
      <div class="cards">${T.lectures.map(l => `<a class="lcard panel" href="#${l.id}"><div class="lcard-top"><b>${l.code}</b>${tierTag(l)}${done.has(l.id) ? `<span class="tick is-done">${TICK}</span>` : Widgets.has(l.id) ? '<span class="live-dot">Live</span>' : ''}</div><h3>${esc(l.title)}</h3><p>${esc(l.blurb)}</p><ul data-secs="${l.id}">${(l.secs || []).map(x => `<li>${inline(x)}</li>`).join('')}</ul><div class="lcard-foot"><span>${l.mins} min read</span><span>${plural(l.ns, 'concept')}</span><span>${plural(l.q, 'question')}</span></div></a>`).join('')}</div>
      <nav class="lect-nav" aria-label="Topics">${prev ? `<a href="#${prev.hash}"><small>Previous topic</small><b>${prev.n} · ${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.hash}"><small>Next topic</small><b>${next.n} · ${esc(next.title)}</b></a>` : '<span></span>'}</nav>
    </div>`;
    stageData(S).then(() => { if (here(T.hash)) $$('[data-secs]', view).forEach(ul => { const l = BY[ul.dataset.secs]; if (l && l.secs && !ul.children.length) ul.innerHTML = l.secs.map(x => `<li>${inline(x)}</li>`).join(''); }); }).catch(() => { });
  }

  function quizHtml(rec) {
    let h = '';
    rec.c.forEach((q, i) => { h += `<div class="q" data-k="c" data-i="${i}"><div class="q-top"><p>${inline(q.q)}</p><i>1 mark</i></div><div class="opts">${q.o.map((o, k) => `<button type="button" data-o="${k}">${inline(o)}</button>`).join('')}</div><div class="fb" hidden></div></div>`; });
    rec.n.forEach((q, i) => { h += `<div class="q" data-k="n" data-i="${i}"><div class="q-top"><p>${inline(q.q)}</p><i>${plural(q.k, 'mark')}</i></div><div class="q-in"><input id="qn-${i}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer" placeholder="your answer"><button type="button" class="btn small" data-act="check">Check</button><button type="button" class="chip" data-act="work">Show working</button></div><div class="fb" hidden></div></div>`; });
    rec.q.forEach((q, i) => { h += `<div class="q" data-k="q" data-i="${i}"><div class="q-top"><p>${inline(q.q)}</p><i>${plural(q.k, 'mark')}</i></div><textarea id="qq-${i}" aria-label="Your answer" placeholder="Write your answer, then have it marked."></textarea><div class="q-in"><button type="button" class="btn small" data-act="mark">Mark my answer</button><button type="button" class="chip" data-act="model">Show mark scheme</button></div><div class="fb" hidden></div></div>`; });
    return h;
  }

  async function vLecture(L) {
    const S = L.stage, T = L.topic, k = S.all.indexOf(L), prev = S.all[k - 1], next = S.all[k + 1]; store.set('mq.last', L.id); CUR = null;
    const side = `<aside class="rail side" aria-label="Lectures in this topic"><div class="rail-box panel"><h4>${S.label} · Topic ${T.n}</h4>${T.lectures.map(l => `<a href="#${l.id}" class="${l === L ? 'is-on' : ''}${done.has(l.id) ? ' is-done' : ''}"><b>${l.code}</b><span>${esc(l.title)}</span></a>`).join('')}<h4 style="margin-top:10px">Go to</h4><a href="#${T.hash}" style="grid-template-columns:1fr">Topic ${T.n} overview</a><a href="#${S.hash}" style="grid-template-columns:1fr">All ${S.label} topics</a></div></aside>`;
    const tier = S.id !== 'igcse' ? '' : L.tier === 'e' ? '<span class="tier tier-e">Extended only</span>' : '<span class="tier tier-c">Core and Extended</span>';
    view.innerHTML = `<div class="lecture" style="${hue(S)}">${side}<article class="sheet">${crumbs([['#maths', 'Mathematics'], ['#' + S.hash, S.label], ['#' + T.hash, `${T.n} ${T.title}`], ['', L.code]])}
      <header class="lect-head" style="margin-top:14px"><div class="lect-tags"><span class="tag">${S.label} ${L.code}</span>${tier}<span>${L.mins} min read</span><span>${plural(L.ns, 'concept')}</span><span>${plural(L.q, 'question')}</span>${Widgets.has(L.id) ? '<span class="live-dot">Live</span>' : ''}</div><h1>${esc(L.title)}</h1><div class="first-look" id="firstLook"><span class="lbl">First look</span>Loading the lecture…</div></header><div id="lectBody"></div></article>
      <aside class="rail toc" aria-label="In this lecture"><div class="rail-box panel" id="tocBox"><h4>In this lecture</h4></div></aside></div>`;
    let rec;
    try { rec = ((await lectData([L]))[S.id] || {})[L.id]; } catch (e) { rec = null; }
    if (!here(L.id)) return;
    if (!rec) { $('#firstLook').innerHTML = '<span class="lbl">Could not load</span>This lecture did not load. Check your connection and <a href="#' + L.id + '" data-act="retry">try again</a>.'; return; }
    CUR = { L, rec }; window.dispatchEvent(new Event('gc-view'));
    const skills = PR() ? PR().forLecture(L.id) : [];
    $('#tocBox').innerHTML = '<h4>In this lecture</h4>' + L.secs.map((x, i) => `<a href="#${L.id}" data-sec="${i + 1}"><span>${i + 1}. ${inline(x)}</span></a>`).join('') + (skills.length ? `<a href="#${L.id}" data-jump="lectPractice"><span>Practise: ${plural(skills.length, 'skill')}</span></a>` : '');
    $('#firstLook').innerHTML = `<span class="lbl">First look</span>${inline(rec.s)}`;
    const figs = Widgets.list(L.id), isDone = done.has(L.id), nQ = rec.c.length + rec.n.length + rec.q.length;
    $('#lectBody').innerHTML = `
      <div class="sec-chips" role="group" aria-label="Jump to a concept">${L.secs.map((s, i) => `<button type="button" class="chip" data-sec="${i + 1}">${i + 1}. ${esc(plain(s))}</button>`).join('')}</div>
      ${figs.map(f => `<div class="fig" data-fig="${f}"></div>`).join('')}
      <div class="notes">${blocks(rec.b)}</div>
      ${rec.f.length ? `<section class="block"><h2>Formulas to know</h2><div class="formulas">${rec.f.map(f => `<div><span>${tex(f[0], false)}</span><span>${inline(f[1])}</span></div>`).join('')}</div></section>` : ''}
      ${rec.w.length ? `<section class="block"><h2>Watch out</h2><ul class="watch">${rec.w.map(w => `<li>${inline(w)}</li>`).join('')}</ul></section>` : ''}
      ${rec.m.length ? `<section class="block"><h2>What earns the marks <button type="button" class="chip" data-act="test" aria-pressed="false">Test yourself</button></h2><p class="sub">What the examiner wants to see written down. Hide the answers and try to say each one first.</p><dl class="ms">${rec.m.map(m => `<div><dt>${inline(m[0])}</dt><dd>${inline(m[1])}</dd></div>`).join('')}</dl></section>` : ''}
      ${nQ ? `<section class="block"><h2>Check yourself</h2><p class="sub">Original questions in the exam style, marked here on your device. Type a number, a fraction such as 3/4, or algebra such as 2x^2 - 3x.</p><div class="quiz">${quizHtml(rec)}</div></section>` : ''}
      ${skills.length ? `<section class="block" id="lectPractice"><h2>Practise until it is easy</h2><p class="sub">${plural(skills.length, 'question machine')} for this lecture. Every question has new numbers, and the full working is one press away.</p><div id="lectDrill"></div></section>` : ''}
      <div class="done-row"><p>${isDone ? 'You have finished this lecture.' : 'Read it, tried the questions, understood it?'}</p><button type="button" class="btn small${isDone ? ' ghost' : ''}" data-act="done">${isDone ? 'Done ✓ (undo)' : 'Mark as done'}</button></div>
      <nav class="lect-nav" aria-label="Lectures">${prev ? `<a href="#${prev.id}"><small>Previous</small><b>${prev.code} · ${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.id}"><small>Next</small><b>${next.code} · ${esc(next.title)}</b></a>` : `<a href="#${S.hash}"><small>End of ${S.label}</small><b>Back to all topics</b></a>`}</nav>`;
    $$('[data-fig]', view).forEach(el => Widgets.mount(el.dataset.fig, el));
    if (skills.length) PR().lectureBlock($('#lectDrill'), L);
    if (window.IntersectionObserver) {
      const links = $$('.rail.toc a'), io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { const n = e.target.dataset.secno; links.forEach(a => a.classList.toggle('is-on', a.dataset.sec === n)); } }); }, { rootMargin: '-80px 0px -70% 0px' });
      $$('.notes h2').forEach(h => io.observe(h)); cleanups.push(() => io.disconnect());
    }
  }

  function vModels() {
    document.title = 'Simulations · Fresh Mathematics';
    const all = Widgets.all(), groups = [...new Set(all.map(m => m.group))];
    const links = m => m.lectures.filter(id => BY[id]).map(id => `<a href="#${id}">${BY[id].stage.label} ${BY[id].code} · ${esc(BY[id].title)}</a>`).join(' · ');
    view.innerHTML = `<div class="page">${crumbs([['#maths', 'Mathematics'], ['', 'Simulations']])}<header class="page-head"><h1>Simulations</h1><p>All ${all.length} live simulations on the site, together on one page. Jump straight to one, or scroll through them all.</p></header>
      <nav class="lm-pick panel" aria-label="Jump to a simulation">${groups.map(gr => `<div class="lm-group"><h2>${esc(gr)}</h2><div class="lm-list">${all.filter(m => m.group === gr).map(m => `<button type="button" class="chip" data-jump="${m.name}">${esc(m.title)}</button>`).join('')}</div></div>`).join('')}</nav>
      ${groups.map(gr => `<section class="sim-sec"><h2 class="sim-h">${esc(gr)}</h2>${all.filter(m => m.group === gr).map(m => `<div class="sim-item" id="sim-${m.name}" data-m="${m.name}"><div></div>${links(m) ? `<p class="hm-note">In the lectures: ${links(m)}</p>` : ''}</div>`).join('')}</section>`).join('')}</div>`;
    Widgets.clear(); $$('.sim-item', view).forEach(el => Widgets.mount(el.dataset.m, el.firstChild));
    const onClick = e => { const b = e.target.closest('[data-jump]'); if (!b) return; const t = $('#sim-' + b.dataset.jump); if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); Snd.tick(); } };
    view.addEventListener('click', onClick); cleanups.push(() => view.removeEventListener('click', onClick));
  }

  function vDefs() {
    const fid = 'defFilter';
    view.innerHTML = `<div class="page">${crumbs([['#maths', 'Mathematics'], ['', 'Definitions']])}<header class="page-head"><h1>Definitions</h1><p>Every definition from every lecture. These are the ones worth learning word for word. For the topic, key facts and examples of each word, open the <a href="#dictionary">Dictionary</a>; to test yourself, use <a href="#flashcards">Flashcards</a>.</p></header>
      <div class="filterbar"><input id="${fid}" type="search" placeholder="Filter definitions" aria-label="Filter definitions" autocomplete="off">${IDX.stages.map(S => `<a class="chip" href="#definitions" data-jump="defs-${S.id}" style="${hue(S)}">${S.label}</a>`).join('')}</div>
      <div class="defs">${IDX.stages.map(S => { const n = S.all.reduce((a, l) => a + l.nd, 0); return n ? `<section id="defs-${S.id}" style="${hue(S)}"><h2>${S.label} <small style="font-size:14px;color:var(--ink-3)">${n}</small></h2><div class="def-list" data-defs="${S.id}"><p class="def-wait">Loading the ${S.label} definitions…</p></div></section>` : ''; }).join('')}</div></div>`;
    const input = $('#' + fid), apply = () => { const q = input.value.trim().toLowerCase(); $$('.def-item').forEach(a => a.hidden = !!q && !a.dataset.t.includes(q)); $$('.defs section').forEach(x => x.hidden = !!q && !$$('.def-item:not([hidden])', x).length); };
    input.addEventListener('input', apply);
    IDX.stages.forEach(S => { const box = $(`[data-defs="${S.id}"]`); if (!box) return; stageData(S).then(() => { if (!here('definitions') || !box.isConnected) return; box.innerHTML = S.all.flatMap(l => (l.defs || []).map(d => `<a class="def-item panel" href="#${l.id}" data-t="${esc((plain(d[0]) + ' ' + plain(d[1])).toLowerCase())}"><b>${inline(d[0])}</b><span>${inline(d[1])}</span><i>${S.label} ${l.code} · ${esc(l.title)}</i></a>`)).join(''); apply(); }).catch(() => { box.innerHTML = '<p class="def-wait">These definitions did not load. Check your connection and open this page again.</p>'; }); });
  }

  function vFormulas() {
    view.innerHTML = `<div class="page">${crumbs([['#maths', 'Mathematics'], ['', 'Formula sheet']])}<header class="page-head"><h1>Formula sheet</h1><p>Every formula from every lecture, in syllabus order. Press one to open the lecture that explains it.</p></header>
      <div class="filterbar"><input id="fFilter" type="search" placeholder="Filter formulas" aria-label="Filter formulas" autocomplete="off">${IDX.stages.map(S => `<a class="chip" href="#formulas" data-jump="forms-${S.id}" style="${hue(S)}">${S.label}</a>`).join('')}</div>
      <div class="defs">${IDX.stages.map(S => `<section id="forms-${S.id}" style="${hue(S)}"><h2>${S.label}</h2><div data-forms="${S.id}"><p class="def-wait">Loading the ${S.label} formulas…</p></div></section>`).join('')}</div></div>`;
    const input = $('#fFilter'), apply = () => { const q = input.value.trim().toLowerCase(); $$('.form-item').forEach(a => a.hidden = !!q && !a.dataset.t.includes(q)); $$('.form-topic').forEach(x => x.hidden = !!q && !$$('.form-item:not([hidden])', x).length); };
    input.addEventListener('input', apply);
    IDX.stages.forEach(S => { const box = $(`[data-forms="${S.id}"]`); stageData(S).then(() => { if (!here('formulas') || !box.isConnected) return;
      box.innerHTML = S.topics.map(T => { const items = T.lectures.flatMap(l => (l.forms || []).map(f => `<a class="form-item panel" href="#${l.id}" data-t="${esc((plain(f[1]) + ' ' + l.title + ' ' + T.title).toLowerCase())}"><span class="form-eq">${tex(f[0], false)}</span><span>${inline(f[1])}</span><i>${l.code} · ${esc(l.title)}${l.tier === 'e' ? ' · Extended' : ''}</i></a>`)); return items.length ? `<div class="form-topic"><h3>${T.n} · ${esc(T.title)}</h3><div class="form-list">${items.join('')}</div></div>` : ''; }).join('') || '<p class="def-wait">No formulas yet.</p>'; apply(); }).catch(() => { box.innerHTML = '<p class="def-wait">These formulas did not load. Check your connection and open this page again.</p>'; }); });
  }

  /* ---------- marking ---------- */
  const num = s => MX.num(s);
  const norm = s => ' ' + String(s).toLowerCase().replace(/[^a-z0-9%]+/g, ' ').trim() + ' ';
  function hit(text, keys) {
    if (!keys) return false;
    return keys.split(' & ').every(grp => { grp = grp.trim(); const neg = grp[0] === '!'; if (neg) grp = grp.slice(1);
      const any = grp.split('|').some(k => { k = k.trim(); const whole = k[0] === '='; if (whole) k = k.slice(1); const kn = norm(k).trim(); return kn && (whole ? text.includes(' ' + kn + ' ') : text.includes(kn)); });
      return neg ? !any : any; });
  }
  /* a typed answer against the accepted answers: numbers by value (3/4 = 0.75), algebra by trying values of the letters */
  function typed(input, answers) {
    const u = MX.num(input), a0 = String(answers[0]);
    if (!isNaN(MX.num(a0))) return isNaN(u) ? null : MX.numOk(u, answers);
    const s = String(input).replace(/^\s*[a-zA-Z]\s*=\s*/, '').replace(/^\s*(y|f\(x\)|dy\/dx)\s*=\s*/, ''); if (!MX.compile(s)) return null;
    return answers.some(a => { const t = String(a).replace(/^\s*(y|f\(x\)|dy\/dx|[a-zA-Z])\s*=\s*/, ''); if (!MX.same(s, t)) return false; const cs = MX.clean(s).replace(/\s/g, ''), ct = MX.clean(t).replace(/\s/g, ''); return /\(/.test(cs) === /\(/.test(ct) && cs.length <= ct.length * 2 + 4; });
  }
  function onQuiz(e) {
    const qEl = e.target.closest('.q'); if (!qEl || !CUR) return false; const kind = qEl.dataset.k, i = +qEl.dataset.i, fb = $('.fb', qEl), rec = CUR.rec;
    const o = e.target.closest('[data-o]'), act = e.target.closest('[data-act]');
    const reward = (amount, label) => window.FreshPoints && window.FreshPoints.earn('Mathematics', amount, label, 'practice:' + CUR.L.id + ':' + kind + ':' + i);
    if (kind === 'c' && o) {
      const q = rec.c[i], pick = +o.dataset.o, ok = pick === q.a;
      if (ok) void reward(3, 'Correct quiz answer');
      $$('.opts button', qEl).forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); });
      fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${inline(q.y)}`; Snd.tick(ok); return true;
    }
    if (kind === 'n' && act) {
      const q = rec.n[i], steps = `<ol class="steps">${q.st.map(s => `<li>${inline(s.replace(/^[A-Z]\d\s+/, ''))}</li>`).join('')}</ol>`;
      if (act.dataset.act === 'work') { fb.hidden = false; fb.className = 'fb'; fb.innerHTML = `<b>Working</b>${steps}<b>Answer: ${inline(q.a[0])}</b>`; return true; }
      const ok = typed($('input', qEl).value, q.a); if (ok === null) { fb.hidden = false; fb.className = 'fb'; fb.innerHTML = 'Type your answer first: a number such as 0.25, a fraction such as 3/4, or algebra such as 2x^2 - 3x.'; return true; }
      if (ok) void reward(5, 'Calculation solved');
      fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = ok ? `<b>Correct: ${inline(q.a[0])}.</b> ${plural(q.k, 'mark')}.${steps}` : `<b>Not yet.</b> Check your working and the sign, then try again, or press Show working.`; Snd.tick(ok); return true;
    }
    if (kind === 'q' && act) {
      const q = rec.q[i], txt = $('textarea', qEl).value.trim(), model = `<p style="margin-top:8px"><b>Model answer.</b> ${inline(q.a)}</p>`;
      if (act.dataset.act === 'model' || !txt) { fb.hidden = false; fb.className = 'fb'; fb.innerHTML = `<b>Mark scheme${q.p.length > q.k ? `: any ${q.k} from` : ''}</b><ul class="pts">${q.p.map(p => `<li>${inline(p[0])}</li>`).join('')}</ul>${model}`; return true; }
      const t = norm(txt), hits = q.p.map(p => hit(t, p[1])), score = Math.min(q.k, hits.filter(Boolean).length);
      if (score > 0) void reward(10, 'Written practice marked');
      fb.hidden = false; fb.className = 'fb ' + (score === q.k ? 'ok' : score ? '' : 'no'); fb.innerHTML = `<b>${score} out of ${q.k}.</b>${q.p.length > q.k ? ` Any ${q.k} of these points score.` : ''}<ul class="pts">${q.p.map((p, k) => `<li class="${hits[k] ? 'hit' : 'miss'}">${inline(p[0])}</li>`).join('')}</ul>${model}<p style="margin-top:6px;color:var(--ink-3);font-size:14px">Marked by looking for key words, so check your answer against the model as well.</p>`; Snd.tick(score === q.k); return true;
    }
    return false;
  }

  startEl.addEventListener('click', e => { const j = e.target.closest('[data-jump]'); if (!j) return; e.preventDefault(); const t = document.getElementById(j.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });

  /* ---------- clicks inside the view ---------- */
  view.addEventListener('click', e => {
    const tier = e.target.closest('[data-tier]'); if (tier) { store.set('mq.tier', tier.dataset.tier); Snd.tick(); route(true); return; }
    const sec = e.target.closest('[data-sec]');
    if (sec) { e.preventDefault(); const h = $('#sec-' + sec.dataset.sec); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const jump = e.target.closest('[data-jump]'); if (jump) { e.preventDefault(); const t = document.getElementById(jump.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (onQuiz(e)) return;
    const act = e.target.closest('[data-act]'); if (!act) { const dd = e.target.closest('.ms.is-test dd'); if (dd) dd.classList.add('is-open'); return; }
    if (act.dataset.act === 'retry') { e.preventDefault(); route(); }
    if (act.dataset.act === 'wex-step' || act.dataset.act === 'wex-next') { const w = act.closest('.wex'), lis = $$('.wex-steps > li', w), ans = $('.wex-a', w); if (act.dataset.act === 'wex-step') { w.classList.add('is-stepping'); lis.forEach(li => li.hidden = true); if (ans) ans.hidden = true; act.remove(); w.insertAdjacentHTML('beforeend', `<button type="button" class="btn small wex-next" data-act="wex-next">Show step 1 of ${lis.length} ${ARROW}</button>`); return; } const hid = lis.filter(li => li.hidden); if (hid.length) { hid[0].hidden = false; hid[0].classList.add('wex-in'); } const left = lis.filter(li => li.hidden).length; if (left) act.innerHTML = `Show step ${lis.length - left + 1} of ${lis.length} ${ARROW}`; else if (ans && ans.hidden) { ans.hidden = false; act.remove(); } else act.remove(); return; }
    if (act.dataset.act === 'test') { const ms = $('.ms', view), on = !ms.classList.contains('is-test'); ms.classList.toggle('is-test', on); $$('dd', ms).forEach(d => d.classList.remove('is-open')); act.textContent = on ? 'Show all answers' : 'Test yourself'; act.setAttribute('aria-pressed', on); act.classList.toggle('is-on', on); }
    if (act.dataset.act === 'done' && CUR) { const id = CUR.L.id; if (done.has(id)) done.delete(id); else done.add(id); store.set('mq.done', [...done]); const on = done.has(id); if (on && window.FreshPoints) void window.FreshPoints.earn('Mathematics', 10, 'Lecture completed', 'lecture:' + id); act.textContent = on ? 'Done ✓ (undo)' : 'Mark as done'; act.classList.toggle('ghost', on); act.previousElementSibling.textContent = on ? 'You have finished this lecture.' : 'Read it, tried the questions, understood it?'; $$('.rail.side a').forEach(a => { if (a.getAttribute('href') === '#' + id) a.classList.toggle('is-done', on); }); Snd.tick(on); }
  });
  view.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.quiz .q-in input')) { e.preventDefault(); const b = $('[data-act="check"]', e.target.closest('.q')); if (b) b.click(); } });

  /* ---------- router ---------- */
  function route(keep) {
    const h = decodeURIComponent(location.hash.slice(1)), y = window.scrollY;
    Widgets.clear(); cleanups.forEach(f => { try { f(); } catch (e) { } }); cleanups = []; CUR = null; closeSearch(); if (PR()) PR().leave(); if (window.LevelTest) LevelTest.leave(); if (window.Arcade) Arcade.leave(); if (window.Olympiad) Olympiad.leave(); document.title = 'Fresh Mathematics';
    if (h === 'enter') { try { history.replaceState(null, '', '#start'); } catch (e) { } }
    window.dispatchEvent(new Event('gc-view'));
    if (!h || h === 'start' || h === 'enter') return startShow();
    startHide(); let st = null;
    if (h === 'maths' || h === 'home') vMaths(); else if (h === 'about-us') vAbout(); else if (h === 'simulations' || h === 'live-models') vModels(); else if (h === 'definitions') vDefs(); else if (h === 'formulas') vFormulas();
    else if (h.startsWith('practice') && PR()) PR().page(view, h); else if (h.startsWith('arcade') && window.Arcade) Arcade.page(view, h); else if (h.startsWith('olympiad') && window.Olympiad) Olympiad.page(view, h); else if (h === 'level-test' && window.LevelTest) LevelTest.render(view); else if (h === 'record' && window.Record) Record.page(view);
    else if (STAGE[h]) { vStage(STAGE[h]); st = h; } else if (TOPIC[h]) { vTopic(TOPIC[h]); st = TOPIC[h].stage.hash; } else if (BY[h]) { vLecture(BY[h]); st = BY[h].stage.hash; } else vMaths();
    $$('#tabs a').forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + st));
    $$('.bar .tool[data-tool]').forEach(a => a.classList.toggle('is-on', a.dataset.tool === (h.startsWith('practice') ? 'practice' : h.startsWith('arcade') ? 'arcade' : h.startsWith('olympiad') ? 'olympiad' : h)));
    window.scrollTo(0, keep === true ? y : 0);
  }

  /* ---------- search ---------- */
  const qIn = $('#q'), resEl = $('#results');
  function closeSearch() { resEl.hidden = true; resEl.innerHTML = ''; }
  function search() {
    const toks = qIn.value.toLowerCase().split(/\s+/).filter(Boolean); if (!toks.length) return closeSearch();
    const out = SEARCH.filter(x => toks.every(t => x.hay.includes(t))).sort((a, b) => a.k - b.k || a.hay.indexOf(toks[0]) - b.hay.indexOf(toks[0])).slice(0, 12);
    resEl.hidden = false;
    resEl.innerHTML = out.length ? out.map((x, i) => `<a href="#${x.L.id}" class="${i ? '' : 'is-on'}" style="${hue(x.L.stage)}"><b>${x.L.stage.label} ${x.L.code}</b><span>${esc(plain(x.t))}${x.k ? `<em>${x.k === 2 ? 'definition' : 'concept'} in ${esc(x.L.title)}</em>` : ''}</span></a>`).join('') : '<div class="none">Nothing matches. Try a single word, such as “mole” or “alkene”.</div>';
  }
  qIn.addEventListener('input', search); qIn.addEventListener('focus', search);
  qIn.addEventListener('keydown', e => { if (e.key === 'Escape') { qIn.value = ''; closeSearch(); qIn.blur(); } if (e.key === 'Enter') { const a = $('a', resEl); if (a) { location.hash = a.getAttribute('href'); qIn.value = ''; closeSearch(); qIn.blur(); } } });
  resEl.addEventListener('click', () => { qIn.value = ''; setTimeout(closeSearch, 0); });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) closeSearch(); });
  document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !bar.hidden) { e.preventDefault(); qIn.focus(); } });

  /* ---------- sound: off until asked for ---------- */
  const Snd = {
    on: false, ctx: null, master: null, nodes: [], timer: 0,
    toggle() { if (this.on) this.stop(); else this.start(); $$('.snd').forEach(b => b.setAttribute('aria-pressed', String(this.on))); },
    start() {
      try {
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; const c = this.ctx = this.ctx || new AC(); if (c.resume) c.resume();
        const m = this.master = c.createGain(); m.gain.setValueAtTime(0, c.currentTime); m.gain.linearRampToValueAtTime(0.5, c.currentTime + 1.6); m.connect(c.destination);
        this.nodes = [174.61, 220, 261.63, 329.63].map((f, i) => { const o = c.createOscillator(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.value = 0.028; l.frequency.value = 0.05 + i * 0.023; lg.gain.value = 0.018; l.connect(lg); lg.connect(g.gain); o.connect(g); g.connect(m); o.start(); l.start(); return [o, l]; });
        this.on = true;
        const bubble = () => { if (!this.on) return; const t = c.currentTime, o = c.createOscillator(), g = c.createGain(), f = [392, 440, 523.25, 587.33, 659.25, 783.99][Math.random() * 6 | 0]; o.type = 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.9, t + 0.09); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.045, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.17); o.connect(g); g.connect(m); o.start(t); o.stop(t + 0.2); this.timer = setTimeout(bubble, 600 + Math.random() * 2400); };
        bubble();
      } catch (e) { this.on = false; }
    },
    stop() { this.on = false; clearTimeout(this.timer); try { const c = this.ctx, m = this.master, ns = this.nodes; m.gain.cancelScheduledValues(c.currentTime); m.gain.setValueAtTime(m.gain.value, c.currentTime); m.gain.linearRampToValueAtTime(0, c.currentTime + 0.4); setTimeout(() => { ns.forEach(p => p.forEach(o => { try { o.stop(); } catch (e) { } })); try { m.disconnect(); } catch (e) { } }, 500); } catch (e) { } },
    tick(good) { if (!this.on) return; try { const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(good === false ? 220 : good ? 880 : 660, t); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.05, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.16); } catch (e) { } },
  };
  document.addEventListener('click', e => { if (e.target.closest('.snd')) Snd.toggle(); });

  /* ---------- the air behind every page: the signs of maths, drifting ---------- */
  function air() {
    const c = $('#air'), g = c.getContext('2d'), still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, M = []; let W = 0, H = 0, last = 0;
    const kinds = ['+', '−', '×', '÷', '=', 'π', '√', 'Σ', '∫', 'x', 'y', '%', '∞', 'θ', '2', '7', '3', '<', '>', '∠', 'Δ', '+', '×', '=', 'x', 'π', '1', '0', '5', '9', '÷', '−', '√', 'n', '4', '8'];
    function size() { W = window.innerWidth; H = window.innerHeight; c.width = W; c.height = H; }
    size(); kinds.forEach(k => M.push({ k, x: Math.random() * W, y: Math.random() * H, a: (Math.random() - .5) * .6, va: (Math.random() - .5) * .12, vx: (Math.random() - .5) * 14, vy: (Math.random() - .5) * 10, z: .55 + Math.random() * .95 }));
    function draw(dt) {
      g.clearRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle';
      for (const m of M) {
        m.x += m.vx * dt * m.z; m.y += m.vy * dt * m.z; m.a += m.va * dt; if (m.x < -30) m.x = W + 30; if (m.x > W + 30) m.x = -30; if (m.y < -30) m.y = H + 30; if (m.y > H + 30) m.y = -30;
        g.save(); g.translate(m.x, m.y); g.rotate(m.a); g.font = `500 ${Math.round(19 * m.z)}px Jost, system-ui, sans-serif`; g.fillStyle = `rgba(255,255,255,${.2 + .24 * m.z})`; g.fillText(m.k, 0, 0); g.restore();
      }
    }
    function frame(t) { requestAnimationFrame(frame); if (document.hidden || !startEl.hidden || t - last < 33) return; const dt = Math.min(.1, (t - last) / 1000); last = t; draw(dt); }
    window.addEventListener('resize', () => { size(); draw(0); }); draw(0); if (!still) requestAnimationFrame(frame);
  }

  window.GC = { num, norm, hit, typed, plural, tex, inline, plain, esc, store, done, ALL, BY, cur: () => CUR, stageData, lectData, blocks, hue, crumbs, icon, ARROW, TICK, tick: ok => Snd.tick(ok), tierPref, get IDX() { return IDX; }, get STAGE() { return STAGE; }, get TOPIC() { return TOPIC; } };

  /* ---------- boot ---------- */
  async function boot() {
    try { const r = await fetch('data/tree.json?v=m2'); if (!r.ok) throw new Error(r.status); IDX = await r.json(); }
    catch (e) { startEl.hidden = true; view.hidden = false; view.innerHTML = '<div class="page"><div class="panel" style="padding:26px"><h1 style="font-size:28px;margin-bottom:8px">The lecture list did not load</h1><p>Check your connection, then reload the page.</p></div></div>'; window.dispatchEvent(new Event('fresh-science-error')); return; }
    IDX.stages.forEach(S => { STAGE[S.hash] = S; S.all = []; S.topics.forEach(T => { T.stage = S; T.hash = `${S.hash}-t${T.n}`; TOPIC[T.hash] = T; T.lectures.forEach(L => { L.stage = S; L.topic = T; BY[L.id] = L; S.all.push(L); ALL.push(L); SEARCH.push({ L, t: L.title, k: 0, hay: `${L.code} ${L.title} ${S.label}`.toLowerCase() }); }); }); });
    $('#stagePick').innerHTML = IDX.stages.map(S => `<a href="#${S.hash}" style="${hue(S)}"><b>${S.label}</b><i>${S.years}</i><i>${plural(S.all.length, 'lecture')}</i></a>`).join('');
    $('#tabs').innerHTML = IDX.stages.map(S => `<a href="#${S.hash}" style="${hue(S)}">${S.label}</a>`).join('');
    air(); window.addEventListener('hashchange', () => route()); route();
    window.dispatchEvent(new Event('fresh-science-ready'));   // hides Fresh's loading screen and starts the entrance film
    // later, when the page is idle: the rest of the stages, so that search, definitions and the formula sheet cover everything
    const idle = f => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 4000 }) : setTimeout(f, 300));
    setTimeout(() => idle(() => IDX.stages.reduce((p, S) => p.then(() => new Promise(ok => idle(ok))).then(() => stageData(S)).catch(() => { }), Promise.resolve())), 5000);
  }
  boot();
})();
