const referenceGroups = [
  ["Language and imagery", [
    ["Diction", "A writer’s choice of words.", "Identify a specific word and explain why its associations matter here."],
    ["Connotation", "An association a word carries in addition to its literal meaning.", "Explain what ‘caged’ adds beyond ‘enclosed’."],
    ["Imagery", "Language that evokes sensory experience.", "Describe the impression the detail creates and connect it to the speaker’s viewpoint."],
    ["Simile", "An explicit comparison, often using ‘like’ or ‘as’.", "Identify the quality the comparison transfers from one thing to another."],
    ["Metaphor", "A comparison that presents one thing as another.", "Explain what the borrowed image leads the reader to imagine."],
    ["Personification", "Giving human qualities to something non-human.", "Consider what attitude or agency the human action gives the object."],
    ["Symbol", "A detail that comes to suggest a broader idea.", "Show how the text develops its significance before assigning a symbolic meaning."],
    ["Motif", "An image, expression or idea that recurs.", "Compare what it suggests on two appearances."],
    ["Semantic field", "A group of words linked by a domain of meaning.", "Choose related words and explain the impression they build together."],
    ["Irony", "A gap between what is said or expected and what the reader understands.", "Identify both sides of the gap and explain who recognises it."],
    ["Allusion", "An indirect reference to another text, event or idea.", "Explain what the reference adds to the immediate passage."],
    ["Hyperbole", "Deliberate exaggeration.", "Consider whether it suggests conviction, comedy or unreliable judgment."],
    ["Oxymoron and paradox", "An oxymoron joins apparently contradictory words. A paradox presents an apparent contradiction that may reveal a truth.", "Explain what the contradiction makes possible to say."],
  ]],
  ["Sound, form and structure", [
    ["Alliteration", "Repetition of initial consonant sounds.", "Connect the repeated sound to how a specific line is heard."],
    ["Assonance and consonance", "Repetition of vowel sounds or consonant sounds respectively.", "Quote a short sound pattern and explain its local effect."],
    ["Sibilance", "Repetition of sounds such as s, sh or z.", "Check whether it creates a hush, insistence or another effect in context."],
    ["Onomatopoeia", "A word that imitates a sound.", "Explain how the sound changes the reader’s experience of the scene."],
    ["Rhythm and metre", "Rhythm is the movement of speech. Metre is a recurring pattern of stresses.", "Compare an established pattern with the place where its movement changes."],
    ["Rhyme", "Echoing sounds, often at the ends of lines.", "Explain whether the echo connects, contrasts or resolves ideas."],
    ["Enjambment", "A phrase or sentence continuing beyond the end of a poetry line.", "Compare the temporary impression at the break with what the next line reveals."],
    ["Caesura and end-stopping", "A caesura is a pause within a line. An end-stopped line closes a unit of sense at its end.", "Explain how the pause or closure changes emphasis."],
    ["Volta", "A turn in an argument, feeling or perspective.", "Explain what changes at the turn and how it alters the ending."],
    ["Juxtaposition", "Placing details next to each other to invite comparison.", "Explain what each detail makes the other one mean."],
    ["Repetition and refrain", "Repeated words or patterns, with a refrain returning at intervals.", "Track what changes around the repeated wording."],
    ["Foreshadowing", "An early detail that prepares for a later development.", "Compare its effect before and after the development."],
  ]],
  ["Prose and stagecraft", [
    ["Narrative perspective", "The position from which events are presented.", "Explain what the reader is allowed to know, and what is withheld."],
    ["Free indirect discourse", "Third-person narration that takes on a character’s thoughts or idiom without a speech tag.", "Identify where the narration starts to sound like the character."],
    ["Unreliable narrator", "A narrator whose interpretation or account the text gives reasons to question.", "Distinguish the narrator’s claims from the evidence that unsettles them."],
    ["Characterisation", "The way a work presents a character through action, speech and other details.", "Compare how a character sees themselves with what their actions show."],
    ["Dramatic irony", "A gap between what the audience knows and what a character knows.", "Explain how the extra knowledge alters the audience’s response to a line."],
    ["Soliloquy and aside", "A soliloquy voices a character’s thoughts. An aside is conventionally unheard by other characters.", "Explain how privileged knowledge changes the relationship with the audience."],
    ["Stage directions and blocking", "Performance instructions and the arrangement or movement of figures onstage.", "Describe what an audience can see or hear and how it changes the spoken words."],
    ["Subtext", "An implication or intention beneath what is explicitly said.", "Use a pause, gesture or contradiction to support your reading."],
  ]],
  ["Analytical vocabulary", [
    ["Suggests, implies, hints", "Use for inferences supported by a detail.", "The repeated hesitation suggests that the promise is conditional."],
    ["Contrasts, juxtaposes, echoes", "Use to explain relationships between details.", "The final question echoes the opening but changes its tone."],
    ["Intensifies, qualifies, undercuts", "Use to explain how a later choice alters an earlier impression.", "The final pause undercuts the certainty of the command."],
    ["Frames, withholds, redirects", "Use to explain how information reaches a reader or audience.", "The narrative withholds the reply until the last paragraph."],
    ["Foregrounds, marginalises", "Use when a writer gives one detail or viewpoint more attention than another.", "Placing the porter’s account first foregrounds his doubts about the official version."],
    ["Establishes, sustains, disrupts", "Use to trace how a pattern, mood or expectation is introduced, maintained or broken.", "The unanswered question disrupts the steady pattern of short commands."],
    ["Reinforces, amplifies, offsets", "Use when a detail strengthens, heightens or balances an existing impression.", "The sparse stage directions offset the boastful dialogue."],
    ["Recasts, complicates, resolves", "Use to explain how a later detail makes an earlier idea look different, less simple or more settled.", "The closing reference to home recasts the journey as a departure."],
    ["Invites, distances, implicates", "Use to explain how a writer positions the reader or audience in relation to a character or choice.", "The direct address implicates the audience in the decision."],
    ["Concedes, challenges, exposes", "Use when a voice acknowledges a point, questions an assumption or makes a hidden tension visible.", "The narrator concedes that the plan worked, then exposes who paid for it."],
    ["Restrained, sardonic, elegiac", "Restrained means deliberately controlled, sardonic means sharply mocking, and elegiac describes a reflective tone of loss.", "The measured rhythm sustains an elegiac tone even when the speaker recalls happy events."],
    ["Tentative, defiant, ambivalent", "Tentative means uncertain, defiant means openly resistant, and ambivalent means pulled in competing directions.", "Explain which precise feature makes the attitude defensible."],
  ]],
  ["Essay formats", [
    ["Whole-text essay", "Start with an interpretation that answers the question, develop it through carefully chosen moments, and end with what your analysis establishes.", "Thesis → linked claims and evidence → final judgment."],
    ["Passage-based essay", "Use the passage as the centre of the answer. Track its development, with brief wider references when the task calls for them.", "Opening impression → turning point or contrast → significance of the ending."],
    ["Unseen commentary", "Establish the situation and perspective, then organise the response around changes you can support from the text.", "Situation → pattern or change → interpretation of its effect."],
    ["Analytical paragraph", "State one arguable claim, integrate a short quotation or precise reference, then explain how the choice creates an effect.", "Claim → evidence → method and effect → link to the question."],
    ["Comparative paragraph", "Make a shared point, compare specific evidence, and explain why the difference matters.", "Common focus → evidence from both texts → meaningful similarity or difference."],
  ]],
];

