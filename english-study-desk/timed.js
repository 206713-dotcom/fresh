const timedTopics = {
  poetry: {
    title: "Poetry skills",
    questions: [
      {
        skill: "Imagery and atmosphere",
        passage: "The station lights blinked in the rain.\nA paper cup rolled down the track.\nBeyond the glass, a single train\ncarried its windows into black.\n\nThe timetable shifted in its frame,\nits corners white with borrowed light.\nI put a finger on the place\nwhere your arrival should have been.\nThe glass was colder than the rain.\n\nA voice announced a different town.\nThe words passed over every seat\nand left the seats exactly as they were.\nI heard the drop below the gutter\nfall as if it were the only sound.\n\nAt the far end, a signal changed.\nA little red remained in all that dark.\nI kept my eyes upon it\nuntil it seemed to be the thing\nthat waited here, and I the thing that left.",
        prompt: "How does the poet use imagery to create a sense of isolation?",
        hint: "Compare the intermittent lights with the final darkness. Explain how the movement of the cup or train makes the speaker’s surroundings feel empty."
      },
      {
        skill: "Structure and changes in tone",
        passage: "We shouted our names from the hill\nand waited to hear them return.\nThe valley gave back only wind.\n\nWe tried again, one name at a time,\nleaving room for the hill to answer.\nDown by the stream a gate clicked shut.\nEach of us said it sounded farther off\nthan anything had sounded before.\n\nThe light came out across the grass\nand left the track we had come by\nas clear as the line on a hand.\nWe put our coats on without asking\nwho had decided it was time to go.\n\nBehind us the hill was still a hill.\nThe names we had sent into the air\nwere names nobody needed to call.\nI walked home quietly.",
        prompt: "How does the movement from the first line to the last change the mood?",
        hint: "Trace the contrast between shouting and quiet. Consider how the change from ‘we’ to ‘I’ affects your reading of the ending."
      },
      {
        skill: "Sound and rhythm",
        passage: "Tick, tap, the rain began,\nthen rattled down the drain.\nIt stopped. Across the yard\na blackbird tried one note.\n\nNo one in the house moved.\nA drop hung under the sill\nand the yard held still\nas if listening to it.\n\nThen the note came back,\nclearer, and a little longer.\nIt left a space for another bird\nthat did not answer.\n\nFar off, a tyre lifted water\nfrom the road and let it fall.\nHere a thin line of sunlight\nran slowly along the wall.",
        prompt: "How do sound and rhythm make the change in the scene vivid?",
        hint: "Compare the repeated hard sounds with the short sentence ‘It stopped.’ Consider how the final sound differs from the opening."
      },
      {skill:"Extended metaphor",text:"Love Armed by Aphra Behn",prompt:"How does Behn strikingly present love as a source of power and suffering in Love Armed?",hint:"Love is personified as an armed ruler. Consider how the martial imagery and the contrasting contributions of the speaker and the beloved shape the ending."}
    ]
  },
  unseen: {
    title:"Unseen prose",
    questions:[
      {skill:"Narrative perspective",passage:"From the porch, Mae could see the lit kitchen. Her brother was laughing at something she could not hear. At that distance it was possible to imagine the joke and to be almost certain it was one she knew. When he turned towards someone beyond the edge of the window, she waited for a second face to come into view. None did. The kettle sent up a patch of steam and her reflection came to meet her in the glass.\n\nOn the porch lay the evening paper, folded the way her father used to fold it before bringing it in. One corner touched the wet boards. She picked it up, expecting to feel the old impatience with which she had always rescued it from the rain. The paper was dry under the top fold. It could not have been there long. Somebody must have stepped out, put it down and then forgotten it.\n\nHer brother laughed again. Mae raised one hand as if the movement might be visible to him from inside, but what she could see of the kitchen was brighter than anything on the porch. She remembered being able to walk the passage in the dark. The knowledge of where everything ought to be gave her much less confidence than the small certainty of the light under the door.\n\nShe tried her key, then put it away and knocked.",prompt:"How does the writer make an ordinary homecoming seem uncertain?",hint:"Compare what Mae can see with what she cannot hear. Consider why the sequence of actions at the door matters."},
      {skill:"Pace and suspense",passage:"The museum clock drifted towards six. Lena took her time crossing the gallery, stopping at every frame and label. There were nineteen frames between the staircase and the far wall, though she counted eighteen on the way out and could not think which one she had missed. One label had been replaced with a white slip. The others had yellowed evenly, and that little rectangle looked as if it had arrived after the rest of the room had been shut. She read it twice. It gave a date and a surname and nothing else.\n\nIn the next gallery a guard called that the museum would close in five minutes. Lena meant to answer but there was no one at the door when she looked. She went back to the label and tried to remember what she had been reading before the voice interrupted her. Far overhead she could hear the air moving through a vent. Under it, each tick of the clock was short enough to be mistaken for the start of a footstep.\n\nShe advanced one picture at a time. The first showed a harbour in blue weather. The second held a yellow table that made her think of the kitchen lights at home. By the third she had stopped reading the labels. She was looking only to make sure each frame was like the one before it.\n\nThen the portrait at the end moved.",prompt:"How does the writer use pace to make the final moment unsettling?",hint:"Compare the slow series of actions with the short final sentence and the change it introduces."}
    ]
  },
  hullabaloo: {
    title: "Hullabaloo in the Guava Orchard",
    questions: [
      {skill:"Character and setting",scope:"Sampath’s move to the orchard",prompt:"How does Kiran Desai make Sampath’s move to the orchard seem both liberating and complicated?",hint:"Contrast his earlier life in Shahkot with his life in the tree. Consider how visitors and publicity change the meaning of the orchard."},
      {skill:"Satire and characterisation",scope:"the townspeople’s response to Sampath’s growing reputation",prompt:"How does Desai use the townspeople’s responses to Sampath to satirise the way reputations are made?",hint:"Select moments when people interpret his behaviour or words as signs of wisdom. Explain how the difference between their interpretations and yours creates comedy."},
      {skill:"Plot and competing perspectives",scope:"the conflict over the monkeys",prompt:"How does Desai use the monkeys to turn the orchard into a place of conflict?",hint:"Compare reactions to the monkeys. Look at how the escalating responses reveal the competing interests of people around Sampath."},
      {skill:"Narrative perspective and character",scope:"the argument about the monkeys in Chapter 19",prompt:"How does Desai make Sampath’s distress vivid when officials and townspeople argue about the monkeys in Chapter 19?",hint:"The orchard was Sampath’s refuge. Focus on how the argument reaches the reader through his perceptions, and how the crowd’s intrusion changes what the setting means to him."}
    ]
  },
  midsummer: {
    title: "A Midsummer Night’s Dream",
    questions: [
      {skill:"Stagecraft and dramatic irony",scope:"the confusion over the love potion",prompt:"How does Shakespeare make the confusion over the love potion entertaining on stage?",hint:"Choose a moment when the audience knows something a character lacks. Explain how the actors’ movement, reactions or timing can heighten the comedy."},
      {skill:"Setting and structure",scope:"the movement between Athens and the forest",prompt:"How does Shakespeare use the contrast between Athens and the forest to explore control and freedom?",hint:"Compare the pressures on the lovers in Athens with what happens to them in the forest. Consider how the return to Athens affects your reading."},
      {skill:"Comedy and performance",scope:"the mechanicals’ performance of Pyramus and Thisbe",prompt:"How does Shakespeare make the mechanicals’ performance of Pyramus and Thisbe memorable?",hint:"Consider how the actors explain the staging and how their onstage audience responds. Explain how these choices create comedy out of the tragic story."},
      {skill:"Stagecraft and conflict",scope:"Titania and Oberon’s confrontation in Act 2 Scene 1",prompt:"How does Shakespeare make Titania and Oberon’s confrontation in Act 2 Scene 1 dramatically powerful?",hint:"The two fairy leaders enter with their followers from opposite sides. Consider how their competitive exchanges set up the conflict and how Titania’s account of disturbed weather enlarges its consequences."}
    ]
  }
};

