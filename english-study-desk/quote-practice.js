const quoteGroups = [
  {title:"Songs of Ourselves", items:[
    {
      source:"Aphra Behn, Love Armed",
      line:"And strange Tyrannick pow'r he shew'd;",
      prompt:"How does Behn make love seem threatening?",
      model:"‘Tyrannick’ gives Love the character of a ruler who abuses authority. Behn makes love threatening because its victims cannot choose whether to obey it.",
      points:["Identify ‘Tyrannick’ or ‘pow’r’ as the evidence.",
        "Explain that ‘Tyrannick’ suggests an abusive use of authority.",
        "Connect the personification of Love as a ruler to the idea that lovers are subject to a power they cannot control."]
    },
    {
      source:"William Shakespeare, Sonnet 18",
      line:"And summer’s lease hath all too short a date.",
      prompt:"How does this line make summer’s beauty seem temporary?",
      model:"The word ‘lease’ makes summer’s beauty seem borrowed for a fixed term. Its expiry helps the speaker explain why a season cannot match the beauty he wants the poem to preserve.",
      points:["Select ‘lease’ or ‘short a date’.",
        "Explain how the language of a lease gives summer a fixed term that will expire.",
        "Connect that expiry to the speaker’s argument that summer is an imperfect comparison for the beloved."]
    },
    {
      source:"John Clare, Insects",
      line:"All day they're playing in their Sunday dress—",
      prompt:"How does Clare present the insects as carefree?",
      model:"‘Sunday dress’ makes the insects resemble children dressed for a special day. The image turns their play into a pleasure the speaker watches affectionately.",
      points:["Select ‘playing’ or ‘Sunday dress’.",
        "Explain how a human activity or item of clothing makes the insects seem like children enjoying a day free from work.",
        "Connect this playful impression to the speaker’s affectionate view of the insects’ everyday lives."]
    }
  ]},
  {title:"A Midsummer Night’s Dream", items:[
    {
      source:"Lysander · Act 1, Scene 1",
      line:"The course of true love never did run smooth.",
      prompt:"How does Lysander reframe the lovers’ difficulty?",
      model:"‘Course’ makes love sound like a route, and a route that never runs smooth is expected to have obstacles. Lysander consoles Hermia by making their difficulty sound like something other lovers have faced.",
      points:["Select ‘course’, ‘run smooth’ or ‘never’.",
        "Explain how the metaphor gives love a route with obstacles, or how ‘never’ makes the difficulty seem universal.",
        "Connect that generalisation to Lysander’s attempt to console Hermia or explain their predicament."]
    },
    {
      source:"Puck · Act 3, Scene 2",
      line:"Lord, what fools these mortals be!",
      prompt:"How does Puck’s exclamation shape the audience’s view of the lovers?",
      model:"‘Mortals’ puts all the lovers in one group and places Puck outside it. The audience can enjoy his judgment because it knows about the potion and can see that their folly is partly his doing.",
      points:["Select ‘fools’, ‘mortals’ or the exclamation.",
        "Explain how ‘mortals’ groups the lovers together and distances Puck from their confusion.",
        "Connect Puck’s amused judgment to the dramatic irony that the audience knows how the potion helped cause the confusion."]
    },
    {
      source:"Helena · Act 1, Scene 1",
      line:"Love looks not with the eyes but with the mind;",
      prompt:"What does the contrast suggest about how attraction works?",
      model:"The contrast between ‘eyes’ and ‘mind’ places attraction in the lover’s imagination. That distinction helps explain why Helena can recognise Hermia’s beauty without understanding Demetrius’s preference.",
      points:["Select the contrast between ‘eyes’ and ‘mind’.",
        "Explain how the contrast shifts attraction from what is visible to what a lover imagines or believes.",
        "Connect that distinction to Helena’s frustration about Demetrius’s preference for Hermia, or to the play’s later changes in attraction."]
    }
  ]},
  {title:"Unseen poems", items:[
    {
      source:"Original practice poem · After the Last Train",
      context:"The speaker watches from a nearly empty station.",
      line:"A paper cup rolled down the track.",
      prompt:"How does this image make the station feel deserted?",
      model:"‘Rolled’ gives the discarded cup the only movement in the scene. The fact that nobody picks it up makes the platform feel abandoned.",
      points:["Select ‘paper cup’ or ‘rolled’.",
        "Explain how the only nearby movement comes from discarded litter.",
        "Connect this small, unattended movement to the impression that people have left the space behind."]
    },
    {
      source:"Original practice poem · Echo",
      context:"A group calls out from a hill and waits for an echo.",
      line:"The valley gave back only wind.",
      prompt:"How does this line change the mood?",
      model:"‘Only’ cuts short the promise of a reply in ‘gave back’. The unanswered call leaves the group sounding isolated where it had expected the landscape to echo its excitement.",
      points:["Select ‘gave back’ or ‘only wind’.",
        "Explain how ‘gave back’ sets up an expectation of a reply and ‘only’ cuts it short.",
        "Connect the failed exchange to the change from shared excitement to disappointment or isolation."]
    },
    {
      source:"Original practice poem · After the Rain",
      context:"The rain has just stopped rattling down a drain.",
      line:"a blackbird tried one note.",
      prompt:"How does this line make the quiet after the rain noticeable?",
      model:"‘Tried’ suggests the bird’s note is tentative. The single brief sound makes the quiet after the persistent rattle of rain more noticeable.",
      points:["Select ‘tried’ or ‘one note’.",
        "Explain how the verb suggests a tentative sound, or how the singular ‘one’ limits its duration.",
        "Contrast the isolated note with the earlier rattle to explain why the new stillness stands out."]
    }
  ]},
  {title:"Hullabaloo in the Guava Orchard", items:hullabalooQuotations.map(([chapter,line,prompt,model]) => ({
    chapter, source:"Kiran Desai · Chapter " + chapter, line, prompt, model,
    points:["Choose a precise word or short phrase from the quotation.",
      "Explain the effect of that choice in the chapter.",
      "Connect the effect to your interpretation of the novel."],
  }))}
];

