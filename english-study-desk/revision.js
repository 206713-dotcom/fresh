const anthologySets = {
  "volume-1": {
    "title": "Volume 1",
    "years": [
      2026,
      2027,
      2028,
      2029,
      2030
    ],
    "poems": [
      [
        "Aphra Behn",
        "Song: Love Armed"
      ],
      [
        "Sujata Bhatt",
        "A Different History"
      ],
      [
        "William Blake",
        "The Chimney-Sweeper"
      ],
      [
        "Elizabeth Brewster",
        "Where I Come From"
      ],
      [
        "Boey Kim Cheng",
        "Report to Wordsworth"
      ],
      [
        "Gillian Clarke",
        "Lament"
      ],
      [
        "Kevin Halligan",
        "The Cockroach"
      ],
      [
        "Seamus Heaney",
        "Follower"
      ],
      [
        "Liz Lochhead",
        "Storyteller"
      ],
      [
        "Charles Mungoshi",
        "Before the Sun"
      ],
      [
        "Katherine Philips",
        "A Married State"
      ],
      [
        "Alexander Pope",
        "from An Essay on Man"
      ],
      [
        "Carol Rumens",
        "Carpet-weavers, Morocco"
      ],
      [
        "William Shakespeare",
        "Sonnet 18"
      ],
      [
        "Judith Wright",
        "Hunting Snake"
      ]
    ]
  },
  "volume-2-part-3": {
    "title": "Volume 2 · Part 3",
    "years": [
      2026,
      2027
    ],
    "poems": [
      [
        "Nancy Fotheringham Cato",
        "The Road"
      ],
      [
        "Sarah Jackson",
        "The Instant of My Death"
      ],
      [
        "Arun Kolatkar",
        "The Bus"
      ],
      [
        "Julius Chingono",
        "At the Bus Station"
      ],
      [
        "Imtiaz Dharker",
        "These are the Times We Live in"
      ],
      [
        "Elizabeth Jennings",
        "The Enemies"
      ],
      [
        "Sampurna Chattarji",
        "Boxes"
      ],
      [
        "W H Auden",
        "The Capital"
      ],
      [
        "Arthur Yap",
        "an afternoon nap"
      ],
      [
        "Elizabeth Smither",
        "Plaits"
      ],
      [
        "Elizabeth Daryush",
        "Children of Wealth"
      ],
      [
        "Thomas Love Peacock",
        "Rich and Poor or, Saint and Sinner"
      ],
      [
        "Musaemura Zimunya",
        "A Long Journey"
      ],
      [
        "Stevie Smith",
        "Touch and Go"
      ],
      [
        "George Szirtes",
        "Song"
      ]
    ]
  },
  "volume-3": {
    "title": "Volume 3",
    "years": [
      2028,
      2029,
      2030
    ],
    "poems": [
      [
        "John Clare",
        "Insects"
      ],
      [
        "Ellis Ayitey Komey",
        "Oblivion"
      ],
      [
        "Alice Oswald",
        "Fox"
      ],
      [
        "Ruth Dallas",
        "Deep in the Hills"
      ],
      [
        "Moniza Alvi",
        "My Aunts Don’t Want to Move"
      ],
      [
        "Jacob Polley",
        "Ruin"
      ],
      [
        "William Wordsworth",
        "from The Prelude"
      ],
      [
        "Helen Dunmore",
        "Bouncing Boy"
      ],
      [
        "Yvonne Gray",
        "Lightness"
      ],
      [
        "William Shakespeare",
        "Sonnet 106"
      ],
      [
        "Lady Mary Chudleigh",
        "To the Ladies"
      ],
      [
        "Romalyn Ante",
        "Ode to a Pot Noodle"
      ],
      [
        "Elizabeth Barrett Browning",
        "from My Heart and I"
      ],
      [
        "Les Murray",
        "The Widower in the Country"
      ],
      [
        "Ifi Amadiume",
        "Mistress of My Own Being"
      ]
    ]
  }
};

