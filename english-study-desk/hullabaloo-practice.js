// Short quotations checked against the chapter-labelled reference linked in the study guide.
const hullabalooQuotations = [
  [1, "the sticky humanness of things", "How does ‘sticky’ reveal Mr Chawla’s attitude to other people’s difficulties?", "The tactile adjective makes ordinary vulnerability seem like something that might cling to him. His distaste helps explain his preference for order."],
  [2, "carrying the world over his head", "How does the image express Sampath’s frustration?", "The planes make travel feel close enough to pass directly above him, while the world they carry is still beyond his reach."],
  [3, "He is just taking the longer route.", "How does Ammaji reinterpret Sampath’s apparent lack of progress?", "‘Longer’ admits a delay while ‘just’ minimises it. She turns an apparent downward movement into a different route to success."],
  [5, "silence and space squeezed and warped", "How is Sampath’s need for privacy expressed physically?", "The paired verbs make something intangible seem deformed by pressure. The effect suggests how little room his surroundings leave him."],
  [7, "secret satisfaction", "What does this phrase suggest about Mr Chawla’s family role?", "The private satisfaction complicates his public presentation of responsibility. He also enjoys the authority that the role gives him."],
  [8, "unfathomable bank accounts", "How does Desai make spiritual authority sound commercial?", "‘Unfathomable’ moves from wisdom to money. The parallel makes Mr Chawla’s financial imagination sound both earnest and absurd."],
  [10, "such petty and mundane matters", "What kind of distinction is being made between Sampath and ordinary life?", "The paired adjectives dismiss ordinary business as beneath a holy man. That image makes a useful contrast with the money earned around him."],
  [12, "another proclamation of Sampath’s authenticity", "What does ‘another’ suggest about the way believers interpret evidence?", "It makes a new observation sound like confirmation of a settled view. Readers can question whether the monkeys’ behaviour proves anything spiritual."],
  [14, "as peas from buckets", "What does this comparison add to the disagreement between father and son?", "The unexpected pairing is comically specific while denying a shared measure. It breaks from familiar opposites and conveys how incompatible the two appear to Sampath."],
  [16, "If only it would reach out and claim him instead.", "How does the reversal in ‘claim him’ express Sampath’s desire?", "The landscape is imagined as acting on him. He wants to belong without having to take possession or impose his wishes on it."],
  [19, "this gigantic force", "Why does the crowd’s emotion seem larger than its individual members?", "The scale of ‘gigantic’ makes a collective feeling seem to take on a life of its own. This helps convey Sampath’s sense of being overwhelmed."],
  [21, "all he hoped he had left behind forever", "What does ‘forever’ add to the change in the orchard?", "The word recalls how final Sampath imagined his escape would be. The familiar pressures returning make that confidence seem fragile."],
  [22, "waterfall cascaded down sylvan slopes", "How might this view of the mountains change the mood?", "The flowing movement and woodland image draw attention away from the preparations for capture. Sampath’s gaze opens onto a place beyond the immediate conflict."],
  [25, "an undiscovered constellation of young stars", "How does this image shape the mystery of the final fruit?", "The celestial comparison enlarges the fruit’s scale in the imagination. ‘Undiscovered’ leaves room for a mystery that the witnesses cannot settle."],
];

const hullabalooAngles = [
  ["point of view", "How does Desai’s choice of viewpoint shape your judgment of %?", "Separate what a character notices from what the narration lets the reader infer."],
  ["expectations", "How does Desai prepare for and then complicate expectations in %?", "Compare an expectation set up near the beginning with what actually follows."],
  ["setting", "How does the setting influence what can happen in %?", "Choose a spatial detail and explain what it lets a person do, see or avoid."],
  ["power", "How does Desai make control or its limits apparent in %?", "Track who can make decisions and where that authority stops being effective."],
  ["contrast", "Which contrast makes % particularly revealing?", "Put two specific details side by side and explain why the difference matters."],
  ["pace", "How does Desai control the pace of %?", "Compare two points where events move at different speeds. Examine sentence length or the selection of detail in your copy."],
  ["tone", "How would you describe the tone through which Desai presents %?", "Test your description against two details. Consider whether a lighter tone can coexist with discomfort."],
  ["characterisation", "How does Desai use actions or reactions in % to develop a character?", "Explain what a choice or response lets us infer, and test your claim against another specific action."],
  ["reader response", "How does Desai invite the reader to revise a first impression of %?", "Identify the first impression, then name the moment that makes it less certain."],
  ["structure", "Why is the placement of % important in the novel?", "Connect a specific detail here to an earlier or later event that changes its significance."],
  ["word choice", "How does Desai’s language make a moment in % memorable?", "Find two brief quotations in the chapter. Unpack a precise word in each before making a thematic claim."],
  ["comic tension", "Where can a reader find comedy or discomfort in Desai’s presentation of %?", "Test whether a detail invites laughter, sympathy or both. Use its placement and precise wording."],
  ["private and public life", "How does Desai draw attention to who can observe or interpret events in %?", "Distinguish what a person experiences privately from how other people see or explain the event."],
  ["motives", "What does Desai make clear or leave open about a character’s motives in %?", "Use an action and a response. Explain which interpretation the evidence supports most strongly."],
  ["effect of an ending", "How does the end of this chapter change the significance of %?", "Compare the final impression with the chapter’s opening situation. Consider what remains unresolved."],
  ["whole-novel links", "How does Desai develop a larger concern of the novel through %?", "Select two details from this chapter and a related moment elsewhere. Explain how the relationship develops your argument."],
];

function hullabalooChapter(number) {
  return setTextGuides.hullabaloo.entries[number - 1];
}

function hullabalooContext(number) {
  const [chapter, title,,, summary] = hullabalooChapter(number);
  const quote = hullabalooQuotations.find(([unit]) => unit === number);
  return "Chapter " + chapter + " · " + title + "\n\nScene summary · " + summary +
    (quote ? "\n\nShort excerpt from the novel\n“" + quote[1] + "”" : "");
}

function installHullabalooQuestions() {
  const originalChapters = [6, 7, 13, 19];
  const original = timedTopics.hullabaloo;
  original.questions = original.questions.map((item, index) => {
    const chapter = originalChapters[index % originalChapters.length];
    return {...item, chapter, passage:hullabalooContext(chapter)};
  });
  timedTopics["bank-hullabaloo"] = {
    title:"Hullabaloo · 400 chapter questions",
    questions:setTextGuides.hullabaloo.entries.flatMap(([unit,title,,,,, evidenceTip]) => {
      const chapter = Number(unit);
      const passage = hullabalooContext(chapter);
      return hullabalooAngles.map(([skill, prompt, hint]) => ({
        chapter, passage, scope:"Chapter " + unit + " · " + title, skill, markPaper:"prose",
        prompt:prompt.replace("%", "Chapter " + unit + " (“" + title + "”)"),
        hint:hint + " Evidence to look for: " + evidenceTip,
      }));
    })
  };
}