const hullabalooQuoteStorage = "fresh-literature-hullabaloo-quotes";
const hullabalooQuoteLimit = 10000;
let personalHullabalooQuotes = [];
try {
  const stored = JSON.parse(localStorage.getItem(hullabalooQuoteStorage));
  if (Array.isArray(stored)) personalHullabalooQuotes = stored.filter(item =>
    typeof item?.line === "string" && item.line.length <= 180 &&
    Number.isInteger(item.chapter) && item.chapter >= 1 && item.chapter <= 25).slice(0,hullabalooQuoteLimit);
} catch {}

function hullabalooQuoteKey(line) {
  return line.normalize("NFC").toLowerCase().replace(/[“”‘’"']/gu, "").replace(/\s+/g, " ").trim();
}

function addHullabalooQuotes(text) {
  const used = new Set([...quoteGroups.at(-1).items, ...personalHullabalooQuotes].map(item => hullabalooQuoteKey(item.line)));
  let added = 0;
  let skipped = 0;
  for (const row of text.split(/\r?\n/)) {
    if (!row.trim()) continue;
    const match = row.match(/^\s*(\d{1,2})\s*\|\s*(.+?)\s*$/);
    const chapter = Number(match?.[1]);
    const line = match?.[2].replace(/^[“"]|[”"]$/g, "").trim();
    if (!line || line.length > 180 || chapter < 1 || chapter > 25 || used.has(hullabalooQuoteKey(line)) ||
        personalHullabalooQuotes.length >= hullabalooQuoteLimit) {
      skipped++;
      continue;
    }
    used.add(hullabalooQuoteKey(line));
    personalHullabalooQuotes.push({chapter,line});
    added++;
  }
  return {added,skipped};
}

function drawQuote(previous, hullabalooOnly = false, random = Math.random) {
  const group = hullabalooOnly ? quoteGroups.at(-1) : quoteGroups[Math.floor(random() * quoteGroups.length)];
  const bank = group === quoteGroups.at(-1) ? [...group.items,...personalHullabalooQuotes] : group.items;
  const eligible = bank.filter(item => item !== previous);
  return {group, item:eligible[Math.floor(random() * eligible.length)]};
}

function quotePracticeView() {
  return `<section class="panel quote-practice">
    <div class="actions">
      <button type="button" class="secondary" id="next-quote">Draw a mixed quote</button>
      <button type="button" class="primary" id="hullabaloo-quote">Draw a Hullabaloo quote</button>
    </div>
    <details>
      <summary>Add quotations from your copy of Hullabaloo</summary>
      <p>Save up to 10,000 short quotations on this device. Use one per line with the chapter number, a vertical bar, and the exact wording, for example <code>2 | carrying the world over his head</code>. Choose language that gives you something to analyse.</p>
      <label>Chapter and quotation list <textarea id="hullabaloo-quote-list" rows="4" maxlength="2000000"></textarea></label>
      <button type="button" class="secondary" id="save-hullabaloo-quotes">Add to my quote bank</button>
      <p id="hullabaloo-quote-status" role="status"></p>
    </details>
    <h2 id="quote-category" tabindex="-1"></h2>
    <p id="quote-source"></p>
    <p id="quote-context" hidden></p>
    <blockquote class="example" id="quote-line" data-reading-glossary="quote-definitions" hidden></blockquote>
    <details class="reading-glossary" id="quote-definitions" hidden><summary>Words in context</summary></details>
    <p id="quote-reference" hidden><a href="https://www.litcharts.com/lit/hullabaloo-in-the-guava-orchard/quotes" target="_blank" rel="noopener">Chapter quotation reference on LitCharts (another website, opens in a new tab)</a></p>
    <p><strong id="quote-prompt"></strong></p>
    <div class="editor">
      <label for="quote-evidence">1. Copy one word or short phrase</label>
      <input id="quote-evidence" type="text" maxlength="180">
      <label for="quote-effect">2. Explain the writer’s choice and its effect</label>
      <textarea id="quote-effect" rows="3"></textarea>
      <label for="quote-draft">3. Connect that effect to your interpretation</label>
      <textarea id="quote-draft" rows="5" aria-describedby="quote-prompt"></textarea>
    </div>
    <button id="reveal-quote-example" class="secondary" type="button">Compare with an annotated example</button>
    <p id="quote-example-status" role="status"></p>
    <section id="quote-example" hidden><h3>Annotated example</h3><p id="quote-model"></p><ol id="quote-annotations"></ol></section>
    <details id="quote-marking" class="marking-panel">
      <summary>Show mark scheme</summary>
      <p>Award one mark for each skill you demonstrate. Use the suggested points to check your reasoning. Other readings earn credit when the wording supports them.</p>
      <fieldset>
        <legend>Mark this response out of 3</legend>
        <div id="quote-points"></div>
      </fieldset>
      <p id="quote-score" role="status">0/3</p>
    </details>

  </section>`;
}

function wireQuotePractice() {
  const draft = $("#quote-draft");
  const marking = $("#quote-marking");
  const points = $("#quote-points");
  const score = $("#quote-score");
  const heading = $("#quote-category");
  const drafts = new Map();
  const evidence = $("#quote-evidence");
  const effect = $("#quote-effect");
  const example = $("#quote-example");
  const status = $("#quote-example-status");
  let current;

  function showNext(hullabalooOnly = false) {
    if (current) drafts.set(current, [evidence.value,effect.value,draft.value]);
    const {group, item} = drawQuote(current, hullabalooOnly);
    current = item;
    heading.textContent = group.title;
    $("#quote-source").textContent = item.source || "Your quotation · Chapter " + item.chapter;
    const context = item.chapter ? hullabalooChapter(item.chapter)[4] : item.context;
    $("#quote-context").textContent = context || "";
    $("#quote-context").hidden = !context;
    $("#quote-reference").hidden = !item.chapter || !item.source;
    renderReadingGlossary($("#quote-definitions"), item.line);
    $("#quote-line").textContent = item.line || "";
    $("#quote-line").hidden = !item.line;
    $("#quote-prompt").textContent = item.prompt || "How does Desai’s wording shape your understanding of this moment?";
    [evidence.value,effect.value,draft.value] = drafts.get(item) || ["","",""];
    example.hidden = true;
    status.textContent = "";
    $("#quote-model").textContent = item.model || "Check your reading against the scene. Pick one word, explain what it suggests, and connect that suggestion to an action or reaction in this chapter.";
    const checks = item.points || ["Select an exact detail.", "Explain what the word suggests here.", "Connect it to an interpretation supported by the chapter."];
    $("#quote-annotations").replaceChildren(...checks.map((point,index) => {
      const annotation = document.createElement("li");
      annotation.textContent = ["Evidence", "Choice and effect", "Interpretation"][index] + " · " + point;
      return annotation;
    }));
    marking.open = false;
    points.replaceChildren(...checks.map((point, index) => {
      const label = document.createElement("label");
      label.className = "choice";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      label.append(checkbox, " " + ["Evidence", "Method and effect", "Interpretation"][index] + " · " + point);
      return label;
    }));
    score.textContent = "0/3";
  }

  $("#reveal-quote-example").onclick = () => {
    const missing = [evidence,effect,draft].find(field => !field.value.trim());
    if (missing) {
      status.textContent = "Try each step before revealing the example.";
      missing.focus();
      return;
    }
    status.textContent = "";
    example.hidden = false;
  };

  points.onchange = () => {
    score.textContent = points.querySelectorAll("input:checked").length + "/3";
  };
  $("#next-quote").onclick = () => {
    showNext();
    heading.focus();
  };
  $("#hullabaloo-quote").onclick = () => {
    showNext(true);
    heading.focus();
  };
  const bankStatus = $("#hullabaloo-quote-status");
  bankStatus.textContent = personalHullabalooQuotes.length + " personal quotations saved.";
  $("#save-hullabaloo-quotes").onclick = () => {
    const field = $("#hullabaloo-quote-list");
    const {added,skipped} = addHullabalooQuotes(field.value);
    let savedLocally = true;
    if (added) {
      try { localStorage.setItem(hullabalooQuoteStorage, JSON.stringify(personalHullabalooQuotes)); }
      catch { savedLocally = false; }
    }
    if (added && !skipped) field.value = "";
    bankStatus.textContent = added + " added, " + skipped + " skipped. " + personalHullabalooQuotes.length +
      (savedLocally ? " personal quotations in your bank." : " personal quotations available for this session. Browser storage is full or unavailable.");
  };
  showNext(location.hash === "#quotes/hullabaloo");   // the Fresh Planner's Hullabaloo topic starts with a Hullabaloo quote
}