const timedModels = {
  poetry:[
    "The lights ‘blinked’, making the station seem only intermittently visible. The cup and train are both in motion, yet neither brings company. The final ‘black’ turns the train’s departure into the disappearance of the speaker’s last point of interest.",
    "At first, the plural ‘we’ makes the shouting feel like a shared game. The valley replies with ‘only wind’, which makes their expectation seem misplaced. The shift to ‘I’ makes the quiet ending feel more solitary.",
    "The short sounds of ‘Tick, tap’ establish a pattern that grows louder in ‘rattled’. The brief sentence ‘It stopped’ breaks that movement. The bird’s single note makes the stillness feel newly audible.",
    "By personifying Love as a ruler equipped for combat, Behn gives an emotion the power to act on the people who experience it. The speaker and beloved both supply parts of Love’s armoury, but the resulting power falls unevenly: the speaker suffers while the beloved remains free. That imbalance makes Love’s triumph feel unjust."
  ],
  unseen:[
    "The lit kitchen suggests warmth, but Mae can see the laughter without hearing its cause. The key gives her a way in, yet the decision to knock makes entering seem like a request. The writer lets a small action carry the uncertainty.",
    "The leisurely sequence of frames and labels invites the reader to linger with Lena. The short last sentence changes the pace, and the unexpected verb ‘moved’ makes the portrait seem to act on its own."
  ],
  hullabaloo:[
    "The move to the tree makes Sampath’s escape visible. Its distance from the town offers a physical image of freedom. As visitors gather, the tree becomes a place where other people assign him a role, giving the retreat a new set of expectations.",
    "People read wisdom into Sampath’s remarks because they expect the man in the tree to be wise. Desai lets readers recognise a gap between those readings and the origins of his remarks, making the believers’ certainty part of the joke.",
    "The monkeys give the orchard’s growing public attention something to turn against. Compare the reactions to the animals and the proposed responses. The escalation shows how little agreement there is about whom the orchard serves.",
    "Desai filters the argument through Sampath’s perceptions. The crowd experiences the monkeys as a problem to solve, but to Sampath the argument itself feels like an assault on his retreat. The clash between the officials’ practical concerns and his experience of invasion makes the orchard’s loss of privacy feel personal."
  ],
  midsummer:[
    "The audience sees Puck’s intervention before the lovers can recognise its effects. The actors can make the sudden change in attention exaggerated and immediate. That contrast lets the audience enjoy a mistake that the characters take seriously.",
    "In Athens, Hermia’s father tries to enlist public authority in a private choice. The forest loosens that authority while exposing the lovers to the fairies’ control. The return to Athens lets the audience measure how those pressures have changed.",
    "The mechanicals explain devices such as Wall so carefully that the audience notices the effort behind the illusion. The court’s comments add a second performance around the first. Shakespeare lets the tragedy become comedy through its staging and reception.",
    "The opposing entrances let the audience see a rivalry before either fairy speaks. Titania’s replies sustain that visual balance by challenging Oberon’s claim to authority. Her account of disrupted weather then widens the effects of their dispute, so the audience sees a private quarrel unsettling the world beyond the stage."
  ]
};

