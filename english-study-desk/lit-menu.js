/* The Literature Desk's menu: six groups by what a student is revising, in one list. The same list draws the bar and its
   Menu (here and on subjects/english-literature.html), the tools under each part of the course and the Practice page,
   so a new page or tool needs one line in GROUPS and shows in all of them.
   An item is [name, what it is for, address, icon]; with no "what it is for" it is a small link at the end. */
const LitMenu = (() => {
  const onDesk = !!document.getElementById("search-dialog");
  const DESK = onDesk ? "" : "../english-study-desk/";
  const GROUPS = [
    { id: "poems", name: "Poems", title: "Songs of Ourselves", c: "#2f9560", icon: "poem",
      about: "Every set poem: what it says, how it says it and how to write about it.", items: [
      ["Review the set poems", "Each poem at a glance, themes, pairs and a quick quiz", "#poems", "review"],
      ["Line by line", "Tap any line for its meaning, methods and themes", "#anthology", "skills"],
      ["Poem lessons", "A film, notes and an exam-style question for each poem", "#course/poetry", "topics"],
      ["Poem flashcards", "Quotations, methods and themes, Volume 1 first", "#cards/v1", "quiz"],
      ["Poetry writing practice", "Timed questions on the Volume 1 poems", "#timed/volume-1", "practice"],
      ["Who wrote which poem?", "", "#mcq/volume-1"], ["Poetry techniques quiz", "", "#mcq/poetry"]] },
    { id: "novel", name: "Novel", title: "Hullabaloo in the Guava Orchard", c: "#3b82c4", icon: "topics",
      about: "The novel chapter by chapter, then as a whole.", items: [
      ["Chapter by chapter", "25 lessons: what happens, key analysis, diagrams", "#t/hbc", "topics"],
      ["Review the whole novel", "The story in five parts, themes, people, quotations", "#novel", "review"],
      ["Characters, themes and exam answers", "Including the passage question and the essay", "#t/hbs", "practice"],
      ["Chapter videos", "One short film for each chapter", "#videos/hullabaloo", "video"],
      ["Practise the quotations", "Explain one Hullabaloo quotation at a time", "#quotes/hullabaloo", "quiz"],
      ["400 chapter questions", "", "#timed/bank-hullabaloo"], ["Study guide", "", "#texts/hullabaloo"], ["All prose lessons", "", "#course/prose"], ["Recall quiz", "", "#mcq/hullabaloo"]] },
    { id: "play", name: "Play", title: "A Midsummer Night’s Dream", c: "#c9713c", icon: "exhibitions",
      about: "The play act by act, then its characters, themes and staging.", items: [
      ["Act by act", "Five lessons: what happens and how it is staged", "#t/md", "topics"],
      ["Characters, themes and staging", "The whole play, and how to answer on it", "#t/mds", "review"],
      ["Scene videos", "One illustrated film for each scene", "#videos/midsummer", "video"],
      ["Drama writing practice", "Timed questions on the play", "#timed/midsummer", "practice"],
      ["Study guide", "", "#texts/midsummer"], ["Recall quiz", "", "#mcq/midsummer"], ["Staging quiz", "", "#practice/drama"]] },
    { id: "essays", name: "Essays", long: "Unseen & essays", title: "Unseen texts and essay writing", c: "#8b62c0", icon: "practice",
      about: "How to plan and write an answer, and how to read a text you have never seen.", items: [
      ["Writing essays", "Argument, structure, quotations, context and timing", "#t/essays", "practice"],
      ["Unseen poems and prose", "How to read a new text, step by step", "#t/unseen", "skills"],
      ["Essay reference", "Techniques, vocabulary and paragraph plans to look up", "#reference", "economy"],
      ["Model answers", "Sample responses, with why they work", "#writing", "review"],
      ["Unseen writing practice", "", "#timed/unseen"], ["Unseen quiz", "", "#practice/unseen"], ["Reading rooms and essay tools", "", "../study-workspaces/?subject=literature#coverage"]] },
    { id: "practise", name: "Practice", title: "Writing, quizzes and cards", c: "#b9822a", icon: "quiz",
      about: "On every text. Questions you miss are kept until you get them right.", items: [
      ["Exam practice", "Write timed answers to exam-style questions", "#timed", "practice"],
      ["Key notes", "Every poem, the novel and the play in short points", "../subjects/key-notes/#english-literature", "topics"],
      ["Mistakes to fix", "Every question you got wrong, until you get it right", "#mistakes", "review"],
      ["Flashcards", "Flip, rate and come back when each card is due", "#cards", "quiz"],
      ["MCQs", "Quick recall, one question at a time", "#mcq", "quiz"],
      ["Quote practice", "Explain one quotation at a time", "#quotes", "settlement"],
      ["Practice page and skills quizzes", "", "#practice"], ["Quick practice page", "", "../subjects/english-literature.html"]] },
    { id: "more", name: "More", title: "Your work and the exam", c: "#2f8f86", icon: "more",
      about: "", items: [
      ["Search", "Find a poem, a chapter, a term or a page", "search", "skills"],
      ["My progress", "Your lessons, scores and poems studied", "#progress", "review"],
      ["Course", "Every topic and lesson, in order", "#course", "topics"],
      ["Planner", "Your mock revision timetable", "../planner.html", "planner"],
      ["A Level", "Every set text of Cambridge 9695, in lessons of their own", "#a-level", "topics"],
      ["Exam guide", "The papers, your exam year and Cambridge’s own files", "#syllabus", "practice"],
      ["Exam strategies", "", "#strategies"], ["Resources and glossary", "", "#resources"], ["Set texts", "", "#texts"], ["All videos", "", "#videos"],
      ["English competitions", "", "../subjects/english-competitions.html"], ["Course settings", "", "#history-settings"], ["About and contact", "", "#about"]] },
  ];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const url = h => h[0] === "#" ? DESK + h : h;
  const ICON = {
    poem: "M6 4.500h9.500a2 2 0 0 1 2 2V19a1.5 1.5 0 0 1-1.5 1.500H8a2 2 0 0 1-2-2zM9 9h5.500M9 12.500h5.500M9 16h3",
    topics: "M12 6.500C9.5 4.800 6.5 4.600 3.5 5.400v13c3-.8 6-.6 8.5 1.100 2.5-1.700 5.5-1.900 8.5-1.100v-13c-3-.8-6-.6-8.5 1.100zm0 0v13",
    exhibitions: "M4 6c3-1.200 6-1.200 9 0v6c0 3.5-2 6-4.5 7C6 18 4 15.5 4 12zM7 10h.01M10.5 10h.01M7 14.200c1 .8 2.200.8 3.200 0M15 8c2-.6 3.5-.5 5 0v5c0 3-1.5 5-4 6",
    skills: "M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM15.5 15.5 20 20",
    practice: "M4 20l1-4.500L16 4.5 19.5 8 8.5 19zM14 6.5 17.5 10M12 20h8",
    quiz: "M5 4.500h14v15H5zM8.5 12l2.200 2.200 4.800-4.700",
    review: "M6.5 4h11v16l-5.5-4-5.5 4z",
    settlement: "M9.5 7C7 8 5.5 10 5.5 13.500V17h5v-5h-2.500c0-2 .8-3 2.5-3.800zM18.5 7c-2.5 1-4 3-4 6.500V17h5v-5H17c0-2 .8-3 2.5-3.800z",
    economy: "M5 4.500h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3zM9 9h6M9 13h4",
    video: "M3.5 5.500h17v13h-17zM10.5 9.500l4 2.5-4 2.500z",
    cards: "M7 4h12.500v10H7zM4.5 8v9a2 2 0 0 0 2 2h10",
    level: "M2.5 9.5 12 5l9.5 4.500L12 14zM6.5 11.600V16c1.5 1.400 3.300 2 5.5 2s4-.6 5.5-2v-4.400M21.5 9.500V15",
    planner: "M4 5.500h16V20H4zM4 10h16M8.5 3.500v4M15.5 3.500v4M8.5 14l2 2 4-3.5",
    more: "M4 7h16M4 12h16M4 17h16",
  };
  const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${ICON[name] || ICON.topics}"/></svg>`;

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

  /* ---------- the bar: the parts of the course, search, the main tools, and one Menu with everything ---------- */
  const PART = { poems: "#course/poetry", novel: "#course/prose", play: "#course/drama", essays: "#course/skills", practise: "#practice" };
  const TOOLS = [["Practice", "#practice", "quiz", "practise"], ["Flashcards", "#cards", "cards"], ["Videos", "#videos", "video"], ["A Level", "#a-level", "level"], ["Planner", "../planner.html", "planner"]];
  const nav = document.querySelector(".lit-menu");
  const itemHtml = ([name, about, href]) => href === "search"
    ? (onDesk ? `<li><button type="button" data-lit-search>${esc(name)}</button></li>` : "")
    : `<li><a${about ? "" : ' class="is-small"'} href="${esc(url(href))}"${about ? ` title="${esc(about)}"` : ""}>${esc(name)}</a></li>`;
  const menu = () => document.getElementById("lit-menu-all"), button = () => nav.querySelector("[data-menu]");
  function open(on) {
    if (on) markMistakes();
    menu().hidden = !on;
    button().setAttribute("aria-expanded", String(!!on));
  }
  function markMistakes() {
    const a = menu().querySelector('a[href$="#mistakes"]'), n = window.LitMistakes ? LitMistakes.count() : 0;
    if (a) a.innerHTML = "Mistakes to fix" + (n ? ` <i class="lm-n">${n}</i>` : "");
  }
  function mark() {
    if (!onDesk || !nav) return;
    const now = groupOf(location.hash), at = location.hash.split("/")[0];
    const tool = TOOLS.find(t => t[1] === at), group = tool && !tool[3] ? "" : now;   // Flashcards and Videos have places of their own in the bar
    for (const a of nav.querySelectorAll(".bar a")) { const on = a.dataset.group ? a.dataset.group === group : a.getAttribute("href") === at; a.classList.toggle("is-on", on); on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); }
    for (const a of menu().querySelectorAll("a")) a.getAttribute("href") === location.hash ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  }
  if (nav) {
    nav.innerHTML = `<div class="bar"><div class="bar-parts">${GROUPS.filter(g => PART[g.id]).map(g => `<a class="tool part${g.id === "practise" ? " only-phone" : ""}" data-group="${g.id}" href="${url(PART[g.id])}" style="--c:${g.c}"><i aria-hidden="true"></i>${icon(g.icon)}<span>${esc(g.name)}</span></a>`).join("")}</div>
      <div class="bar-tools">${onDesk ? `<button type="button" class="tool bar-search" data-lit-search>${icon("skills")}<span>Search</span></button>` : ""}${TOOLS.map(([name, href, ic, g]) => `<a class="tool"${g ? ` data-group="${g}"` : ""} href="${url(href)}">${icon(ic)}<span>${name}</span></a>`).join("")}</div>
      <button type="button" class="tool" data-menu aria-expanded="false" aria-controls="lit-menu-all">${icon("more")}<span>Menu</span></button></div>
      <div class="menu-all" id="lit-menu-all" hidden>${GROUPS.map(g => `<section style="--c:${g.c}"><h2>${esc(g.long || g.name)}</h2><ul>${g.items.map(itemHtml).join("")}</ul></section>`).join("")}</div>`;
    nav.addEventListener("click", e => {
      if (e.target.closest("[data-menu]")) return open(menu().hidden);
      if (e.target.closest("a, [data-lit-search]")) open(false);
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !menu().hidden) { open(false); button().focus(); } });
    document.addEventListener("pointerdown", e => { if (!menu().hidden && !nav.contains(e.target)) open(false); });
    nav.addEventListener("focusout", e => { if (!menu().hidden && e.relatedTarget && !nav.contains(e.relatedTarget)) open(false); });
    addEventListener("hashchange", () => { open(false); mark(); });
  }
  // any Search button opens the search box
  document.addEventListener("click", e => { if (e.target.closest("[data-lit-search]")) document.getElementById("search-open")?.click(); });
  document.addEventListener("keydown", e => { if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.("input, textarea, select, [contenteditable]") || document.querySelector("dialog[open]")) return; const b = document.getElementById("search-open"); if (b) { e.preventDefault(); b.click(); } });

  /* ---------- picture cards for a group's tools, on the course pages and the Practice page ---------- */
  const PIC = { "#poems": "poems", "#anthology": "unseen", "#cards/v1": "cards", "#timed/volume-1": "exam", "#novel": "novel", "#videos/hullabaloo": "film", "#quotes/hullabaloo": "quotes", "#videos/midsummer": "film", "#timed/midsummer": "exam",
    "#reference": "more", "#writing": "essays", "#timed": "exam", "../subjects/key-notes/#english-literature": "more", "#mistakes": "mistakes", "#cards": "cards", "#mcq": "practise", "#quotes": "quotes" };
  const card = ([name, about, href], k) => `<a class="ps-cta-card" href="${esc(url(href))}" style="--hue:${GROUPS.find(g => g.id === k).c}">${LitArt.thing(PIC[href] || "more")}<b>${esc(name)}</b><span>${esc(about)}</span></a>`;
  // a group's tools: its pages that are not lessons, which the course page already lists
  const tools = id => GROUPS.find(g => g.id === id).items.filter(i => i[1] && PIC[i[2]]).map(i => card(i, id)).join("");
  // chosen tools by address, from any group
  const pick = list => list.map(h => { const g = GROUPS.find(x => x.items.some(i => i[1] && i[2] === h)); return card(g.items.find(i => i[2] === h), g.id); }).join("");
  mark();
  return { GROUPS, groupOf, tools, pick, mark };
})();
window.LitMenu = LitMenu;
