// Line-by-line poem notes for Songs of Ourselves. Notes load one poem at a time from poem-notes/<volume>-<index>.json.
const poemNoteCache = new Map();

const escPoem = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));

function poemEntryFor(volume, index) {
  const set = anthologySets[volume];
  const poem = set?.poems[Number(index)];
  return poem && /^\d+$/.test(index) ? {set, poem, key: volume + "/" + index} : null;
}

function loadPoemNotes(key) {
  if (!poemNoteCache.has(key)) {
    poemNoteCache.set(key, fetch("poem-notes/" + key.replace("/", "-") + ".json?v=2")
      .then(response => { if (!response.ok) throw new Error(response.status); return response.json(); })
      .catch(error => { poemNoteCache.delete(key); throw error; }));
  }
  return poemNoteCache.get(key);
}

function poemLinesView(volume, index) {
  const entry = poemEntryFor(volume, index);
  if (!entry) return '<p>That poem could not be found. ' + link("#anthology", "Browse the anthology") + '</p>';
  const {set, poem: [author, title]} = entry;
  const position = Number(index);
  const prev = set.poems[position - 1];
  const next = set.poems[position + 1];
  return `<article class="poem-study" data-poem="${entry.key}">
    <header class="poem-study-head">
      <p class="poem-study-kicker">Songs of Ourselves · ${escPoem(set.title)} · Poem ${position + 1} of ${set.poems.length}</p>
      <p class="poem-study-poet">${escPoem(author)}</p>
      <div class="poem-study-actions">
        <label class="poem-jump"><span>Jump to</span> <select aria-label="Jump to another poem in ${escPoem(set.title)}">${set.poems.map(([, name], i) =>
          `<option value="${i}"${i === position ? " selected" : ""}>${escPoem(name)}</option>`).join("")}</select></label>
        <a class="primary" href="#timed/${entry.key}">Practise an essay</a>
      </div>
    </header>
    <div class="poem-study-body" aria-busy="true"><p class="poem-loading">Loading the line-by-line notes…</p></div>
    <nav class="poem-study-pager" aria-label="Other poems in ${escPoem(set.title)}">
      ${prev ? `<a class="prev" href="#poem/${volume}/${position - 1}"><small>Previous poem</small><span>${escPoem(prev[1])}</span></a>` : "<span></span>"}
      ${next ? `<a class="next" href="#poem/${volume}/${position + 1}"><small>Next poem</small><span>${escPoem(next[1])}</span></a>` : "<span></span>"}
    </nav>
  </article>`;
}

function lineLabel([start, end]) {
  return start === end ? "Line " + start : "Lines " + start + "–" + end;
}

// Every note in order, for reading straight through or printing as a revision sheet.
function poemSheetHtml(data) {
  return data.notes.map(note => `<li><h3>${lineLabel(note.lines)}</h3><p>${escPoem(note.meaning)}</p>
    ${(note.methods || []).length ? `<ul>${note.methods.map(method => `<li><strong>${escPoem(method.name)}</strong>${method.quote ? ` <q>${escPoem(method.quote)}</q>` : ""}: ${escPoem(method.effect)}</li>`).join("")}</ul>` : ""}
    ${note.links ? `<p class="poem-sheet-links">${escPoem(note.links)}</p>` : ""}</li>`).join("");
}

function poemOverviewHtml(data) {
  const themes = (data.themes || []).map(theme => `<li><strong>${escPoem(theme.name)}</strong> ${escPoem(theme.desc)}</li>`).join("");
  return `<p class="poem-summary">${escPoem(data.summary)}</p>
    <details class="poem-overview">
      <summary>Form, context and themes</summary>
      <div class="poem-overview-grid">
        <div><h3>Form and structure</h3><p>${escPoem(data.form)}</p></div>
        <div><h3>Context</h3><p>${escPoem(data.context)}</p></div>
        ${themes ? `<div><h3>Themes</h3><ul class="poem-themes">${themes}</ul></div>` : ""}
      </div>
    </details>`;
}

