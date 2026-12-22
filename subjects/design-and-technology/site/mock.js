/* Blueprint mock papers: full-length papers in the format of each exam year, from site/content/papers.json (format:
   site/content/PAPERS.md). Routes: #practise/mock (the papers for the chosen year) and #practise/mock/<paper id>.
   A paper is sat against the clock with its instructions; sections with "choose" let the student pick which questions
   to answer. Written parts are marked on the device by marker.js against their scheme; design parts ("type": "design")
   have a sketch area (draw with a mouse, pen or finger, or add a photo of a paper sketch) and a checklist the student
   ticks. After marking: model answers, examiner tips and the lessons to revisit.
   Saved on this device only: the sitting in progress (dt.mockrun), finished attempts (dt.mocks) and sketches (IndexedDB
   "dt-sketches"). Everything read from storage or the paper file is escaped before it is shown. */
import { $, $$, esc, plural, ARROW, TICK, store, KEYS, D, EDITIONS, ed, setEd, inEd, points, still, sheetNo } from './core.js?v=11';
import { cleanups, crumbs, head, CMD, techFigHtml } from './ui.js?v=11';

/* ---------- the papers file (loaded only when a mock page opens) ---------- */
const P = { list: null, p: null, missing: false };
const str = v => typeof v === 'string' ? v : v == null ? '' : String(v);
const strs = v => Array.isArray(v) ? v.map(str).filter(Boolean) : v ? [str(v)] : [];
function norm(p) {
  let n = 0;
  const secs = (Array.isArray(p.sections) && p.sections.length ? p.sections : [{ questions: p.questions || [] }]).map((s, si) => ({
    title: str(s.title), intro: str(s.intro), choose: Math.max(0, Math.floor(+s.choose || 0)),
    questions: (Array.isArray(s.questions) ? s.questions : []).filter(q => q && Array.isArray(q.parts) && q.parts.length).map(q => ({
      id: str(q.id) || `${p.id}-s${si}-q${n + 1}`, no: ++n, stem: str(q.stem), figure: str(q.figure),
      parts: q.parts.filter(x => x && x.q).map((x, k) => ({
        id: str(x.id) || `${p.id}-q${n}-${k}`, q: str(x.q), marks: Math.max(1, Math.floor(+x.marks || 1)), cmd: str(x.cmd), type: x.type === 'design' ? 'design' : 'written',
        scheme: strs(x.scheme), checklist: (Array.isArray(x.checklist) ? x.checklist : []).filter(c => Array.isArray(c) && c[0]).map(c => [str(c[0]), Math.max(0, Math.floor(+c[1] || 0))]),
        model: str(x.model), tip: str(x.tip), lessons: strs(x.lessons),
      })),
    })).filter(q => q.parts.length),
  })).filter(s => s.questions.length);
  return { id: str(p.id), edition: str(p.edition), paper: str(p.paper), title: str(p.title) || 'Mock paper', minutes: Math.max(1, +p.minutes || 60), marks: Math.max(1, +p.marks || 50), instructions: strs(p.instructions), technique: strs(p.technique), sections: secs };
}
export function loadPapers() {
  if (P.p) return P.p;
  P.p = fetch('site/content/papers.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).catch(() => null).then(d => {
    P.missing = !d || !Array.isArray(d.papers);
    P.list = P.missing ? [] : d.papers.filter(p => p && typeof p.id === 'string' && /^[\w-]+$/.test(p.id) && EDITIONS[p.edition]).map(norm).filter(p => p.sections.length);
    if (P.missing) P.p = null;   // try again next time: the file may not be written yet
    window.dispatchEvent(new Event('dt-papers'));
    return P.list;
  });
  return P.p;
}
// for the search index (only once the file has been loaded)
export const mockSearch = () => (P.list || []).map(p => ({ title: p.title, sub: `${p.minutes} minutes · ${p.marks} marks`, href: '#practise/mock/' + p.id, ed: [p.edition], text: [...p.instructions, ...p.sections.flatMap(s => s.questions.flatMap(q => [q.stem, ...q.parts.map(x => x.q)]))].join(' ') }));
const paperName = (p) => p.paper === '1' ? 'Paper 1 · Product Design' : p.paper === '3' ? `Paper 3 · ${EDITIONS[p.edition] ? EDITIONS[p.edition].p3 : 'Materials'}` : 'Paper ' + p.paper;
const allParts = p => p.sections.flatMap(s => s.questions.flatMap(q => q.parts));

/* ---------- saved sittings and attempts ---------- */
const runs = () => { const r = store.get(KEYS.mockrun, {}); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; };
function getRun(id) {
  const r = runs()[id]; if (!r || typeof r !== 'object') return null;
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  return { start: +r.start || 0, answers: obj(r.answers), chosen: obj(r.chosen), sk: obj(r.sk), done: !!r.done, result: obj(r.result), secs: +r.secs || 0, t: +r.t || 0, warned: !!r.warned };
}
function saveRun(id, r) { const R = runs(); if (r) R[id] = r; else delete R[id]; store.set(KEYS.mockrun, R); }
const attempts = () => { const a = store.get(KEYS.mocks, []); return Array.isArray(a) ? a.filter(x => x && typeof x === 'object') : []; };
const pct = (s, m) => Math.round((+s || 0) / Math.max(1, +m || 1) * 100);
const words = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
const dayNo = () => Math.floor(Date.now() / 86400000);