const poemFocus = {
  "Song: Love Armed":["how Behn presents love as a force with power over the speaker","Trace the personification of Love and consider who supplies its weapons."],
  "A Different History":["how Bhatt explores the relationship between language and power","Compare the shift from books and reverence to the questions about language and conquest."],
  "The Chimney-Sweeper":["how Blake uses contrasting voices or perspectives to expose injustice","Identify the anthology version and trace what the speaker reveals about the adults around them."],
  "Where I Come From":["how Brewster uses place to explore identity","Track the images people carry from their surroundings and how the speaker describes her own landscape."],
  "Report to Wordsworth":["how Cheng makes the speaker’s appeal urgent","Consider the address to Wordsworth and how images of environmental destruction intensify the appeal."],
  "Lament":["how Clarke communicates the cost of war","Trace the accumulated references to different victims and consider the effect of repetition."],
  "The Cockroach":["how Halligan makes an ordinary creature compelling","Follow the insect’s movement and the speaker’s change in perspective near the ending."],
  "Follower":["how Heaney presents the changing relationship between father and son","Compare the father’s skill early in the poem with how the roles shift at the end."],
  "Storyteller":["how Lochhead makes storytelling a vivid shared experience","Consider the interaction of storyteller and listeners, and how repeated patterns create an oral quality."],
  "Before the Sun":["how Mungoshi makes the early-morning scene memorable","Select details of a routine and trace how sensory imagery shapes the speaker’s experience."],
  "A Married State":["how Philips challenges expectations about marriage","Consider how the speaker addresses her audience and how the ending shapes her argument."],
  "from An Essay on Man":["how Pope presents uncertainty about humanity’s place","Explore contrasts in the poem and how balanced phrasing develops the argument."],
  "Carpet-weavers, Morocco":["how Rumens draws attention to the children and their work","Compare the description of the children with the images associated with the carpets."],
  "Sonnet 18":["how Shakespeare contrasts passing time with endurance","Trace the movement from the summer comparison to the closing claim about the poem’s power."],
  "Hunting Snake":["how Wright makes the encounter with the snake striking","Compare the walkers’ attention before, during and after the encounter."],
  "The Darkling Thrush":["how Hardy makes the bird’s song surprising","Compare the winter landscape with the energy of the song and the uncertainty of the final lines."],
  "Blessing":["how Dharker makes the arrival of water vivid","Contrast the opening dryness with the sound and movement of the crowd."],
  "To the Ladies":["how Chudleigh challenges assumptions about marriage","Trace how the address to women develops into a warning about power."],
  "Sonnet 106":["how Shakespeare connects earlier descriptions of beauty to the present","Compare the old accounts the speaker reads with what the speaker says about expressing beauty now."]
};

