// Fresh · what needs another go, across every subject: questions answered wrong, and flashcards that are due.
// Each subject site keeps these its own way; the readers below turn them into one list. Read only: nothing is changed
// on a site, and nothing is sent anywhere. Used by the Dashboard (dashboard.js).
//
//   FreshReview.mistakes()  [{ sub, text, topic, at (ms or 0), href }]   questions still wrong
//   FreshReview.cards()     [{ sub, due, week, total, href, pre, label }] flashcard decks: due now, due in 7 days, all
//                            label: which deck, where a subject has more than one
//                            pre: [key, value] to save before opening href, where a site reads its deck from storage
// sub is the homepage's subject id (fresh-progress.js). A site that keeps no record adds nothing.
// When a site changes how it saves these, change its reader here (and the Planner if its keys change: AGENTS.md).
(() => {
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  const arr = v => (Array.isArray(v) ? v : []);
  const DAY = 864e5;
  const now = () => Date.now();
  const dayMs = k => { const [y, m, d] = String(k).split('-').map(Number); return y ? new Date(y, m - 1, d).getTime() : 0; };
  // a readable line from stored question text: no TeX markup, no extra spaces, not too long
  const plain = s => String(s || '')
    .replace(/\$\$?|\\\(|\\\)|\\\[|\\\]/g, '')
    .replace(/\\(text|mathrm|mathbf|operatorname)\{([^}]*)\}/g, '$2')
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
    .replace(/\\[,;:! ]/g, ' ').replace(/\\(times|cdot)/g, '×').replace(/\\(degree|circ)/g, '°').replace(/\\[a-zA-Z]+/g, '').replace(/[{}]/g, '')
    .replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 220);

  // topic names from the Planner's links (page id -> topic name), once they are loaded (FreshProgress.load)
  let names = null;
  function topicName(planSid, pageId) {
    if (!pageId) return '';
    if (!names) {
      const L = window.FRESH_PLANNER_LINKS, S = window.FRESH_REVISION_SUBJECTS || [];
      if (!L) return '';   // not loaded yet: asked again on the next draw
      names = {};
      Object.entries(L).forEach(([sid, l]) => {
        const subj = S.find(s => s.id === sid);
        Object.entries(l.topics || {}).forEach(([i, pages]) => (pages || []).forEach(p => {
          const n = p.name || (subj && subj.topics[i] ? subj.topics[i].split(' | ')[0] : '');
          [p.id, p.t, p.task, ...(Array.isArray(p.ids) ? p.ids : [])].filter(Boolean).forEach(id => { (names[sid] = names[sid] || {})[id] = n; });
        }));
      });
    }
    return (names[planSid] || {})[pageId] || '';
  }
  const pretty = id => String(id || '').replace(/^(ig|am|ma|fm|gcse)-/, '').replace(/[-_]+/g, ' ').replace(/^\w/, c => c.toUpperCase());

  // ---------- questions still wrong ----------
  const M = [
    // Elements: the "My mistakes" set (a full-marks answer takes a question out), opened as the site's own list
    () => {
      const set = arr(read('el-sets')).find(s => s && s.id === 'mistakes');
      return arr(set && set.items).map(it => {
        const lesson = it.k === 'bank' ? String(it.q || '').split(':')[0] : it.t;
        const topic = topicName('maths', lesson) || topicName('addmaths', lesson) || pretty(lesson);
        return { sub: 'mathematics', text: '', topic, at: 0, href: 'subjects/elements/#plan/sets/mistakes' };
      });
    },
    // Physics: wrong and partly right answers, with the question; three right answers in a row fix one
    () => Object.values(obj(obj(read('wl-mist')).m)).filter(e => e && !e.fixed).map(e => ({
      sub: 'physics', text: plain(e.q), topic: topicName('physics', e.tid) || pretty(e.tid), at: +e.last || +e.at || 0,
      href: `subjects/physics/index.html#mistakes-${e.tid}`, part: e.v === 'partial',
    })),
    // Chemistry: a question missed at least once whose last answer was wrong
    () => {
      const out = [];
      Object.entries(obj(obj(read('gc.rec')).L)).forEach(([lec, e]) => Object.entries(obj(e && e.q)).forEach(([k, p]) => {
        if (Array.isArray(p) && p[3] > 0 && !p[0]) out.push({ sub: 'chemistry', text: '', topic: chemTitle(lec), at: +p[2] || 0, href: `subjects/chemistry/index.html#mistakes`, lec });
      }));
      return out;
    },
    // Biology: mistakes not yet marked resolved
    () => Object.values(obj(obj(read('fresh-biology-v1')).mistakes)).filter(m => m && !m.resolved).map(m => {
      const t = (String(m.id).match(/t(\d\d)/) || [])[1];
      return { sub: 'biology', text: '', topic: t ? topicName('biology', 't' + t) : '', at: +m.last || 0, href: 'subjects/biology/index.html#mistakes' };
    }),
    // Computer Science guided practice: answers under 60% waiting to come back
    () => arr(obj(read('fresh:igcse-cs:guided:v1')).redo).map(r => { const t = String(r.id || '').split(':')[1] || ''; return { sub: 'computer-science', text: '', topic: /^\d+$/.test(t) ? `Topic ${t}` : pretty(t), at: 0, href: 'subjects/igcse-cs/#/guided' }; }),
    // English: the Mistake notebook (notes the student keeps)
    () => arr(read('fresh-english-0500:mistakes')).filter(m => m && !m.resolved).map(m => ({ sub: 'first-language-english', text: plain(m.excerpt || m.next || m.feedback), topic: m.skill || '', at: 0, href: 'subjects/english-language.html#notebook' })),
    // Literature: every multiple-choice question still wrong (english-study-desk/mistakes.js)
    () => Object.values(obj(read('english-study-desk:mistakes'))).filter(m => m && m.q && Array.isArray(m.options)).map(m => ({ sub: 'literature-in-english', text: plain(m.q), topic: m.where || '', at: +m.at || 0, href: 'english-study-desk/index.html#mistakes' })),
    // History: quiz questions still wrong (a right answer deletes one)
    () => Object.values(obj(obj(read('fresh.history.0470.v1')).quizMistakes)).map(m => ({ sub: 'history', text: plain(m && m.question), topic: pretty(m && m.id), at: 0, href: 'subjects/history.html#history-quiz/missed' })),
    // Design & Technology: multiple choice questions whose last answer was wrong
    () => Object.entries(obj(read('dt.mcq'))).filter(([, r]) => r && r.lastOk === false).map(([id, r]) => ({ sub: 'design-and-technology', text: '', topic: topicName('dt', id) || '', at: +r.last || 0, href: 'subjects/design-and-technology/index.html#practise/mcq/mistakes' })),
    // Music: the latest try at a question was short of full marks
    () => {
      const latest = {};
      arr(read('score-room-question-bank-v1')).forEach(e => { if (!e) return; const k = JSON.stringify([e.section, e.question]); if (!latest[k] || (+e.time || 0) > (+latest[k].time || 0)) latest[k] = e; });
      return Object.values(latest).filter(e => +e.earned < +e.max).map(e => ({ sub: 'music', text: plain(e.question), topic: e.section || '', at: +e.time || 0, href: 'subjects/music/#review' }));
    },
    // Economics: the revision lab's mistakes (a right answer deletes one)
    () => Object.values(obj(read('ecbiz-revision-mistakes'))).map(m => ({ sub: 'economics', text: plain(m && m.text), topic: '', at: 0, href: `subjects/economics/index.html${m && /^#/.test(m.href) ? m.href : '#tool/revision-mistakes'}` })),
    // Business: questions missed until answered right on two different days
    // (an older save is an array of ids), and the Boss battle's review list; the section is read from the id as the site does
    () => {
      const SEC = ['', 'Understanding business activity', 'People in business', 'Marketing', 'Operations management', 'Financial information and decisions', 'External influences on business activity'];
      const sec = id => SEC[+((/^\s*([1-6])(?:\.|\s|$)/.exec(id) || /(?:^|_)U([1-6])(?:_|$)/i.exec(id) || /(?:^|_)S(?:EC(?:TION)?)?([1-6])(?:_|$)/i.exec(id) || [])[1] || 0)] || '';
      const w = read('ecbiz_mcq_wrong'), W = Array.isArray(w) ? Object.fromEntries(w.filter(x => typeof x === 'string').map(id => [id, {}])) : obj(w), Rv = obj(read('ecbiz_mcq_review'));
      const out = Object.entries(W).filter(([, m]) => m).map(([id, m]) => ({ sub: 'business', text: '', topic: sec(id), at: +m.missedAt || 0, href: 'subjects/business/learn/index.html#tool/drill/wrong' }));
      Object.entries(Rv).forEach(([id, m]) => { if (m && typeof m === 'object' && !W[id]) out.push({ sub: 'business', text: plain(m.question), topic: SEC[+m.unit] || sec(id), at: +m.missedAt || 0, href: 'subjects/business/learn/index.html#tool/review' }); });
      return out;
    },
    // SAT: the last answer was wrong (older answers kept only as "tried" in the progress record count too, as on the site)
    () => {
      const a = obj(read('fresh-sat-attempts-v1')), p = obj(read('fresh-sat-progress-v2'));
      return [...new Set([...Object.keys(a), ...Object.keys(p)])].filter(id => (a[id] ? a[id].last === 'w' : p[id] === 'tried'))
        .map(id => ({ sub: 'sat', text: '', topic: pretty(id.replace(/-\d+$/, '')), at: 0, href: 'subjects/sat/#dashboard' }));
    },
    // GCSE PE: the review list
    () => arr(read('fresh:pe:aqa:missed')).map(k => String(k).split('|')[0]).map(id => ({ sub: 'gcse-pe', text: '', topic: topicName('pe', id) || pretty(id), at: 0, href: 'subjects/physical-education/index.html#/review' })),
    // Beyond: the last answer was wrong
    () => {
      const out = [];
      Object.entries(obj(obj(read('bx.rec')).L)).forEach(([lec, e]) => Object.values(obj(e && e.q)).forEach(p => { if (Array.isArray(p) && p[0] === 0) out.push({ sub: 'beyond', text: '', topic: pretty(lec), at: +p[2] || 0, href: `beyond/#${lec}` }); }));
      return out;
    },
  ];

  // Chemistry's lecture titles (data/tree.json), fetched once when there is a Chemistry mistake to name
  let chem = null, chemAsked = false;
  function chemTitle(lec) {
    if (chem) return chem[lec] || pretty(lec);
    if (!chemAsked) {
      chemAsked = true;
      fetch('subjects/chemistry/data/tree.json').then(r => r.json()).then(t => {
        chem = {};
        arr(t.stages).forEach(s => arr(s.topics).forEach(tp => arr(tp.lectures).forEach(l => { chem[l.id] = l.title; })));
        document.dispatchEvent(new Event('fresh-review'));
      }).catch(() => {});
    }
    return pretty(lec);
  }

  function mistakes() {
    const out = [];
    M.forEach(f => { try { out.push(...f()); } catch { /* one site's record could not be read: the rest still show */ } });
    return out;
  }

  // ---------- flashcards that are due ----------
  // a deck from a map of cards; due(card) gives its due time in ms (or null for a card with none)
  const deck = (sub, cards, due, href, pre, label) => {
    const t = now(); let n = 0, w = 0, total = 0;
    cards.forEach(c => { const d = due(c); if (d == null) return; total++; if (d <= t) n++; else if (d <= t + 7 * DAY) w++; });
    return total ? { sub, due: n, week: w, total, href, pre, label } : null;
  };
  const C = [
    // Elements (fresh-revise.js): the lesson with most cards due opens
    () => {
      const c = obj(obj(read('el-rv')).c), by = {};
      Object.entries(c).forEach(([id, v]) => { if (v && +v.d <= now()) { const l = id.split(':')[1]; by[l] = (by[l] || 0) + 1; } });
      const top = Object.entries(by).sort((a, b) => b[1] - a[1])[0];
      return deck('mathematics', Object.values(c), v => (v ? +v.d : null), top ? `subjects/elements/#t/${top[0]}/revise/cards` : 'subjects/elements/#study');
    },
    () => deck('physics', Object.values(obj(obj(read('wl-cards')).s)), v => (v ? +v.d : null), 'subjects/physics/index.html#cards-due'),
    () => deck('chemistry', Object.entries(obj(read('gc.rev'))).filter(([k]) => k !== '_p').map(([, v]) => v), v => (Array.isArray(v) ? +v[1] : null), 'subjects/chemistry/index.html#flashcards'),
    () => deck('biology', Object.values(obj(obj(read('fresh-biology-v1')).reviews)), v => (v ? +v.due : null), 'subjects/biology/index.html#flashcards', ['bio.fcstart', JSON.stringify('due')]),
    () => deck('coordinated-science', Object.entries(obj(read('fresh:coordsci:rev'))).filter(([k]) => k !== '_p').map(([, v]) => v), v => (Array.isArray(v) ? +v[1] : null), 'subjects/coordinated-science/index.html#/revise'),
    () => deck('computer-science', Object.entries(obj(read('fresh:igcse-cs:rev'))).filter(([k]) => k !== '_p').map(([, v]) => v), v => (Array.isArray(v) ? +v[1] : null), 'subjects/igcse-cs/#/revise'),
    // Economics has two: the site's flashcards (#flashcards) and the revision lab's review (#tool/flashcard-review)
    () => deck('economics', Object.values(obj(read('econ.cards'))), v => (v ? +v.due : null), 'subjects/economics/index.html#flashcards', null, 'Flashcards'),
    () => deck('economics', Object.values(obj(read('ecbiz-revision-flashcard-review'))), v => (v && v.due != null ? +v.due : null), 'subjects/economics/index.html#tool/flashcard-review', null, 'Revision lab'),
    () => deck('business', Object.values(obj(read('biz.cards'))), v => (v ? +v.due : null), 'subjects/business/learn/index.html#flashcards'),
    () => deck('design-and-technology', Object.values(obj(read('dt.cards'))), v => (v ? +v.due : null), 'subjects/design-and-technology/index.html#revise/cards'),
    () => deck('history', Object.values(obj(obj(read('fresh.history.0470.v1')).flashcardRatings)), v => (v ? +v.due : null), 'subjects/history.html#history-flashcards/due'),
    // Literature (subjects/fresh-cards.js, storeKey lit-cards): cards rated at least once, due in ms
    () => deck('literature-in-english', Object.values(obj(read('lit-cards'))), v => (v ? +v.due : null), 'english-study-desk/index.html#cards'),
    () => deck('chinese', Object.values(obj(read('xy.cards'))), v => (v ? +v.due : null), 'subjects/mandarin/index.html#flashcards'),
  ];
  function cards() {
    const out = [];
    C.forEach(f => { try { const d = f(); if (d) out.push(d); } catch { /* skip a site that could not be read */ } });
    return out;
  }

  // ---------- Elements' "Welcome back" questions due today (a spaced question per lesson studied) ----------
  function welcomeBack() {
    const n = new Date(), t = new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime();
    // as EL.back.due() does: every studied lesson (el-rev) without a question yet starts one at its review date
    const BK = Object.assign({}, obj(read('el-back')));
    Object.entries(obj(read('el-rev'))).forEach(([id, r]) => { if (!BK[id] && r) BK[id] = { need: 2, done: 0, due: r.due }; });
    return Object.values(BK).filter(o => o && +o.done < +o.need && (!o.due || dayMs(o.due) <= t)).length;
  }

  window.FreshReview = { mistakes, cards, welcomeBack };
})();