/* ---------- sketches: IndexedDB (a photo or drawing is too big for localStorage), memory if it is not there ---------- */
const SK = (() => {
  let dbp = null; const mem = new Map();
  const db = () => dbp || (dbp = new Promise((ok, no) => { try { const r = indexedDB.open('dt-sketches', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); } catch (e) { no(e); } }));
  const tx = (mode, fn) => db().then(d => new Promise((ok, no) => { const t = d.transaction('s', mode), q = fn(t.objectStore('s')); t.oncomplete = () => ok(q ? q.result : undefined); t.onerror = t.onabort = () => no(t.error); }));
  return {
    get: k => tx('readonly', s => s.get(k)).catch(() => mem.get(k)),
    set: (k, v) => tx('readwrite', s => s.put(v, k)).then(() => true).catch(() => { mem.set(k, v); return false; }),
    clear: pre => tx('readwrite', s => { const c = s.openCursor(); c.onsuccess = () => { const x = c.result; if (!x) return; if (String(x.key).startsWith(pre)) x.delete(); x.continue(); }; return null; }).catch(() => { [...mem.keys()].forEach(k => { if (k.startsWith(pre)) mem.delete(k); }); }),
  };
})();
const SW = 1200, SH = 850, SAVING = new Set();   // sketches being written   // the sketch sheet, in its own pixels (it is shown at any width)
// a drawing area: pen, rubber, undo, clear and "add a photo"; it saves itself after each stroke. onSaved(hasInk)
function sketchPad(host, key, label, onSaved) {
  host.innerHTML = `<div class="sk"><div class="sk-tools" role="toolbar" aria-label="Sketch tools for ${esc(label)}">
      <button type="button" class="chip" data-tool="pen" aria-pressed="true">Pen</button><button type="button" class="chip" data-tool="rub" aria-pressed="false">Rubber</button>
      <button type="button" class="chip" data-undo disabled>Undo</button><button type="button" class="chip" data-clear>Clear</button>
      <label class="chip sk-up">Add a photo of my sketch<input type="file" accept="image/*" class="sr"></label><span class="sk-state" role="status" aria-live="polite"></span></div>
    <canvas class="sk-c" width="${SW}" height="${SH}" aria-label="Sketch area for ${esc(label)}: draw with a mouse, pen or finger, or add a photo of a sketch on paper"></canvas></div>`;
  const cv = $('canvas', host), g = cv.getContext('2d'), ink = document.createElement('canvas'), ig = ink.getContext('2d'), state = $('.sk-state', host), undoB = $('[data-undo]', host);
  ink.width = SW; ink.height = SH;
  let base = null, fit = false, strokes = [], cur = null, tool = 'pen', saveT = 0, dead = false;
  const paintBase = () => {
    g.globalCompositeOperation = 'source-over'; g.fillStyle = '#fff'; g.fillRect(0, 0, SW, SH);
    if (base) { if (fit) { const k = Math.min(SW / base.width, SH / base.height), w = base.width * k, h = base.height * k; g.drawImage(base, (SW - w) / 2, (SH - h) / 2, w, h); } else g.drawImage(base, 0, 0, SW, SH); }
    else { g.strokeStyle = 'rgba(31,111,209,.13)'; g.lineWidth = 1; g.beginPath(); for (let x = 40; x < SW; x += 40) { g.moveTo(x + 0.5, 0); g.lineTo(x + 0.5, SH); } for (let y = 40; y < SH; y += 40) { g.moveTo(0, y + 0.5); g.lineTo(SW, y + 0.5); } g.stroke(); }
  };
  const seg = (s, a, b) => { ig.globalCompositeOperation = s.tool === 'rub' ? 'destination-out' : 'source-over'; ig.strokeStyle = '#0d2a4a'; ig.lineWidth = s.tool === 'rub' ? 30 : 3.4; ig.lineCap = ig.lineJoin = 'round'; ig.beginPath(); ig.moveTo(a[0], a[1]); ig.lineTo(b[0], b[1]); ig.stroke(); };
  const show = () => { paintBase(); g.drawImage(ink, 0, 0); };
  const redraw = () => { ig.clearRect(0, 0, SW, SH); strokes.forEach(s => { for (let i = 0; i < s.pts.length; i++) seg(s, s.pts[Math.max(0, i - 1)], s.pts[i]); }); show(); };
  const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * SW, (e.clientY - r.top) / r.height * SH]; };
  let pending = false;
  const doSave = () => { if (!pending) return; pending = false; const job = new Promise(ok => cv.toBlob(b => { if (!b) { ok(); return; } SK.set(key, b).then(stored => { state.textContent = stored ? 'Saved on this device' : 'Kept until you close this page'; if (onSaved) onSaved(!!(base || strokes.length)); ok(); }); }, 'image/jpeg', 0.86)); SAVING.add(job); job.then(() => SAVING.delete(job)); };
  const save = () => { pending = true; clearTimeout(saveT); saveT = setTimeout(doSave, 350); };
  cv.addEventListener('pointerdown', e => { if (e.button > 0) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (er) { } cur = { tool, pts: [at(e)] }; strokes.push(cur); seg(cur, cur.pts[0], cur.pts[0]); show(); undoB.disabled = false; });
  cv.addEventListener('pointermove', e => { if (!cur) return; const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; for (const x of (evs.length ? evs : [e])) { const p = at(x), l = cur.pts[cur.pts.length - 1]; if (Math.hypot(p[0] - l[0], p[1] - l[1]) < 1.2) continue; cur.pts.push(p); seg(cur, l, p); } show(); });
  const end = () => { if (!cur) return; cur = null; save(); };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end); cv.addEventListener('lostpointercapture', end);
  host.addEventListener('click', e => {
    const t = e.target.closest('[data-tool]'); if (t) { tool = t.dataset.tool; $$('[data-tool]', host).forEach(b => b.setAttribute('aria-pressed', b === t)); cv.classList.toggle('is-rub', tool === 'rub'); return; }
    if (e.target.closest('[data-undo]')) { strokes.pop(); undoB.disabled = !strokes.length; redraw(); save(); return; }
    const c = e.target.closest('[data-clear]'); if (c) { if (c.dataset.armed !== '1') { c.dataset.armed = '1'; c.textContent = 'Press again to clear'; setTimeout(() => { c.dataset.armed = ''; c.textContent = 'Clear'; }, 3500); return; } c.dataset.armed = ''; c.textContent = 'Clear'; strokes = []; base = null; undoB.disabled = true; redraw(); save(); }
  });
  $('input[type=file]', host).addEventListener('change', e => {
    const f = e.target.files && e.target.files[0]; e.target.value = ''; if (!f) return;
    if (!/^image\//.test(f.type) || f.size > 25e6) { state.textContent = 'Choose a photo (an image file under 25 MB).'; return; }
    const url = URL.createObjectURL(f), im = new Image();
    im.onload = () => { URL.revokeObjectURL(url); base = im; fit = true; strokes = []; undoB.disabled = true; redraw(); save(); state.textContent = 'Photo added. You can draw on it too.'; };
    im.onerror = () => { URL.revokeObjectURL(url); state.textContent = 'That photo could not be opened. Try a JPEG or PNG.'; };
    im.src = url;
  });
  show();
  SK.get(key).then(b => { if (dead || !(b instanceof Blob)) return; const url = URL.createObjectURL(b), im = new Image(); im.onload = () => { URL.revokeObjectURL(url); if (dead || strokes.length) return; base = im; fit = false; redraw(); state.textContent = 'Your saved sketch'; }; im.onerror = () => URL.revokeObjectURL(url); im.src = url; });
  return () => { clearTimeout(saveT); doSave(); dead = true; };
}
// a saved sketch as a picture (after marking)
function sketchImg(host, key) {
  SK.get(key).then(b => {
    if (!host.isConnected) return;
    if (!(b instanceof Blob)) { host.innerHTML = '<p class="hm-note">No sketch saved for this part.</p>'; return; }
    const url = URL.createObjectURL(b); host.innerHTML = `<img class="sk-img" alt="Your sketch for this part" src="${url}">`; cleanups.push(() => URL.revokeObjectURL(url));
  });
}

