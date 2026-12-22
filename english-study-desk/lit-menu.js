/* The Literature Desk's menu: six groups by what a student is revising, in one list. The same list draws the bar's
   menu (here and on subjects/english-literature.html), the home page's "Start here" cards and the hero's Explore panel,
   so a new page or tool needs one line in GROUPS and shows in all of them.
   An item is [name, what it is for, address, icon]; with no "what it is for" it is a small link at the end. */
const LitMenu = (() => {
  const onDesk = !!document.getElementById("history-home");
  const DESK = onDesk ? "" : "../english-study-desk/";
  const GROUPS = [
    { id: "poems", name: "Poems", title: "Songs of Ourselves", c: "#1e8a4f", icon: "settlement",
      about: "Every set poem: what it says, how it says it and how to write about it.", items: [
      ["Review the set poems", "Each poem at a glance, themes, pairs and a quick quiz", "#poems", "review"],
      ["Line by line", "Tap any line for its meaning, methods and themes", "#anthology", "skills"],
      ["Poem lessons", "A film, notes and an exam-style question for each poem", "#course/poetry", "topics"],
      ["Poem flashcards", "Quotations, methods and themes, Volume 1 first", "#cards/v1", "quiz"],
      ["Poetry writing practice", "Timed questions on the Volume 1 poems", "#timed/volume-1", "practice"],
      ["Who wrote which poem?", "", "#mcq/volume-1"], ["Poetry techniques quiz", "", "#mcq/poetry"]] },
    { id: "novel", name: "Novel", title: "Hullabaloo in the Guava Orchard", c: "#2f7fc4", icon: "topics",
      about: "The novel chapter by chapter, then as a whole.", items: [
      ["Chapter by chapter", "25 lessons: what happens, key analysis, diagrams", "#t/hbc", "topics"],
      ["Review the whole novel", "The story in five parts, themes, people, quotations", "#novel", "review"],
      ["Characters, themes and exam answers", "Including the passage question and the essay", "#t/hbs", "practice"],
      ["Chapter videos", "One short film for each chapter", "#videos/hullabaloo", "video"],
      ["Practise the quotations", "Explain one Hullabaloo quotation at a time", "#quotes/hullabaloo", "quiz"],
      ["400 chapter questions", "", "#timed/bank-hullabaloo"], ["Study guide", "", "#texts/hullabaloo"], ["All prose lessons", "", "#course/prose"], ["Recall quiz", "", "#mcq/hullabaloo"]] },
    { id: "play", name: "Play", title: "A Midsummer Night’s Dream", c: "#c0612b", icon: "exhibitions",
      about: "The play act by act, then its characters, themes and staging.", items: [
      ["Act by act", "Five lessons: what happens and how it is staged", "#t/md", "topics"],
      ["Characters, themes and staging", "The whole play, and how to answer on it", "#t/mds", "review"],
      ["Scene videos", "One illustrated film for each scene", "#videos/midsummer", "video"],
      ["Drama writing practice", "Timed questions on the play", "#timed/midsummer", "practice"],
      ["Study guide", "", "#texts/midsummer"], ["Recall quiz", "", "#mcq/midsummer"], ["Staging quiz", "", "#practice/drama"]] },
    { id: "essays", name: "Essays", long: "Unseen & essays", title: "Unseen texts and essay writing", c: "#8a4fb8", icon: "practice",
      about: "How to plan and write an answer, and how to read a text you have never seen.", items: [
      ["Writing essays", "Argument, structure, quotations, context and timing", "#t/essays", "practice"],
      ["Unseen poems and prose", "How to read a new text, step by step", "#t/unseen", "skills"],
      ["Essay reference", "Techniques, vocabulary and paragraph plans to look up", "#reference", "economy"],
      ["Model answers", "Sample responses, with why they work", "#writing", "review"],
      ["Unseen writing practice", "", "#timed/unseen"], ["Unseen quiz", "", "#practice/unseen"], ["Reading rooms and essay tools", "", "../study-workspaces/?subject=literature#coverage"]] },
    { id: "practise", name: "Practise", title: "Writing, quizzes and cards", c: "#b7791f", icon: "quiz",
      about: "On every text. Questions you miss are kept until you get them right.", items: [
      ["Exam practice", "Write timed answers to exam-style questions", "#timed", "practice"],
      ["Key notes", "Every poem, the novel and the play in short points", "../subjects/key-notes/#english-literature", "topics"],
      ["Mistakes to fix", "Every question you got wrong, until you get it right", "#mistakes", "review"],
      ["Flashcards", "Flip, rate and come back when each card is due", "#cards", "quiz"],
      ["MCQs", "Quick recall, one question at a time", "#mcq", "quiz"],
      ["Quote practice", "Explain one quotation at a time", "#quotes", "settlement"],
      ["Short skills quizzes", "", "#practice"], ["Quick practice page", "", "../subjects/english-literature.html"]] },
    { id: "more", name: "More", title: "Your work and the exam", c: "#1e8a4f", icon: "more",
      about: "", items: [
      ["Search", "Find a poem, a chapter, a term or a page", "search", "skills"],
      ["My progress", "Your lessons, scores and poems studied", "#progress", "review"],
      ["Every lesson", "The whole course, in order", "#course", "topics"],
      ["A Level", "Every set text of Cambridge 9695, in lessons of their own", "#a-level", "topics"],
      ["Exam guide", "The papers, your exam year and Cambridge’s own files", "#syllabus", "practice"],
      ["Home", "", "#home"], ["Exam strategies", "", "#strategies"], ["Resources and glossary", "", "#resources"], ["Set texts", "", "#texts"], ["All videos", "", "#videos"],
      ["English competitions", "", "../subjects/english-competitions.html"], ["Course settings", "", "#history-settings"], ["About and contact", "", "#about"]] },
  ];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const url = h => h[0] === "#" ? DESK + h : h;
  const icon = name => name === "more"
    ? '<svg class="gallery-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"></path></svg>'
    : `<svg class="gallery-icon" aria-hidden="true" focusable="false"><use href="#gallery-icon-${name}"></use></svg>`;

  /* ---------- which group a page belongs to ---------- */
  const STAGE = { poetry: "poems", prose: "novel", drama: "play", skills: "essays" };
  const TEXT = { hullabaloo: "novel", midsummer: "play" };
  function groupOf(hash) {
    const [raw, sub] = String(hash).replace(/^#/, "").split("/");
    const course = typeof LitCourse === "object" ? LitCourse : null;
    if (raw === "l") return STAGE[course?.LESSONS[sub]?.stage] || "";
    if (raw === "t") return STAGE[course?.T[sub]?.stage] || "";
    if (raw === "course") return STAGE[sub] || "more";
    if (raw === "texts" || raw === "video" || raw === "videos") return TEXT[sub] || "more";
    return { poems: "poems", anthology: "poems", poem: "poems", novel: "novel", reference: "essays", writing: "essays",
      timed: "practise", mcq: "practise", quotes: "practise", cards: "practise", practice: "practise", mistakes: "practise",
      "a-level": "more", progress: "more", syllabus: "more", strategies: "more", resources: "more", about: "more" }[raw] || "";
  }

  /* ---------- the bar's menu ---------- */
  const nav = document.querySelector(".lit-menu");
  const linkHtml = ([name, about, href, ic]) => {
    const body = about ? `${icon(ic)}<span><b>${esc(name)}</b><small>${esc(about)}</small></span>` : esc(name);
    return href === "search"
      ? (onDesk ? `<button type="button" class="lm-item" data-lit-search>${body}</button>` : "")
      : `<a class="${about ? "lm-item" : "lm-small"}" href="${esc(url(href))}">${body}</a>`;
  };
  function panelHtml(g) {
    return `<p class="lm-title" id="lm-title-${g.id}">${esc(g.title)}</p><div class="lm-items">${g.items.filter(i => i[1]).map(linkHtml).join("")}</div><div class="lm-rest">${g.items.filter(i => !i[1]).map(linkHtml).join("")}</div>`;
  }
  const tabs = () => [...nav.querySelectorAll(".lm-tab")];
  function open(tab) {
    for (const t of tabs()) {
      const on = t === tab;
      t.setAttribute("aria-expanded", String(on));
      t.nextElementSibling.hidden = !on;
    }
    if (tab) markMistakes();
  }
  const opened = () => nav.querySelector('.lm-tab[aria-expanded="true"]');
  function markMistakes() {
    const a = nav.querySelector('a[href$="#mistakes"] b'), n = window.LitMistakes ? LitMistakes.count() : 0;
    if (a) a.innerHTML = "Mistakes to fix" + (n ? ` <i class="lm-n">${n}</i>` : "");
  }
  function mark() {
    if (!onDesk || !nav) return;
    const now = groupOf(location.hash);
    for (const t of tabs()) t.classList.toggle("is-on", t.dataset.group === now), t.dataset.group === now ? t.setAttribute("aria-current", "true") : t.removeAttribute("aria-current");
    for (const a of nav.querySelectorAll("a")) a.getAttribute("href") === location.hash ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  }
  if (nav) {
    nav.innerHTML = GROUPS.map(g => `<div class="lm-group" style="--c:${g.c}"><button type="button" class="lm-tab" data-group="${g.id}" aria-expanded="false" aria-controls="lm-${g.id}">${icon(g.icon)}<span>${g.long ? `<span class="lm-long">${esc(g.long)}</span><span class="lm-short">${esc(g.name)}</span>` : esc(g.name)}</span></button><div class="lm-panel" id="lm-${g.id}" role="group" aria-labelledby="lm-title-${g.id}" hidden>${panelHtml(g)}</div></div>`).join("");
    nav.addEventListener("click", e => {
      const tab = e.target.closest(".lm-tab");
      if (tab) return open(tab.getAttribute("aria-expanded") === "true" ? null : tab);
      if (e.target.closest("a, [data-lit-search]")) open(null);
    });
    document.addEventListener("keydown", e => {
      const t = opened();
      if (e.key !== "Escape" || !t) return;
      open(null);
      if (nav.contains(document.activeElement) || document.activeElement === document.body) t.focus();
    });
    document.addEventListener("pointerdown", e => { if (opened() && !nav.contains(e.target)) open(null); });
    nav.addEventListener("focusout", e => { if (opened() && e.relatedTarget && !nav.contains(e.relatedTarget)) open(null); });
    addEventListener("hashchange", () => { open(null); mark(); });
  }
  // any Search button (the menu's, the home page's) opens the search box that Course settings also has
  document.addEventListener("click", e => { if (e.target.closest("[data-lit-search]")) document.getElementById("search-open")?.click(); });

  /* ---------- the home page ---------- */
  // what the home page says about the course, counted from the course itself
  function counts() {
    const L = LitCourse, guides = Object.values(setTextGuides).reduce((n, g) => n + g.entries.length, 0);
    const by = id => L.ALL.filter(l => l.stage === id).length;
    return { lessons: L.ALL.length, topics: L.ORDER.length, poems: Object.values(anthologySets).reduce((n, s) => n + s.poems.length, 0),
      films: L.ALL.length + guides, poetry: by("poetry"), prose: by("prose"), drama: by("drama"), skills: by("skills") };
  }
  // the covers on each card (look-plates.js): the poems, the novel's parts, the play's acts; none for a wide scene
  const ART = { poems: ["v1-14", "v1-5", "v1-12", "v1-2", "v1-9"], novel: ["hb-1", "hb-2", "hb-3", "hb-4", "hb-5"], play: ["md-2", "md-3", "md-5"], essays: ["unseen", "essays", "pskills"], practise: [] };
  function home() {
    if (!onDesk || typeof LitCourse !== "object") return;
    const n = counts();
    document.querySelectorAll("[data-lit-n]").forEach(el => { el.textContent = n[el.dataset.litN] ?? ""; });
    const grid = document.querySelector(".lit-start-grid");
    if (grid) grid.innerHTML = GROUPS.filter(g => g.id !== "more").map(g => {
      const [first, ...rest] = g.items.filter(i => i[1]);
      return `<section class="lit-start-card" data-pick="${g.id}" style="--c:${g.c}" aria-labelledby="lit-start-${g.id}">${ART[g.id].length ? `<div class="lk-fan" aria-hidden="true">${ART[g.id].map(p => `<span class="lk-cover">${LitArt.plate(p)}</span>`).join("")}</div>` : `<div class="lk-fan is-scene" aria-hidden="true">${LitArt.scene(g.id)}</div>`}<header><h3 id="lit-start-${g.id}">${esc(g.long || g.name)}<small>${esc(g.title)}</small></h3></header><p>${esc(g.about)}</p>
        <a class="lit-start-main" href="${esc(url(first[2]))}">${esc(first[0])} <span aria-hidden="true">→</span></a><ul>${rest.map(i => `<li><a href="${esc(url(i[2]))}">${esc(i[0])}</a></li>`).join("")}</ul></section>`;
    }).join("");
  }
  home();
  mark();
  // the Explore panel in the hero (drawn by course-editions/gallery.js): the first few of each group
  const explore = GROUPS.map(g => [g.long || g.name, g.c, g.items.filter(i => i[1] && i[2] !== "search").slice(0, 3).map(([name, about, href, ic]) => [name, about, href, ic])]);
  return { GROUPS, explore, groupOf, counts };
})();
window.LitMenu = LitMenu;