const referenceVideos = [
  ["techniques-and-structure", "Techniques and essay structure", "See how word choice, a shift in a passage and a clear argument work together.", [
      "Start with the question. If it asks how the writer makes a town feel threatening, your job is to explain how the writing creates that feeling. Begin with a claim. The town seems familiar at first, but gradually feels as though it is closing in.",
      "Use a short quotation and identify the choice that matters. In this example, snapped makes the shutting sound abrupt and almost aggressive. Connect that impression to the question. An ordinary detail begins to make the town feel hostile.",
      "Now look at how the details are arranged. The noise at the beginning contrasts with the final silence. Held its breath personifies the square and makes the quiet feel like suspense. Put these observations together to explain a change across the passage.",
      "Give each paragraph one claim. Introduce a brief quotation, explain how the choice works in this scene, and link back to your interpretation. For prose, ask what the narrator reveals or withholds. For drama, consider what the audience sees or knows.",
      "Start the essay with an interpretation that answers the question. Develop it in paragraphs that add something new, such as an opening impression, a change, and the effect of the ending. Finish by drawing those ideas together in a short judgement.",
      "Pause and write two or three sentences. Use one detail from the opening and one from the ending. Explain how the change affects what the reader expects. Naming a technique is useful when it helps you explain that effect."
  ]],
  ["whole-text", "Whole-text essay", "Plan an argument using connected moments from a novel or play.", [
      "Underline the exact focus. This question asks about loyalty and its cost. A useful thesis might argue that the writer first presents loyalty as a source of belonging, then exposes the pressure it puts on individuals.",
      "Pick moments from different points in the work. Start with a private promise, then consider the public choice that tests it, and end with the consequences. Use precise references or short quotations you know accurately.",
      "Give each paragraph a distinct job. For instance, contrast the character's private words with their public silence. Explain how the change makes loyalty look costly. A brief reference to the plot can orient the reader before you analyse the writing.",
      "Return to the question with a final judgement. The ending might suggest that loyalty can offer protection while also limiting freedom. Before you finish, check that each paragraph explains a different part of your answer."
  ]],
  ["passage-based", "Passage-based essay", "Follow an extract from its opening impression to its ending.", [
      "Read the question and locate what is at stake in the extract. Mark your first impression, then find the point where that impression changes or intensifies.",
      "Use evidence from across the passage. A long pause after a question can delay an answer and raise expectations. A short reply may then intensify the tension by refusing to explain what the audience wants to know.",
      "In prose, consider whose perceptions shape what you know. In drama, consider what the audience can see or hear, including silence or movement. Keep the extract at the centre. Add a wider reference only when it helps answer the question.",
      "Make your final point about the significance of the ending. Does it confirm the opening impression, complicate it or reverse it? Check that your answer explains the passage's development as well as individual words."
  ]],
  ["unseen-commentary", "Unseen commentary", "Build a reading from the clues in an unfamiliar poem or passage.", [
      "On a first reading, identify the situation, the voice or viewpoint and a feeling you can support. Use the question to decide which details matter. On a second reading, look for a pattern or a change.",
      "An open door may first suggest welcome. If the room will not answer, personification can make the welcome seem uncertain. Use the later image to qualify your first impression and explain what the reader discovers.",
      "In poetry, listen for pauses, repeated sounds or a line that carries into the next. In prose, ask how the narrator controls what you can see and when you learn it. Explain how a feature contributes to your reading of this text.",
      "Write a short opening interpretation and two or more linked points that support it. Use the extract as your source of evidence. Where a detail is ambiguous, choose a plausible reading and show how the wording supports it."
  ]],
  ["set-poetry", "Set-poetry question", "Answer a question on a studied poem using its language, form and shifts.", [
      "Begin with the feeling or idea named in the question. For an uncertain memory, you might argue that an assured opening becomes doubtful when the speaker admits what they cannot recall.",
      "Follow a short example. I knew the road sounds certain at the line break. Or thought I did changes that impression. Discuss how the lineation controls when doubt enters, then connect it back to memory.",
      "Plan around the poem's development. Bring in a sound pattern, image or pause only where it supports the connection you are making. Explain what the final lines make you reconsider about the opening.",
      "If the task asks about one poem, keep the answer on that poem. If it asks you to compare, build each point around a shared focus. In both cases, use accurate quotations or precise references and connect them to your interpretation."
  ]],
  ["analytical-paragraph", "Analytical paragraph", "Build one paragraph by moving from a claim to a precise effect.", [
      "Begin with a claim that answers part of the question. The writer makes the house feel unwelcoming is a point you can support. Give the paragraph one job.",
      "Work a short quotation into your own sentence. Here, glared gives the light a human attitude. Its association with anger makes a normal sign of welcome feel confrontational.",
      "Complete the reasoning. A light usually helps visitors find their way. Presenting it as angry makes the reader expect rejection rather than welcome. That connection answers the question. Read back and check that every sentence helps develop the same claim."
  ]],
  ["comparative-paragraph", "Comparative paragraph", "Use a shared focus to compare evidence from two texts.", [
      "Find a shared focus that answers the question. Both speakers remember home, but one treats it as a place of safety while the other sees it as restrictive. This gives the comparison a direction.",
      "Choose one short detail from each text. A lamp in the window suggests welcome and guidance. A lock on the gate suggests a barrier. Explain how each object turns the idea of home into a different emotional experience.",
      "Bring the two readings together. One speaker values the shelter that home offers, while the other feels contained by it. Make the significance clear, then use a new shared point if you write another paragraph. Use this structure when the task calls for comparison."
  ]]
];