/* ---------- pages ---------- */
let V = null;
export function vMock(view, arg) {
  V = view;
  if (!P.list) {
    document.title = 'Mock papers · Blueprint';
    V.innerHTML = `<div class="page">${crumbs([['#practise', 'Practise'], ['', 'Mock papers']])}<div class="empty-sheet soon" role="status"><span class="science-spinner" aria-hidden="true"></span><b>Opening the mock papers…</b></div></div>`;
    const at = location.hash; loadPapers().then(() => { if (location.hash === at && V.isConnected) vMock(V, arg); });
    return;
  }
  if (arg) { const p = P.list.find(x => x.id === arg); return p ? vSit(p) : vNone(); }
  vList();
}
function vNone() {
  document.title = 'Mock papers · Blueprint';
  V.innerHTML = `<div class="page">${crumbs([['#practise', 'Practise'], ['#practise/mock', 'Mock papers'], ['', 'Not found']])}<div class="empty-sheet"><b>That paper is not here.</b><p>It may have been renamed. <a href="#practise/mock">See every mock paper</a>.</p></div></div>`;
}
function vList() {
  document.title = 'Mock papers · Blueprint';
  const e = ed(), mine = P.list.filter(p => p.edition === e), A = attempts(), R = runs(), groups = [...new Set(mine.map(p => p.paper))].sort();
  const card = p => {
    const a = A.filter(x => x.id === p.id), best = a.length ? Math.max(...a.map(x => pct(x.score, x.max))) : null, r = R[p.id], qn = p.sections.reduce((n, s) => n + (s.choose || s.questions.length), 0);
    return `<a class="job mock-card" href="#practise/mock/${esc(p.id)}"><span class="job-n">${esc(p.paper)}</span><b>${esc(p.title)}</b><span>${p.minutes} minutes · ${p.marks} marks · ${plural(qn, 'question')} to answer</span><small>${r && r.start && !r.done ? 'In progress' : best != null ? `Best ${best}% · sat ${plural(a.length, 'time')}` : 'Not sat yet'}</small></a>`;
  };
  const log = A.filter(x => x.edition === e).slice().reverse().slice(0, 20);
  V.innerHTML = `<div class="page">${crumbs([['#practise', 'Practise'], ['', 'Mock papers']])}${head('Practise', 'Mock papers', `Full papers in the format of the <b>${esc(EDITIONS[e].label)}</b> exams, written for Blueprint. Sit one against the clock, then mark it: written answers are marked against the mark scheme on this device, and design tasks are ticked against a checklist next to your sketch.`)}
    ${P.missing ? '<div class="empty-sheet"><b>The mock papers are being written.</b><p>They will appear here soon. Until then, try a <a href="#practise/paper">mini paper</a>: a timed set of about 25 marks.</p></div>'
      : mine.length ? groups.map(g => `<h2 class="sec-h">${esc(paperName({ paper: g, edition: e }))}</h2><div class="job-grid">${mine.filter(p => p.paper === g).map(card).join('')}</div>`).join('')
      : `<div class="empty-sheet"><b>No mock papers for ${esc(EDITIONS[e].label)} yet.</b><p>${P.list.length ? 'There are papers for the other exam year: switch the year at the top of the page to see them.' : 'They are on their way.'}</p></div>`}
    ${log.length ? `<h2 class="sec-h">Your mock papers</h2><ol class="paper-log">${log.map(x => `<li><b>${pct(x.score, x.max)}%</b><span>${esc(x.title || 'Mock paper')} · ${+x.score || 0} / ${+x.max || 0} · ${Math.round((+x.secs || 0) / 60)} min</span><small>${new Date(+x.t || 0).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</small></li>`).join('')}</ol>` : ''}</div>`;
}

