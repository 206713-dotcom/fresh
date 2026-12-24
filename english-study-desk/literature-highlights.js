// Interactive highlighting for the Literature Desk, in the spirit of Chemistry's notes:
// technique words become tappable terms (definition + how to write about it), and quoted phrases get a highlighter mark.
// It runs over whatever the page renders, so notes, lessons, set-text guides and quiz feedback all get it.
(() => {
  const extra = [
    ["Sonnet", "A 14-line poem, usually in iambic pentameter. Shakespearean sonnets end in a rhyming couplet; Petrarchan sonnets turn after line 8.", "Say how the poem uses or bends the form, especially where it turns and how it ends."],
    ["Couplet", "Two lines in a row that rhyme or form a unit.", "A final couplet often sums up or twists the poem: say what it settles or unsettles."],
    ["Quatrain", "A stanza or group of four lines.", "Notice whether each quatrain develops a new step in the argument."],
    ["Tercet", "A stanza or group of three lines.", "Ask whether the short, regular units feel controlled, hesitant or relentless."],
    ["Stanza", "A group of lines separated from others by a space, like a paragraph in a poem.", "Track what changes from one stanza to the next, not just how many there are."],
    ["Iambic pentameter", "A line of ten syllables in five unstressed-stressed beats (da-DUM ×5), close to the rhythm of speech.", "Point out where the regular beat breaks, and why that word or moment is stressed."],
    ["Blank verse", "Unrhymed iambic pentameter.", "Explain how it sounds like serious, thoughtful speech without the neatness of rhyme."],
    ["Free verse", "Poetry with no regular rhyme scheme or metre.", "Look at what the line breaks and spacing do instead of rhyme."],
    ["Dramatic monologue", "A poem spoken by one character, often to a silent listener, that reveals more than the speaker intends.", "Separate what the speaker says from what the reader realises about them."],
    ["Apostrophe", "Speaking directly to someone absent or dead, or to an object or idea.", "Explain what the direct address shows about the speaker's feeling or need."],
    ["Anaphora", "Repeating a word or phrase at the start of lines or clauses.", "Say what the repeated opening builds: insistence, a list of grievances, a chant."],
    ["Tricolon", "A group of three words, phrases or clauses, also called the rule of three.", "Explain whether the three items build to a climax or feel complete and balanced."],
    ["Rhetorical question", "A question asked for effect rather than for an answer.", "Say what it makes the reader think or feel, and whether the poem answers it."],
    ["Imperative", "A command, using a verb at the start of the sentence (‘Look’, ‘Go’).", "Explain who is being ordered and what the command shows about the speaker's power or urgency."],
    ["Pathetic fallacy", "Weather or setting that reflects a character's mood.", "Link the details of the setting to the feeling, and say if it foreshadows anything."],
    ["Plosive", "A hard consonant sound made with a burst of air: b, p, d, t, g, k.", "Connect the harsh or abrupt sound to the meaning of the line."],
    ["Persona", "A voice or character a poet adopts as the speaker.", "Write about ‘the speaker’, not the poet, and say what the persona lets the poet explore."],
    ["Tone", "The attitude or mood a voice conveys, such as bitter, tender or ironic.", "Name the tone precisely and quote the words that create it; say if it shifts."],
    ["Elegy", "A poem of mourning or reflection on death or loss.", "Say how the poem moves through grief, and whether it finds comfort."],
    ["Ballad", "A narrative poem, often in quatrains with a regular beat and rhyme, that tells a story.", "Consider how the song-like form contrasts with or supports the story."],
    ["Extended metaphor", "A metaphor developed over several lines or the whole poem.", "Trace how the comparison develops and what each new stage adds."],
    ["Conceit", "An elaborate, surprising extended comparison between very different things.", "Explain why the unlikely comparison is clever and what it reveals."],
    ["Direct address", "Speaking straight to the reader or a listener as ‘you’.", "Explain how it draws the reader in or puts them on the spot."],
    ["Antithesis", "Putting opposite ideas side by side in balanced phrases.", "Show what the contrast forces the reader to weigh up."],
    ["Half-rhyme", "Words whose sounds nearly but not fully rhyme (‘room’ / ‘worm’).", "Explain how the near-miss creates unease or incompleteness."],
    ["Internal rhyme", "Rhyme within a line, not only at the ends.", "Say how it speeds up the line or binds ideas together."],
    ["Listing", "A series of items one after another.", "Explain whether the list feels overwhelming, celebratory or relentless."],
    ["Monosyllabic", "Made of one-syllable words.", "Show how short words slow the line, sound blunt or give it weight."],
    ["Cyclical structure", "An ending that returns to the opening image or words.", "Explain what has changed on the return, or why nothing can change."],
    ["Euphemism", "A mild word used in place of a harsh or embarrassing one.", "Say what the softer word hides and why the speaker avoids the plain truth."],
    ["Colloquial language", "Informal, everyday speech.", "Explain how it makes the voice feel real, close or blunt."],
    ["Dialect", "Words or grammar from a particular region or community.", "Link it to identity, belonging or the speaker's place in society."],
    ["Pun", "A play on a word with two meanings.", "Explain both meanings and why the double meaning matters here."],
    ["Asyndeton", "A list or series without conjunctions (‘I came, I saw, I conquered’).", "Say whether the missing ‘and’ makes it feel fast, breathless or abrupt."],
    ["Polysyndeton", "Repeated conjunctions in a list (‘and… and… and’).", "Explain how the build-up feels overwhelming, childlike or endless."],
  ];
  const aliases = {"Oxymoron and paradox": ["oxymoron", "paradox"], "Assonance and consonance": ["assonance", "consonance"],
    "Caesura and end-stopping": ["caesura", "end-stopped", "end-stopping"], "Rhythm and metre": ["metre"],
    "Repetition and refrain": ["refrain"], "Soliloquy and aside": ["soliloquy", "soliloquies"], "Stage directions and blocking": ["stage direction", "stage directions"],
    "Semantic field": ["semantic field", "lexical field"], "Symbol": ["symbol", "symbolism", "symbolic"], "Narrative perspective": ["narrative perspective", "first-person narrator", "third-person narrator"],
    "Personification": ["personification", "personifies", "personified"], "Juxtaposition": ["juxtaposition", "juxtaposes", "juxtaposed"],
    "Foreshadowing": ["foreshadowing", "foreshadows"], "Alliteration": ["alliteration", "alliterative"], "Onomatopoeia": ["onomatopoeia", "onomatopoeic"],
    "Enjambment": ["enjambment", "enjambed", "run-on line"], "Hyperbole": ["hyperbole", "hyperbolic"], "Imagery": ["imagery"], "Rhyme": ["rhyme scheme", "rhyming"],
    "Characterisation": ["characterisation"], "Dramatic irony": ["dramatic irony"], "Irony": ["irony", "ironic", "ironically"], "Allusion": ["allusion", "alludes"],
    "Sonnet": ["sonnet", "sonnets"], "Couplet": ["couplet", "couplets"], "Quatrain": ["quatrain", "quatrains"], "Tercet": ["tercet", "tercets"],
    "Iambic pentameter": ["iambic pentameter", "iambic"], "Plosive": ["plosive", "plosives"], "Imperative": ["imperative", "imperatives"],
    "Rhetorical question": ["rhetorical question", "rhetorical questions"], "Tricolon": ["tricolon", "rule of three"], "Monosyllabic": ["monosyllabic", "monosyllables"]};
  const skipNames = new Set(["Diction", "Rhythm and metre", "Rhyme", "Stanza", "Tone", "Listing", "Motif", "Subtext"]);

  const terms = new Map();
  const add = ([name, def, tip]) => {
    const words = aliases[name] || (skipNames.has(name) ? [] : [name.toLowerCase()]);
    for (const word of words) terms.set(word.toLowerCase(), {name, def, tip});
  };
  if (typeof referenceGroups !== "undefined") referenceGroups.slice(0, 3).forEach(([, items]) => items.forEach(add));
  extra.forEach(add);
  if (!terms.size) return;
  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp("(‘[^‘\\n]{1,90}?’(?![A-Za-z])|“[^“”\\n]{1,120}”|(?<=^|[\\s(])'[^'\\n]{2,70}'(?![A-Za-z]))|\\b(" + [...terms.keys()].sort((a, b) => b.length - a.length).map(escRe).join("|") + ")\\b", "gi");
  const skip = "a, button, input, textarea, select, label, h1, h2, h3, h4, legend, summary, code, q, blockquote, mark, nav, .crumb, .poem-lines, .lesson-extract, .poem-study-head, .poem-study-pager, .page-jumps, .lit-term-pop, [contenteditable], .reading-ink, .poem-own, .lesson-terms, .lit-start, .poem-method-name, .poem-sheet-list strong, .vl-player, .vl-side, .ps-topic, .vl-banner, .vl-q-options, .lr-mname, .lr-lens, .lr-opts, .lr-lines, .lr-maplab, .fb, .lf2";
  const blockOf = node => node.parentElement.closest("p, li, dd, dt, td, figcaption, .poem-note, div") || node.parentElement;

  function highlight(root) {
    if (/^#reference/.test(location.hash)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode: node =>
      node.data.trim().length > 3 && !node.parentElement.closest(skip) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT});
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    const seen = new WeakMap();
    for (const node of nodes) {
      const text = node.data;
      pattern.lastIndex = 0;
      if (!pattern.test(text)) continue;
      pattern.lastIndex = 0;
      const block = blockOf(node);
      const used = seen.get(block) || new Set([...block.querySelectorAll(".lit-term")].map(el => el.dataset.term));
      seen.set(block, used);
      const frag = document.createDocumentFragment();
      let last = 0, changed = false, match;
      while ((match = pattern.exec(text))) {
        if (match[1]) {
          frag.append(text.slice(last, match.index));
          const mark = document.createElement("mark");
          mark.className = "lit-quote";
          mark.textContent = match[1];
          frag.append(mark);
          last = pattern.lastIndex; changed = true;
          continue;
        }
        const term = terms.get(match[2].toLowerCase());
        if (!term || used.has(term.name)) continue;
        used.add(term.name);
        frag.append(text.slice(last, match.index));
        const button = document.createElement("button");
        button.type = "button";
        button.className = "lit-term";
        button.dataset.term = term.name;
        button.setAttribute("aria-haspopup", "dialog");
        button.setAttribute("aria-expanded", "false");
        button.textContent = match[2];
        frag.append(button);
        last = pattern.lastIndex; changed = true;
      }
      if (!changed) continue;
      frag.append(text.slice(last));
      node.replaceWith(frag);
    }
  }

  // One shared pop-up card for whichever term was tapped.
  const pop = document.createElement("div");
  pop.className = "lit-term-pop";
  pop.setAttribute("role", "dialog");
  pop.hidden = true;
  pop.innerHTML = '<div class="lit-term-pop-head"><span class="lit-term-pop-kicker">Technique</span><button type="button" class="lit-term-pop-x" aria-label="Close">×</button></div><h3 tabindex="-1"></h3><p class="lit-term-pop-def"></p><p class="lit-term-pop-tip"><strong>How to write about it</strong> <span></span></p><a href="#reference">All techniques →</a>';
  document.body.append(pop);
  let opener = null;
  function close(focus) {
    if (pop.hidden) return;
    pop.hidden = true;
    opener?.setAttribute("aria-expanded", "false");
    if (focus) opener?.focus();
    opener = null;
  }
  function open(button) {
    const term = [...terms.values()].find(t => t.name === button.dataset.term);
    if (!term) return;
    if (opener === button) return close(true);
    close(false);
    opener = button;
    button.setAttribute("aria-expanded", "true");
    pop.setAttribute("aria-label", term.name);
    pop.querySelector("h3").textContent = term.name;
    pop.querySelector(".lit-term-pop-def").textContent = term.def;
    pop.querySelector(".lit-term-pop-tip span").textContent = term.tip;
    pop.hidden = false;
    if (matchMedia("(max-width: 560px)").matches) {
      pop.style.left = pop.style.top = "";
      pop.classList.add("is-sheet");
    } else {
      pop.classList.remove("is-sheet");
      const r = button.getBoundingClientRect();
      const width = pop.offsetWidth;
      const left = Math.min(Math.max(12, r.left + r.width / 2 - width / 2), document.documentElement.clientWidth - width - 12);
      const below = r.bottom + 10 + pop.offsetHeight < innerHeight;
      pop.style.left = left + scrollX + "px";
      pop.style.top = (below ? r.bottom + 10 : r.top - pop.offsetHeight - 10) + scrollY + "px";
    }
    pop.querySelector("h3").focus({preventScroll: true});
  }
  document.addEventListener("click", event => {
    const button = event.target.closest(".lit-term");
    if (button) { event.preventDefault(); open(button); return; }
    if (event.target.closest(".lit-term-pop-x")) return close(true);
    if (!event.target.closest(".lit-term-pop")) close(false);
    else if (event.target.closest(".lit-term-pop a")) close(false);
  });
  document.addEventListener("keydown", event => { if (event.key === "Escape") close(true); });
  addEventListener("hashchange", () => close(false));

  // Re-run whenever the page re-renders or a note, answer or explanation appears.
  const page = document.getElementById("page");
  if (!page) return;
  let queued = false;
  const roots = new Set();
  const observer = new MutationObserver(records => {
    for (const record of records) if (record.addedNodes.length) roots.add(record.target);
    if (queued || !roots.size) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      observer.disconnect();
      const list = [...roots].filter(root => root.isConnected);
      roots.clear();
      for (const root of list) if (!list.some(other => other !== root && other.contains(root))) highlight(root);
      observer.observe(page, {childList: true, subtree: true});
    });
  });
  observer.observe(page, {childList: true, subtree: true});
  highlight(page);
})();
