/* Xinyu: what the student is learning. Asked once ("What are you learning?"), kept in xy.track, changed any time.
   Three courses (First Language 0509, Second Language 0523, Mandarin as a foreign language 0547) and three years (9, 10, 11).
   The course decides which parts the site shows first; the year decides the path of lessons on the home page. */
(function () {
  'use strict';
  const KEY = 'xy.track';
  const TRACKS = {
    fl: { name: 'First Language', zh: '母语', code: '0509', course: 'Cambridge IGCSE First Language Chinese 0509',
      who: 'Chinese is your home language. Close reading, directed writing, 文言文 and composition.',
      stages: ['fl'],
      papers: { title: 'Two papers, half each.', sub: 'Cambridge IGCSE First Language Chinese 0509, for exams in 2026 and 2027. Answers in simplified or traditional characters.',
        list: [['1', 'Reading, Directed Writing and Classical Chinese', '2 hours 15 minutes · 60 marks · 50%', 'A story of about 1000 characters (23), directed writing from two passages (25) and a Ming dynasty passage (12).', 'fl-1-1'],
          ['2', 'Writing', '2 hours · 50 marks · 50%', 'Two compositions of about 400–600 characters: argue or discuss, then describe or narrate.', 'fl-4-1']] },
      y9: ['fl-5-1', 'fl-5-2', 'fl-1-1', 'fl-1-2', 'fl-4-2', 'fl-4-3', 'fl-3-1', 'fl-3-2'],
      y11: ['fl-2-2', 'fl-1-2', 'fl-1-3', 'fl-3-3', 'fl-4-1', 'fl-4-3', 'fl-5-1', 'fl-2-1'] },
    sl: { name: 'Second Language', zh: '二语', code: '0523', course: 'Cambridge IGCSE Chinese as a Second Language 0523',
      who: 'You speak Chinese well and study it as a second language. Exam technique, range and accuracy.',
      stages: ['sl', 'grammar', 'topics'],
      papers: { title: 'Reading and writing, listening, speaking.', sub: 'Cambridge IGCSE Chinese as a Second Language 0523, for exams in 2026 and 2027. Every recording is heard twice.',
        list: [['1', 'Reading and Writing', '2 hours · 60 marks · 60%', 'A form, short answers, matching, a 100–120 character email and 250–300 characters.', 'sl-1-1'],
          ['2', 'Listening', 'About 35–45 minutes · 30 marks · 20%', 'Short answers, gap-fill, correcting notes and a discussion.', 'sl-3-1'],
          ['3', 'Speaking', 'About 10–13 minutes · 60 marks · 20%', 'A 2–3 minute presentation, a talk about it, then a general conversation.', 'sl-4-1']] },
      y9: ['sl-6-1', 'sl-2-3', 'sl-1-1', 'sl-5-1', 'sl-5-2', 'g-1-1', 'g-1-2', 'g-2-1', 'g-3-1', 'g-5-1', 'sl-2-1', 'sl-4-1'],
      y11: ['sl-2-2', 'sl-2-1', 'sl-1-2', 'sl-1-1', 'sl-3-1', 'sl-3-2', 'sl-4-1', 'sl-4-2', 'sl-6-1', 'sl-2-3'] },
    fo: { name: 'Foreign Language', zh: '外语', code: '0547', course: 'Cambridge IGCSE Mandarin Chinese 0547',
      who: 'You are learning Mandarin as a new language. Sounds, characters, topics and grammar.',
      stages: ['found', 'topics', 'grammar', 'exam'],
      papers: { title: 'Four papers, a quarter each.', sub: 'Cambridge IGCSE Mandarin Chinese 0547, for exams in 2025 to 2027. Every paper has its own lesson, with the tasks, the marks and how to earn them.',
        list: [['1', 'Listening', 'About 40 minutes · 30 marks', 'Multiple choice and matching. You hear everything twice.', 'e-1-1'], ['2', 'Reading', '1 hour 15 minutes · 40 marks', 'Multiple choice, matching and short answers in Chinese.', 'e-1-2'], ['3', 'Speaking', 'About 10 minutes · 40 marks', 'One role play, then conversations on two topics.', 'e-2-1'], ['4', 'Writing', '1 hour 15 minutes · 45 marks', 'A form, about 80–100 characters, then about 150.', 'e-3-1']] },
      y9: ['f-1-1', 'f-1-2', 'f-2-1', 'f-2-2', 'f-3-1', 'f-3-2', 'f-3-3', 'a-1', 'a-2', 'b-1', 'b-2', 'b-4', 'g-1-1', 'g-3-1'],
      y11: ['e-1-1', 'e-1-2', 'e-2-1', 'e-2-2', 'e-3-1', 'e-3-2', 'g-5-1', 'g-4-1', 'g-2-1', 'g-1-1'] },
  };
  const YEARS = { 9: 'Year 9', 10: 'Year 10', 11: 'Year 11' };
  const YEAR_NOTE = { 9: 'Building up to IGCSE: the skills and words first.', 10: 'The IGCSE course, part by part.', 11: 'Exam year: the papers and what earns the marks first.' };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const read = () => { try { const t = JSON.parse(localStorage.getItem(KEY) || 'null'); return t && TRACKS[t.lang] && YEARS[t.year] ? t : null; } catch (e) { return null; } };
  const write = t => { try { localStorage.setItem(KEY, JSON.stringify(t)); } catch (e) { } };
  const skipped = () => { try { return sessionStorage.getItem(KEY + '.skip') === '1'; } catch (e) { return false; } };

  const api = {
    TRACKS, YEARS,
    get: read, set: (lang, year) => write({ lang, year }),
    info() { const t = read(); return t ? { ...t, ...TRACKS[t.lang], yearName: YEARS[t.year], yearNote: YEAR_NOTE[t.year] } : null; },
    // the parts to show, the student's own course first
    order(stages) { const t = read(); if (!t) return stages; const mine = TRACKS[t.lang].stages; return mine.map(id => stages.find(s => s.id === id)).filter(Boolean); },
    others(stages) { const t = read(); if (!t) return []; const mine = TRACKS[t.lang].stages; return stages.filter(s => !mine.includes(s.id)); },
    // the lessons in the order this year should take them
    path(BY, stages) {
      const t = read(); if (!t) return [];
      const T = TRACKS[t.lang], ids = t.year === 9 ? T.y9 : t.year === 11 ? T.y11 : null;
      if (ids) return ids.map(id => BY[id]).filter(Boolean);
      return T.stages.flatMap(id => (stages.find(s => s.id === id) || { all: [] }).all);
    },
    needsAsk: () => !read() && !skipped(),
    // the question, as a dialog: which Chinese, which year
    ask(onDone) {
      let d = document.getElementById('trkAsk');
      if (d) d.remove();
      const t = read() || {}; let lang = t.lang || '', year = t.year || 0;
      d = document.createElement('dialog'); d.id = 'trkAsk'; d.className = 'trk'; d.setAttribute('aria-labelledby', 'trkTitle');
      d.innerHTML = `<form method="dialog" class="trk-in">
        <p class="kicker">Xinyu · 新语</p><h2 id="trkTitle">What are you learning?</h2><p class="trk-sub">So Xinyu shows you the right course and the right lessons first. You can change it any time.</p>
        <fieldset><legend>Which Chinese?</legend><div class="trk-langs">${Object.entries(TRACKS).map(([k, T]) => `<button type="button" class="trk-opt" data-lang="${k}" data-zh="${T.zh}" aria-pressed="${lang === k}"><b>${T.name} <span lang="zh-CN">${T.zh}</span></b><small>IGCSE ${T.code}</small><span>${esc(T.who)}</span></button>`).join('')}</div></fieldset>
        <fieldset><legend>Which year are you in?</legend><div class="trk-years">${Object.entries(YEARS).map(([k, n]) => `<button type="button" class="trk-yr" data-year="${k}" aria-pressed="${+k === year}">${n}</button>`).join('')}</div></fieldset>
        <div class="trk-go"><button type="submit" class="btn" value="ok" disabled>Show my course</button><button type="submit" class="trk-skip" value="skip">Not now, show everything</button></div>
        <p class="trk-hint">Not sure if you are second or foreign language? Pick the one your class is entered for, or take the <a href="#level">level test</a>. In Year 12 or 13? Open <a href="#a-level">A Level</a>.</p></form>`;
      document.body.append(d);
      const go = d.querySelector('[value="ok"]');
      const sync = () => { d.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang))); d.querySelectorAll('[data-year]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.year === year))); go.disabled = !(lang && year); };
      d.addEventListener('click', e => { const b = e.target.closest('[data-lang],[data-year]'); if (b) { if (b.dataset.lang) lang = b.dataset.lang; else year = +b.dataset.year; sync(); } if (e.target.closest('a[href^="#"]')) d.close('skip'); });
      d.addEventListener('close', () => {
        if (d.returnValue === 'ok' && lang && year) write({ lang, year });
        else try { sessionStorage.setItem(KEY + '.skip', '1'); } catch (e) { }
        d.remove(); if (onDone) onDone(read());
      });
      sync();
      try { d.showModal(); } catch (e) { d.setAttribute('open', ''); }
    },
  };
  window.XYTrack = api;
})();