async function wirePoemLines(volume, index) {
  const entry = poemEntryFor(volume, index);
  const jump = document.querySelector(".poem-jump select");
  if (jump) jump.onchange = () => { location.hash = "#poem/" + volume + "/" + jump.value; };
  const body = document.querySelector(".poem-study-body");
  if (!entry || !body) return;
  let data;
  try { data = await loadPoemNotes(entry.key); }
  catch {
    body.removeAttribute("aria-busy");
    body.innerHTML = '<p class="poem-loading">The notes could not load. Check your connection and refresh the page.</p>';
    return;
  }
  if (!body.isConnected) return;
  notePoemProgress(entry.key, () => ({seen: Date.now()}));
  const site = anthologyTexts[entry.key];
  const publicText = site?.text || data.text || "";
  const source = site?.source || data.source || "";
  const own = publicText ? "" : savedPoemText(entry.key);
  body.removeAttribute("aria-busy");
  body.innerHTML = poemOverviewHtml(data) + `
    <section class="poem-reading-lr" aria-label="Line-by-line notes"></section>
    ${data.examFocus ? `<section class="poem-exam"><h2>In the exam</h2><p>${escPoem(data.examFocus)}</p><p><a href="#timed/${entry.key}">Write a practice answer on this poem</a></p></section>` : ""}
    <details class="poem-sheet">
      <summary>All notes on one page <small>Read straight through, test yourself, or print a revision sheet</small></summary>
      <div class="poem-sheet-tools"><button type="button" class="secondary poem-sheet-test" aria-pressed="false">Test yourself</button><button type="button" class="secondary poem-sheet-print">Print or save as PDF</button></div>
      <ol class="poem-sheet-list">${poemSheetHtml(data)}</ol>
    </details>
    <section class="poem-practice" aria-labelledby="poem-practice-title" hidden>
      <h2 id="poem-practice-title">Test yourself</h2>
      <div class="poem-practice-tabs" role="group" aria-label="Question type">
        <button type="button" class="secondary" data-tab="mcq" aria-pressed="true">Quick quiz</button>
        <button type="button" class="secondary" data-tab="short" aria-pressed="false">Short questions</button>
        <button type="button" class="secondary" data-tab="exam" aria-pressed="false">Exam questions</button>
      </div>
      <div class="poem-practice-panel" data-panel="mcq"></div>
      <div class="poem-practice-panel" data-panel="short" hidden></div>
      <div class="poem-practice-panel" data-panel="exam" hidden></div>
    </section>`;
  wirePoemPractice(entry.key, body.querySelector(".poem-practice"));
  const sheet = body.querySelector(".poem-sheet");
  const testButton = sheet.querySelector(".poem-sheet-test");
  testButton.onclick = () => {
    const on = !sheet.classList.contains("is-test");
    sheet.classList.toggle("is-test", on);
    sheet.querySelectorAll(".is-open").forEach(p => p.classList.remove("is-open"));
    testButton.setAttribute("aria-pressed", String(on));
    testButton.textContent = on ? "Show all meanings" : "Test yourself";
  };
  sheet.querySelector(".poem-sheet-list").addEventListener("click", event => {
    const meaning = event.target.closest(".poem-sheet-list > li > p:first-of-type");
    if (meaning && sheet.classList.contains("is-test")) meaning.classList.add("is-open");
  });
  sheet.querySelector(".poem-sheet-print").onclick = () => {
    const overview = body.querySelector(".poem-overview");
    const wasOpen = overview.open;
    sheet.open = true;
    overview.open = true;
    const testing = sheet.classList.contains("is-test");
    sheet.classList.remove("is-test");
    document.documentElement.classList.add("poem-printing");
    window.print();
    document.documentElement.classList.remove("poem-printing");
    sheet.classList.toggle("is-test", testing);
    overview.open = wasOpen;
  };

  // the interactive reader (lit-reader.js): the poem beside its notes, Test yourself and the methods lens
  const host = body.querySelector(".poem-reading-lr");
  if (typeof LitReader === "object") {
    const stop = LitReader.mount(host, {key: entry.key, data, text: publicText, own, source,
      onOwn: text => { savePoemText(entry.key, text); stop(); wirePoemLines(volume, index); }});
  }
}

// Test yourself: a fresh set of multiple-choice questions each go, short questions to reveal, and exam questions to self-mark.
const poemQuizCache = new Map();
const QUIZ_SET = 8;

// Which poems a student has opened and their best quiz score, kept in this browser (backed up with Literature work).
const POEM_PROGRESS_KEY = "fresh-literature-poem:progress";
function poemProgress() {
  try { return JSON.parse(localStorage.getItem(POEM_PROGRESS_KEY)) || {}; } catch { return {}; }
}
function notePoemProgress(key, change) {
  const all = poemProgress();
  all[key] = {...all[key], ...change(all[key] || {})};
  try { localStorage.setItem(POEM_PROGRESS_KEY, JSON.stringify(all)); } catch {}
}

function loadPoemQuiz(key) {
  if (!poemQuizCache.has(key)) {
    poemQuizCache.set(key, fetch("poem-quiz/" + key.replace("/", "-") + ".json?v=2")
      .then(response => { if (!response.ok) throw new Error(response.status); return response.json(); })
      .catch(error => { poemQuizCache.delete(key); throw error; }));
  }
  return poemQuizCache.get(key);
}

