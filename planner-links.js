/* Fresh Planner · where each revision topic lives on its subject site.
   planner-go.js uses this to put "Notes" and "Questions" links on every session and to see when the questions
   are done, and "Flashcards" and "Video" links where the site has them. Topics are numbered as in revision-data.js.
   Every link is a page inside Fresh, opened at the topic.

   A subject has:
     topics   { topicNumber: [page, ...] }   a page is { name, notes, quiz, both } (both: the questions are on the notes page)
              nset / qset on a page: a [key, value] the site reads to open the right pane, saved as the link is clicked
              cards / video on a page: its flashcards and its video lesson, where the site can open them at the topic
              (cset: the [key, value] for the flashcards)
     deck     the site's flashcards as one deck, for a site that cannot open them at a topic
     need     how many questions finish a topic (a function of the topic's pages where it differs)
     unit     what is being counted, for the small "3/10 questions" label
     count    (pages, since) => a number that grows as the student works on that site. It reads the site's own
              saved progress from localStorage. Left out: the Planner cannot tell, and the student ticks it.
     whole    true when count is "out of need" in total, not "since the link was opened" */
(function () {
  'use strict';
  const J = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const obj = (v) => (v && typeof v === 'object' ? v : {});
  const num = (v) => (typeof v === 'number' && isFinite(v) ? v : 0);
  const sum = (a) => a.reduce((n, v) => n + num(v), 0);
  const claims = () => { const c = obj(J('fresh:gis-points:v1')).claims; return Array.isArray(c) ? c.map(String) : []; };
  // quiz left out: the questions are on the notes page. quiz null: the page is notes only.
  const pg = (name, notes, quiz) => ({ name, notes, quiz: quiz || '', both: quiz === undefined && !!notes });
  const each = (map, fn) => Object.fromEntries(Object.entries(map).map(([i, v]) => [i, fn(v, +i)]));

  /* ---------- Mathematics and Additional Mathematics: both are courses on the Elements site ---------- */
  const EL = 'subjects/elements/?from=planner#t/';
  const el = (id, name) => Object.assign(pg(name || '', `${EL}${id}/learn`, `${EL}${id}/practise`), { id, video: `${EL}${id}/watch` });
  const elements = (topics) => ({
    topics, need: 5, unit: 'questions',   // Elements questions have several parts each
    count: (pages) => { const p = obj(obj(J('el-learn')).p); return sum(pages.map((x) => (Array.isArray(p[x.id]) ? p[x.id][1] : 0))); },
  });
  const maths = elements(each(['ig-types', 'ig-surds', 'ig-fdp', 'ig-stdform', 'ig-accuracy', 'ig-ratio', 'ig-percent', 'ig-growth', 'ig-manip', 'ig-algfrac', 'ig-linear', 'ig-quadratic', 'ig-linear', 'ig-ineq', 'ig-seq', 'ig-prop', 'ig-graphs', 'ig-practical', 'ig-func', 'ig-diff', 'ig-lines', 'ig-angles', 'ig-circles', 'ig-construct', 'ig-similar', 'ig-area', 'ig-volume', 'ig-pyth', 'ig-sincos', 'ig-trigfun', 'ig-3d', 'ig-transform', 'ig-vectors', 'ig-combined', 'ig-condprob', 'ig-averages', 'ig-charts', 'ig-cumfreq', 'ig-histo'], (id) => [el(id)]));
  maths.topics[20] = [el('ig-lines', 'Gradient, length and midpoint'), el('ig-lineq', 'Equations of lines')];
  maths.topics[33] = [el('ig-prob', 'Probability'), el('ig-combined', 'Tree and Venn diagrams')];
  const addmaths = elements(each(['am-func', 'am-quad', 'am-poly', 'am-modulus', 'am-simul', 'am-logs', 'am-coord', 'am-circle', 'am-radians', 'am-trigfn', 'am-perm', 'am-binom', 'am-apgp', 'am-vectors', 'am-diff', 'am-int', 'am-kinem'], (id) => [el(id)]));
  Object.assign(addmaths.topics, {
    0: [el('am-func', 'Functions'), el('am-modulus', 'Modulus')],
    1: [el('am-quad', 'Quadratic functions'), el('am-disc', 'The discriminant')],
    5: [el('am-logs', 'Laws of logarithms'), el('am-expgraph', 'Exponentials and natural logs')],
    6: [el('am-coord', 'Coordinate geometry of lines'), el('am-linearise', 'Straight-line form')],
    9: [el('am-trigfn', 'Trigonometric functions'), el('am-trigeq', 'Identities and equations')],
    14: [el('am-diff', 'Differentiation'), el('am-diffapp', 'Applications')],
  });

  /* ---------- English Language: a task on the Practice Desk, marked as reviewed or handed in ---------- */
  const EN = 'subjects/english-language.html', enKey = 'fresh-english-0500:';
  const en = (task, notes) => Object.assign(pg('', notes ? EN + notes : '', `${EN}?task=${task}#practice`), { task });
  const english = {
    topics: { 0: [en('comprehension', '#topic-1')], 1: [en('summary', '#topic-3')], 2: [en('language', '#topic-2')], 3: [en('extended')], 4: [en('directed', '?skill=directed#workshop')], 5: [en('evaluation', '?skill=evaluate-survey#workshop')], 6: [en('descriptive', '?skill=descriptive#workshop')], 7: [en('narrative', '?skill=narrative-choice#workshop')] },
    need: 1, unit: 'task reviewed', whole: true,
    count: (pages) => pages.filter((x) => { try { return localStorage.getItem(`${enKey}review:${x.task}`) === '1' || num(obj(J(`${enKey}submitted:${x.task}`)).submittedAt) > 0; } catch { return false; } }).length,
  };

  /* ---------- English Literature: the English Study Desk, a short quiz per skill or set text ---------- */
  const LIT = 'english-study-desk/index.html#';
  const lit = (notes, quiz) => pg('', LIT + notes, quiz ? LIT + quiz : '');
  const literature = {
    topics: { 0: [lit('anthology', 'mcq/volume-1')], 1: [lit('lesson/poetry-sound', 'mcq/poetry')], 2: [lit('texts/hullabaloo', 'mcq/hullabaloo')], 3: [lit('texts/hullabaloo', 'quotes')], 4: [lit('texts/midsummer', 'mcq/midsummer')], 5: [lit('lesson/stagecraft', 'practice/drama')], 6: [lit('lesson/writer-effect', 'practice/reading')], 7: [lit('skills/unseen', 'practice/unseen')], 8: [lit('lesson/literary-essay', 'practice/writing')] },
    need: 1, unit: 'quiz checked', quiet: [3],   // topic 3's quotation practice saves nothing
    count: () => num(obj(obj(J('english-study-desk-v1')).activity).quizSubmissions),
  };

  /* ---------- Biology: the topic page, then exam practice on that topic ---------- */
  const BI = 'subjects/biology/index.html#';
  const bi = (n) => { const t = `t${String(n).padStart(2, '0')}`; return Object.assign(pg('', BI + t, `${BI}practice`), { t, qset: ['bio.pr', JSON.stringify({ topic: t, type: '' })], cards: `${BI}flashcards`, cset: ['bio.fcstart', JSON.stringify(t)] }); };
  const biology = {
    topics: each(Array.from({ length: 21 }, (_, i) => i + 1), (n) => [bi(n)]),
    need: 10, unit: 'questions',
    count: (pages, since) => { const m = obj(J('bio.practice')); return pages.reduce((n, x) => n + Object.keys(m).filter((id) => id.includes(`-${x.t}-`) && num(obj(m[id]).at) > since).length, 0); },
  };

  /* ---------- Chemistry (Quilio): lecture pages with "Check yourself" under the notes, and practice sets ---------- */
  const CH = 'subjects/chemistry/index.html?from=planner#';
  // how many questions each lecture page has
  const CHQ = { '1-1': 7, '1-2': 6, '2-1': 5, '2-2': 7, '2-3': 7, '2-4': 7, '2-5': 7, '2-6': 7, '2-7': 6, '3-1': 8, '3-2': 7, '3-3': 10, '4-1': 8, '4-2': 5, '5-1': 8, '6-1': 5, '6-2': 8, '6-3': 7, '6-4': 7, '7-1': 8, '7-2': 5, '7-3': 7, '8-1': 7, '8-2': 6, '8-3': 6, '8-4': 5, '8-5': 5, '9-1': 5, '9-2': 5, '9-3': 6, '9-4': 7, '9-5': 7, '9-6': 7, '10-1': 7, '10-2': 6, '10-3': 8, '11-1': 7, '11-2': 7, '11-3': 7, '11-4': 7, '11-5': 8, '11-6': 7, '11-7': 7, '11-8': 9, '12-1': 7, '12-2': 7, '12-3': 7, '12-4': 7, '12-5': 10 };
  const chT = (n, lecs) => Object.assign(pg('', `${CH}igcse-t${n}`, `${CH}practice-sets/igcse-t${n}`), { lecs: Array.from({ length: lecs }, (_, i) => `${n}-${i + 1}`), sets: `igcse-t${n}/`, video: `${CH}video/igcse-t${n}` });   // a whole topic
  const chL = (id, name) => Object.assign(pg(name || '', `${CH}ci-${id}`), { lecs: [id] });   // one lecture
  const chemistry = {
    topics: {
      0: [chT(1, 2)], 1: [chT(2, 7)], 2: [chL('3-1', 'Formulae'), chL('3-2', 'Relative masses')], 3: [chL('3-3')], 4: [chT(4, 2)], 5: [chT(5, 1)], 6: [chL('6-2')],
      7: [chL('6-3', 'Reversible reactions and equilibrium'), chL('6-4', 'Redox')], 8: [chL('7-1', 'Acids and bases'), chL('7-2', 'Oxides')], 9: [chL('7-3')], 10: [chT(8, 5)],
      11: [chL('9-1', 'Properties of metals'), chL('9-2', 'Uses of metals'), chL('9-3', 'Alloys'), chL('9-4', 'Reactivity series'), chL('9-5', 'Corrosion')], 12: [chL('9-6')], 13: [chT(10, 3)],
      14: [chL('11-1', 'Formulae and functional groups'), chL('11-2', 'Naming organic compounds'), chL('11-3', 'Fuels'), chL('11-4', 'Alkanes'), chL('11-5', 'Alkenes')],
      15: [chL('11-6', 'Alcohols'), chL('11-7', 'Carboxylic acids'), chL('11-8', 'Polymers')], 16: [chT(12, 5)],
    },
    need: (pages) => Math.min(10, sum(pages.flatMap((x) => x.lecs.map((id) => CHQ[id])))), unit: 'questions', deck: `${CH}flashcards`,
    // questions answered on the lecture pages since the link was opened, and ten for each practice set finished
    count: (pages, since) => {
      const L = obj(obj(J('gc.rec')).L), S = obj(J('qps.done'));
      return pages.reduce((n, x) => n + sum(x.lecs.map((id) => Object.values(obj(obj(L[`ci-${id}`]).q)).filter((v) => Array.isArray(v) && num(v[2]) > since).length))
        + (x.sets ? Object.keys(S).filter((k) => k.startsWith(x.sets) && num(obj(S[k]).at) > since).length * 10 : 0), 0);
    },
  };

  /* ---------- Physics (Twistor): one page per topic; the site remembers which pane to open ---------- */
  const PH = 'subjects/physics/index.html?from=planner#t-gcse-';
  const ph = (id, name) => Object.assign(pg(name || '', PH + id, PH + id), { id: `gcse-${id}`, nset: ['wl-pane', 'notes'], qset: ['wl-pane', 'practice'], cards: `subjects/physics/index.html?from=planner#cards-gcse-${id}` });
  const physics = {
    topics: {
      0: [ph('measurement')], 1: [ph('suvat')], 2: [ph('mass-weight')], 3: [ph('forces', 'Forces and Hooke’s law'), ph('moments', 'Moments')], 4: [ph('newton')],
      5: [ph('energy', 'Energy'), ph('work-power', 'Work and power'), ph('resources', 'Energy resources')], 6: [ph('pressure')], 7: [ph('particles')],
      8: [ph('expansion', 'Thermal expansion'), ph('shc', 'Specific heat capacity')], 9: [ph('heat-transfer')], 10: [ph('waves')], 11: [ph('reflection-refraction', 'Reflection and refraction'), ph('lenses', 'Lenses')],
      12: [ph('em-spectrum')], 13: [ph('sound')], 14: [Object.assign(ph('magnets'), { few: 3 })],
      15: [ph('static', 'Charge and fields'), ph('current-pd', 'Current and p.d.'), ph('circuits', 'Resistance'), ph('power-cost', 'Energy, power and cost')], 16: [ph('series-parallel')], 17: [ph('safety')],
      18: [ph('induction', 'Induction'), ph('electromagnets', 'Magnetic effect of a current'), ph('magnetism', 'Force on a conductor'), ph('motor', 'The d.c. motor'), ph('transformer', 'The transformer')],
      19: [ph('atom')], 20: [ph('radiation', 'Detecting radiation'), ph('radioactivity', 'Decay and half-life')], 21: [ph('earth-moon', 'The Earth and Moon'), ph('solar-system', 'The Solar System')], 22: [ph('stars', 'Stars'), ph('orbits', 'The Universe')],
    },
    need: (pages) => pages[0].few || 6, unit: 'questions',
    // the site keeps one result per question, so this counts questions tried for the first time
    count: (pages) => { const p = obj(obj(J('wl-learn')).p); return sum(pages.map((x) => Object.keys(obj(p[x.id])).length)); },
  };

  /* ---------- Computer Science: a lesson and a practice round per syllabus section ---------- */
  const CS = 'subjects/igcse-cs/index.html?from=planner#/topic/';
  const cs = (t, sub, from, to, name) => Object.assign(pg(name || '', `${CS}${t}/learn/${sub}`, `${CS}${t}/practice/${sub}`), { keys: Array.from({ length: to - from + 1 }, (_, i) => `${t}:${from + i}`), cards: `${CS}${t}/cards` });
  const csAll = (t, to) => Object.assign(pg('', `${CS}${t}/learn/${t}.1`, `${CS}${t}/practice/all`), { keys: Array.from({ length: to + 1 }, (_, i) => `${t}:${i}`), cards: `${CS}${t}/cards` });
  const computing = {
    topics: {
      0: [cs(1, '1.1', 0, 9)], 1: [cs(1, '1.2', 10, 16, 'Text, sound and images'), cs(1, '1.3', 17, 24, 'Storage and compression')], 2: [csAll(2, 23)], 3: [cs(3, '3.1', 0, 7)],
      4: [cs(3, '3.2', 8, 14, 'Input and output devices'), cs(3, '3.3', 15, 20, 'Data storage')], 5: [csAll(4, 21)], 6: [csAll(5, 24)], 7: [csAll(6, 22)],
      8: [cs(7, '7.1', 0, 3, 'Program development life cycle'), cs(7, '7.2', 4, 7, 'Decomposition, flowcharts and pseudocode')], 9: [cs(7, '7.3', 8, 11)],
      10: [cs(7, '7.4', 12, 15, 'Validation and verification'), cs(7, '7.5', 16, 18, 'Test data')], 11: [cs(7, '7.6', 19, 22, 'Trace tables'), cs(7, '7.7', 23, 25, 'Finding errors')],
      12: [cs(8, '8.1a', 0, 3, 'Variables and data types'), cs(8, '8.1b', 4, 8, 'Selection and iteration')], 13: [cs(8, '8.1d', 14, 17, 'Procedures and functions'), cs(8, '8.2', 18, 21, 'Arrays'), cs(8, '8.3', 22, 25, 'File handling')],
      14: [csAll(9, 22)], 15: [csAll(10, 23)],
    },
    need: (pages) => Math.min(5, sum(pages.map((x) => x.keys.length))), unit: 'right first time',
    // the site only saves a question answered correctly at the first try
    count: (pages) => { const m = obj(obj(J('fresh:igcse-cs:v1')).mcq); return sum(pages.map((x) => x.keys.filter((k) => m[k]).length)); },
  };

  /* ---------- Design & Technology: every multiple-choice question of the lesson ---------- */
  const DT = 'subjects/design-and-technology/index.html#';
  // the question ids of each lesson, as in the site's content files
  const DTQ = { 'des-process-brief': 'des-pb-1 des-pb-2 des-pb-3 des-pb-4 des-pb-5 des-pb-6 des-process-brief-m7 des-process-brief-m8', 'des-spec': 'des-sp-1 des-sp-2 des-sp-3 des-sp-4 des-sp-5 des-sp-6 des-spec-m7 des-spec-m8', 'des-research': 'des-rs-1 des-rs-2 des-rs-3 des-rs-4 des-rs-5 des-rs-6 des-research-m7 des-research-m8', 'des-ideas': 'des-id-1 des-id-2 des-id-3 des-id-4 des-id-5 des-id-6 des-id-7 des-id-8', 'des-develop': 'des-dv-1 des-dv-2 des-dv-3 des-dv-4 des-dv-5 des-dv-6 des-dv-7 des-dv-8', 'des-sketching': 'des-sk-1 des-sk-2 des-sk-3 des-sk-4 des-sk-5 des-sk-6 des-sk-7 des-sk-8', 'des-ortho': 'des-or-1 des-or-2 des-or-3 des-or-4 des-or-5 des-or-6 des-or-7 des-or-8 des-or-9', 'des-exploded-cad': 'des-ex-1 des-ex-2 des-ex-3 des-ex-4 des-ex-5 des-ex-6 des-ex-7 des-ex-8', 'des-anthro': 'des-an-1 des-an-2 des-an-3 des-an-4 des-an-5 des-an-7 des-an-6 des-anthro-m8', 'des-evaluate': 'des-ev-1 des-ev-2 des-ev-3 des-ev-4 des-ev-5 des-ev-6 des-ev-7 des-ev-8', 'des-sustain': 'des-su-1 des-su-2 des-su-3 des-su-4 des-su-5 des-su-6 des-su-7 des-su-8', 'des-aesthetics': 'des-ae-1 des-ae-2 des-ae-3 des-ae-4 des-ae-5 des-ae-6 des-aesthetics-m7 des-aesthetics-m8', 'mat-timber': 'mat-tb-1 mat-tb-2 mat-tb-3 mat-tb-4 mat-tb-5 mat-tb-6 mat-tb-7 mat-timber-m8', 'mat-hardwoods': 'mat-hw-1 mat-hw-2 mat-hw-3 mat-hw-4 mat-hw-5 mat-hw-6 mat-hw-7 mat-hardwoods-m8', 'mat-softwoods': 'mat-sw-1 mat-sw-2 mat-sw-3 mat-sw-4 mat-sw-5 mat-sw-6 mat-softwoods-m7 mat-softwoods-m8', 'mat-boards': 'mat-bd-1 mat-bd-2 mat-bd-3 mat-bd-4 mat-bd-5 mat-bd-6 mat-bd-7 mat-bd-8', 'mat-ferrous': 'mat-fe-1 mat-fe-2 mat-fe-3 mat-fe-4 mat-fe-5 mat-fe-6 mat-fe-7 mat-fe-8', 'mat-nonferrous': 'mat-nf-1 mat-nf-2 mat-nf-3 mat-nf-4 mat-nf-5 mat-nf-6 mat-nf-7 mat-nf-8', 'mat-thermo': 'mat-tp-1 mat-tp-2 mat-tp-3 mat-tp-4 mat-tp-5 mat-tp-6 mat-tp-7 mat-tp-8', 'mat-thermoset': 'mat-ts2-1 mat-ts2-2 mat-ts2-3 mat-ts2-4 mat-ts2-5 mat-ts2-6 mat-ts2-7 mat-ts2-8', 'mat-composites': 'mat-cp-1 mat-cp-2 mat-cp-3 mat-cp-4 mat-cp-5 mat-cp-6 mat-cp-7 mat-cp-8', 'mat-smart': 'mat-sm-1 mat-sm-2 mat-sm-3 mat-sm-4 mat-sm-5 mat-sm-6 mat-sm-7 mat-sm-8', 'mat-heat': 'mat-ht-1 mat-ht-2 mat-ht-3 mat-ht-4 mat-ht-5 mat-ht-6 mat-ht-7 mat-ht-8 mat-ht-9', 'mak-marking': 'mak-mark-1 mak-mark-2 mak-mark-3 mak-mark-4 mak-mark-5 mak-mark-6 mak-mark-7 mak-marking-m8', 'mak-cutting': 'mak-cut-1 mak-cut-2 mak-cut-3 mak-cut-4 mak-cut-5 mak-cut-6 mak-cut-7 mak-cutting-m8', 'mak-drill-turn': 'mak-dt-1 mak-dt-2 mak-dt-3 mak-dt-4 mak-dt-5 mak-dt-6 mak-dt-7 mak-dt-8', 'mak-forming': 'mak-frm-1 mak-frm-2 mak-frm-3 mak-frm-4 mak-frm-5 mak-frm-6 mak-frm-7 mak-frm-8', 'mak-casting': 'mak-cst-1 mak-cst-2 mak-cst-3 mak-cst-4 mak-cst-5 mak-cst-6 mak-cst-7 mak-casting-m8', 'mak-moulding': 'mak-mld-1 mak-mld-2 mak-mld-3 mak-mld-4 mak-mld-5 mak-mld-6 mak-mld-7 mak-moulding-m8', 'mak-joints': 'mak-jnt-1 mak-jnt-2 mak-jnt-3 mak-jnt-4 mak-jnt-5 mak-jnt-6 mak-jnt-7 mak-jnt-8', 'mak-components': 'mak-cmp-1 mak-cmp-2 mak-cmp-3 mak-cmp-4 mak-cmp-5 mak-cmp-6 mak-cmp-7 mak-cmp-8 mak-cmp-9', 'mak-heat-joining': 'mak-hj-1 mak-hj-2 mak-hj-3 mak-hj-4 mak-hj-5 mak-hj-6 mak-hj-7 mak-hj-8', 'mak-adhesives': 'mak-adh-1 mak-adh-2 mak-adh-3 mak-adh-4 mak-adh-5 mak-adh-6 mak-adh-7 mak-adhesives-m8', 'mak-finish-wood': 'mak-fw-1 mak-fw-2 mak-fw-3 mak-fw-4 mak-fw-5 mak-fw-6 mak-fw-7 mak-fw-8', 'mak-finish-metal': 'mak-fm-1 mak-fm-2 mak-fm-3 mak-fm-4 mak-fm-5 mak-fm-6 mak-fm-7 mak-fm-8', 'mak-technology': 'mak-tec-1 mak-tec-2 mak-tec-3 mak-tec-4 mak-tec-5 mak-tec-6 mak-tec-7 mak-tec-8 mak-tec-9', 'mak-safety': 'mak-saf-1 mak-saf-2 mak-saf-3 mak-saf-4 mak-saf-5 mak-saf-6 mak-saf-7 mak-saf-8', 'mak-production': 'mak-prd-1 mak-prd-2 mak-prd-3 mak-prd-4 mak-prd-5 mak-prd-6 mak-prd-7 mak-prd-8' };
  const dt = (id, name) => Object.assign(pg(name || '', DT + id), { ids: (DTQ[id] || '').split(' ').filter(Boolean), cards: `${DT}revise/cards/${{ des: 'design', mat: 'materials', mak: 'making' }[id.slice(0, 3)]}` });
  const design = {
    topics: {
      0: [dt('des-process-brief')], 1: [dt('des-spec')], 2: [dt('des-research')], 3: [dt('des-ideas')], 4: [dt('des-develop')], 5: [dt('des-sketching')],
      6: [dt('des-ortho', 'Orthographic projection'), dt('des-exploded-cad', 'Exploded views and CAD')], 7: [dt('des-anthro')], 8: [dt('des-evaluate')],
      9: [dt('des-sustain', 'Sustainability and the 6Rs'), dt('des-aesthetics', 'Aesthetics and function')],
      10: [dt('mat-timber', 'Timber'), dt('mat-hardwoods', 'Hardwoods'), dt('mat-softwoods', 'Softwoods'), dt('mat-boards', 'Manufactured boards')],
      11: [dt('mat-ferrous', 'Ferrous metals'), dt('mat-nonferrous', 'Non-ferrous metals and alloys')],
      12: [dt('mat-thermo', 'Thermoplastics'), dt('mat-thermoset', 'Thermosetting polymers')],
      13: [dt('mat-composites', 'Composites'), dt('mat-smart', 'Smart and modern materials')], 14: [dt('mat-heat')], 15: [dt('mak-marking')],
      16: [dt('mak-cutting', 'Holding and cutting'), dt('mak-drill-turn', 'Drilling and turning')],
      17: [dt('mak-forming', 'Bending and forming'), dt('mak-casting', 'Casting'), dt('mak-moulding', 'Moulding')],
      18: [dt('mak-joints', 'Wood joints'), dt('mak-components', 'Fittings and fasteners')],
      19: [dt('mak-heat-joining', 'Soldering, brazing and welding'), dt('mak-adhesives', 'Adhesives')],
      20: [dt('mak-finish-wood', 'Finishing woods'), dt('mak-finish-metal', 'Finishing metals and plastics')],
      21: [dt('mak-technology')], 22: [dt('mak-safety')], 23: [dt('mak-production')],
    },
    need: (pages) => sum(pages.map((x) => x.ids.length)), unit: 'questions',
    // a question counts once it has been answered after the link was opened
    count: (pages, since) => { const m = obj(J('dt.mcq')); return pages.reduce((n, x) => n + x.ids.filter((id) => num(obj(m[id]).last) > since).length, 0); },
  };

  /* ---------- Geography: three topics have a page so far ---------- */
  const geography = {
    topics: { 0: [Object.assign(pg('', 'subjects/geography.html#topic-1'), { n: 1 })], 8: [Object.assign(pg('', 'subjects/geography.html#topic-2'), { n: 2 })], 19: [Object.assign(pg('', 'subjects/geography.html#topic-3'), { n: 3 })] },
    need: 2, unit: 'practices marked', whole: true,
    count: (pages) => { const c = claims(); return sum(pages.map((x) => (c.some((s) => s.startsWith('Geography/') && s.endsWith(`/subjects/geography.html#topic-${x.n}`)) ? 1 : 0) + (c.includes(`Geography/recap:topic-${x.n}`) ? 1 : 0))); },
  };

  /* ---------- History: notes and a quiz for each key question ---------- */
  const HI = 'subjects/history.html#';
  const hi = (notes, quiz) => Object.assign(pg('', HI + notes, quiz ? `${HI}history-quiz/${quiz}` : ''), { q: quiz || '', cards: quiz ? `${HI}history-flashcards/${quiz}` : '' });
  const history = {
    topics: Object.assign(each(['versailles', 'league', 'outbreak-1939', 'cold-war', 'containment', 'eastern-europe'], (id) => [hi(`history-topic-${id}`, id)]), {
      6: [hi('history-topic-germany/section-1', 'germany')], 7: [hi('history-topic-germany/section-2', 'germany')], 8: [hi('history-topic-germany/section-3', 'germany')], 9: [hi('history-topic-germany/section-4', 'germany')],
      10: [pg('', `${HI}topic-2`, `${HI}history-source-skills`)], 11: [pg('', `${HI}topic-1`, null)],
    }),
    need: 10, unit: 'questions', quiet: [10, 11],   // the two skills topics are written answers
    count: (pages) => { const s = obj(obj(J('fresh.history.0470.v1')).quizStats); return sum(pages.map((x) => obj(s[x.q]).attempted)); },
  };

  /* ---------- Economics: the lesson, then multiple-choice practice on each syllabus point ---------- */
  const EC = 'subjects/economics/index.html#';
  const ecCards = (notes) => ({ cards: notes[0] === 'l' ? `${EC}${notes}/cards` : `${EC}flashcards` });
  const ec = (notes, codes) => (codes.length > 1 ? [Object.assign(pg('', EC + notes, null), ecCards(notes)), ...codes.map((c) => pg(c, '', `${EC}practice/followup/${c}`))] : [Object.assign(pg('', EC + notes, `${EC}practice/followup/${codes[0]}`), ecCards(notes))]);
  const economics = {
    topics: { 0: ec('c1', ['1.1', '1.3', '1.4']), 1: ec('l2873', ['2.1', '2.2', '2.3', '2.4', '2.5']), 2: ec('l2881', ['2.6', '2.7']), 3: ec('l2886', ['2.9', '2.10']), 4: ec('l2892', ['3.1', '3.2']), 5: ec('l2895', ['3.3']), 6: ec('l2902', ['3.4', '3.5', '3.6']), 7: ec('l2912', ['3.7']), 8: ec('l2914', ['4.1', '4.2']), 9: ec('l2919', ['4.3', '4.4']), 10: ec('l2922', ['4.5', '4.6']), 11: ec('l2929', ['4.7']), 12: ec('c5', ['5.1', '5.2', '5.3']), 13: ec('l2939', ['6.1', '6.2']), 14: ec('l2945', ['6.3', '6.4']) },
    need: 10, unit: 'questions',
    count: () => num(obj(J('econ.stats')).c),
  };

  /* ---------- Business: each lesson page has its notes and its questions ---------- */
  const BZ = 'subjects/business/learn/index.html#l';
  const bz = (id, name) => pg(name || '', BZ + id);
  const business = {
    topics: {
      0: [bz('1-1', 'Business activity and sectors'), bz('1-2', 'Enterprise, growth and size')], 1: [bz('1-3')], 2: [bz('1-4')], 3: [bz('2-4')], 4: [bz('2-2')], 5: [bz('2-1')], 6: [bz('2-3')], 7: [bz('3-1')], 8: [bz('3-2')],
      9: [bz('3-3', 'The marketing mix'), bz('3-4', 'Strategy and legal controls')], 10: [bz('4-1', 'Production and productivity'), bz('4-2', 'Technology and sustainable production')], 11: [bz('4-3')], 12: [bz('4-4')], 13: [bz('5-1')], 14: [bz('5-2')],
      15: [bz('5-3', 'The income statement'), bz('5-4', 'Financial position')], 16: [bz('5-4')], 17: [bz('6-1')], 18: [bz('6-3', 'Business and the environment'), bz('6-4', 'Ethics and pressure groups')], 19: [bz('6-2')],
    },
    need: 5, unit: 'questions', deck: 'subjects/business/learn/index.html#flashcards',
    count: () => num(obj(J('biz.stats')).c),
  };

  /* ---------- Sociology: the topic page lists its lectures, each with notes and five questions ---------- */
  const sociology = {
    topics: each([1, 2, 3, 4, 5, 6, 7], (n) => [pg('', `subjects/sociology/index.html#igcse-t${n}`)]),
    need: 10, unit: 'questions', deck: 'subjects/sociology/index.html#flashcards',
    count: () => num(obj(J('soc.stats')).c),
  };

  /* ---------- Physical Education (AQA 8582): a topic's notes, then its quick quiz (12 questions a go) ---------- */
  const PE = 'subjects/physical-education/index.html#/t/';
  const PEN = { skeleton: 'Skeletal system', joints: 'Joints and movement', heart: 'Cardiovascular system', breathing: 'Respiratory system', energy: 'Aerobic and anaerobic exercise',
    effects: 'Effects of exercise', levers: 'Lever systems', planes: 'Planes and axes', fitness: 'Components of fitness', testing: 'Fitness testing', training: 'Principles and methods of training',
    injury: 'Injury, warm up and cool down', skills: 'Skill classification', goals: 'Goal setting', info: 'Information processing', engagement: 'Participation', commercial: 'Commercialisation',
    ethics: 'Ethical issues', health: 'Health and well-being', diet: 'Diet and hydration' };
  const pe = (id) => pg(PEN[id] || '', PE + id, PE + id + '/quiz');
  const physical = {
    topics: each([['skeleton', 'joints'], ['muscles'], ['heart', 'breathing'], ['energy', 'effects'], ['levers', 'planes'], ['fitness', 'testing'], ['training', 'injury'],
      ['skills', 'goals', 'info'], ['mental'], ['engagement', 'commercial', 'ethics'], ['health', 'diet'], ['data']], (ids) => ids.map(pe)),
    need: 12, unit: 'questions',
    count: () => sum(Object.values(obj(J('fresh:pe:aqa:quiz'))).map((v) => 12 * num(obj(v).tries))),
  };

  /* ---------- Music: a chapter to read, then rounds of ten in the Quiz room ---------- */
  const MU = 'subjects/music/#';
  const mu = (id, name, quiz) => Object.assign(pg(name || '', MU + id, `${MU}quiz.${quiz || id}`), { q: quiz || id });
  const music = {
    topics: {
      0: [mu('staff', 'The staff'), mu('keys', 'Keys and scales')], 1: [mu('harmony')], 2: [mu('sound')], 3: [mu('baroque', 'Baroque'), mu('classical', 'Classical'), mu('romantic', 'Romantic')],
      4: [pg('', `${MU}areas`, null)], 5: [mu('world', 'Ensembles', 'ensemble'), Object.assign(pg('Dance', '', `${MU}quiz.dance`), { q: 'dance' })], 6: [mu('form', 'Form'), mu('rhythm', 'Rhythm')],
    },
    need: 10, unit: 'questions', quiet: [4],
    count: (pages) => { const s = obj(J('score-room-quiz')); return sum(pages.map((x) => obj(s[x.q]).n)); },
  };

  /* ---------- Co-ordinated Sciences: a lesson and a practice tab for each syllabus topic ---------- */
  const CO = 'subjects/coordinated-science/index.html?from=planner#/';
  const co = (id) => Object.assign(pg('', `${CO}topic/${id}/learn`, `${CO}topic/${id}/practice`), { id, cards: `${CO}topic/${id}/cards` });
  const coordsci = {
    topics: Object.assign(each(['B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9', 'B10', 'B11', 'B12', 'B13', 'B14', 'B15', 'B16', 'B17', 'B18', 'B19', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'C9', 'C10', 'C11', 'C12', 'P1', 'P2', 'P3', 'P4', 'P5', 'P6'], (id) => [co(id)]), { 37: [pg('', `${CO}practicals`, null)] }),
    need: 8, unit: 'questions right', whole: true, quiet: [37],   // the practicals page has no score to read
    // the site saves each multiple-choice question answered correctly as 'B1:0'
    count: (pages) => { const m = obj(obj(J('fresh:coordsci:v1')).mcq); return sum(pages.map((x) => Object.keys(m).filter((k) => m[k] && k.startsWith(`${x.id}:`)).length)); },
  };

  window.FRESH_PLANNER_LINKS = { maths, addmaths, english, literature, biology, chemistry, physics, cs: computing, dt: design, geography, history, economics, business, sociology, pe: physical, music, coordsci };
})();