const anthologyOpeners = {
  "The Road":"How does Cato make the experience of travelling more significant than simply arriving?",
  "The Instant of My Death":"What expectations does the title create, and where does Jackson complicate them in the poem?",
  "The Bus":"Explore how the experience of travelling in a bus shapes what the speaker can see and understand.",
  "At the Bus Station":"What does Chingono make you notice about people in a shared public space?",
  "These are the Times We Live in":"How does Dharker make you question the relationship between identity and the way other people see it?",
  "The Enemies":"What makes the idea of an enemy difficult to pin down in Jennings’s poem?",
  "Boxes":"Discuss how the image of boxes affects your interpretation of Chattarji’s poem.",
  "The Capital":"What impression of city life does Auden construct through the details he selects?",
  "an afternoon nap":"How does Yap make an ordinary domestic situation revealing?",
  "Plaits":"Select one detail that gives the plaits significance beyond their appearance. Explain how Smither develops that significance.",
  "Children of Wealth":"In what ways does Daryush invite you to reconsider privilege?",
  "Rich and Poor or, Saint and Sinner":"Explore how Peacock’s contrasts challenge the reader’s expectations about virtue.",
  "A Long Journey":"Where does the poem most strongly convey the experience of travelling, and what makes that moment effective?",
  "Touch and Go":"How does Smith make uncertainty felt in the poem? Consider how the title shapes your reading.",
  "Song":"What makes the voice of Szirtes’s poem memorable when read aloud?",
  "Insects":"What makes Clare’s observation of tiny creatures feel so expansive?",
  "Oblivion":"How does Komey use the idea of forgetting to shape your response to the poem?",
  "Fox":"Explore how Oswald’s selection of details shapes the reader’s experience of the fox.",
  "Deep in the Hills":"How does Dallas create a sense of distance or closeness in the landscape?",
  "My Aunts Don’t Want to Move":"What makes the aunts’ reluctance meaningful in Alvi’s poem?",
  "Ruin":"What does the poem make you consider about what remains and what has disappeared?",
  "from The Prelude":"How does Wordsworth shape your sense of the speaker’s relationship with the surroundings in the set extract?",
  "Bouncing Boy":"Discuss how movement shapes your impression of the boy in Dunmore’s poem.",
  "Lightness":"Where does Gray make the idea of lightness most striking or complicated?",
  "Ode to a Pot Noodle":"What does Ante gain by giving an everyday object the attention of an ode?",
  "from My Heart and I":"How does Browning make the speaker’s relationship with her own heart compelling in the set extract?",
  "The Widower in the Country":"What do the details of everyday life reveal about the widower’s experience?",
  "Mistress of My Own Being":"How does Amadiume make the idea of self-possession persuasive?",
};

for (const [id,selection] of Object.entries(anthologySets)) {
  timedTopics[id] = {
    title:"Songs of Ourselves · "+selection.title,
    questions:selection.poems.map(([author,title],poemIndex)=>{
      const focus = poemFocus[title];
      return {skill:"Set poetry · "+author,text:title+" by "+author, poemKey:id+"/"+poemIndex, poemTitle:title,
        prompt:focus ? "Explore "+focus[0]+" in “"+title+"”." : anthologyOpeners[title],
        hint:focus?.[1] || "Use your anthology. Identify the speaker or central situation, then compare two moments and explain how a shift or recurring detail develops your interpretation."};
    })
  };
}

for (const [id,topic] of Object.entries(timedTopics)) expandLiteratureTaskSet(topic,id);
installHullabalooQuestions();

const recallTopics = {
  hullabaloo:{title:"Hullabaloo in the Guava Orchard",questions:[
    ["Where does Sampath settle after leaving home?",["A guava tree","A temple courtyard","A railway platform"],0,"The orchard becomes a refuge before his presence draws visitors."],
    ["What is Sampath’s job early in the novel?",["Schoolteacher","Postal worker","Fruit seller"],1,"His work at the post office gives him access to other people’s correspondence."],
    ["Who is Sampath’s mother?",["Pinkie","Ammaji","Kulfi"],2,"Kulfi is Sampath’s mother. Pinkie is his sister."],
    ["Which event increases pressure on the orchard?",["The monkeys’ disruptive behaviour","A railway extension","A courtship contest"],0,"The monkeys’ behaviour brings competing responses from the town and officials."],
    ["Who sees a business opportunity in Sampath’s following?",["The District Collector","Mr Chawla","The spy"],1,"Sampath’s father recognises the commercial potential of the crowds."]
  ]},
  midsummer:{title:"A Midsummer Night’s Dream",questions:[
    ["Whom does Egeus want Hermia to marry?",["Lysander","Demetrius","Theseus"],1,"Egeus supports Demetrius even though Hermia wants Lysander."],
    ["Which Athenian does Puck enchant first by mistake?",["Lysander","Demetrius","Bottom"],0,"Puck mistakes Lysander for the man Oberon told him to find."],
    ["What happens to Bottom’s appearance in the forest?",["He becomes invisible","He looks like a lion","He acquires an ass’s head"],2,"The transformed Bottom is the first creature Titania sees after waking."],
    ["Which play do the mechanicals perform?",["Pyramus and Thisbe","Hero and Leander","Orpheus and Eurydice"],0,"Their performance of the tragic story becomes comic entertainment for the court."],
    ["Who is engaged to Hippolyta?",["Oberon","Theseus","Egeus"],1,"Their wedding frames the events in Athens and the forest."]
  ]},
  poetry:{title:"Poetry techniques",questions:[
    ["What is enjambment?",["A repeated vowel sound","A sentence or phrase that runs across a line break","A pause inside a line"],1,"Enjambment can carry the reader forward or create temporary uncertainty."],
    ["Which feature marks a turn in a poem’s argument or feeling?",["A volta","A simile","A rhyme pair"],0,"A volta is a significant turn. Explain what changes and why it matters."],
    ["Which describes a caesura?",["A repeated line","A character speaking to the audience","A pause within a line"],2,"A caesura can interrupt rhythm or make a phrase stand out."],
    ["What does identifying the speaker help establish?",["The point of view the poem presents","The poet’s biography","The number of syllables"],0,"The speaker’s reactions and limits shape what a reader learns and feels."]
  ]}
};