function shuffled(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

async function wirePoemPractice(key, section) {
  let quiz;
  try { quiz = await loadPoemQuiz(key); } catch { return; }
  if (!section.isConnected || !quiz?.mcq?.length) return;
  section.hidden = false;
  const panels = Object.fromEntries([...section.querySelectorAll("[data-panel]")].map(panel => [panel.dataset.panel, panel]));

  section.querySelector(".poem-practice-tabs").addEventListener("click", event => {
    const tab = event.target.closest("[data-tab]");
    if (!tab) return;
    for (const button of section.querySelectorAll("[data-tab]")) button.setAttribute("aria-pressed", String(button === tab));
    for (const [name, panel] of Object.entries(panels)) panel.hidden = name !== tab.dataset.tab;
  });

  // Quick quiz: one question at a time, options shuffled, explanation after each answer.
  let set = [], position = 0, score = 0;
  function newSet() {
    set = shuffled(quiz.mcq).slice(0, Math.min(QUIZ_SET, quiz.mcq.length)).map(item => {
      const options = shuffled(item.options.map((text, index) => ({text, right: index === item.answer})));
      return {...item, options};
    });
    position = 0;
    score = 0;
    showQuestion();
  }
  function showQuestion() {
    const panel = panels.mcq;
    if (position >= set.length) {
      notePoemProgress(key, old => ({best: Math.max(old.best || 0, score), out: set.length}));
      panel.innerHTML = `<div class="poem-quiz-end"><p class="poem-quiz-score">${score} / ${set.length}</p>
        <p>${score === set.length ? "Full marks. Try a new set to meet different questions." : score >= set.length * .6 ? "Good work. Reread the notes for the ones you missed, then try a new set." : "Go back through the line-by-line notes, then try a new set."}</p>
        <button type="button" class="primary" data-quiz="new">Try a new set</button></div>`;
      return;
    }
    const item = set[position];
    panel.innerHTML = `<p class="poem-quiz-meta">Question ${position + 1} of ${set.length} · ${score} correct so far</p>
      <fieldset class="poem-quiz-q"><legend>${escPoem(item.q)}</legend>
        <div class="poem-quiz-options">${item.options.map((option, i) =>
          `<button type="button" class="poem-quiz-option" data-option="${i}">${escPoem(option.text)}</button>`).join("")}</div>
      </fieldset>
      <div class="poem-quiz-feedback" role="status"></div>`;
  }
  panels.mcq.addEventListener("click", event => {
    if (event.target.closest('[data-quiz="new"]')) { newSet(); panels.mcq.querySelector("legend")?.scrollIntoView({block: "nearest"}); return; }
    if (event.target.closest('[data-quiz="next"]')) { position++; showQuestion(); panels.mcq.querySelector(".poem-quiz-option, [data-quiz]")?.focus(); return; }
    const choice = event.target.closest("[data-option]");
    if (!choice || choice.disabled) return;
    const item = set[position];
    const picked = item.options[Number(choice.dataset.option)];
    if (picked.right) score++;
    if (window.LitMistakes) {
      const [setId, n] = key.split("/"), poem = typeof anthologySets === "object" && anthologySets[setId] ? anthologySets[setId].poems[Number(n)] : null;
      LitMistakes.record({src: "poem/" + key, where: poem ? poem[1] + " · poem quiz" : "Poem quiz", href: "#poem/" + key, q: item.q, options: item.options.map(o => o.text), answer: item.options.findIndex(o => o.right), chosen: Number(choice.dataset.option), why: item.why});
    }
    panels.mcq.querySelectorAll("[data-option]").forEach(button => {
      button.disabled = true;
      const option = item.options[Number(button.dataset.option)];
      if (option.right) button.dataset.result = "correct";
      else if (button === choice) button.dataset.result = "incorrect";
    });
    const feedback = panels.mcq.querySelector(".poem-quiz-feedback");
    feedback.innerHTML = `<p><strong>${picked.right ? "Correct." : "Not quite."}</strong> ${escPoem(item.why)}</p>
      <button type="button" class="primary" data-quiz="next">${position + 1 < set.length ? "Next question" : "See your score"}</button>`;
    feedback.querySelector("button").focus({preventScroll: true});
  });
  newSet();

  // Short questions: think first, then reveal a model answer.
  panels.short.innerHTML = quiz.short?.length
    ? `<p class="poem-practice-help">Answer in your head or on paper first, then open the model answer.</p>
      <ol class="poem-short">${quiz.short.map(item => `<li><p>${escPoem(item.q)}</p>
        <details><summary>Model answer</summary><p>${escPoem(item.a)}</p></details></li>`).join("")}</ol>`
    : "<p>No short questions for this poem yet.</p>";

  // Exam questions: plan or write, then tick what you covered.
  panels.exam.innerHTML = quiz.exam?.length
    ? `<p class="poem-practice-help">These are 25-mark Paper 1 style questions. Plan or write an answer, then tick what you covered.</p>
      ${quiz.exam.map((item, n) => `<article class="poem-exam-q">
        <h3>${escPoem(item.q)}</h3>
        <details><summary>What a top answer covers</summary>
          <ul class="poem-exam-points">${item.points.map((point, i) =>
            `<li><label><input type="checkbox" data-exam="${n}"> ${escPoem(point)}</label></li>`).join("")}</ul>
          <p class="poem-exam-tally" data-tally="${n}" role="status"></p>
        </details>
      </article>`).join("")}
      <p><a href="#timed/${key}">Write a timed answer on this poem</a></p>`
    : "<p>No exam questions for this poem yet.</p>";
  panels.exam.addEventListener("change", event => {
    const n = event.target.dataset.exam;
    if (n === undefined) return;
    const boxes = [...panels.exam.querySelectorAll('[data-exam="' + n + '"]')];
    panels.exam.querySelector('[data-tally="' + n + '"]').textContent =
      "You covered " + boxes.filter(box => box.checked).length + " of " + boxes.length + " points.";
  });
}