const literatureSectionBank = import("../subjects/english/large-practice.mjs?v=varied-practice").then(({literatureSections,literatureEssayTopic}) => {
  for (const section of Object.keys(literatureSections)) {
    timedTopics["bank-"+section] = literatureEssayTopic(section);
  }
});

const timedDraftKey = "english-study-desk-timed-drafts";
let timedDrafts = {};
try { timedDrafts = JSON.parse(localStorage.getItem(timedDraftKey)) || {}; } catch {}

const timedSession = {topic:"poetry", question:0, minutes:15, remaining:900, deadline:0};
let timerInterval;

function timedView() {
  const textOptions = Object.entries(timedTopics).filter(([id])=>Object.hasOwn(textLibrary,id))
    .map(([id, topic]) => '<option value="'+id+'">'+topic.title+'</option>').join("");
  // set texts first, then unseen skills; the larger banks and the other volumes sit under More questions
  const years = id => anthologySets[id]?.years.includes(saved.examYear);
  const more = Object.entries(timedTopics).filter(([id])=>id.startsWith("bank-") && id !== "bank-hullabaloo" || id !== "volume-1" && years(id))
    .map(([id,topic])=>'<a class="secondary" data-bank="'+id+'" href="#timed/'+id+'">'+topic.title+'</a>').join("");
  return `<section class="panel timed-workspace" aria-label="Writing workspace">
    <div class="actions timed-modes" aria-label="Practice section">
      <a class="secondary" data-bank="volume-1" href="#timed/volume-1">Set poems</a>
      <a class="secondary" id="text-mode" href="#timed/texts">Novel and play</a>
      ${timedTopics["bank-hullabaloo"] ? '<a class="secondary" data-bank="bank-hullabaloo" href="#timed/bank-hullabaloo">Hullabaloo by chapter</a>' : ""}
      <a class="secondary" id="poetry-mode" href="#timed/poetry">Poetry skills</a>
      <a class="secondary" id="unseen-mode" href="#timed/unseen">Unseen prose</a>
    </div>
    <details class="timed-more"><summary>More questions</summary><div class="actions timed-modes" aria-label="More question banks">${more}<a class="secondary" href="#anthology">All the poems</a></div></details>
    <label id="text-choice" hidden>Choose a text
      <select id="timed-topic">${textOptions}</select>
    </label>
    <label id="task-choice" hidden>Writing task <select id="timed-task"></select></label>
    <label>Practice mode <select id="practice-mode"><option value="guided">Guided</option><option value="timed">Timed</option></select></label>
    <div class="practice-columns"><div class="timed-question">
      <p id="timed-poem" hidden></p>
      <details id="poem-reader" hidden>
        <summary>Read the poem</summary>
        <pre id="poem-text" data-reading-glossary="poem-definitions"></pre>
        <details class="reading-glossary" id="poem-definitions" hidden><summary>Words in context</summary></details>
        <p id="poem-source" hidden><a>Text source</a> · Compare wording and line breaks with your anthology edition.</p>
        <div id="poem-local" hidden>
          <p>The text for this poem is supplied by your copy of the anthology. Paste it to keep it alongside the questions on this device.</p>
          <label>Poem text <textarea id="poem-input" rows="7" maxlength="20000"></textarea></label>
          <div class="actions"><button id="save-poem" class="secondary" type="button">Save poem on this device</button><button id="remove-poem" class="secondary" type="button">Remove saved text</button></div>
          <p id="poem-status" role="status"></p>
        </div>
      </details>
      <p id="timed-skill" class="timed-skill"></p>
      <aside id="timed-source-access" class="example" hidden></aside>
      <div id="timed-passage" data-reading-glossary="passage-definitions" class="example model" hidden></div>
      <details class="reading-glossary" id="passage-definitions" hidden><summary>Words in context</summary></details>
      <p id="hullabaloo-links" hidden><a href="#timed/bank-hullabaloo">Browse 400 chapter questions</a> · <a href="https://www.litcharts.com/lit/hullabaloo-in-the-guava-orchard/quotes" target="_blank" rel="noopener">Chapter quotation reference on LitCharts (another website, opens in a new tab)</a></p>
      <label id="hullabaloo-chapter-choice" hidden>Jump to chapter <select id="hullabaloo-chapter"></select></label>
      <details id="hullabaloo-extract" hidden>
        <summary>Use a passage from your copy</summary>
        <p id="hullabaloo-extract-help"></p>
        <label>Passage from your copy <textarea id="hullabaloo-extract-input" rows="5" maxlength="20000"></textarea></label>
        <div class="actions"><button id="save-hullabaloo-extract" class="secondary" type="button">Save passage on this device</button><button id="remove-hullabaloo-extract" class="secondary" type="button">Remove saved passage</button></div>
        <p id="hullabaloo-extract-status" role="status"></p>
      </details>
      <h2 id="timed-prompt" tabindex="-1"></h2>
      <div class="actions">
        <button id="next-question" class="secondary" type="button">Change question</button>
        <span id="question-position"></span>
        <label id="question-jump" hidden>Go to question <input id="question-index" type="number" min="1"></label>
      </div>
      <details id="timed-help"><summary>Show a planning hint</summary><p id="timed-hint"></p></details>
    </div>
    <div class="editor-pane"><div class="timed-editor-head">
      <label for="timed-answer"><strong>Your response</strong></label>
      <div class="timed-editor-tools">
        <output id="word-count" for="timed-answer" aria-live="off">0 words</output>
        <button class="secondary photo-camera" id="pick-answer-photo" type="button"
          aria-label="Import answer photo" title="Import answer photo" aria-controls="photo-import">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
            <path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/>
            <circle cx="12" cy="13" r="3.5"/>
          </svg>
        </button>
      </div>
    </div>
    <textarea id="timed-answer" rows="10" aria-describedby="draft-status"></textarea>
    <div id="photo-import">
      ${AnswerPhotoImport.markup("ocr", true)}
    </div>
    <div class="timed-controls">
      <div class="actions" id="clock-controls">
        <label>Practice time <select id="timer-limit">
          <option value="5">5 min</option><option value="10">10 min</option>
          <option value="15">15 min</option><option value="25">25 min</option><option value="45">45 min</option>
        </select></label>
        <span id="timer-display" role="timer" aria-label="Time remaining"></span>
        <button id="timer-toggle" class="primary" type="button">Start</button>
        <button id="timer-reset" class="secondary" type="button">Reset timer</button>
      </div>
      <div class="actions"><button id="undo-answer" class="secondary" type="button" hidden>Undo clear</button><button id="clear-answer" class="secondary" type="button">Clear text</button></div>
    </div>
    <p id="draft-status" class="timed-meta">Drafts are kept per question in this browser.</p>
    <p id="timer-status" role="status" class="timed-meta"></p></div></div>
    <button id="review-answer" class="primary" type="button">Finish writing and review</button>
    <section id="answer-review" hidden>
      <h2 tabindex="-1" id="review-title">Review your response</h2>
      <ul><li>Did I answer the exact question?</li><li>Did I use precise evidence?</li><li>Did I explain a writer’s choice and its effect?</li><li>Did I develop an interpretation?</li></ul>
      <h3 id="review-model-title">Worked paragraph</h3><p class="example" id="review-model"></p>
      <p>Look for the opening claim, the specific evidence and the explanation of its effect. Compare them with your paragraph.</p>
      <label for="practice-target">What will you improve next time?</label><input id="practice-target" maxlength="240">
      <button class="secondary" id="save-target" type="button">Save improvement</button>
      <p id="target-status" role="status"></p>
      ${paragraphRevisionView()}
    </section>
    ${markingView()}
    ${selfMarkingView()}
  </section>`;
}