function referenceVideoCard([slug,title,description,transcript]) {
  const base = "reference-videos/"+slug;
  return `<article class="reference-video-card">
    <h3 id="video-${slug}">${title}</h3>
    <p>${description}</p>
    <video controls playsinline preload="none" poster="${base}.webp" aria-labelledby="video-${slug}" width="960" height="540">
      <source src="${base}.mp4?v=kokoro-2" type="video/mp4">
      <track kind="captions" label="English" srclang="en" src="${base}.vtt?v=kokoro-2">
      <a href="${base}.mp4?v=kokoro-2">Download the video</a>
    </video>
    <details><summary>Read transcript</summary>
      ${transcript.map(paragraph=>`<p>${paragraph}</p>`).join("")}
    </details>
  </article>`;
}

function referenceVideoView() {
  const [walkthrough,...guides] = referenceVideos;
  return `<section class="reference-video-library" aria-labelledby="reference-video-title">
    <div class="section-head reference-video-heading">
      <h2 id="reference-video-title">Essay walkthrough</h2>
      <button class="secondary" id="jump-to-reference" type="button">Look up a technique</button>
    </div>
    ${referenceVideoCard(walkthrough)}
    <h2>Question and paragraph guides</h2>
    <div class="reference-video-grid">${guides.map(referenceVideoCard).join("")}</div>
  </section>`;
}

