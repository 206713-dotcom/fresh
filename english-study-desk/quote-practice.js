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
  {title:"Hullabaloo in the Guava Orchard", items:[
    {
      source:"Kiran Desai · Title",
      line:"Hullabaloo in the Guava Orchard",
      prompt:"How does the title anticipate what happens to Sampath’s refuge?",
      model:"‘Hullabaloo’ suggests noisy commotion, which jars with the quiet setting suggested by ‘Guava Orchard’. The title anticipates the crowds that make Sampath’s private retreat public.",
      points:["Select ‘Hullabaloo’ or contrast it with ‘Guava Orchard’.",
        "Explain how the boisterous associations or sound of ‘Hullabaloo’ clash with the rural setting.",
        "Connect the clash to the way Sampath’s retreat becomes a public spectacle."]
    },
    {
      source:"Kiran Desai · Sampath’s move to the orchard",
      context:"Choose one sentence from your copy describing Sampath’s first impressions of the orchard.",
      prompt:"How does the sentence make the orchard feel like an escape?",
      model:"Use your own quotation here. If your detail creates a sense of space, explain how that space contrasts with Sampath’s crowded home. The orchard can then feel like relief from a specific pressure in Shahkot.",
      points:["Quote one exact word or short phrase from your selected sentence.",
        "Explain a specific spatial or sensory impression the wording creates, such as openness, distance or relief, if supported by the sentence.",
        "Link that impression to a pressure in Sampath’s life in Shahkot to explain why the place feels like a refuge."]
    },
    {
      source:"Kiran Desai · Chapter 19",
      context:"Choose one sentence from your copy that shows how Sampath experiences the argument about the monkeys.",
      prompt:"How does the sentence make the argument feel intrusive to Sampath?",
      model:"Use your own quotation here. If you choose a detail of noise, explain what makes the sound hard for Sampath to ignore. The chapter makes the orchard feel less like a refuge because he can no longer shut the argument out.",
      points:["Quote an exact detail that expresses Sampath’s perception or reaction.",
        "Explain how a specific verb, image or sound in the detail makes the argument seem overwhelming or invasive.",
        "Connect this effect to the loss of privacy in the orchard, drawing on what it previously meant to Sampath."]
    }
  ]}
];

function drawQuote(previous, random = Math.random) {
  const group = quoteGroups[Math.floor(random() * quoteGroups.length)];
  const eligible = group.items.filter(item => item !== previous);
  return {group, item:eligible[Math.floor(random() * eligible.length)]};
}

function quotePracticeView() {
  return `<section class="panel">
    <p>Each draw gives Songs of Ourselves, A Midsummer Night’s Dream, unseen poems and Hullabaloo in the Guava Orchard a 25% chance each.</p>
    <h2 id="quote-category" tabindex="-1"></h2>
    <p id="quote-source"></p>
    <p id="quote-context" hidden></p>
    <blockquote class="example" id="quote-line" hidden></blockquote>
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
    <div class="actions"><button type="button" class="secondary" id="next-quote">Draw another quote</button></div>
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

  function showNext() {
    if (current) drafts.set(current, [evidence.value,effect.value,draft.value]);
    const {group, item} = drawQuote(current);
    current = item;
    heading.textContent = group.title;
    $("#quote-source").textContent = item.source;
    $("#quote-context").textContent = item.context || "";
    $("#quote-context").hidden = !item.context;
    $("#quote-line").textContent = item.line || "";
    $("#quote-line").hidden = !item.line;
    $("#quote-prompt").textContent = item.prompt;
    [evidence.value,effect.value,draft.value] = drafts.get(item) || ["","",""];
    example.hidden = true;
    status.textContent = "";
    $("#quote-model").textContent = item.model;
    $("#quote-annotations").replaceChildren(...item.points.map((point,index) => {
      const annotation = document.createElement("li");
      annotation.textContent = ["Evidence", "Choice and effect", "Interpretation"][index] + " · " + point;
      return annotation;
    }));
    marking.open = false;
    points.replaceChildren(...item.points.map((point, index) => {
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
  showNext();
}
