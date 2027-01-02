/* Fresh Beyond: the study pages that are made from the lectures themselves.
     #paths, #paths/<id>        orders to take the courses in, for a goal
     #examples, #examples/<topic hash>   every worked example of a topic together, to try before looking
     #sheets, #sheets/<course>  every definition, theorem and formula of a course on one page, to print
     #tests, #tests/<course>    twenty questions across a course against the clock, marked at the end
   Nothing here has content of its own except the paths, so a new lecture joins every page by itself. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const GC = () => window.GC, esc = s => window.GC.esc(s), stages = () => GC().IDX.stages.filter(S => S.all.length), stage = id => stages().find(S => S.hash === id), A = () => GC().ARROW;
  const sky = (S, o) => Atlas.svg(S.id, Object.assign({ list: S.all, done: GC().done, sec: S.sec, ink: 1 }, o));

  /* ---------- the paths: [course, why it comes here] ---------- */
  const PATHS = [
    { id: 'curious', sec: 'computing', t: 'Just curious', p: 'You want to find out what is out there before you choose.', c: [['pa', 'Ideas that need no maths and still keep people awake'], ['ai', 'What the machines everyone talks about really do'], ['st', 'The largest things there are'], ['br', 'The thing you are thinking with'], ['ph', 'How to tell a good argument from a bad one'], ['as', 'Weigh a star and date the universe'], ['li', 'The rules you follow without knowing them']] },
    { id: 'maths', sec: 'maths', t: 'A maths degree', p: 'The first two years of a maths degree, in an order that works.', c: [['oly-proof', 'Learn what a proof is first: everything after this uses it'], ['calc1', 'Limits and derivatives, done properly'], ['linalg', 'The other half of first-year maths'], ['calc2', 'Integration and infinite series'], ['prob', 'Chance, made exact'], ['cx', 'Where algebra and geometry meet'], ['de', 'Everything that changes'], ['ra', 'Why all of it is allowed'], ['aa', 'Symmetry becomes arithmetic'], ['nt', 'Whole numbers, the oldest puzzle'], ['gc', 'Networks, and counting without listing'], ['fo', 'Any shape, made out of waves'], ['sa', 'What data can tell you'], ['to', 'Shapes that may stretch']] },
    { id: 'physics', sec: 'physics', t: 'A physics degree', p: 'The maths a physicist needs, each piece just before it is used.', c: [['calc1', 'Physics is written in derivatives'], ['cm', 'Forces, energy and turning, with that calculus'], ['calc3', 'Vectors and fields in space'], ['em', 'Charges, currents and light'], ['th', 'Heat, and why time has a direction'], ['de', 'The equations behind all of it'], ['rq', 'The two ideas that changed everything'], ['ow', 'Light, properly'], ['fo', 'The language of waves'], ['qm', 'Quantum theory, worked out'], ['pn', 'What everything is made of'], ['as', 'All of it at once, in the sky']] },
    { id: 'engineering', sec: 'physics', t: 'Engineering', p: 'How things stand up, move and work.', c: [['ht', 'See the ideas in real machines'], ['calc1', 'Rates of change, the engineer\'s tool'], ['cm', 'Loads, motion and energy'], ['linalg', 'How computers solve a bridge'], ['em', 'Motors, circuits and signals'], ['th', 'Engines and their limits'], ['se', 'What holds a bridge up'], ['fl', 'Water, air and flight'], ['el', 'From a resistor to a radio'], ['fo', 'How engineers see a signal']] },
    { id: 'medicine', sec: 'science', t: 'Medicine and biology', p: 'From molecules up to brains.', c: [['br', 'Evolution, nerves and epidemics'], ['oc', 'The chemistry carbon can do'], ['bi', 'DNA, proteins and enzymes'], ['prob', 'What a test result really tells you'], ['ge', 'How traits are passed on'], ['hp', 'The body, organ by organ'], ['pc', 'Energy and speed of every reaction'], ['ne', 'How a nerve makes a signal'], ['sa', 'How a trial shows that a drug works']] },
    { id: 'computing', sec: 'computing', t: 'Computer science and AI', p: 'From first ideas to the maths under machine learning.', c: [['al', 'Searching, sorting, packing and hiding'], ['ds', 'Doing it fast, and proving that it is'], ['ai', 'What a network learns, and how'], ['linalg', 'The language of data'], ['calc1', 'How a machine rolls downhill'], ['prob', 'How a machine is sure of anything'], ['ml', 'Put it together: machines that learn from data'], ['cs', 'What happens under the program'], ['gc', 'Networks and counting'], ['tc', 'What no computer can do'], ['cr', 'Keeping it all safe']] },
    { id: 'society', sec: 'society', t: 'Economics, law and PPE', p: 'People, choices and arguments.', c: [['gm', 'Games, prices and votes'], ['ph', 'Arguments, knowledge and right and wrong'], ['ec', 'Markets, worked out with maths'], ['prob', 'Risk and evidence'], ['calc1', 'What economists differentiate'], ['mc', 'A whole country adds up'], ['fi', 'Money over time'], ['lw', 'Think like a lawyer'], ['po', 'Who gets power, and why'], ['sa', 'How to read a survey']] },
    { id: 'bpho', sec: 'olympiad', t: 'The British Physics Olympiad', p: 'BPhO from Round 0 to Round 2, each round a course with long videos.', c: [['bp0', 'Twenty-five quick questions and no calculator: speed and sense'], ['bp1', 'Short questions, then long ones, with every step shown'], ['bp2', 'A few long problems and the extended topics'], ['ofm', 'The same physics, set the Malaysian way'], ['cm', 'Mechanics with calculus, when you want more']] },
    { id: 'contests', sec: 'olympiad', t: 'Winning competitions', p: 'UKMT, BMO, and the physics and programming olympiads.', c: [['oly-proof', 'How to find an argument and write it down'], ['oly-ps', 'Algebra, numbers, counting and shapes'], ['calc1', 'You need it for the physics papers'], ['ofm', 'The whole OFM syllabus, with mocks'], ['nt', 'Number theory for the hard problems'], ['gc', 'Counting and graphs, as in the BMO'], ['oi', 'The programming olympiad']] },
    { id: 'earth', sec: 'science', t: 'Chemistry and the Earth', p: 'What stuff does, and what the planet does with it.', c: [['oc', 'How molecules are built and changed'], ['pc', 'Will it react, how far and how fast'], ['th', 'Heat, the engine behind the weather'], ['cl', 'The physics of a warm planet'], ['sa', 'What measurements can and cannot show']] },
  ];
  const steps = P => P.c.map(x => [stage(x[0]), x[1]]).filter(x => x[0]);
  const doneOf = S => S.all.filter(l => GC().done.has(l.id)).length;
  function pathCard(P) {
    const s = steps(P); return `<a class="path" href="#paths/${P.id}" data-sec="${P.sec}"><h3>${esc(P.t)}</h3><p>${esc(P.p)}</p><span class="path-row">${s.map(([S]) => `<span title="${esc(S.label)}">${sky(S)}</span>`).join('')}</span><small>${s.map(([S]) => esc(S.label)).join(', then ')}</small></a>`;
  }
  const pathsRow = () => `<section class="paths" aria-labelledby="paH"><header class="leaf-head"><h2 id="paH">Follow a path</h2><p>Know where you want to end up? Take the courses in this order.</p></header><div class="path-grid">${PATHS.filter(P => steps(P).length > 1).map(pathCard).join('')}</div></section>`;
  // after a course: where the paths go next
  function after(S) {
    const seen = new Set(), out = []; PATHS.forEach(P => { const s = steps(P), i = s.findIndex(x => x[0] === S); if (i >= 0 && s[i + 1] && !seen.has(s[i + 1][0].id)) { seen.add(s[i + 1][0].id); out.push([P, s[i + 1]]); } });
    return out.length ? `<section class="after"><h2>Where this leads</h2><div class="after-row">${out.slice(0, 4).map(([P, [N, why]]) => `<a href="#${N.hash}" data-sec="${N.sec}">${sky(N)}<span><b>${esc(N.label)}</b><i>${esc(why)}</i><small>${esc(P.t)}</small></span></a>`).join('')}</div></section>` : '';
  }
  const head = (t, p, trail) => `<div class="page">${GC().crumbs(trail || [['', t]])}<header class="page-head"><h1>${t}</h1><p>${p}</p></header></div>`;
  function vPaths(view, id) {
    const P = PATHS.find(x => x.id === id);
    if (!P) { document.title = 'Paths · Fresh Beyond'; view.innerHTML = head('Follow a path', 'An order to take the courses in, for where you want to end up. Skip anything you already know.') + `<div class="leaf"><div class="leaf-in"><div class="path-grid">${PATHS.filter(P => steps(P).length > 1).map(pathCard).join('')}</div></div></div>`; return; }
    document.title = `${P.t} · Fresh Beyond`; const s = steps(P), hrs = Math.round(s.reduce((a, [S]) => a + S.all.reduce((b, l) => b + (l.mins || 25), 0), 0) / 60), at = s.find(([S]) => doneOf(S) < S.all.length);
    view.innerHTML = head(esc(P.t), esc(P.p), [['#paths', 'Paths'], ['', P.t]]) + `<div class="leaf"><div class="leaf-in"><p class="path-sum">${s.length} courses, about ${hrs} hours of reading before the questions.</p><ol class="path-steps">${s.map(([S, why], i) => { const d = doneOf(S), nx = S.all.find(l => !GC().done.has(l.id)) || S.all[0]; return `<li data-sec="${S.sec}"${at && at[0] === S ? ' class="is-here"' : ''}><a class="path-sky" href="#${S.hash}" tabindex="-1" aria-hidden="true">${sky(S)}</a><div><small>${i + 1}. ${esc(why)}</small><h2><a href="#${S.hash}">${esc(S.label)}</a></h2><p>${esc(S.sub)}</p><div class="path-go"><a class="btn small" href="#${nx.id}">${d ? 'Carry on' : 'Start'} ${A()}</a><span>${d} of ${S.all.length} done</span></div></div></li>`; }).join('')}</ol></div></div>`;
  }

  /* ---------- a row of courses to choose from ---------- */
  const chooser = (base, on, ok = () => 1) => `<nav class="pick" aria-label="Course">${GC().IDX.sections.map(X => { const Ss = stages().filter(S => S.sec === X.id && ok(S)); return Ss.length ? `<details${Ss.includes(on) ? ' open' : ''} data-sec="${X.id}"><summary>${esc(X.title)}</summary><div>${Ss.map(S => `<a href="#${base}/${S.hash}"${S === on ? ' aria-current="page"' : ''}>${esc(S.label)}</a>`).join('')}</div></details>` : ''; }).join('')}</nav>`;
  const last = () => { const L = GC().BY[GC().store.get('bx.last', '')]; return L || null; };

  /* ---------- worked examples ---------- */
  function vExamples(view, id) {
    const has = t => t && t.stage.track !== 'discover', T = [stages().flatMap(S => S.topics).find(t => t.hash === id), (stage(id) || {}).topics?.[0], (last() || {}).topic].find(has) || stage('calc1').topics[0], S = T.stage;
    document.title = 'Worked examples · Fresh Beyond';
    view.innerHTML = head('Worked examples', 'Read the question, try it on paper, then open the working one step at a time.', [['', 'Worked examples']]) + `<div class="leaf" data-sec="${S.sec}"><div class="leaf-in leaf-side">${chooser('examples', S, x => x.track !== 'discover')}<div class="leaf-main"><h2>${esc(S.label)}</h2><nav class="topic-pick" aria-label="Topic">${S.topics.map(t => `<a href="#examples/${t.hash}"${t === T ? ' aria-current="page"' : ''}>${esc(t.n)} ${esc(t.title)}</a>`).join('')}</nav><div id="exList" class="notes ex-list"><p>Loading the examples…</p></div></div></div></div>`;
    GC().lectData(T.lectures).then(() => {
      const box = $('#exList'); if (!box || !box.isConnected) return; let n = 0;
      box.innerHTML = T.lectures.map(L => { const r = GC().REC[L.id]; if (!r) return ''; const B = r.b, out = []; for (let i = 0; i < B.length; i++) if (B[i][0] === 'h3' && /^worked example/i.test(B[i][1])) { let j = i + 1; while (j < B.length && B[j][0] !== 'h2' && B[j][0] !== 'h3') j++; out.push(...B.slice(i, j).filter(b => b[0] !== 'lab' && b[0] !== 'fig')); n++; } return out.length ? `<h3 class="ex-from"><a href="#${L.id}">${esc(L.code)} ${esc(L.title)}</a></h3>${GC().blocks(out)}` : ''; }).join('') || '<p>This topic has no worked examples yet.</p>';
    });
  }

  /* ---------- formula sheets ---------- */
  function vSheets(view, id) {
    const S = stage(id) || (last() ? last().stage : stage('calc1')); document.title = `${S.label}: formula sheet · Fresh Beyond`;
    view.innerHTML = head('Formula sheets', 'Every definition, theorem and formula of a course on one page. Hide one side to test yourself, or print it.', [['', 'Formula sheets']]) + `<div class="leaf" data-sec="${S.sec}"><div class="leaf-in leaf-side">${chooser('sheets', S)}<div class="leaf-main"><div class="sheet-top"><h2>${esc(S.label)}</h2><button type="button" class="chip" data-hide aria-pressed="false">Hide the meanings</button><button type="button" class="chip" data-print>Print</button></div><div id="shList"><p>Loading the sheet…</p></div></div></div></div>`;
    GC().stageData(S).then(() => {
      const box = $('#shList'); if (!box || !box.isConnected) return; const G = GC();
      box.innerHTML = S.topics.map(T => { const rows = T.lectures.flatMap(L => { const r = G.REC[L.id]; if (!r) return []; return r.b.filter(b => b[0] === 'def' || b[0] === 'thm' && b[1]).map(b => [G.inline(b[1]), G.inline(b[2]), L]).concat(r.f.map(f => [G.fTex(f[0], f[2]), G.inline(f[1]), L, String(f[0]).replace(/\\[a-zA-Z]+/g, 'x').length > 26])); }); return rows.length ? `<section class="sh"><h3><a href="#${T.hash}">${esc(T.n)} ${esc(T.title)}</a></h3><dl>${rows.map(([a, b, L, w]) => `<div${w ? ' class="is-wide"' : ''}><dt>${a}</dt><dd><button type="button" class="sh-b">${b}</button><a href="#${L.id}" title="${esc(L.title)}">${esc(L.code)}</a></dd></div>`).join('')}</dl></section>` : ''; }).join('');
    });
    const on = e => {
      const h = e.target.closest('[data-hide]'); if (h) { const v = h.getAttribute('aria-pressed') !== 'true'; h.setAttribute('aria-pressed', String(v)); h.textContent = v ? 'Show the meanings' : 'Hide the meanings'; const b = $('#shList'); b.classList.toggle('is-hid', v); $$('.sh-b.is-on', b).forEach(x => x.classList.remove('is-on')); }
      const b = e.target.closest('.sh-b'); if (b) b.classList.toggle('is-on'); if (e.target.closest('[data-print]')) window.print();
    };
    view.addEventListener('click', on); return () => view.removeEventListener('click', on);
  }

  /* ---------- course tests: twenty questions, marked at the end ---------- */
  function vTests(view, id) {
    const S = stage(id); if (S && window.PracticeSets.test) return PracticeSets.test(view, S);
    document.title = 'Course tests · Fresh Beyond'; const best = GC().store.get('bx.mock', {});
    view.innerHTML = head('Course tests', 'Twenty multiple-choice questions from across a course, thirty minutes, nothing marked until the end. A new paper every time.', [['', 'Course tests']]) + `<div class="leaf"><div class="leaf-in">${GC().IDX.sections.map(X => { const Ss = stages().filter(s => s.sec === X.id); return Ss.length ? `<section class="part" data-sec="${X.id}"><header><h2>${esc(X.title)}</h2></header><div class="test-row">${Ss.map(s => { const b = best[s.id + '/all']; return `<a href="#tests/${s.hash}">${sky(s)}<span><b>${esc(s.label)}</b><i>${b ? `Best: ${b.got} out of ${b.n}` : 'Not taken yet'}</i></span></a>`; }).join('')}</div></section>` : ''; }).join('')}<p class="leaf-more"><a href="#mock/ofm">Physics Olympiad: full OFM mock papers</a></p></div></div>`;
  }

  const PAGES = { paths: vPaths, examples: vExamples, sheets: vSheets, tests: vTests };
  window.Study = { is: h => !!PAGES[h.split('/')[0]], page: (view, h) => { const [p, ...r] = h.split('/'); return PAGES[p](view, r.join('/')); }, tool: h => /^paths/.test(h) ? 'courses' : 'practice-sets', pathsRow, after, chooser, PATHS };
})();