function writingReferenceView() {
  return `${referenceVideoView()}
  <section class="anthology-tools reference-tools" aria-label="Reference search">
    <label>Find a technique, word or format <input id="reference-search" type="search" autocomplete="off"></label>
  </section>
  <p id="reference-count" role="status"></p>
  ${referenceGroups.map(([title,entries],index)=>`<section class="reference-group" id="reference-${index}">
    <h2>${title}</h2>
    <dl class="reference-entries">${entries.map(([term,meaning,use])=>`<div>
      <dt>${term}</dt><dd>${meaning}</dd><dd class="reference-use">${use}</dd>
    </div>`).join("")}</dl>
  </section>`).join("")}`;
}

function wireWritingReference() {
  const videos = [...document.querySelectorAll(".reference-video-library video")];
  videos.forEach((video) => video.addEventListener("play", () => {
    videos.forEach((other) => { if (other !== video) other.pause(); });
  }));
  const search = $("#reference-search");
  $("#jump-to-reference").addEventListener("click", () => search.focus());
  const groups = [...document.querySelectorAll(".reference-group")];
  function filter() {
    const query = search.value.toLowerCase().trim();
    let total = 0;
    for (const group of groups) {
      let matches = 0;
      for (const entry of group.querySelectorAll("dl > div")) {
        const visible = entry.textContent.toLowerCase().includes(query);
        entry.hidden = !visible;
        if (visible) matches++;
      }
      group.hidden = matches===0;
      total += matches;
    }
    $("#reference-count").textContent = total ? total+" entries" : "No entries match your search.";
  }
  search.addEventListener("input",filter);
  filter();
}