for (const [id,selection] of Object.entries(anthologySets)) {
  const {poems,title} = selection;
  recallTopics[id] = {title:"Songs of Ourselves · "+title,questions:poems.map(([author,poem],i)=>{
    const choices = [author,poems[(i+3)%poems.length][0],poems[(i+7)%poems.length][0]];
    const correct = i%choices.length;
    [choices[0],choices[correct]] = [choices[correct],choices[0]];
    return ["Who wrote “"+poem+"”?",choices,correct,author+" wrote this poem in the "+title+" selection."];
  })};
}

function anthologyView() {
  const selections = Object.entries(anthologySets).filter(([,selection])=>selection.years.includes(saved.examYear));
  const pdf = official.pdfs[saved.examYear>=2028 ? 2 : saved.examYear===2026 ? 0 : 1];
  return `<section class="anthology-tools" aria-label="Poem filters">
    ${examYearPicker()}
    <label>Find a poem or poet <input id="poem-search" type="search" autocomplete="off" placeholder="Search by title or poet"></label>
    <label>Volume <select id="poem-volume"><option value="">All volumes</option>
      ${selections.map(([id,selection])=>'<option value="'+id+'">'+selection.title+'</option>').join("")}
    </select></label>
    ${typeof poemThemes === "object" ? `<div class="anthology-themes" role="group" aria-label="Filter by theme"><button type="button" data-theme-filter="" aria-pressed="true">All themes</button>${Object.keys(poemThemes).filter(theme=>poemThemes[theme].length).map(theme=>`<button type="button" data-theme-filter="${theme}" aria-pressed="false">${theme}</button>`).join("")}</div>` : ""}
    <p class="anthology-resources">${link(cambridge+"Images/"+pdf[1],pdf[0]+" (PDF)")} · ${link(official.lit,"Cambridge syllabus updates")}</p>
  </section>
  <p id="poem-count" role="status"></p>
  <p id="poem-empty" hidden>No poems match your filters. Try another title, poet or volume.</p>
  ${selections.map(([id,selection])=>`<section class="anthology-volume" data-volume="${id}">
    <header><h2>${selection.title}</h2>${link("#mcq/"+id,"Poet and title quiz")}</header>
    <ul class="poem-cards">
      ${selection.poems.map(([author,title],i)=>`<li><a href="#poem/${id}/${i}">${LitLook.poem(id+"/"+i)}<strong>${title}</strong><span>${author}</span><small>${poemCardStatus(id+"/"+i)}<span aria-hidden="true">→</span></small></a><a class="poem-card-essay" href="#timed/${id}/${i}" aria-label="Practise an essay on ${title}">Essay</a></li>`).join("")}
    </ul>
  </section>`).join("")}`;
}

function poemCardStatus(key) {
  const mine = typeof poemProgress === "function" ? poemProgress()[key] : null;
  if (mine?.out) return `<b class="poem-card-done">Best ${mine.best}/${mine.out}</b> Line by line · Quiz `;
  if (mine?.seen) return `<b class="poem-card-done">Studied</b> Line by line · Quiz `;
  return "Line by line · Quiz ";
}