function resetTimedClock() {
  timedSession.deadline = 0;
  timedSession.remaining = timedSession.minutes * 60;
}

function wireTimed(section) {
  const session = timedSession;
  const [choice,index] = (section || "").split("/");
  const target = Object.hasOwn(timedTopics,choice) ? choice :
    choice === "texts" && !Object.hasOwn(textLibrary,session.topic) ? "hullabaloo" : session.topic;
  const questionIndex = /^\d+$/.test(index) && timedTopics[target].questions[index] ? Number(index) :
    target === session.topic ? session.question : 0;
  const mode = $("#practice-mode");
  let cleared = "";
  const editor = $("#timed-answer");
  const marking = wireMarking(session,editor);
  const select = $("#timed-topic");
  const limit = $("#timer-limit");
  const toggle = $("#timer-toggle");
  const status = $("#timer-status");
  const prompt = $("#timed-prompt");
  const draftId = () => session.topic + "/" + session.question;
  const resetPhoto = AnswerPhotoImport.wire($("#photo-import"), $("#pick-answer-photo"), editor, draftId, suggestOcrCorrections);
  const resetRevision = wireParagraphRevision(editor, draftId);
  const currentItem = () => timedTopics[session.topic].questions[session.question];
  const taskCount = () => timedTopics[session.topic].taskCount;
  const poemReader = $("#poem-reader");
  const poemInput = $("#poem-input");

  function showPoem() {
    const item = currentItem();
    poemReader.hidden = !item.poemKey;
    const entry = anthologyTexts[item.poemKey];
    const source = $("#poem-source");
    source.hidden = !entry;
    if (entry) source.querySelector("a").href = entry.source;
    $("#poem-local").hidden = Boolean(entry);
    poemInput.value = item.poemKey && !entry ? savedPoemText(item.poemKey) : "";
    $("#poem-status").textContent = "";
    const text = entry?.text || poemInput.value;
    $("#poem-text").textContent = text;
    $("#poem-text").hidden = !text;
    renderReadingGlossary($("#poem-definitions"), text);
    poemReader.open = Boolean(text);
  }

  function hullabalooPassageKey(item = currentItem()) {
    const scope = item.chapter || item.scope || ("question-" + (session.question + 1));
    return "hullabaloo/" + (item.chapter || "scope/" + encodeURIComponent(scope));
  }

  function showPassage() {
    const item = currentItem();
    const passage = $("#timed-passage");
    const isNovel = session.topic === "hullabaloo";
    const extract = isNovel ? savedPoemText(hullabalooPassageKey(item)) : "";
    passage.hidden = !item.passage && !extract;
    passage.textContent = (item.passage || "") + (extract ? "\n\nPassage from your copy\n" + extract : "");
    renderReadingGlossary($("#passage-definitions"), passage.textContent);
    const source = $("#timed-source-access");
    source.hidden = !["hullabaloo", "midsummer"].includes(session.topic);
    source.innerHTML = session.topic === "hullabaloo"
      ? '<h3>Keep the novel beside your answer</h3><p>Use the question focus below to find the relevant moment in your copy. You can add a short extract below so it stays beside the question.</p><p><a href="https://groveatlantic.com/book/hullabaloo-in-the-guava-orchard/" target="_blank" rel="noopener">Publisher book page</a> · <a href="https://books.google.com/books?id=6OLkzAEACAAJ" target="_blank" rel="noopener">Google Books preview / availability</a></p>'
      : session.topic === "midsummer"
        ? '<h3>Read the play beside your answer</h3><p>Open the complete play text at the Folger Shakespeare Library. The question focus is shown below.</p><p><a href="https://www.folger.edu/explore/shakespeares-works/a-midsummer-nights-dream/read/" target="_blank" rel="noopener">Open the full play at Folger</a></p>'
        : "";
    if (!source.hidden) {
      const focus = document.createElement("p");
      const label = document.createElement("strong");
      label.textContent = "Question focus: ";
      focus.append(label, document.createTextNode(item.scope || item.prompt || ""));
      source.append(focus);
    }
    $("#hullabaloo-extract").hidden = !isNovel;
    $("#hullabaloo-links").hidden = !isNovel;
    $("#hullabaloo-extract").open = false;
    $("#hullabaloo-extract-input").value = extract;
    $("#hullabaloo-extract-help").textContent = isNovel
      ? "Paste a short passage from your copy that matches this question. It will appear with the question and stay on this device."
      : "";
    $("#hullabaloo-extract-status").textContent = "";
  }

  function updateExtract(text) {
    if (session.topic !== "hullabaloo") return;
    const savedLocally = savePoemText(hullabalooPassageKey(), text);
    showPassage();
    $("#hullabaloo-extract").open = true;
    $("#hullabaloo-extract-status").textContent = text
      ? (savedLocally ? "Passage saved on this device." : "Passage available for this session.")
      : "Saved passage cleared.";
  }

  $("#save-hullabaloo-extract").onclick = () => updateExtract($("#hullabaloo-extract-input").value.trim());
  $("#remove-hullabaloo-extract").onclick = () => updateExtract("");

  $("#save-poem").onclick = () => {
    const {poemKey} = currentItem();
    if (!poemKey || anthologyTexts[poemKey]) return;
    const savedLocally = savePoemText(poemKey,poemInput.value.trim());
    showPoem();
    poemReader.open = true;
    $("#poem-status").textContent = savedLocally ? "Poem text saved on this device." : "Poem text available for this session.";
  };
  $("#remove-poem").onclick = () => {
    const {poemKey} = currentItem();
    if (!poemKey || anthologyTexts[poemKey]) return;
    const savedLocally = savePoemText(poemKey,"");
    showPoem();
    poemReader.open = true;
    $("#poem-status").textContent = savedLocally ? "Saved poem text removed." : "Poem text cleared for this session.";
  };


  function showCount() {
    const words = editor.value.match(/[\p{L}\p{N}]+(?:[’'\-][\p{L}\p{N}]+)*/gu)?.length || 0;
    $("#word-count").textContent = words + (words === 1 ? " word" : " words");
    $("#clear-answer").disabled = !editor.value;
  }

  function saveDraft() {
    delete timedDrafts[draftId()];
    if (editor.value.trim()) timedDrafts[draftId()] = editor.value;
    try { localStorage.setItem(timedDraftKey, JSON.stringify(timedDrafts)); }
    catch { $("#draft-status").textContent = "Drafts will last until you close or reload this page."; }
    showCount();
    marking.invalidate();
  }

  function showClock() {
    if (session.deadline) {
      session.remaining = Math.max(0, Math.ceil((session.deadline - Date.now()) / 1000));
      if (!session.remaining) {
        session.deadline = 0;
        status.textContent = "Time is up. You can still review or edit your response.";
      }
    }
    const minutes = Math.floor(session.remaining / 60);
    const seconds = String(session.remaining % 60).padStart(2,"0");
    $("#timer-display").textContent = minutes + ":" + seconds;
    toggle.textContent = session.deadline ? "Pause" : session.remaining === session.minutes * 60 ? "Start" : "Resume";
    toggle.disabled = !session.remaining;
  }

  function showQuestion() {
    resetPhoto();
    resetRevision();
    const poetry = session.topic === "poetry";
    const questions = timedTopics[session.topic].questions;
    const question = questions[session.question];
    $("#poetry-mode").toggleAttribute("aria-current", poetry);
    $("#unseen-mode").toggleAttribute("aria-current", session.topic === "unseen");
    const setText = Object.hasOwn(textLibrary,session.topic);
    $("#text-mode").toggleAttribute("aria-current", setText);
    $("#text-choice").hidden = !setText;
    if (setText) select.value = session.topic;
    $("#answer-review").hidden = true;
    $("#undo-answer").hidden = true;
    cleared = "";
    mode.value = session.mode || "guided";
    $("#clock-controls").hidden = mode.value === "guided";
    $("#timed-help").hidden = mode.value === "timed";
    $("#timed-skill").textContent = question.skill;
    $("#timed-poem").hidden = !question.text;
    $("#timed-poem").textContent = question.text || "";
    if (question.poemKey) {
      const notes = document.createElement("a");
      notes.className = "timed-poem-notes";
      notes.href = "#poem/" + question.poemKey;
      notes.textContent = "Line-by-line notes";
      $("#timed-poem").append(" · ", notes);
    }
    showPoem();
    for (const bank of document.querySelectorAll(".timed-modes [data-bank]")) {
      const on = bank.dataset.bank === session.topic;
      bank.toggleAttribute("aria-current", on);
      if (on && bank.closest("details")) bank.closest("details").open = true;
    }
    showPassage();
    const chapterBank = session.topic === "bank-hullabaloo";
    $("#hullabaloo-chapter-choice").hidden = !chapterBank;
    if (chapterBank) $("#hullabaloo-chapter").value = String(question.chapter);
    prompt.textContent = question.prompt;
    $("#timed-hint").textContent = question.hint;
    $("#timed-help").open = false;
    const stride = taskCount();
    const taskSelect = $("#timed-task");
    $("#task-choice").hidden = !stride || stride < 2;
    if (stride) {
      taskSelect.replaceChildren(...questions.slice(0,stride).map((item,index)=>new Option(item.text || item.skill,index)));
      taskSelect.value = session.question%stride;
    }
    const position = stride ? Math.floor(session.question / stride) + 1 : session.question + 1;
    const total = stride ? questionsPerTask : questions.length;
    $("#question-position").textContent = "Question " + position + " of " + total;
    $("#question-jump").hidden = total < 2;
    $("#question-index").max = total;
    $("#question-index").value = position;
    editor.value = timedDrafts[draftId()] || "";
    marking.reset();
    limit.value = String(session.minutes);
    showCount();
    showClock();
  }

  function changeQuestion(topic, question) {
    session.topic = topic;
    session.question = question;
    resetTimedClock();
    status.textContent = "";
    showQuestion();
  }

  editor.oninput = saveDraft;
  $("#clear-answer").onclick = () => {
    cleared = editor.value;
    editor.value = "";
    saveDraft();
    $("#undo-answer").hidden = false;
    $("#undo-answer").focus();
  };
  $("#undo-answer").onclick = () => {
    editor.value = cleared + (editor.value ? "\n"+editor.value : "");
    $("#undo-answer").hidden = true;
    saveDraft();
    editor.focus();
  };
  mode.onchange = () => {
    session.mode = mode.value;
    resetTimedClock();
    status.textContent = "";
    showQuestion();
  };
  $("#review-answer").onclick = () => {
    if (session.deadline) {
      showClock();
      session.deadline = 0;
      showClock();
    }
    const model = timedModels[session.topic]?.[session.question];
    $("#review-model-title").textContent = model ? "Worked paragraph" : "Review your analysis";
    $("#review-model").textContent = model || timedTopics[session.topic].questions[session.question].hint;
    $("#practice-target").value = saved.improvement || "";
    $("#target-status").textContent = "";
    $("#answer-review").hidden = false;
    $("#review-title").focus();
    saved.recentPractice = {topic:session.topic, question:session.question};
    persist();
  };
  $("#save-target").onclick = () => {
    saved.improvement = $("#practice-target").value.trim();
    persist();
    $("#target-status").textContent = storageFailed ? "Saved for this session." : "Improvement saved.";
  };
  const chapterSelect = $("#hullabaloo-chapter");
  chapterSelect.append(...setTextGuides.hullabaloo.entries.map(([unit,title]) => new Option(unit + " · " + title, unit)));
  chapterSelect.onchange = () => changeQuestion("bank-hullabaloo", (Number(chapterSelect.value) - 1) * hullabalooAngles.length);
  select.onchange = () => changeQuestion(select.value, 0);
  $("#timed-task").onchange = event => changeQuestion(session.topic,Number(event.target.value));
  $("#next-question").onclick = () => {
    const total = timedTopics[session.topic].questions.length;
    changeQuestion(session.topic, (session.question + (taskCount() || 1)) % total);
    prompt.focus();
  };
  $("#question-index").onchange = event => {
    const stride = taskCount();
    const limit = stride ? questionsPerTask : timedTopics[session.topic].questions.length;
    const index = Math.min(limit, Math.max(1, Math.trunc(Number(event.target.value)) || 1));
    changeQuestion(session.topic, stride ? (index - 1)*stride + session.question%stride : index - 1);
  };
  limit.onchange = () => {
    session.minutes = Number(limit.value);
    resetTimedClock();
    status.textContent = "";
    showClock();
  };
  $("#timer-reset").onclick = () => {
    resetTimedClock();
    status.textContent = "";
    showClock();
  };
  toggle.onclick = () => {
    if (session.deadline) {
      showClock();
      session.deadline = 0;
    } else {
      session.deadline = Date.now() + session.remaining * 1000;
    }
    showClock();
  };

  if (target !== session.topic || questionIndex !== session.question) changeQuestion(target, questionIndex);
  else showQuestion();
  timerInterval = setInterval(showClock, 250);
}
