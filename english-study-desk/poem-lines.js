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
    poemNoteCache.set(key, fetch("poem-notes/" + key.replace("/", "-") + ".json?v=1")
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
      ${prev ? `<a href="#poem/${volume}/${position - 1}"><small>Previous poem</small><span>${escPoem(prev[1])}</span></a>` : "<span></span>"}
      ${next ? `<a class="next" href="#poem/${volume}/${position + 1}"><small>Next poem</small><span>${escPoem(next[1])}</span></a>` : "<span></span>"}
    </nav>
  </article>`;
}

function lineLabel([start, end]) {
  return start === end ? "Line " + start : "Lines " + start + "–" + end;
}

// Lay the poem out as one clickable button per note. Blank lines in the source become stanza breaks.
function poemGroupsHtml(notes, text) {
  const rows = text ? text.replace(/\r/g, "").split("\n") : null;
  if (!rows) {
    return notes.map((note, i) => `<button type="button" class="poem-group poem-group-cue" data-note="${i}" aria-pressed="false">
      <span class="poem-num">${note.lines[0]}${note.lines[1] !== note.lines[0] ? "–" + note.lines[1] : ""}</span>
      <span class="poem-cue">${escPoem(note.cue)}<span aria-hidden="true"> …</span></span></button>`).join("");
  }
  const groupOf = number => notes.findIndex(note => number >= note.lines[0] && number <= note.lines[1]);
  let number = 0, html = "", open = -2, pendingBreak = false;
  for (const raw of rows) {
    if (!raw.trim()) { pendingBreak = number > 0; continue; }
    number++;
    const group = groupOf(number);
    if (group !== open) {
      if (open !== -2) html += "</button>";
      html += `<button type="button" class="poem-group${pendingBreak ? " stanza-start" : ""}" data-note="${group}" aria-pressed="false"${group < 0 ? " disabled" : ""}>`;
      open = group;
    } else if (pendingBreak) {
      html += '<span class="poem-stanza-gap" aria-hidden="true"></span>';
    }
    pendingBreak = false;
    html += `<span class="poem-line"><span class="poem-num">${number % 5 === 0 || number === 1 ? number : ""}</span><span class="poem-words">${escPoem(raw.trim())}</span></span>`;
  }
  if (open !== -2) html += "</button>";
  return html;
}

function poemNoteHtml(data, i) {
  const note = data.notes[i];
  const methods = (note.methods || []).map(method => `<li><span class="poem-method-name">${escPoem(method.name)}</span>
    ${method.quote ? `<q>${escPoem(method.quote)}</q>` : ""}<p>${escPoem(method.effect)}</p></li>`).join("");
  return `<header><span class="poem-note-lines">${lineLabel(note.lines)}</span>
      <span class="poem-note-count">${i + 1} / ${data.notes.length}</span></header>
    <h3>What it means</h3><p>${escPoem(note.meaning)}</p>
    ${methods ? `<h3>Methods and effects</h3><ul class="poem-methods">${methods}</ul>` : ""}
    ${note.links ? `<h3>Themes and context</h3><p>${escPoem(note.links)}</p>` : ""}
    ${note.alt ? `<p class="poem-note-alt"><strong>Another reading</strong> ${escPoem(note.alt)}</p>` : ""}
    <div class="poem-note-nav">
      <button type="button" class="secondary" data-step="-1"${i === 0 ? " disabled" : ""}>Previous lines</button>
      <button type="button" class="primary" data-step="1"${i === data.notes.length - 1 ? " disabled" : ""}>Next lines</button>
    </div>`;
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
  const site = anthologyTexts[entry.key];
  const publicText = site?.text || data.text || "";
  const source = site?.source || data.source || "";
  const own = publicText ? "" : savedPoemText(entry.key);
  body.removeAttribute("aria-busy");
  body.innerHTML = poemOverviewHtml(data) + `
    <section class="poem-reading" aria-label="Line-by-line notes">
      <div class="poem-column">
        <h2>${publicText ? "The poem" : own ? "Your copy of the poem" : "Line map"}</h2>
        <p class="poem-help">${publicText || own ? "Click a line to open its note." : "This poem is still in copyright, so the full text is not shown here. Open your anthology beside this page and click a line range for its note."} <span class="poem-keys">Keys: ← → move between notes.</span></p>
        <div class="poem-lines" role="group" aria-label="Lines of the poem">${poemGroupsHtml(data.notes, publicText || own)}</div>
        <p class="poem-count-warn" hidden></p>
        ${data.unverified ? '<p class="poem-count-warn">Line numbers for this poem are approximate. Check them against your anthology.</p>' : ""}
        ${publicText ? (source ? `<p class="poem-source">Public-domain text · <a href="${escPoem(source)}" rel="noopener">source</a>. Line breaks can differ slightly from your anthology.</p>` : "") : `
        <details class="poem-own">
          <summary>${own ? "Change or remove your copy" : "Read it here with your own copy"}</summary>
          <p>Type or paste the poem from your anthology. It stays on this device only, and the notes line up with it.</p>
          <label>Poem text <textarea rows="8" maxlength="20000" class="poem-own-input"></textarea></label>
          <div class="actions"><button type="button" class="secondary" data-own="save">Save on this device</button><button type="button" class="secondary" data-own="clear">Remove my copy</button></div>
        </details>`}
      </div>
      <aside class="poem-note" aria-live="polite" tabindex="-1"></aside>
    </section>
    ${data.examFocus ? `<section class="poem-exam"><h2>In the exam</h2><p>${escPoem(data.examFocus)}</p><p><a href="#timed/${entry.key}">Write a practice answer on this poem</a></p></section>` : ""}`;

  const lines = body.querySelector(".poem-lines");
  const note = body.querySelector(".poem-note");
  const narrow = matchMedia("(max-width: 860px)");
  let current = -1;

  if (own) {
    const count = own.split("\n").filter(row => row.trim()).length;
    if (count !== data.lineCount) {
      const warn = body.querySelector(".poem-count-warn");
      warn.hidden = false;
      warn.textContent = "Your copy has " + count + " lines and the notes count " + data.lineCount + ", so some notes may sit a line or two away.";
    }
  }

  function select(i, focusNote, scroll = true) {
    if (i < 0 || i >= data.notes.length) return;
    current = i;
    for (const group of lines.querySelectorAll(".poem-group")) {
      group.setAttribute("aria-pressed", String(Number(group.dataset.note) === i));
    }
    note.innerHTML = poemNoteHtml(data, i);
    const groups = [...lines.querySelectorAll('.poem-group[data-note="' + i + '"]')];
    const anchor = groups[groups.length - 1];
    if (narrow.matches && anchor) anchor.after(note);
    else if (note.parentElement !== lines.parentElement.parentElement) lines.parentElement.after(note);
    if (focusNote) note.focus({preventScroll: true});
    if (scroll && (narrow.matches || focusNote)) note.scrollIntoView({block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
  }

  lines.addEventListener("click", event => {
    const group = event.target.closest(".poem-group");
    if (group && !group.disabled) select(Number(group.dataset.note), false);
  });
  lines.addEventListener("keydown", event => {
    if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    const target = Math.min(data.notes.length - 1, Math.max(0, current + (event.key === "ArrowDown" ? 1 : -1)));
    select(target, false);
    lines.querySelector('.poem-group[data-note="' + target + '"]')?.focus();
  });
  note.addEventListener("click", event => {
    const step = event.target.closest("[data-step]");
    if (!step) return;
    select(current + Number(step.dataset.step), false);
    lines.querySelector('.poem-group[data-note="' + current + '"]')?.focus({preventScroll: true});
  });
  narrow.onchange = () => { if (note.isConnected) select(current, false, false); };

  const onKey = event => {
    if (!note.isConnected) { document.removeEventListener("keydown", onKey); return; }
    if (!["ArrowLeft", "ArrowRight"].includes(event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target.closest("input, textarea, select, [contenteditable]")) return;
    event.preventDefault();
    select(current + (event.key === "ArrowRight" ? 1 : -1), false);
    lines.querySelector('.poem-group[data-note="' + current + '"]')?.focus({preventScroll: true});
  };
  document.addEventListener("keydown", onKey);

  const ownBox = body.querySelector(".poem-own");
  if (ownBox) {
    const input = ownBox.querySelector("textarea");
    input.value = own;
    ownBox.addEventListener("click", event => {
      const action = event.target.closest("[data-own]")?.dataset.own;
      if (!action) return;
      savePoemText(entry.key, action === "save" ? input.value.trim() : "");
      wirePoemLines(volume, index);
    });
  }
  select(0, false, false);
}