function wireAnthology() {
  const search = $("#poem-search");
  const volume = $("#poem-volume");
  const groups = [...document.querySelectorAll(".anthology-volume")];
  const normalize = value => value.normalize("NFKD").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
  const cards = groups.map(group=>[...group.querySelectorAll(".poem-cards li")].map(card=>({
    element:card, key:group.dataset.volume+"/"+[...group.querySelectorAll(".poem-cards li")].indexOf(card), text:normalize([...card.querySelectorAll("strong, span")].map(part=>part.textContent).join(" "))
  })));
  let theme = "";
  const themed = () => theme && typeof poemThemes === "object" ? new Set(poemThemes[theme]) : null;
  function filter() {
    const words = normalize(search.value).split(" ").filter(Boolean);
    const inTheme = themed();
    let total = 0;
    groups.forEach((group,index)=>{
      const matchVolume = !volume.value || group.dataset.volume===volume.value;
      let matches = 0;
      for (const card of cards[index]) {
        const show = matchVolume && (!inTheme || inTheme.has(card.key)) && words.every(word=>card.text.includes(word));
        card.element.hidden = !show;
        if (show) matches++;
      }
      group.hidden = matches===0;
      total += matches;
    });
    $("#poem-count").textContent = total+" "+(total===1?"poem":"poems");
    $("#poem-empty").hidden = total!==0;
  }
  search.addEventListener("input",filter);
  volume.addEventListener("change",filter);
  document.querySelector(".anthology-themes")?.addEventListener("click",event=>{
    const chip = event.target.closest("[data-theme-filter]");
    if (!chip) return;
    theme = chip.dataset.themeFilter;
    for (const other of document.querySelectorAll("[data-theme-filter]")) other.setAttribute("aria-pressed",String(other===chip));
    filter();
  });
  filter();
}

function mcqView(id) {
  if (id==="bank") return '<p>'+link("#mcq","All quiz topics")+'</p>'+mcqBankView();
  if (Object.hasOwn(recallTopics,id)) {
    const topic = recallTopics[id];
    return '<h2 class="part-head">'+topic.title+'</h2>'+quizForm(topic.questions);
  }
  const bankSections = [
    ["poetry","Poetry","Sound, imagery and form.","blue","book"],
    ["prose","Prose","Narrative voice, setting and character.","purple","eye"],
    ["drama","Drama","Dialogue, stagecraft and audience.","green","type"],
    ["unseen","Unseen literature","Close reading of unfamiliar passages.","amber","map"],
    ["technique-lines","Techniques in lines","Identify what a writer is doing in a short example.","purple","search"],
    ["technique-meanings","Technique meanings","Match literary terms to their definitions.","green","book"],
  ];
  const cards = bankSections.map(([key,title,description,color,symbol])=>
    `<a class="ps-topic" href="#mcq/bank/${key}" style="--hue:${LitLook.HUE[{poetry:"poems",prose:"novel",drama:"play"}[key] || "essays"]}">${LitLook.qa({poetry:"poems",prose:"novel",drama:"play",unseen:"unseen","technique-lines":"quotes","technique-meanings":"more"}[key])}<b>${title}</b><small>${description}</small></a>`);
  return '<section class="mcq-bank-topics"><h2 class="part-head">Passages and techniques</h2><div class="ps-topics">'+cards.join("")+'</div></section>'+
    panel("The poems, the novel and the play",'<div class="hm-row">'+Object.entries(recallTopics).filter(([key])=>!anthologySets[key] || anthologySets[key].years.includes(saved.examYear)).map(([key,topic])=>LitLook.chip("#mcq/"+key,topic.title)).join("")+'</div>')+
    panel("Skills quizzes",'<div class="hm-row">'+categories.map(c=>LitLook.chip("#practice/"+c.id,c.title)).join("")+'</div>');
}
