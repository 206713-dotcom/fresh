const questionsPerTask = 80;

const poetryLenses = [
  "a cluster of images", "line breaks or pauses", "sounds and rhythm", "the speaker’s choice of words",
  "the speaker’s attitude", "the shape of the stanzas", "a pattern or a break in it", "a contrast between details",
];

const proseLenses = [
  "the narrator’s viewpoint", "a change in the pace", "descriptions of place", "what characters say or leave unsaid",
  "the order of the events", "details of behaviour", "a contrast between expectations and outcomes", "the associations of particular words",
];

const dramaLenses = [
  "the timing and pace of the dialogue", "what the audience knows", "entrances, exits or positions", "patterns of speech",
  "a contrast between words and behaviour", "what characters leave unsaid", "the organisation of the scene", "changes in tone",
];

const questionApproaches = [
  (subject,lens) => `Start with a brief detail in ${subject}. What larger interpretation can you develop by examining ${lens}?`,
  (subject,lens) => `Compare an early and a later moment in ${subject}. What does the contrast reveal about ${lens}?`,
  (subject,lens) => `Which moment in ${subject} becomes more significant on a second reading? Develop your argument through ${lens}.`,
  (subject,lens) => `What does ${subject} invite the reader or audience to infer? Show how ${lens} supports your inference.`,
  (subject,lens) => `Choose a moment in ${subject} that allows two readings. Which is more convincing when you consider ${lens}?`,
  (subject,lens) => `Trace a pattern across ${subject}. Explain how ${lens} develops it or interrupts it.`,
  (subject,lens) => `Explain what the opening of ${subject} leads you to expect. How does attention to ${lens} change that expectation?`,
  (subject,lens) => `What does the ending of ${subject} make you reconsider? Connect your answer to ${lens}.`,
  (subject,lens) => `Select a striking choice in ${subject}. Discuss what would be lost if the writer handled ${lens} differently.`,
  (subject,lens) => `To what extent does ${subject} leave its central tension unresolved? Build your answer around ${lens}.`,
];

function expandLiteratureTaskSet(topic, topicId) {
  const originals = topic.questions;
  const lenses = topicId==="poetry" || topicId.startsWith("volume-") ? poetryLenses :
    topicId==="midsummer" ? dramaLenses : proseLenses;
  topic.taskCount = originals.length;
  // Interleave by variant to preserve existing question and draft identifiers.
  topic.questions = Array.from({length:questionsPerTask}, (_,variant) =>
    originals.map((item,index) => {
      if (variant === 0) return item;
      const offset = variant - 1;
      const approach = (offset + index) % questionApproaches.length;
      const lens = lenses[(Math.floor(offset/questionApproaches.length) + approach + index)%lenses.length];
      const subject = item.poemKey ? "“"+item.poemTitle+"”" : item.scope || "the passage";
      return {...item, prompt:questionApproaches[approach](subject,lens),
        hint:"Choose evidence relevant to "+lens+". "+item.hint};
    })).flat();
}