function vSit(p) {
  document.title = `${p.title} · Blueprint`;
  const top = crumbs([['#practise', 'Practise'], ['#practise/mock', 'Mock papers'], ['', p.title]]);
  if (p.edition !== ed()) {
    V.innerHTML = `<div class="page">${top}${head('Not in your exam year', p.title, `This paper is for the ${esc(EDITIONS[p.edition].label)} exams, and you have chosen ${esc(EDITIONS[ed()].label)}.`)}<div class="cta"><button type="button" class="btn" data-switch>Switch to ${esc(EDITIONS[p.edition].label)}</button><a class="btn ghost" href="#practise/mock">Papers for my year</a></div></div>`;
    $('[data-switch]', V).addEventListener('click', () => setEd(p.edition)); return;
  }
  let S = getRun(p.id);
  if (!S || (!S.start && !S.done)) return cover(p, top);
  sheet(p, S, top);
}
const facts = p => `<dl class="mock-facts"><div><dt>Time</dt><dd>${p.minutes} minutes</dd></div><div><dt>Marks</dt><dd>${p.marks}</dd></div><div><dt>Questions</dt><dd>${p.sections.map(s => s.choose ? `${s.choose} of ${s.questions.length}` : s.questions.length).join(' + ')}</dd></div><div><dt>Paper</dt><dd>${esc(paperName(p))}</dd></div></dl>`;
function cover(p, top) {
  const a = attempts().filter(x => x.id === p.id);
  V.innerHTML = `<div class="page mock-cover">${top}<div class="sheet mock-sheet"><p class="kicker">${esc(EDITIONS[p.edition].label)} · mock paper</p><h1>${esc(p.title)}</h1>${facts(p)}
    ${p.instructions.length ? `<section class="mock-instr"><h2>Instructions</h2><ul>${p.instructions.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${screenNote(p)}</section>` : screenNote(p)}
    ${p.technique.length ? `<section class="note tips"><h2>Exam technique</h2><ul>${p.technique.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>` : ''}
    <p class="hm-note">The clock starts when you press Start. Your answers and sketches are saved on this device as you go, so you can close the page and come back. Have paper and a pencil ready for the design question, or draw on the screen.</p>
    <div class="cta"><button type="button" class="btn" data-start>Start the paper ${ARROW}</button><a class="btn ghost" href="#practise/mock">Back to the papers</a>${a.length ? `<span class="hm-note">Best so far: ${Math.max(...a.map(x => pct(x.score, x.max)))}%</span>` : ''}</div></div></div>`;
  $('[data-start]', V).addEventListener('click', () => { saveRun(p.id, { start: Date.now(), answers: {}, chosen: {}, sk: {} }); vSit(p); window.scrollTo(0, 0); });
}
const letter = (q, k) => q.parts.length > 1 ? `(${'abcdefghijklmnop'[k] || k + 1})` : '';
const cmdOf = x => { const c = String(x.cmd || (/^\s*(\w+)/.exec(x.q) || [])[1] || '').toLowerCase(); return CMD[c] ? `<span class="wq-cmd">${esc(c[0].toUpperCase() + c.slice(1))}: ${esc(CMD[c])}</span>` : ''; };
const qMarks = q => q.parts.reduce((a, x) => a + x.marks, 0);
// a written part the marker cannot judge (its own model answer would score under half: the scheme describes what a
// good evaluation does rather than the words it uses) is ticked by the student, like a design checklist
const SELF = new Map();
const selfMarked = (q, x) => { if (x.type === 'design') return false; if (!SELF.has(x.id)) SELF.set(x.id, !!(x.model && window.DTMarker && window.DTMarker.mark(x.model, x.scheme, x.marks, [q.stem, x.q].join(' ')).score < x.marks / 2)); return SELF.get(x.id); };
// the on-screen note for papers with design tasks, and the usual choice in a "choose" section
const hasDesign = p => allParts(p).some(x => x.type === 'design');
const screenNote = p => hasDesign(p) ? '<p class="mock-screen"><b>On screen</b> Sketch in the sketch area under each design part with a mouse, pen or finger, or draw on paper and add a photo of it. Write your notes in the box below the sketch.</p>' : '';
const usual = (p, s) => { if (!s.choose || p.edition !== '2027' || p.paper !== '1') return ''; const q = s.questions.find(q => /resistant materials/i.test(q.stem.slice(0, 80))); return q ? `<p class="mock-hint">Studying Resistant Materials? You would normally choose <b>Question ${q.no}</b>, the Resistant Materials question.</p>` : ''; };
const lessonLinks = ids => ids.map(id => D.byId[id]).filter(Boolean).map(l => `<a href="#${esc(l.id)}">${inEd(l) ? sheetNo(l) + ' ' : ''}${esc(l.title)}</a>${inEd(l) ? '' : ` <small class="mock-other">from the ${esc((l.editions || [])[0] || 'other')} course</small>`}`).join(' · ');

function sheet(p, S, top) {
  let figN = 0;
  const chosen = si => (Array.isArray(S.chosen[si]) ? S.chosen[si] : []).map(String);
  const partHtml = (q, x, k) => {
    const ans = typeof S.answers[x.id] === 'string' ? S.answers[x.id] : '', id = 'mp-' + x.id.replace(/[^\w-]/g, '');
    const input = x.type === 'design'
      ? `<div class="sk-host" data-sk-host="${esc(x.id)}"></div><label class="mock-lab" for="${id}">Notes on your design <small>(materials, sizes, how it works and is made)</small></label><textarea id="${id}" data-ans="${esc(x.id)}" rows="4" spellcheck="true" ${S.done ? 'readonly' : ''}>${esc(ans)}</textarea>`
      : `<label class="sr" for="${id}">Your answer to ${q.no}${esc(letter(q, k))}</label><textarea id="${id}" data-ans="${esc(x.id)}" rows="${Math.min(12, 2 + x.marks)}" placeholder="Write your answer as you would in the exam…" spellcheck="true" ${S.done ? 'readonly' : ''}>${esc(ans)}</textarea>`;
    return `<div class="wq mock-part" data-part="${esc(x.id)}"><div class="wq-head"><span class="wq-marks">${x.marks} mark${x.marks === 1 ? '' : 's'}</span>${x.type === 'design' ? '<span class="wq-cmd">Design task: sketch and annotate</span>' : cmdOf(x)}${selfMarked(q, x) ? '<span class="wq-cmd">You mark this one against a checklist</span>' : ''}</div>
      <p class="wq-q">${letter(q, k) ? `<span class="q-no">${letter(q, k)}</span> ` : ''}${esc(x.q)}</p>${input}<div class="wq-act"><span class="wq-count">${plural(words(ans), 'word')}</span></div><div class="wq-res" hidden></div></div>`;
  };
  const qHtml = (s, si, q) => {
    const on = !s.choose || chosen(si).includes(q.id);
    return `<article class="mock-q${s.choose ? (on ? ' is-chosen' : ' is-unchosen') : ''}" data-q="${esc(q.id)}" data-sec="${si}"><header class="mock-qh"><h3>Question ${q.no}</h3><span class="mock-qm">${qMarks(q)} marks</span>${s.choose && !S.done ? `<button type="button" class="chip" data-choose="${esc(q.id)}" aria-pressed="${on}">${on ? 'Chosen ✓' : chosen(si).length >= s.choose ? 'Answer this one instead' : 'Answer this one'}</button>` : s.choose && S.done && !on ? '<span class="mock-not">Not chosen</span>' : ''}</header>
      ${q.stem ? q.stem.split(/\n+/).map(t => `<p class="mock-stem">${esc(t)}</p>`).join('') : ''}${q.figure ? techFigHtml(q.figure, { n: ++figN }) : ''}
      <div class="mock-parts">${q.parts.map((x, k) => partHtml(q, x, k)).join('')}</div></article>`;
  };
  const multi = p.sections.length > 1 || p.sections.some(s => s.title || s.intro || s.choose);
  V.innerHTML = `<div class="page paper mock" data-mock>${top}
    <header class="paper-head"><div><p class="kicker">${esc(EDITIONS[p.edition].label)} · ${esc(paperName(p))}</p><h1>${esc(p.title)}</h1></div>
      <div class="clock" role="timer" aria-live="off"><b id="clk">--:--</b><span>left</span></div></header>
    <p class="paper-intro">${p.marks} marks · ${p.minutes} minutes. ${S.done ? 'Marked: change any tick if you disagree and the total updates.' : 'Your work is saved on this device as you go.'}</p>
    <p class="mock-alert" id="mockAlert" role="status" aria-live="polite"></p>
    ${p.instructions.length ? `<details class="mock-instr-d"><summary>Instructions</summary><ul>${p.instructions.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${screenNote(p)}</details>` : ''}
    <div id="mockRes" tabindex="-1"></div>
    ${p.sections.map((s, si) => `<section class="mock-sec${s.choose && chosen(si).length >= s.choose ? ' is-full' : ''}${S.done ? ' is-done' : ''}" data-si="${si}">${multi ? `<header class="mock-sh"><h2>${esc(s.title || 'Section ' + 'ABCDEFG'[si])}</h2>${s.intro ? `<p>${esc(s.intro)}</p>` : ''}${s.choose ? `<p class="mock-choose"><b>Answer ${plural(s.choose, 'question')} of ${s.questions.length}.</b> ${S.done ? '' : 'Press <b>Answer this one</b> on the one you pick; you can change your mind.'}</p>${usual(p, s)}` : ''}</header>` : ''}${s.questions.map(q => qHtml(s, si, q)).join('')}</section>`).join('')}
    <div class="paper-end">${S.done ? '' : `<button type="button" class="btn" id="mockFinish">Finish and mark ${ARROW}</button>`}<button type="button" class="btn ghost" id="mockAgain">${S.done ? 'Sit this paper again' : 'Start again'}</button><a class="btn ghost" href="#practise/mock">All mock papers</a></div></div>`;

  // sketches
  $$('[data-sk-host]', V).forEach(h => { const pid = h.dataset.skHost, x = allParts(p).find(y => y.id === pid); if (!x) return; if (S.done) sketchImg(h, p.id + '/' + pid); else cleanups.push(sketchPad(h, p.id + '/' + pid, 'question part ' + pid, has => { const R = getRun(p.id); if (!R || R.done) return; R.sk[pid] = has; saveRun(p.id, R); S.sk[pid] = has; })); });

  // the clock
  const clk = $('#clk'), alert = $('#mockAlert'); let tm = 0;
  const tick = () => {
    if (!clk.isConnected) { clearInterval(tm); return; }
    const used = S.done ? S.secs : Math.round((Date.now() - S.start) / 1000), left = p.minutes * 60 - used, a = Math.abs(left);
    clk.textContent = `${left < 0 ? '+' : ''}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`;
    clk.parentElement.classList.toggle('over', left < 0); clk.nextElementSibling.textContent = S.done ? (left < 0 ? 'over time' : 'to spare') : left < 0 ? 'over time' : 'left';
    if (!S.done && left <= 0 && !S.warned) { S.warned = true; const R = getRun(p.id); if (R) { R.warned = true; saveRun(p.id, R); } alert.textContent = 'Time is up. In the exam you would stop now: finish your sentence, then press Finish and mark.'; }
  };
  tick(); if (!S.done) { tm = setInterval(tick, 1000); cleanups.push(() => clearInterval(tm)); }

  if (S.done) { showResults(p, S); }
  else {
    // answers save as you type; typing in a question you have not chosen chooses it, if there is room
    let t = 0;
    V.querySelector('[data-mock]').addEventListener('input', e => {
      const ta = e.target.closest('[data-ans]'); if (!ta) return;
      const box = ta.closest('.mock-part'), c = $('.wq-count', box); if (c) c.textContent = plural(words(ta.value), 'word');
      S.answers[ta.dataset.ans] = ta.value.slice(0, 6000);
      const art = ta.closest('.mock-q'), si = +art.dataset.sec, s = p.sections[si];
      if (s.choose && ta.value.trim() && !chosen(si).includes(art.dataset.q) && chosen(si).length < s.choose) choose(si, art.dataset.q);
      clearTimeout(t); t = setTimeout(() => { const R = getRun(p.id); if (!R || R.done) return; R.answers = S.answers; R.chosen = S.chosen; saveRun(p.id, R); }, 400);
    });
    V.querySelector('[data-mock]').addEventListener('click', e => { const b = e.target.closest('[data-choose]'); if (b) choose(+b.closest('.mock-q').dataset.sec, b.dataset.choose); });
    cleanups.push(() => { clearTimeout(t); const R = getRun(p.id); if (R && !R.done) { R.answers = S.answers; R.chosen = S.chosen; saveRun(p.id, R); } });
    const fin = $('#mockFinish'); let armed = 0;
    fin.addEventListener('click', () => {
      const todo = countable(p, S).filter(x => x.type === 'design' ? !S.sk[x.id] && !words(S.answers[x.id]) : words(S.answers[x.id]) < 2).length;
      if (todo && Date.now() - armed > 5000) { armed = Date.now(); fin.textContent = `${plural(todo, 'part')} without an answer: press again to finish`; return; }
      finish(p, S);
    });
  }
  function choose(si, qid) {
    const s = p.sections[si]; let list = chosen(si);
    if (list.includes(qid)) list = list.filter(x => x !== qid); else { list.push(qid); while (list.length > s.choose) list.shift(); }
    S.chosen[si] = list; const R = getRun(p.id); const sec = $(`.mock-sec[data-si="${si}"]`, V); if (sec) sec.classList.toggle('is-full', list.length >= s.choose); if (R) { R.chosen = S.chosen; R.answers = S.answers; saveRun(p.id, R); }
    $$(`.mock-q[data-sec="${si}"]`, V).forEach(a => { const on = list.includes(a.dataset.q), b = $('[data-choose]', a); a.classList.toggle('is-chosen', on); a.classList.toggle('is-unchosen', !on); if (b) { b.setAttribute('aria-pressed', on); b.textContent = on ? 'Chosen ✓' : list.length >= s.choose ? 'Answer this one instead' : 'Answer this one'; } });
  }
  // two presses: start this paper again (clears the answers and sketches of this sitting; finished attempts are kept)
  const again = $('#mockAgain'); let armedA = 0;
  again.addEventListener('click', () => {
    if (Date.now() - armedA > 4000) { armedA = Date.now(); again.textContent = S.done ? 'Press again: a fresh copy of the paper' : 'Press again: this clears your answers'; return; }
    saveRun(p.id, null); SK.clear(p.id + '/').then(() => { if (V.isConnected) vSit(p); }); window.scrollTo(0, 0);
  });
}
// the parts that count: every part of a section, or of the chosen questions in a "choose" section (topped up with
// the questions answered most fully when fewer were chosen)
function countedQs(p, S) {
  const out = [];
  p.sections.forEach((s, si) => {
    if (!s.choose) { out.push(...s.questions); return; }
    let ids = (Array.isArray(S.chosen[si]) ? S.chosen[si] : []).map(String).filter(id => s.questions.some(q => q.id === id)).slice(0, s.choose);
    if (ids.length < s.choose) { const done = q => q.parts.reduce((a, x) => a + words(S.answers[x.id]) + (S.sk[x.id] ? 20 : 0), 0); s.questions.filter(q => !ids.includes(q.id)).sort((a, b) => done(b) - done(a)).slice(0, s.choose - ids.length).forEach(q => ids.push(q.id)); }
    S.chosen[si] = ids; out.push(...s.questions.filter(q => ids.includes(q.id)));
  });
  return out;
}
const countable = (p, S) => countedQs(p, S).flatMap(q => q.parts);

async function finish(p, S) {
  const at = location.hash, fb = $('#mockFinish'); if (fb) { if (fb.disabled) return; fb.disabled = true; fb.textContent = 'Marking…'; }
  clean2(); await Promise.all([...SAVING]);   // the last strokes are saved before the paper is marked
  const R0 = getRun(p.id); if (R0) S.sk = R0.sk;
  const qs = countedQs(p, S), result = {}, secs = Math.round((Date.now() - S.start) / 1000);
  for (const q of qs) for (const x of q.parts) {
    if (x.type === 'design') { result[x.id] = { ticks: x.checklist.map(() => false), score: 0 }; continue; }
    if (selfMarked(q, x)) { result[x.id] = { ticks: x.scheme.map(() => false), score: 0 }; continue; }
    const text = String(S.answers[x.id] || '').trim(), r = words(text) >= 2 && window.DTMarker ? window.DTMarker.mark(text, x.scheme, x.marks, [q.stem, x.q].join(' ')) : null;
    const ticks = r ? r.points.map(y => y.hit) : x.scheme.map(() => false); result[x.id] = { ticks, score: Math.min(x.marks, ticks.filter(Boolean).length) };
  }
  const score = Object.values(result).reduce((a, r) => a + r.score, 0), t = Date.now();
  const items = qs.flatMap(q => q.parts).map(x => ({ id: x.id, score: result[x.id].score, max: x.marks }));
  const A = attempts(); A.push({ id: p.id, title: p.title, edition: p.edition, paper: p.paper, t, secs, score, max: p.marks, items }); store.set(KEYS.mocks, A.slice(-60));
  const R = getRun(p.id) || S; Object.assign(R, { answers: S.answers, chosen: S.chosen, sk: S.sk, done: true, result, secs, t }); saveRun(p.id, R);
  const answered = qs.some(q => q.parts.some(x => words(S.answers[x.id]) >= 2 || S.sk[x.id]));
  if (answered) points(25, 'D&T mock paper completed', 'mock:' + p.id + ':' + dayNo());
  window.dispatchEvent(new CustomEvent('dt-progress', { detail: { type: 'quiz', payload: { score, total: p.marks } } }));
  if (location.hash !== at) return; vSit(p);
  requestAnimationFrame(() => { const r = $('#mockRes'); if (r) { r.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' }); r.focus({ preventScroll: true }); } });
}
// the sketch pads of the sitting must stop before the marked page replaces them
function clean2() { cleanups.splice(0).forEach(f => { try { f(); } catch (e) { } }); }

function showResults(p, S) {
  const qs = countedQs(p, S), parts = qs.flatMap(q => q.parts.map(x => ({ q, x }))), res = S.result;
  const scoreOf = x => { const r = res[x.id]; if (!r || !Array.isArray(r.ticks)) return 0; return x.type === 'design' ? Math.min(x.marks, x.checklist.reduce((a, c, i) => a + (r.ticks[i] ? c[1] : 0), 0)) : Math.min(x.marks, r.ticks.filter(Boolean).length); };
  // each part: its mark, the points (tick or untick them), the answer with the words that scored, the model answer and tip
  for (const { q, x } of parts) {
    const box = $(`.mock-part[data-part="${CSS.escape(x.id)}"]`, V); if (!box) continue;
    const r = res[x.id] || { ticks: [] }, sc = scoreOf(x), out = $('.wq-res', box), text = String(S.answers[x.id] || '');
    const list = x.type === 'design' ? x.checklist.map((c, i) => [c[0] + ` (${plural(c[1], 'mark')})`, i]) : x.scheme.map((s, i) => [s, i]);
    let mine = ''; const own = x.type === 'design' || selfMarked(q, x);
    if (own && x.type !== 'design' && text.trim()) mine = `<div class="wq-yours"><h4>Your answer</h4><p>${esc(text)}</p></div>`;
    else if (x.type !== 'design' && text.trim() && window.DTMarker) { const m = window.DTMarker.mark(text, x.scheme, x.marks, [q.stem, x.q].join(' ')); mine = `<div class="wq-yours"><h4>Your answer, with the words that scored</h4><p>${window.DTMarker.highlight(text, m.spans)}</p></div>`; }
    out.hidden = false;
    out.innerHTML = `<div class="wq-score" data-pct="${pct(sc, x.marks)}"><b>${sc} / ${x.marks}</b><span>${x.type === 'design' ? 'Tick what your sketch and notes really show.' : own ? 'Tick each point your answer really makes.' : sc >= x.marks ? 'Full marks' : sc ? 'marks' : 'No marks yet'}</span><i class="wq-bar"><i style="width:${sc / x.marks * 100}%"></i></i></div>
      <p class="wq-note">${x.type === 'design' ? 'Be strict, as an examiner would: tick a line only if someone else could see it in your sketch or notes.' : own ? 'An evaluation is judged on what it does, which the automatic marker cannot see: compare your answer with the model below and be strict.' : 'Marked on this device by matching your words with the mark scheme. Tick or untick a point if you disagree.'}</p>
      <ol class="ms">${list.map(([t, i]) => `<li class="${r.ticks[i] ? 'hit' : ''}"><label><input type="checkbox" data-mtick="${i}" ${r.ticks[i] ? 'checked' : ''}><span class="ms-box" aria-hidden="true">${TICK}</span><span class="ms-t">${esc(t)}</span></label></li>`).join('')}</ol>
      ${mine}${x.tip ? `<p class="wq-tip"><b>Examiner tip</b> ${esc(x.tip)}</p>` : ''}
      ${x.model ? `<details class="model"${sc < x.marks ? ' open' : ''}><summary>${x.type === 'design' ? 'What a top answer shows' : 'Model answer'}</summary><p>${esc(x.model)}</p></details>` : ''}
      ${x.lessons.length && lessonLinks(x.lessons) ? `<p class="mock-ls"><b>Revise</b> ${lessonLinks(x.lessons)}</p>` : ''}`;
  }
  // questions that were not chosen: their model answers, without marks
  $$('.mock-q.is-unchosen .mock-part', V).forEach(box => { const x = allParts(p).find(y => y.id === box.dataset.part); if (!x) return; const out = $('.wq-res', box); out.hidden = false; out.innerHTML = `<details class="model"><summary>Model answer (not counted: you answered another question)</summary><p>${esc(x.model || x.scheme.join(' · '))}</p></details>`; });
  const total = () => parts.reduce((a, { x }) => a + scoreOf(x), 0);
  const draw = () => {
    const sc = total(), lost = parts.filter(({ x }) => scoreOf(x) < x.marks), next = [...new Set(lost.flatMap(({ x }) => x.lessons))].filter(id => D.byId[id]).slice(0, 8);
    $('#mockRes').innerHTML = `<section class="panel paper-total" aria-labelledby="mockTot"><div class="score-big"><b id="mockTot">${sc} / ${p.marks}</b><span>${pct(sc, p.marks)}% in ${Math.round(S.secs / 60)} of ${p.minutes} minutes${S.t ? ' · ' + new Date(S.t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : ''}.${parts.some(({ x }) => x.type === 'design') ? ' Tick the design checklist below to add its marks.' : parts.some(({ q, x }) => selfMarked(q, x)) ? ' Some parts are yours to tick against a checklist.' : ''}</span></div>
      <ol class="mock-break">${qs.map(q => { const s = q.parts.reduce((a, x) => a + scoreOf(x), 0), m = qMarks(q); return `<li><a href="#practise/mock/${esc(p.id)}" data-goq="${esc(q.id)}"><b>Q${q.no}</b><span>${s} / ${m}</span><i class="meter"><i style="width:${s / m * 100}%"></i></i></a></li>`; }).join('')}</ol>
      ${next.length ? `<p class="mock-ls"><b>Revise next</b> ${lessonLinks(next)}</p>` : ''}
      ${p.technique.length ? `<details class="mock-tech"><summary>Exam technique for this paper</summary><ul>${p.technique.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}</section>`;
  };
  draw();
  V.querySelector('[data-mock]').addEventListener('click', e => { const g = e.target.closest('[data-goq]'); if (!g) return; e.preventDefault(); const a = $(`.mock-q[data-q="${CSS.escape(g.dataset.goq)}"]`, V); if (a) a.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' }); });
  // a changed tick: saved in the sitting and in the attempt, and the totals update
  V.querySelector('[data-mock]').addEventListener('change', e => {
    const t = e.target.closest('[data-mtick]'); if (!t) return; const box = t.closest('.mock-part'), x = allParts(p).find(y => y.id === box.dataset.part); if (!x) return;
    const r = res[x.id] = res[x.id] || { ticks: [] }; r.ticks[+t.dataset.mtick] = t.checked; r.score = scoreOf(x);
    const R = getRun(p.id); if (R) { R.result = res; saveRun(p.id, R); }
    const A = attempts(), a = A.find(y => y.id === p.id && y.t === S.t); if (a) { const it = (a.items || []).find(y => y.id === x.id); if (it) it.score = r.score; a.score = total(); store.set(KEYS.mocks, A); }
    t.closest('li').classList.toggle('hit', t.checked);
    const sb = $('.wq-score', box); sb.dataset.pct = pct(r.score, x.marks); sb.querySelector('b').textContent = `${r.score} / ${x.marks}`; sb.querySelector('.wq-bar i').style.width = r.score / x.marks * 100 + '%';
    draw();
  });
}
