/* Literature course in the Quilio (Chemistry) format: stages -> topics -> lessons.
   Routes: #course (all topics), #course/<stage>, #t/<topic>, #l/<lesson>, #cards[/<topic>].
   Lesson content: course/<topic>.json (lessons) and course/poems-<set>.json (poem overlays on poem-notes/ and poem-quiz/).
   Progress: localStorage "lit-course" {done:{id:at}, best:{id:score}, draft:{id:text}, seen:{id:at}}. */
const LitCourse = (() => {
  const V = 4;
  const STAGES = [
    { id: "poetry", name: "Poetry", paper: "Paper 1", dot: "#1e8a4f", blurb: "Songs of Ourselves, poem by poem, and how to write about poetry.", topics: ["v1", "v2", "v3", "pskills"] },
    { id: "prose", name: "Prose", paper: "Paper 1", dot: "#2f7fc4", blurb: "Hullabaloo in the Guava Orchard chapter by chapter and part by part, then characters, themes and exam technique.", topics: ["hbc", "hb", "hbs", "prskills"] },
    { id: "drama", name: "Drama", paper: "Drama paper", dot: "#c0612b", blurb: "A Midsummer Night's Dream act by act, then characters, themes and stagecraft.", topics: ["md", "mds"] },
    { id: "skills", name: "Unseen & essays", paper: "All papers", dot: "#8a4fb8", blurb: "Unseen poetry and prose, and how to plan and write a literature essay.", topics: ["unseen", "essays"] },
  ];
  const T = {
    v1: { name: "Songs of Ourselves · Volume 1", set: "volume-1", file: "poems-v1" },
    v2: { name: "Songs of Ourselves · Volume 2, Part 3", set: "volume-2-part-3", file: "poems-v2" },
    v3: { name: "Songs of Ourselves · Volume 3", set: "volume-3", file: "poems-v3" },
    pskills: { name: "Writing about poetry", lessons: [["poetry-read", "Speaker, situation and tone"], ["poetry-imagery", "Imagery and figurative language"], ["poetry-sound", "Sound and rhythm"], ["poetry-structure", "Form, structure and turning points"], ["poetry-answer", "Answering the set poem question"]] },
    // one lesson for each of the 25 chapters (course/hbc.json), with diagrams and stills from the chapter's film
    hbc: { name: "Hullabaloo in the Guava Orchard: chapter by chapter", text: "hullabaloo", lessons: (typeof setTextGuides === "object" && setTextGuides.hullabaloo?.entries || []).map((e, i) => ["hbc-" + (i + 1), `Chapter ${i + 1} · ${e[1]}`]) },
    hb: { name: "Hullabaloo in the Guava Orchard: part by part", text: "hullabaloo", lessons: [["hb-1", "Life in Shahkot (Chapters 1–5)"], ["hb-2", "A holy man in a guava tree (Chapters 6–11)"], ["hb-3", "Monkeys, drink and disorder (Chapters 12–17)"], ["hb-4", "Shahkot takes sides (Chapters 18–21)"], ["hb-5", "The roundup and the vanishing (Chapters 22–25)"]] },
    hbs: { name: "Hullabaloo: the whole novel", text: "hullabaloo", lessons: [["hb-chars", "Characters"], ["hb-themes", "Themes"], ["hb-context", "Context and Desai's methods"], ["hb-passage", "Answering the passage-based question"], ["hb-essay", "Answering the essay question"]] },
    prskills: { name: "Reading prose closely", lessons: [["prose-perspective", "Narrative voice and perspective"], ["prose-setting", "Setting and atmosphere"], ["writer-effect", "How word choices create effects"], ["prose-character", "How writers build a character"]] },
    md: { name: "A Midsummer Night's Dream: act by act", text: "midsummer", lessons: [["md-1", "Act 1 · Athens and its laws"], ["md-2", "Act 2 · The quarrel in the wood"], ["md-3", "Act 3 · A night of confusion"], ["md-4", "Act 4 · Waking at dawn"], ["md-5", "Act 5 · The wedding play"]] },
    mds: { name: "A Midsummer Night's Dream: the whole play", text: "midsummer", lessons: [["md-chars", "Characters"], ["md-themes", "Themes"], ["md-context", "Context: Shakespeare's theatre and comedy"], ["stagecraft", "Stagecraft: staging, entrances and pauses"], ["dramatic-irony", "Dramatic irony"], ["md-exam", "Answering drama questions"]] },
    unseen: { name: "Unseen texts", lessons: [["unseen-poetry", "Reading an unseen poem"], ["unseen-prose", "Reading an unseen prose passage"], ["inference", "Finding clues and making inferences"], ["unseen-shifts", "Tracing a shift in an unseen text"]] },
    essays: { name: "Writing literature essays", lessons: [["literary-essay", "Building a literary argument"], ["essay-structure", "Structuring an essay"], ["quotations", "Choosing and using quotations"], ["context-intent", "Context and the writer's intentions"], ["poetry-drama", "Timing, planning and checking in the exam"]] },
  };
  // number the topics in course order, and list every lesson
  const ORDER = STAGES.flatMap(s => s.topics);
  const LESSONS = {}; // id -> {id, title, topic, n (topic no.), k (lesson no.), stage}
  ORDER.forEach((t, i) => {
    const topic = T[t]; topic.id = t; topic.n = i + 1; topic.stage = STAGES.find(s => s.topics.includes(t)).id;
    if (topic.set) topic.lessons = (anthologySets[topic.set]?.poems || []).map(([poet, title], k) => [t + "-" + k, title, poet]);
    topic.lessons.forEach(([id, title, poet], k) => { LESSONS[id] = { id, title, poet, topic: t, n: topic.n, k: k + 1, stage: topic.stage, code: topic.n + "." + (k + 1) }; });
  });
  const ALL = Object.values(LESSONS);
  const poemKey = l => T[l.topic].set ? T[l.topic].set + "/" + (l.k - 1) : null;
  const STAGE_OF = Object.fromEntries(STAGES.map(s => [s.id, s]));

  /* ---------- small helpers ---------- */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const KEY = "lit-course";
  const st = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || "{}"); return v && typeof v === "object" ? Object.assign({ done: {}, best: {}, draft: {}, seen: {} }, v) : { done: {}, best: {}, draft: {}, seen: {} }; } catch { return { done: {}, best: {}, draft: {}, seen: {} }; } };
  const put = f => { const s = st(); f(s); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { } return s; };
  // lessons marked done on the site before the course (twelve skills lessons with the same ids) count here too, once
  try {
    const old = (JSON.parse(localStorage.getItem("english-study-desk-v1") || "{}").lessons || []).filter(id => LESSONS[id]);
    if (old.length && !st().old) put(s => { s.old = 1; old.forEach(id => { s.done[id] = s.done[id] || Date.now(); }); });
  } catch { }
  const examYear = () => { try { return JSON.parse(localStorage.getItem("english-study-desk-v1") || "{}").examYear || 2027; } catch { return 2027; } };
  const yearsOf = t => T[t].set ? anthologySets[T[t].set]?.years || [] : T[t].text ? (textLibrary[T[t].text]?.years || []) : [];
  const forYear = t => { const y = yearsOf(t); return !y.length || y.includes(examYear()); };
  const yr = y => y.length ? (y.length > 1 && y[y.length - 1] - y[0] === y.length - 1 ? y[0] + "–" + y[y.length - 1] : y.join(", ")) : "";

  /* ---------- loading ---------- */
  const cache = new Map();
  const getJSON = url => { if (!cache.has(url)) cache.set(url, fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { cache.delete(url); throw e; })); return cache.get(url); };
  async function load(id) {
    const l = LESSONS[id], t = T[l.topic];
    if (t.set) {
      const key = poemKey(l), f = key.replace("/", "-");
      const [notes, quiz, over] = await Promise.all([getJSON("poem-notes/" + f + ".json?v=2"), getJSON("poem-quiz/" + f + ".json?v=2").catch(() => null), getJSON("course/" + t.file + ".json?v=" + V).catch(() => null)]);
      return poemLesson(l, key, notes, quiz, over?.poems?.[key] || {});
    }
    const d = await getJSON("course/" + l.topic + ".json?v=" + V).catch(() => null);
    return d?.lessons?.find(x => x.id === id) || null;
  }
  async function loadTopic(t) { return Promise.all(T[t].lessons.map(([id]) => load(id).catch(() => null))); }

  // a poem lesson, from the line-by-line notes, the poem quiz and the overlay
  function poemLesson(l, key, n, quiz, o) {
    const sections = [
      { h: "The poem in brief", b: [n.summary, ...(n.examFocus ? [{ key: n.examFocus }] : [])] },
      { h: "Context", b: [n.context] },
      { h: "Form and structure", b: [n.form, ...(o.figs || [])] },   // figs: how the poem moves, and its turn
      { h: "Line by line", lines: n.notes || [], b: [] },
      ...(o.annots?.length ? [{ h: "Close up: annotated quotations", b: o.annots }] : []),   // annots: key lines with their methods marked
      { h: "Themes", b: [{ table: [["Theme", "What the poem shows"], ...(n.themes || []).map(x => [x.name, x.desc])] }] },
    ];
    if (o.links?.length) sections.push({ h: "Connections", links: o.links, b: [] });
    const check = (quiz?.mcq || []).slice(0, 8).map(x => ({ q: x.q, o: x.options, a: x.answer, why: x.why }));
    return { id: l.id, title: n.title || l.title, poet: n.poet || l.poet, key, raw: n, first: o.first || n.summary, sections, quotes: o.quotes, mistakes: o.mistakes, marks: o.marks, exam: o.exam, check, cards: o.cards, short: quiz?.short };
  }

  /* ---------- rendering blocks ---------- */
  function block(b) {
    if (typeof b === "string") return `<p>${inl(b)}</p>`;
    if (b.ul) return `<ul>${b.ul.map(x => `<li>${inl(x)}</li>`).join("")}</ul>`;
    if (b.ol) return `<ol>${b.ol.map(x => `<li>${inl(x)}</li>`).join("")}</ol>`;
    if (b.table) return `<div class="lc-tablewrap"><table class="lc-table"><thead><tr>${b.table[0].map(c => `<th>${inl(c)}</th>`).join("")}</tr></thead><tbody>${b.table.slice(1).map(r => `<tr>${r.map((c, i) => `<td${i ? "" : ' class="lc-th"'}>${inl(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    if (b.key) return `<p class="lc-box lc-key"><span>Key idea</span>${inl(b.key)}</p>`;
    if (b.warn) return `<p class="lc-box lc-warn"><span>Watch out</span>${inl(b.warn)}</p>`;
    if (b.tip) return `<p class="lc-box lc-tip"><span>Exam tip</span>${inl(b.tip)}</p>`;
    if (b.eg) return `<div class="lc-box lc-eg"><span>${esc(b.label || "Worked example")}</span><p>${inl(b.eg)}</p></div>`;
    if (b.fig) return typeof LitFigs === "object" ? LitFigs.html(b) : "";   // before q: an annotated quotation has one
    if (b.q) return `<blockquote class="lc-quote"><p>${esc(b.q)}</p>${b.ref ? `<cite>${esc(b.ref)}</cite>` : ""}</blockquote>`;
    return "";
  }
  function linksHtml(links) {
    return `<ul class="lc-links">${links.map(([k, why]) => { const [set, i] = k.split("/"), p = anthologySets[set]?.poems[+i], t = ORDER.find(x => T[x].set === set); return p ? `<li><a href="#l/${t}-${i}"><b>${esc(p[1])}</b> <small>${esc(p[0])}</small></a><span>${inl(why)}</span></li>` : ""; }).join("")}</ul>`;
  }
  function videosHtml(l) {
    const t = T[l.topic], text = t.text, guide = typeof setTextGuides === "object" && setTextGuides[text];
    if (!guide || l.topic !== "hb" && l.topic !== "md") return "";
    const part = setTextPath[text]?.parts?.[l.k - 1]; if (!part) return "";
    const inPart = key => text === "hullabaloo" ? +key >= +part[1] && +key <= +part[2] : key.split(".")[0] === String(part[1]).split(".")[0];
    const items = guide.entries.map((e, i) => [e, i]).filter(([e]) => inPart(String(e[0])));
    if (!items.length) return "";
    const done = setTextPathStore.read(text).done;
    return `<div class="lc-vids">${items.map(([e, i]) => { const v = LitVideo.get(text, i); return `<a href="#video/${text}/${i + 1}" class="${done[e[0]] ? "is-done" : ""}"><span class="lc-vplay" aria-hidden="true">▶</span><span><small>${esc(setTextLabel(guide, e))}${v ? " · " + Math.floor(v.dur / 60) + ":" + String(Math.round(v.dur % 60)).padStart(2, "0") : ""}</small><b>${esc(e[1])}</b></span>${done[e[0]] ? '<i aria-label="done">✓</i>' : ""}</a>`; }).join("")}</div>`;
  }

  /* ---------- page shell ---------- */
  function rail(l, t) {
    const s = st();
    return `<aside class="lc-rail" aria-label="${esc(t.name)}"><div class="lc-railbox"><h4>Topic ${t.n} · ${esc(STAGE_OF[t.stage].name)}</h4>${t.lessons.map(([id, title], k) => `<a href="#l/${id}" class="${l && l.id === id ? "is-on" : ""}${s.done[id] ? " is-done" : ""}"${l && l.id === id ? ' aria-current="page"' : ""}><span>${t.n}.${k + 1}</span><span>${esc(title)}</span></a>`).join("")}
      <h4>Go to</h4><a href="#t/${t.id}" class="lc-go">Topic ${t.n} overview</a><a href="#course/${t.stage}" class="lc-go">All ${esc(STAGE_OF[t.stage].name.toLowerCase())} topics</a><a href="#cards/${t.id}" class="lc-go">Topic ${t.n} flashcards</a></div></aside>`;
  }
  const crumbs = parts => `<nav class="lc-crumbs" aria-label="Breadcrumb">${parts.map(([h, x]) => h ? `<a href="${h}">${esc(x)}</a>` : `<span>${esc(x)}</span>`).join('<i aria-hidden="true">›</i>')}</nav>`;
  const words = s => String(s || "").split(/\s+/).filter(Boolean).length;
  const textOf = b => typeof b === "string" ? b : b.ul || b.ol ? (b.ul || b.ol).join(" ") : b.table ? b.table.flat().join(" ") : b.key || b.warn || b.tip || b.eg || (b.fig ? "" : b.q) || "";

  function lessonHtml(l, d) {
    const t = T[l.topic], stage = STAGE_OF[t.stage], s = st();
    const names = [], body = [];
    // a chapter lesson: stills from the chapter's illustrated film, after what happens, and its film
    const scenesSec = () => { const n = l.k, sc = typeof LitFigs === "object" ? LitFigs.scenes(n) : ""; if (sc) sec("Scenes from the chapter", `<p>Stills from the chapter's illustrated film. <a href="#video/hullabaloo/${n}">Watch Chapter ${n}'s film →</a></p>${sc}`); };
    const sec = (name, html, extra = "") => { names.push(name); body.push(`<section class="lc-sec"${extra}><h2 data-secno="${names.length}"><span>${names.length}</span>${esc(name).replace(/^\d+\.\s+/, '<i class="lc-own">$&</i>')}</h2>${html}</section>`); };
    (d.sections || []).forEach((x, i) => { if (l.topic === "hbc" && i === 2) scenesSec(); sec(x.h, x.lines ? `<div class="lc-reader"></div><p class="lc-more"><a href="#poem/${d.key}">Open the full poem page, with its quiz →</a></p>` : x.links ? linksHtml(x.links) : x.b.map(block).join("")); });
    const vids = videosHtml(l);
    if (vids) sec(t.text === "hullabaloo" ? "Chapter videos" : "Scene videos", `<p>Each chapter is told with illustrated scenes and narration, then the key points, a quotation and questions to pause on.</p>${vids}`);
    if (d.quotes?.length) sec("Key quotations", `<div class="lc-tablewrap"><table class="lc-table lc-qt"><thead><tr><th>Quotation</th><th>${t.set ? "Method" : "Where"}</th><th>${t.set ? "Effect" : "What it shows"}</th></tr></thead><tbody>${d.quotes.map(([a, b, c]) => `<tr><td class="lc-th"><q>${esc(a)}</q></td><td>${inl(b)}</td><td>${inl(c)}</td></tr>`).join("")}</tbody></table></div>`);
    if (d.mistakes?.length) sec("Watch out", `<ul class="lc-wo">${d.mistakes.map(([a, b]) => `<li><p class="lc-weak"><span>Weak</span>${inl(a)}</p><p class="lc-better"><span>Better</span>${inl(b)}</p></li>`).join("")}</ul>`);
    if (d.marks?.length) sec("What earns the marks", `<p>What examiners reward in 0475 answers on this, and what it looks like on the page.</p><button type="button" class="lc-btn ghost small" data-mstest aria-pressed="false">Test yourself: hide the right-hand side</button><dl class="lc-ms">${d.marks.map(([a, b]) => `<div><dt>${inl(a)}</dt><dd>${inl(b)}</dd></div>`).join("")}</dl>`);
    if (d.exam) sec("Exam-style question", examHtml(l, d.exam, s, t));
    if (d.check?.length) sec("Check yourself", checkHtml(l, d.check, s));
    if (d.cards?.length) sec("Flashcards", `<p>${d.cards.length} cards from this lesson. Say the answer before you flip.</p><div class="lc-minicards">${d.cards.slice(0, 4).map(([f, b]) => `<button type="button" class="lc-mini" data-flip><span>${inl(f)}</span><span hidden>${inl(b)}</span></button>`).join("")}</div><a class="lc-btn" href="#cards/${t.id}">Study all Topic ${t.n} cards →</a>`);
    const read = Math.max(3, Math.round((words(d.first) + (d.sections || []).reduce((n, x) => n + (x.lines ? x.lines.reduce((m, y) => m + words(y.meaning) + words(y.cue), 0) : x.b.reduce((m, b) => m + words(textOf(b)), 0)), 0)) / 200));
    const k = t.lessons.findIndex(x => x[0] === l.id), prev = t.lessons[k - 1], next = t.lessons[k + 1];
    const nextT = !next && ORDER[ORDER.indexOf(t.id) + 1];
    const yrs = yearsOf(t.id);
    return `${LitLook.band(`${crumbs([["#course", "Literature"], ["#course/" + stage.id, stage.name], ["#t/" + t.id, t.n + " " + t.name], ["", l.code]])}
        <p class="lc-meta"><span class="lc-code" style="--dot:${stage.dot}">${esc(stage.name)} ${l.code}</span><span>${read} min read</span>${d.check?.length ? `<span>${d.check.length} questions</span>` : ""}<span class="lc-film-tag">▶ FILM</span>${yrs.length ? `<span class="${forYear(t.id) ? "lc-yr" : "lc-yr is-off"}">${forYear(t.id) ? "Set for " + examYear() : "Set for " + yr(yrs)}</span>` : ""}</p>
        <h1 class="page-title lc-title" tabindex="-1">${esc(d.title || l.title)}${d.poet ? `<small>${esc(d.poet)}</small>` : ""}</h1>`, { plate: LitLook.lessonPlate(l.id, l.topic) })}
      <div class="lc-lecture">${rail(l, t)}
      <article class="lc-sheet">
        <div class="lc-first"><span>First look</span><p>${inl(d.first)}</p></div>
        <div class="lc-chips">${names.map((n, i) => `<a href="#l/${l.id}" data-sec="${i + 1}">${i + 1}. ${esc(n.replace(/^\d+\.\s+/, ""))}</a>`).join("")}</div>
        <div class="lc-film" id="lcFilm"></div>
        ${body.join("")}
        <div class="lc-done"><button type="button" class="lc-btn${s.done[l.id] ? " ghost" : ""}" data-done>${s.done[l.id] ? "Done ✓ (tap to undo)" : "Mark this lesson done"}</button><a class="lc-btn ghost" href="#mistakes">Mistakes to fix</a></div>
        <nav class="lc-nav" aria-label="More lessons">${prev ? `<a href="#l/${prev[0]}"><small>← Previous</small><b>${t.n}.${k} ${esc(prev[1])}</b></a>` : `<a href="#t/${t.id}"><small>Back to</small><b>Topic ${t.n} overview</b></a>`}${next ? `<a href="#l/${next[0]}"><small>Next →</small><b>${t.n}.${k + 2} ${esc(next[1])}</b></a>` : nextT ? `<a href="#t/${nextT}"><small>Next topic →</small><b>${T[nextT].n} ${esc(T[nextT].name)}</b></a>` : `<a href="#course"><small>Finished</small><b>All topics</b></a>`}</nav>
      </article>
      <aside class="lc-rail lc-toc" aria-label="In this lesson"><div class="lc-railbox"><h4>In this lesson</h4>${names.map((n, i) => `<a href="#l/${l.id}" data-sec="${i + 1}">${i + 1}. ${esc(n.replace(/^\d+\.\s+/, ""))}</a>`).join("")}</div></aside></div>`;
  }

  function textAccessHtml(l, t) {
    if (!t.text) return "";
    if (t.text === "midsummer") {
      return '<div class="lc-source-access"><h3>Open the original play</h3><p><a href="https://www.folger.edu/explore/shakespeares-works/a-midsummer-nights-dream/read/" target="_blank" rel="noopener">Read the complete play at the Folger Shakespeare Library</a>. Find the scene that best supports your answer to this question.</p></div>';
    }
    if (t.text === "hullabaloo") {
      const excerptId = "lit-source-passage:" + l.id;
      let saved = "";
      try { saved = localStorage.getItem(excerptId) || ""; } catch {}
      const focus = l.topic === "hbc" && l.k ? "Chapter " + l.k : l.name;
      return '<div class="lc-source-access"><h3>Use the original novel</h3><p>Keep your copy open at ' + esc(focus || "the relevant section") + '. Use the question focus to find a moment that supports your interpretation. <a href="https://groveatlantic.com/book/hullabaloo-in-the-guava-orchard/" target="_blank" rel="noopener">Publisher book page</a> · <a href="https://books.google.com/books?id=6OLkzAEACAAJ" target="_blank" rel="noopener">Google Books preview / availability</a>.</p><label>Paste a short passage from your copy<textarea class="lc-write" rows="4" maxlength="4000" data-source-passage="' + esc(l.id) + '" aria-label="Passage from your copy">' + esc(saved) + '</textarea></label><p class="lc-small" data-source-status aria-live="polite">This passage is saved only on this device.</p></div>';
    }
    return "";
  }

  // the student's own check, against the four assessment objectives of 0475
  const TICKS = [
    ["AO1", "Knowledge of the text, backed by close reference", [["a1", "Every point is backed by a quotation or a close reference to a moment in the text."], ["a2", "My quotations are short (a few words) and built into my own sentences."]]],
    ["AO2", "Understanding beyond the surface", [["b1", "I explain what the words suggest, not just what happens."], ["b2", "I explore ideas or attitudes, and offer another reading at least once."]]],
    ["AO3", "The writer's methods and their effects", [["c1", "I name the writer's methods: word choices, imagery, sound, structure, form or staging."], ["c2", "For each method, I explain its effect on the reader or audience."]]],
    ["AO4", "A personal response to the question", [["d1", "My opening answers the question with my own view."], ["d2", "Every paragraph comes back to the question's key words."], ["d3", "My points build to a conclusion, across the passage or text, not one corner of it."]]]
  ];
  let essayJs = null;   // lit-essay.js, loaded the first time a student opens Check my essay
  const needEssay = () => essayJs || (essayJs = new Promise((ok, no) => { if (typeof LitEssay === "object") return ok(); const sc = document.createElement("script"); sc.src = "lit-essay.js?v=1"; sc.onload = ok; sc.onerror = () => { essayJs = null; no(new Error("lit-essay.js")); }; document.head.appendChild(sc); }));
  function examHtml(l, e, s, t) {
    const draft = s.draft[l.id] || "";
    return `<div class="lc-exam">
      <p class="lc-exam-q">${e.ref ? `<span class="lc-ref">${esc(e.ref)}</span>` : ""}${inl(e.q)}<b class="lc-mk">[25]</b></p>${textAccessHtml(l, t)}
      <p class="lc-hint">About 45 minutes in the exam. Plan for five minutes, then write. Your draft saves on this device.</p>
      <textarea class="lc-write" data-essay rows="9" placeholder="Write your answer here, with a blank line between paragraphs…" aria-label="Your answer">${esc(draft)}</textarea>
      <p class="lc-wc" aria-live="polite">${words(draft)} words</p>
      <div class="lc-row"><button type="button" class="lc-btn ghost" data-reveal="plan">What a strong answer could say</button><button type="button" class="lc-btn ghost" data-reveal="model">Model paragraph</button><button type="button" class="lc-btn ghost" data-reveal="self">Check my essay</button><a class="lc-btn ghost" href="#timed">Timed practice →</a></div>
      <div class="lc-reveal" data-panel="plan" hidden><h3>Points a strong answer could make</h3><ul>${(e.plan || []).map(p => `<li>${inl(p)}</li>`).join("")}</ul><p class="lc-small">These are ideas, not a checklist: examiners reward any well-supported reading.</p></div>
      <div class="lc-reveal" data-panel="model" hidden><h3>A strong paragraph</h3><p class="lc-model">${inl(e.model || "")}</p></div>
      <div class="lc-reveal" data-panel="self" hidden><h3>Check my essay</h3>
        <p class="lc-small">Two guides, neither of them a mark: a read of your essay for what can be counted fairly, and your own check against the four things Cambridge marks (AO1 to AO4).</p>
        <div class="lc-er-go"><button type="button" class="lc-btn small" data-essay-read>Read my essay</button><span class="lc-small" data-essay-note aria-live="polite">Quotations, methods, explanations, paragraphs, length and links to the question. Nothing leaves this device.</span></div>
        <div class="lc-er" aria-live="polite"></div>
        <h4 class="lc-tick-h">Check it yourself</h4>
        <p class="lc-small">Tick only what your answer really does. Be strict: a point counts only if a quotation or close reference backs it.</p>
        <div class="lc-tick">${TICKS.map(([k, n, xs]) => `<fieldset><legend><b>${k}</b> ${esc(n)}</legend>${xs.map(([id, x]) => `<label><input type="checkbox" data-ao="${id}"> ${esc(x)}</label>`).join("")}</fieldset>`).join("")}</div>
        <p class="lc-level" aria-live="polite"></p></div>
    </div>`;
  }
  function checkHtml(l, check, s) {
    return `<div class="lc-check" data-n="${check.length}"><p>Tap an answer to see if you were right. Wrong answers go to Mistakes to fix.${s.best[l.id] !== undefined ? ` <b>Your best: ${s.best[l.id]}/${check.length}</b>` : ""}</p>
      <ol>${check.map((x, i) => `<li class="lc-q" data-i="${i}" data-a="${x.a}"><p>${inl(x.q)}</p><div class="lc-opts">${x.o.map((o, j) => `<button type="button" data-o="${j}"><span>${"ABCD"[j]}</span>${inl(o)}</button>`).join("")}</div><p class="lc-why" hidden><b></b> ${inl(x.why)}</p></li>`).join("")}</ol>
      <p class="lc-score" role="status"></p><button type="button" class="lc-btn ghost small" data-retry hidden>Try again</button></div>`;
  }

  /* ---------- wiring ---------- */
  function wireLesson(l, d, root) {
    const t = T[l.topic];
    if (typeof LitFigs === "object") LitFigs.wire(root);
    put(s => { s.seen[l.id] = Date.now(); });
    // root (#page) stays when the lesson changes, so this lesson's listeners must go with it: two lessons' listeners
    // answering one tap marked the wrong lesson and lost the question
    const leave = new AbortController(), { signal } = leave;
    cleanup.push(() => leave.abort());
    // section jumps
    root.addEventListener("click", e => {
      const a = e.target.closest("[data-sec]");
      if (a) { e.preventDefault(); $(`h2[data-secno="${a.dataset.sec}"]`, root)?.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      const ms = e.target.closest("[data-mstest]");
      if (ms) { const on = ms.getAttribute("aria-pressed") !== "true"; ms.setAttribute("aria-pressed", String(on)); ms.nextElementSibling.classList.toggle("is-test", on); ms.textContent = on ? "Show everything again" : "Test yourself: hide the right-hand side"; return; }
      const dd = e.target.closest(".lc-ms.is-test dd"); if (dd) { dd.classList.toggle("is-shown"); return; }
      const fl = e.target.closest("[data-flip]"); if (fl) { const [a1, b1] = fl.children; a1.hidden = !a1.hidden; b1.hidden = !b1.hidden; fl.classList.toggle("is-back"); return; }
      const rv = e.target.closest("[data-reveal]");
      if (rv) { const p = $(`[data-panel="${rv.dataset.reveal}"]`, root); p.hidden = !p.hidden; rv.classList.toggle("is-on", !p.hidden); return; }
      const done = e.target.closest("button[data-done]");
      if (done) { const s = put(x => { if (x.done[l.id]) delete x.done[l.id]; else x.done[l.id] = Date.now(); }); done.className = "lc-btn" + (s.done[l.id] ? " ghost" : ""); done.textContent = s.done[l.id] ? "Done ✓ (tap to undo)" : "Mark this lesson done"; $$(`.lc-rail a[href="#l/${l.id}"]`, root).forEach(a => a.classList.toggle("is-done", !!s.done[l.id])); return; }
      const o = e.target.closest(".lc-opts button");
      if (o) return answer(o);
      if (e.target.closest("[data-retry]")) { $$(".lc-q", root).forEach(q => { delete q.dataset.done; $$("button", q).forEach(b => { b.disabled = false; delete b.dataset.result; }); $(".lc-why", q).hidden = true; }); $(".lc-score", root).textContent = ""; e.target.hidden = true; }
    }, { signal });
    function answer(b) {
      const q = b.closest(".lc-q"); if (q.dataset.done) return;
      const right = +b.dataset.o === +q.dataset.a, x = d.check[+q.dataset.i];
      q.dataset.done = right ? "right" : "wrong";
      $$("button", q).forEach((y, j) => { y.disabled = true; if (j === +q.dataset.a) y.dataset.result = "right"; });
      if (!right) b.dataset.result = "wrong";
      const why = $(".lc-why", q); why.hidden = false; $("b", why).textContent = right ? "Correct." : "Not quite.";
      if (!right && window.LitMistakes) LitMistakes.record({ src: "course/" + l.id, where: l.code + " " + (d.title || l.title) + " · Check yourself", href: "#l/" + l.id, q: x.q, options: x.o, answer: x.a, chosen: +b.dataset.o, why: x.why });
      const qs = $$(".lc-q", root);
      if (qs.every(y => y.dataset.done)) {
        const score = qs.filter(y => y.dataset.done === "right").length;
        put(s => { s.best[l.id] = Math.max(score, s.best[l.id] || 0); if (score >= Math.ceil(qs.length * 0.75)) s.done[l.id] = s.done[l.id] || Date.now(); });
        if (typeof count === "function") count("quizSubmissions"); // the Planner reads this
        $(".lc-score", root).textContent = `${score} out of ${qs.length}. ` + (score === qs.length ? "Full marks." : score >= Math.ceil(qs.length * 0.75) ? "Good: this lesson is marked done." : "Reread the sections you missed, then try again.");
        $("[data-retry]", root).hidden = false;
      }
    }
    // exam draft, word count and self-marking
    const ta = $("[data-essay]", root);
    if (ta) {
      let tm = 0;
      ta.addEventListener("input", () => { $(".lc-wc", root).textContent = words(ta.value) + " words"; const er = $(".lc-er", root); if (er && er.childElementCount) $("[data-essay-note]", root).textContent = "Your essay has changed since this read: read it again."; clearTimeout(tm); tm = setTimeout(() => put(s => { if (ta.value.trim()) s.draft[l.id] = ta.value; else delete s.draft[l.id]; }), 400); });
      root.addEventListener("input", e => {
        const field = e.target.closest("[data-source-passage]");
        if (!field) return;
        const status = field.closest(".lc-source-access").querySelector("[data-source-status]");
        try {
          const key = "lit-source-passage:" + field.dataset.sourcePassage;
          if (field.value.trim()) localStorage.setItem(key, field.value);
          else localStorage.removeItem(key);
          if (status) status.textContent = "Passage saved only on this device.";
        } catch {
          if (status) status.textContent = "Passage remains available until you leave this page.";
        }
      }, { signal });
      // the student's ticks: a level of their own, on the year's scale (the top levels only if every tick is true)
      root.addEventListener("change", e => {
        if (!e.target.matches("[data-ao]")) return;
        const n = $$("[data-ao]:checked", root).length, all = $$("[data-ao]", root).length, w = words(ta.value);
        if (!n) { $(".lc-level", root).textContent = ""; return; }
        const L = n === all ? (w >= 450 ? 7 : 6) : Math.min(6, 1 + Math.round(n * 5 / all));
        needEssay().then(() => {
          const b = LitEssay.band(L, examYear(), true);
          $(".lc-level", root).textContent = `Your ticks suggest about ${b.name} (${b.range} marks).${n === all ? " If every tick is honestly true, ask your teacher whether it reaches the top: that needs insight a checklist cannot see." : ""}${w < 350 && n >= all - 2 ? " Answers under about 400 words rarely sustain an argument at the top levels." : ""}`;
        }).catch(() => { });
      }, { signal });
      // the read: counted on this device, set against the level descriptors
      root.addEventListener("click", e => {
        const go = e.target.closest("[data-essay-read]"); if (!go) return;
        const note = $("[data-essay-note]", root), out = $(".lc-er", root);
        go.disabled = true; note.textContent = "Reading…";
        let extra = ""; try { extra = localStorage.getItem("lit-source-passage:" + l.id) || ""; } catch { }
        const poet = d.poet || (t.text === "hullabaloo" ? "Kiran Desai" : t.text === "midsummer" ? "William Shakespeare" : "");
        needEssay().then(() => LitEssay.read(ta.value, { id: l.id, topic: l.topic, set: t.set || "", textKey: t.text || "", d, getJSON, version: V, q: d.exam.q, poet, extra }))
          .then(r => { out.innerHTML = LitEssay.html(r, examYear()); note.textContent = "Read just now. Change your essay and read it again as often as you like."; go.textContent = "Read it again"; })
          .catch(() => { note.textContent = "The read could not open. Check your connection and try again."; })
          .finally(() => { go.disabled = false; });
      }, { signal });
    }
    // contents highlight
    if (window.IntersectionObserver) {
      const links = $$(".lc-toc a", root), io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(a => a.classList.toggle("is-on", a.dataset.sec === en.target.dataset.secno)); }), { rootMargin: "-80px 0px -70% 0px" });
      $$("h2[data-secno]", root).forEach(h => io.observe(h)); cleanup.push(() => io.disconnect());
    }
    // line by line, with the poem
    const rd = $(".lc-reader", root);
    if (rd && d.raw && typeof LitReader === "object") {
      const mountReader = () => {
        const site = typeof anthologyTexts === "object" ? anthologyTexts[d.key] : null, text = site?.text || d.raw.text || "";
        const own = !text && typeof savedPoemText === "function" ? savedPoemText(d.key) : "";
        const stop = LitReader.mount(rd, { key: d.key, data: d.raw, text, own, source: site?.source || d.raw.source || "", onOwn: v => { if (typeof savePoemText === "function") savePoemText(d.key, v); stop(); mountReader(); } });
        cleanup.push(stop);
      };
      mountReader();
    }
    // the lesson film
    if (typeof LitFilm === "object") {
      const host = $("#lcFilm", root);
      getJSON("course/films/" + l.topic + ".json?v=" + V).catch(() => null).then(f => {
        if (!host.isConnected) return;
        const s = f?.films?.[l.id], stage = STAGE_OF[t.stage];
        cleanup.push(LitFilm.mount(host, s ? { id: "film-" + l.id, title: d.title || l.title, sub: d.poet || T[l.topic].name, kicker: `${stage.name} ${l.code}`, scenes: s.scenes } : filmOf(l, d)));
      });
    }
  }

  // a film built from the notes, for a lesson whose script is not written yet (same board, the device's voice)
  function filmOf(l, d) {
    const t = T[l.topic], stage = STAGE_OF[t.stage], scenes = [];
    const pl = s => String(s || "").replace(/\*\*/g, "");
    const first = s => pl(s).split(/(?<=[.!?])\s+/)[0];
    const pts = b => typeof b === "string" ? [b] : b.ul || b.ol || (b.key ? [b.key] : b.tip ? [b.tip] : b.eg ? [b.eg] : []);
    scenes.push({ label: "", beats: [{ say: `${d.title || l.title}${d.poet ? ", by " + d.poet : ""}.`, add: [{ big: d.title || l.title }] }, { say: pl(d.first) }] });
    for (const x of d.sections || []) {
      const items = x.lines ? x.lines.slice(0, 3).map(y => ({ q: y.cue || (y.methods || []).map(m => m.quote).filter(Boolean)[0], p: first(y.meaning) })) : x.links ? [] : x.b.flatMap(pts).slice(0, 3).map(p => ({ p: first(p) }));
      const beats = items.filter(y => y.p).map(y => ({ say: (y.q ? y.q + ". " : "") + y.p, add: [y.q ? { q: y.q } : { t: y.p.length > 90 ? y.p.slice(0, 88).replace(/\s+\S*$/, "") + "…" : y.p, c: "white" }] }));
      if (beats.length) scenes.push({ label: x.h, beats });
    }
    (d.quotes || []).slice(0, 2).forEach(([q, m, e]) => scenes.push({ label: "A quotation to learn", beats: [{ say: `Have a look at this. ${q}.`, add: [{ q }] }, { say: `${pl(m)}. ${first(e)}`, add: [{ t: pl(m), c: "peach" }] }] }));
    if (d.exam) scenes.push({ label: "Exam question", beats: [{ say: pl(d.exam.q) + " Pause the film and plan three points.", add: [{ ask: pl(d.exam.q), secs: 8 }] }] });
    scenes.push({ label: "", beats: [{ say: "That's the lesson in brief. Now read the notes, and check yourself with the questions below.", add: [{ end: true }] }] });
    return { title: d.title || l.title, sub: d.poet || t.name, kicker: `${stage.name} ${l.code}`, scenes };
  }

  /* ---------- pages ---------- */
  let cleanup = [];
  function stageList(only) {
    const s = st();
    return STAGES.filter(x => !only || x.id === only).map(stg => `<section class="lc-stage" id="stage-${stg.id}" data-pick="${GROUP[stg.id]}"><header><h2>${esc(stg.name)} <small>${esc(stg.paper)}</small></h2><p>${esc(stg.blurb)}</p></header>
      ${stg.topics.map(tid => { const t = T[tid], n = t.lessons.filter(x => s.done[x[0]]).length, y = yearsOf(tid); return `<article class="lc-topic${y.length && !forYear(tid) ? " is-off" : ""}"><a class="lc-tno" href="#t/${tid}" aria-label="Topic ${t.n}">${LitLook.book(tid)}</a><div><h3><small class="lk-tn">${t.n}</small><a href="#t/${tid}">${esc(t.name)}</a>${y.length ? `<span class="lc-yr${forYear(tid) ? "" : " is-off"}">${forYear(tid) ? "Set for " + examYear() : "Set for " + yr(y)}</span>` : ""}</h3><p class="lc-prog"><span style="--w:${Math.round(n / t.lessons.length * 100)}%"></span>${n} of ${t.lessons.length} done</p>
        <ol class="lc-llist${t.set ? " lk-thumbs" : ""}">${t.lessons.map(([id, title, poet], k) => `<li><a href="#l/${id}" class="${s.done[id] ? "is-done" : ""}">${t.set ? LitLook.book(id) : `<span>${t.n}.${k + 1}</span>`}<span>${esc(title)}${poet ? ` <small>${esc(poet)}</small>` : ""}</span>${s.done[id] ? '<i aria-label="done">✓</i>' : ""}</a></li>`).join("")}</ol></div></article>`; }).join("")}</section>`).join("");
  }
  function courseHtml(stage) {
    const total = ALL.length, done = ALL.filter(l => st().done[l.id]).length;
    return `${LitLook.band(`${crumbs([["#home", "Home"], ["", stage ? STAGE_OF[stage].name : "Course"]])}
      <div class="lc-head"><p class="lc-kicker">Cambridge IGCSE Literature in English 0475</p><h1 class="page-title" tabindex="-1">${stage ? esc(STAGE_OF[stage].name) : "The course"}</h1><p>${stage ? esc(STAGE_OF[stage].blurb) : `Every set poem, the novel and the play, and the skills for unseen texts and essays: ${total} lessons in ${ORDER.length} topics, each with a film, notes, an exam-style question and Check yourself.`} <b>${done} of ${total} lessons done.</b></p>${REVIEW(stage)}</div>`)}<div class="lc-page">
      <nav class="lc-stagepick" aria-label="Stages">${STAGES.map(s => `<a href="#course/${s.id}" data-pick="${GROUP[s.id]}"${s.id === stage ? ' aria-current="page"' : ""}><span class="lk-pick" aria-hidden="true">${LitArt.scene(GROUP[s.id])}</span><b>${esc(s.name)}</b><small>${s.topics.reduce((n, t) => n + T[t].lessons.length, 0)} lessons</small></a>`).join("")}</nav>
      <p class="lc-small">Exam year: <b>${examYear()}</b>. Change it in the <a href="#syllabus">Exam guide</a>; topics not set for your year are greyed.</p>
      ${stageList(stage)}</div>`;
  }
  const GROUP = { poetry: "poems", prose: "novel", drama: "play", skills: "essays" };   // a stage's picture and colour (look.js)
  // the review pages, in the band
  const REVIEW = stage => !stage || stage === "poetry" || stage === "prose" ? `<div class="lc-row lc-review">${!stage || stage === "poetry" ? '<a class="lc-btn" href="#poems">Review the set poems →</a>' : ""}${!stage || stage === "prose" ? '<a class="lc-btn' + (stage ? "" : " ghost") + '" href="#t/hbc">Hullabaloo chapter by chapter →</a><a class="lc-btn ghost" href="#novel">Review the whole novel →</a>' : ""}${!stage ? '<a class="lc-btn ghost" href="../subjects/key-notes/#english-literature">Key notes →</a>' : ""}</div>` : "";
  // the chapters stand under the novel's five parts, each with its cover
  function partHead(n) {
    const parts = typeof setTextPath === "object" && setTextPath.hullabaloo?.parts || [], i = parts.findIndex(p => p[1] === n);
    return i < 0 ? "" : `<li class="lk-part">${LitLook.book("hb-" + (i + 1))}<div><b>${esc(parts[i][0])}</b><small>Chapters ${parts[i][1]} to ${parts[i][2]}</small></div></li>`;
  }
  function topicHtml(tid) {
    const t = T[tid], stg = STAGE_OF[t.stage], s = st(), y = yearsOf(tid);
    const next = t.lessons.find(x => !s.done[x[0]]) || t.lessons[0];
    return `${LitLook.band(`${crumbs([["#course", "Literature"], ["#course/" + stg.id, stg.name], ["", "Topic " + t.n]])}
      <p class="lc-meta"><span class="lc-code" style="--dot:${stg.dot}">${esc(stg.name)} · Topic ${t.n}</span><span>${t.lessons.length} lessons</span>${y.length ? `<span class="lc-yr${forYear(tid) ? "" : " is-off"}">${forYear(tid) ? "Set for " + examYear() : "Set for " + yr(y)}</span>` : ""}</p>
      <h1 class="page-title lc-title" tabindex="-1">${esc(t.name)}</h1>
      <div class="lc-row"><a class="lc-btn" href="#l/${next[0]}">${s.done[next[0]] ? "Start" : t.lessons.some(x => s.done[x[0]]) ? "Carry on" : "Start"}: ${esc(next[1])} →</a><a class="lc-btn ghost" href="#cards/${tid}">Flashcards</a>${t.set ? `<a class="lc-btn ghost" href="#anthology">Line by line</a>` : t.text ? `<a class="lc-btn ghost" href="#texts/${t.text}">Study guide and videos</a>` : ""}</div>`)}
      <div class="lc-lecture lc-topicpage">${rail(null, t)}<article class="lc-sheet">
      <ol class="lc-llist lc-big${LitArt.has(t.lessons[0][0]) ? " lk-books" : ""}">${t.lessons.map(([id, title, poet], k) => `${tid === "hbc" ? partHead(k + 1) : ""}<li><a href="#l/${id}" class="${s.done[id] ? "is-done" : ""}">${LitArt.has(t.lessons[0][0]) ? LitLook.book(id) : ""}<span>${t.n}.${k + 1}</span><span>${esc(title)}${poet ? ` <small>${esc(poet)}</small>` : ""}</span>${s.best[id] !== undefined ? `<em>${s.best[id]} right</em>` : ""}${s.done[id] ? '<i aria-label="done">✓</i>' : ""}</a></li>`).join("")}</ol>
    </article><aside class="lc-rail lc-toc"></aside></div>`;
  }

  async function cardsPage(page, tid) {
    const top = LitLook.band(`<div class="crumb">${link("#home", "Home")} / ${link("#course", "Course")} / Flashcards</div><h1 class="page-title" tabindex="-1">Flashcards</h1>`);
    page.innerHTML = `${top}<div class="lc-page"><p class="lc-small">Shuffling the cards…</p></div>`;
    const want = location.hash;
    if (!window.FreshCards) await new Promise((ok, no) => { const sc = document.createElement("script"); sc.src = "../subjects/fresh-cards.js?v=6"; sc.onload = ok; sc.onerror = no; document.head.append(sc); const css = document.createElement("link"); css.rel = "stylesheet"; css.href = "../subjects/fresh-cards-study.css?v=1"; document.head.append(css); });
    const cards = [];
    await Promise.all(ORDER.map(async t => { const ds = await loadTopic(t); ds.forEach((d, i) => { const id = T[t].lessons[i][0], l = LESSONS[id]; (d?.cards || []).forEach(([f, b]) => cards.push({ id: "lc-" + id + "-" + hash(f), front: f.replace(/\*\*/g, ""), back: b.replace(/\*\*/g, ""), deck: t, where: l.code + " " + (d.title || l.title), link: "#l/" + id })); }); }));
    if (location.hash !== want) return;
    cards.sort((a, b) => ORDER.indexOf(a.deck) - ORDER.indexOf(b.deck));
    page.innerHTML = top + '<div class="lc-page lc-cards"></div>';
    cleanup.push(FreshCards.mount(page.lastElementChild, {
      session: true, storeKey: "lit-cards", dirKey: "lit-cards-dir", sizeKey: "lit-cards-size", shufKey: "lit-cards-shuf",
      kicker: "Cambridge IGCSE Literature in English 0475", crumbs: "",
      cards, startDeck: tid && T[tid] ? tid : "all",
      decks: ORDER.filter(t => cards.some(c => c.deck === t)).map(t => ({ key: t, label: T[t].name, short: "Topic " + T[t].n, hue: STAGE_OF[T[t].stage].dot })),
    }) || (() => { }));
  }
  const hash = s => { let h = 5381; for (const c of String(s)) h = (h * 33 ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };

  // where the student is, for My progress and the home page: each topic set for their year, what is next, drafts, last lesson
  function progress() {
    // GIS studies Volume 1, so another volume's poems count only once the student has opened one
    const s = st(), mine = id => forYear(id) && (!T[id].set || id === "v1" || T[id].lessons.some(x => s.seen[x[0]] || s.done[x[0]]));
    const topics = ORDER.filter(mine).map(id => {
      const t = T[id], done = t.lessons.filter(x => s.done[x[0]]).length, next = t.lessons.find(x => !s.done[x[0]]);
      return { id, name: t.name, done, total: t.lessons.length, next: next && { id: next[0], title: next[1] }, dot: STAGE_OF[t.stage].dot };
    });
    const last = Object.entries(s.seen).filter(([id]) => LESSONS[id]).sort((a, b) => b[1] - a[1])[0];
    return { topics, done: topics.reduce((n, t) => n + t.done, 0), total: topics.reduce((n, t) => n + t.total, 0), started: ALL.some(l => s.done[l.id] || s.seen[l.id]),
      drafts: Object.entries(s.draft).filter(([id, x]) => LESSONS[id] && String(x).trim()).map(([id, x]) => ({ id, title: LESSONS[id].title, words: words(x) })),
      last: last && { id: last[0], at: last[1], title: LESSONS[last[0]].title, poet: LESSONS[last[0]].poet || "" } };
  }

  /* ---------- router: return true when the course handled the route ---------- */
  function render(raw, sub) {
    cleanup.forEach(f => { try { f(); } catch { } }); cleanup = [];
    if (raw === "lesson" && LESSONS[sub]) { location.replace("#l/" + sub); return true; }
    if (raw === "lessons" || raw === "skills" && !sub) { location.replace("#course" + (raw === "skills" ? "/skills" : "")); return true; }
    if (raw === "skills" && sub) { location.replace("#course/" + ({ poetry: "poetry", prose: "prose", drama: "drama", unseen: "skills" }[sub] || "")); return true; }
    if (!["course", "t", "l", "cards", "poems", "novel"].includes(raw)) return false;
    if (raw === "t" && !T[sub] || raw === "l" && !LESSONS[sub]) { location.replace("#course"); return true; }
    if (raw === "course" && sub && !STAGE_OF[sub]) { location.replace("#course"); return true; }
    const page = $("#page");
    $("#home").hidden = true; page.hidden = false;
    document.body.dataset.litRoute = "course";
    if (raw === "course") { document.title = (sub ? STAGE_OF[sub].name : "Course") + " | Literature Desk"; page.innerHTML = courseHtml(sub); return true; }
    if (raw === "t") { document.title = T[sub].name + " | Literature Desk"; page.innerHTML = topicHtml(sub); return true; }
    if (raw === "cards") { document.title = "Flashcards | Literature Desk"; cardsPage(page, sub); return true; }
    if (raw === "poems") { if (typeof LitPoems === "object") LitPoems.page(page, sub); return true; }
    if (raw === "novel") { if (typeof LitNovel === "object") LitNovel.page(page); return true; }
    const l = LESSONS[sub];
    document.title = l.title + " | Literature Desk";
    page.innerHTML = `${LitLook.band(`<h1 class="lc-title">${esc(l.title)}</h1>`, { plate: LitLook.lessonPlate(l.id, l.topic) })}<div class="lc-lecture">${rail(l, T[l.topic])}<article class="lc-sheet"><p class="lc-small">Opening ${esc(l.code)}…</p></article></div>`;
    load(sub).then(d => {
      if (location.hash.split("/")[1] !== sub) return;
      if (!d) { page.querySelector(".lc-sheet").innerHTML = `<p>This lesson is still being written. <a href="#t/${l.topic}">Back to the topic</a>.</p>`; return; }
      page.innerHTML = lessonHtml(l, d);
      wireLesson(l, d, page);
    }).catch(() => { page.querySelector(".lc-sheet").innerHTML = `<p>This lesson could not load. Check your connection and <a href="#l/${sub}">try again</a>.</p>`; });
    return true;
  }

  return { render, STAGES, T, LESSONS, ALL, ORDER, load, st, progress, count: () => ({ lessons: ALL.length, topics: ORDER.length }) };
})();
