/* Blueprint "Exams & mocks": every exam and mock tool in one place, with a countdown to the student's mocks and a
   four-step plan that lights up the step to do now. Route: #exams (also #exam, #mocks).
   The mock date is saved on this device only (dt.mockdate). The real papers' times and marks come from
   site/content/papers.json through mock.js, so nothing here is typed in twice. */
import { esc, plural, ARROW, store, KEYS, EDITIONS, ed, lessonsNow, mcqMap, mcqNow, writtenMap, writtenNow } from './core.js?v=11';
import { head } from './ui.js?v=11';
import { loadPapers } from './mock.js?v=11';

const DKEY = 'dt.mockdate';
/* GIS Year 11 mocks: second to third week of January 2027 (used until a student sets their own date) */
const SCHOOL_MOCKS = { '2027': { from: '2027-01-11', to: '2027-01-22', label: 'GIS mocks: 11 to 22 January 2027' } };
/* Cambridge June 2027 final timetable: Malaysia is in administrative zone 5 or 6; both have the same days,
   zone 5 in the morning (9:00) and zone 6 in the afternoon (13:00). Check your own timetable with the school. */
const REAL = { '2027': [
  { d: '2027-05-10', t: 'Paper 1 · Product Design', code: '0445/13', len: '1 hour 15 minutes' },
  { d: '2027-05-28', t: 'Paper 3 · Resistant Materials', code: '0445/33', len: '1 hour' } ] };
const PP = [
  ['https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-design-and-technology-0445/past-papers/', 'Cambridge International', 'The official 0445 page: specimen papers and recent papers.'],
  ['https://pastpapers.papacambridge.com/papers/caie/igcse-design-and-technology-0445', 'PapaCambridge', 'Question papers, mark schemes, inserts and examiner reports by year.'],
  ['https://pastpapers.co/caie/igcse/design-and-technology-0445/', 'PastPapers.co', 'Every session in folders, including the newest papers.'],
  ['https://www.savemyexams.com/igcse/design-and-technology/cie/past-papers/paper-1/', 'Save My Exams · Paper 1', 'Paper 1 Product Design papers with mark schemes.'],
  ['https://www.savemyexams.com/igcse/design-and-technology/cie/past-papers/paper-3/', 'Save My Exams · Paper 3', 'Paper 3 Resistant Materials papers with mark schemes.'] ];
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
const VIDS = [
  ['https://www.youtube.com/watch?v=Uf3BkDD_6LE', 'One hour of D&T revision', 'Mr Ridley Design & Technology: materials, tools, joining, sustainability and workshop safety in one go.'],
  [yt('IGCSE design technology hardwoods softwoods manufactured boards'), 'Timbers and boards', 'Hardwoods, softwoods, seasoning and manufactured boards.'],
  [yt('GCSE design technology ferrous non-ferrous metals heat treatment annealing hardening tempering'), 'Metals and heat treatment', 'Ferrous, non-ferrous, alloys, annealing, hardening and tempering.'],
  [yt('GCSE design technology injection moulding vacuum forming blow moulding explained'), 'Plastics and moulding', 'Thermoplastics, thermosets, injection moulding and vacuum forming.'],
  [yt('GCSE design technology wood joints explained'), 'Wood joints', 'How each joint is cut and where it is used.'],
  [yt('IGCSE design technology paper 1 design question sketching annotation'), 'The Paper 1 design question', 'Sketching, annotating and evaluating ideas under time.'] ];
const DAY = 864e5;
const pct = (s, m) => Math.round((+s || 0) / Math.max(1, +m || 1) * 100);
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
const parseDay = s => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]).getTime() : null; };
const nice = t => new Date(t).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

/* which step to do now, from the days left (or from what has been done when there is no date) */
function stepNow(left, done) {
  if (left == null) return done.mocks ? 4 : done.written || done.papers ? 3 : done.read ? 2 : 1;
  if (left < 0) return 2;          // mocks are over: fix what they showed up
  if (left <= 4) return 4;
  if (left <= 14) return 3;
  if (left <= 28) return 2;
  return 1;
}

