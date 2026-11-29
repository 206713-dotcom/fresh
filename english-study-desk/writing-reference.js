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

function writingReferenceView() {
  return `<section class="anthology-tools reference-tools" aria-label="Reference search">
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
  const search = $("#reference-search");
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