export function vExams(view) {
  document.title = 'Exams & mocks · Blueprint';
  const e = ed(), E = EDITIONS[e];
  const L = lessonsNow(), R = store.get(KEYS.read, {}), read = L.filter(l => R[l.id]).length;
  const M = mcqMap(), qs = mcqNow(), tried = qs.filter(q => M[q.id]).length;
  const W = writtenMap(), wq = writtenNow().filter(q => (W[q.id] || []).length).length;
  const P = store.get(KEYS.papers, []), MK = store.get(KEYS.mocks, []);
  const done = { read, tried, written: wq, papers: P.length, mocks: MK.length };
  const own = parseDay(store.get(DKEY, '')), SM = SCHOOL_MOCKS[e], date = own != null ? own : SM ? parseDay(SM.from) : null, left = date == null ? null : Math.round((date - today()) / DAY);
  const now = stepNow(left, done);
  const bestMock = MK.length ? Math.max(...MK.map(x => pct(x.score, x.max))) : null;

  const STEPS = [
    { n: 1, t: 'Find your gaps', when: 'More than four weeks to go', say: 'Tick off the syllabus points you can explain, then try the pre-mock challenge to see what you really know.',
      links: [['#me/syllabus', 'Syllabus checklist'], ['#me/challenge', 'Pre-mock challenge'], ['#practise/mcq', `Quick questions · ${tried} of ${qs.length} tried`]] },
    { n: 2, t: 'Fix the gaps', when: 'Two to four weeks to go', say: 'Read the lesson sheets for your weak points and let the flashcards bring back what you forget.',
      links: [['#learn', `Lesson sheets · ${read} of ${L.length} read`], ['#revise/cards', 'Flashcards'], ['#revise/notes', 'Quick notes']] },
    { n: 3, t: 'Answer exam questions', when: 'One to two weeks to go', say: 'Write full answers and see which mark-scheme points you hit, then do timed mini papers.',
      links: [['#practise/written', `Written answers · ${plural(wq, 'answer')}`], ['#practise/paper', `Mini papers · ${P.length} done`], ['#lab/exam', 'Past papers & technique']] },
    { n: 4, t: 'Sit a full mock', when: 'The last few days', say: 'Sit a whole paper against the clock, mark it, then read the game plan and cheat sheets.',
      links: [['#practise/mock', `Mock papers · ${MK.length ? 'best ' + bestMock + '%' : 'none yet'}`], ['#lab/success', 'Exam Success Kit'], ['#lab/cheats', 'Cheat sheets']] },
  ];

  const count = left == null
    ? `<p class="ex-big">When are your mocks?</p><p class="ex-sub">Set the date and the plan below shows what to do each week.</p>`
    : left > 0 ? `<p class="ex-big"><b>${left}</b> ${left === 1 ? 'day' : 'days'} to go</p><p class="ex-sub">${own == null && SM ? esc(SM.label) + '. Mocks start ' + esc(nice(date)) + '.' : 'Mocks start ' + esc(nice(date)) + '.'}</p>`
    : left === 0 ? `<p class="ex-big"><b>Today</b></p><p class="ex-sub">Good luck. Read the game plan for your paper, then trust your revision.</p>`
    : `<p class="ex-big">Mocks done</p><p class="ex-sub">Mark your mock papers and fix what they showed up (step 2), then aim for the real exam.</p>`;

  const TOOLS = [
    ['#practise/weak', 'Weak spots', 'The lessons to fix first and the questions you got wrong, worked out from your own answers.'],
    ['#practise/mock', 'Mock papers', 'Full papers in the real format, against the clock, with a sketch area for the design question.'],
    ['#practise/paper', 'Mini papers', 'Short timed sets in the style of Paper 1 and Paper 3, marked at the end.'],
    ['#practise/written', 'Written answers', 'Exam-style questions marked against the mark scheme on this device.'],
    ['#practise/mcq', 'Quick questions', 'Multiple choice by unit or lesson, with the reason for every answer.'],
    ['#practise/challenge', 'Challenge questions', 'Harder questions that make you apply what you know.'],
    ['#me/challenge', 'Pre-mock challenge', 'Hard, timed questions. Your first score goes on the challenge board.'],
    ['#lab/exam', 'Past papers & technique', 'A past paper finder, command words, the Paper 3 structure and an exam timer.'],
    ['#lab/success', 'Exam Success Kit', 'Game plans for each paper, mark magnets and killers, and a speed round.'],
    ['#lab/cheats', 'Cheat sheets', 'Every key number, material, process, joint and finish on one page.'],
    ['#revise/cards', 'Flashcards', 'Cards that come back when they are due, so you remember them on the day.'],
    ['#me/syllabus', 'Syllabus checklist', 'Tick each syllabus point when you can explain it without notes.'],
    ['#lab/sketch', 'Sketch Studio', 'Practise the design-question drawings on isometric and oblique grids.'],
  ];

  view.innerHTML = `<div class="page ex-page">${head('Exams & mocks', 'Exam and mock revision', `Everything for your mocks and the real exams in one place, for <b>${esc(E.label)}</b>.`)}
    <section class="panel ex-count" aria-label="Mock countdown">
      <div class="ex-c-main">${count}
        <form class="ex-date" id="exDate"><label><span>Mock date</span><input type="date" id="exD" value="${date == null ? '' : new Date(date - new Date(date).getTimezoneOffset() * 6e4).toISOString().slice(0, 10)}"></label><button class="btn" type="submit">${own == null ? 'Change date' : 'Change'}</button>${own == null ? '' : `<button class="btn ghost" type="button" id="exClear">${SM ? 'Use the school dates' : 'Clear'}</button>`}</form>
      </div>
      <a class="ex-now" href="${STEPS[now - 1].links[0][0]}"><span class="kicker">Do this now</span><b>Step ${now} · ${esc(STEPS[now - 1].t)}</b><span>${esc(STEPS[now - 1].say)}</span><i>Start ${ARROW}</i></a>
    </section>
    <h2 class="sec-h">Your mock plan in four steps</h2>
    <ol class="ex-steps">${STEPS.map(s => `<li class="ex-step${s.n === now ? ' is-now' : ''}"><div class="ex-s-top"><span class="ex-n">${s.n}</span><div><b>${esc(s.t)}</b><small>${esc(s.when)}</small></div>${s.n === now ? '<span class="ex-tag">Now</span>' : ''}</div><p>${esc(s.say)}</p><ul>${s.links.map(([h, t]) => `<li><a href="${h}">${esc(t)} ${ARROW}</a></li>`).join('')}</ul></li>`).join('')}</ol>
    <h2 class="sec-h">Sit a full mock</h2>
    <div class="job-grid" id="exPapers"><p class="ex-loading">Loading the mock papers…</p></div>
    ${REAL[e] ? `<h2 class="sec-h">The real IGCSE exams</h2>
    <div class="job-grid ex-real">${REAL[e].map(x => { const t = parseDay(x.d), n = Math.round((t - today()) / DAY); return `<div class="job"><span class="job-n">${n > 0 ? n : '✓'}</span><b>${esc(x.t)}</b><span>${esc(nice(t))} 2027 · ${esc(x.len)}</span><small>${n > 0 ? n + ' days to go' : n === 0 ? 'Today' : 'Done'} · ${esc(x.code)}</small></div>`; }).join('')}
      <div class="job ex-note"><b>Times in Malaysia</b><span>Malaysian schools sit Cambridge zone 5 or 6. Both have these days: zone 5 starts at 9:00 in the morning, zone 6 at 1:00 in the afternoon. Your school's exam timetable has the final word.</span><small><a href="https://www.cambridgeinternational.org/Images/766283-june-2027-zone-5-timetable.pdf" target="_blank" rel="noopener">Zone 5 timetable</a> · <a href="https://www.cambridgeinternational.org/Images/766284-june-2027-zone-6-timetable.pdf" target="_blank" rel="noopener">Zone 6 timetable</a></small></div></div>
    <div class="panel ex-grades"><b>How the grade is made</b><p>Paper 1 is 25%, your coursework project (Paper 2) is 50% and Paper 3 is 25%. In June 2026 the overall grade boundaries were about <b>79% for A*</b>, 70% for A, 61% for B and 52% for C. They change a little every year.</p><small><a href="https://www.cambridgeinternational.org/Images/762812-design-and-technology-0445-june-2026-grade-threshold-table.pdf" target="_blank" rel="noopener">June 2026 grade thresholds (Cambridge)</a></small></div>` : `<h2 class="sec-h">The real IGCSE exams</h2><div class="panel ex-grades"><b>Not out yet</b><p>Cambridge publishes the exact days for your exam year in the autumn before the exams. Until then, practise with the mock papers and the 2028 specimen papers.</p></div>`}
    <h2 class="sec-h">Past papers</h2>
    <div class="tool-grid ex-pp">${PP.map(([h, t, d]) => `<a class="tool-card" href="${h}" target="_blank" rel="noopener"><b>${esc(t)}</b><span>${esc(d)}</span></a>`).join('')}<a class="tool-card" href="#lab/exam"><b>Blueprint's paper finder</b><span>Pick a year and get the right paper, insert and mark scheme.</span></a></div>
    <p class="ex-small">Paper 1 is <b>0445/11, 12 or 13</b>; Paper 3 Resistant Materials is <b>0445/31, 32 or 33</b>. In the file names, <b>qp</b> is the question paper, <b>ms</b> the mark scheme, <b>in</b> the insert and <b>er</b> the examiner report. Sit the paper first, then mark it with the scheme.</p>
    <h2 class="sec-h">Watch</h2>
    <div class="tool-grid ex-vids">${VIDS.map(([h, t, d]) => `<a class="tool-card" href="${h}" target="_blank" rel="noopener"><b>${esc(t)}</b><span>${esc(d)}</span></a>`).join('')}<a class="tool-card" href="#films"><b>Blueprint films</b><span>Short animated films for every lesson, right here.</span></a></div>
    <h2 class="sec-h">Every exam tool</h2>
    <div class="tool-grid ex-tools">${TOOLS.map(([h, t, d]) => `<a class="tool-card" href="${h}"><b>${esc(t)}</b><span>${esc(d)}</span></a>`).join('')}</div>
    <h2 class="sec-h">The night before</h2>
    <div class="ex-night panel"><ul>
      <li><b>Read, don't cram.</b> Skim the <a href="#lab/cheats">cheat sheets</a> and the game plan for your paper in the <a href="#lab/success">Exam Success Kit</a>.</li>
      <li><b>Pack your kit.</b> Pens, pencils, a ruler, an eraser and coloured pencils for the design question.</li>
      <li><b>Sleep.</b> A rested brain remembers more than an extra hour of revision.</li>
    </ul></div>
  </div>`;

  const f = view.querySelector('#exDate');
  f.addEventListener('submit', ev => { ev.preventDefault(); const v = view.querySelector('#exD').value; if (!parseDay(v)) return; store.set(DKEY, v); vExams(view); });
  const c = view.querySelector('#exClear'); if (c) c.addEventListener('click', () => { store.set(DKEY, ''); vExams(view); });

  loadPapers().then(list => {
    const box = view.querySelector('#exPapers'); if (!box || !box.isConnected) return;
    const mine = (list || []).filter(p => p.edition === e);
    const last = id => { const a = MK.filter(x => x.id === id); return a.length ? a[a.length - 1] : null; };
    box.innerHTML = mine.length ? mine.map(p => { const l = last(p.id); return `<a class="job" href="#practise/mock/${esc(p.id)}"><span class="job-n">${esc(p.paper)}</span><b>${esc(p.title)}</b><span>${p.minutes} minutes · ${p.marks} marks</span><small>${l ? 'Last time: ' + pct(l.score, l.max) + '%' : 'Not sat yet'}</small></a>`; }).join('') + `<a class="job" href="#practise/mock"><span class="job-n">${ARROW}</span><b>All mock papers</b><span>Your past attempts and every paper for ${esc(E.label)}.</span></a>`
      : `<a class="job" href="#practise/mock"><span class="job-n">${ARROW}</span><b>Mock papers</b><span>Full papers in the real format for your exam year.</span></a>`;
  }).catch(() => { });
}

/* the dates at a glance, for the home page: mocks and the real papers, counted down */
export function examStrip() {
  const e = ed(), SM = SCHOOL_MOCKS[e], R = REAL[e] || [];
  const own = parseDay(store.get(DKEY, '')), mock = own != null ? own : SM ? parseDay(SM.from) : null;
  const rows = [];
  if (mock != null) rows.push(['Mocks', mock, own == null && SM ? '11–22 Jan' : '']);
  R.forEach(x => rows.push([x.t.split(' · ')[0], parseDay(x.d), '']));
  if (!rows.length) return '';
  const n = t => Math.round((t - today()) / DAY);
  return `<a class="ex-strip" href="#exams" aria-label="Exam dates: open Exams and mocks">${rows.map(([t, d, note]) => { const k = n(d);
    return `<span><b>${k > 0 ? k : k === 0 ? 'Today' : '✓'}</b><small>${k > 0 ? (k === 1 ? 'day' : 'days') + ' to ' : ''}${esc(t)}</small><i>${esc(note || new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }))}</i></span>`; }).join('')}</a>`;
}
