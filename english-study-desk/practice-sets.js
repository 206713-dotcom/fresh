const questionsPerTask = 80;

const responseMoves = [
  "Develop a thesis and support it with two precise references.",
  "Compare an early moment with a later one and explain what changes.",
  "Explore two plausible interpretations before defending the stronger one.",
  "Analyse one small detail closely, then connect it to the wider text.",
  "Explain how the opening prepares the reader or audience for a later effect.",
  "Choose a turning point and explain how it changes the force of an earlier detail.",
  "Explain what the writer leaves implicit and how a reader or audience can infer it.",
  "Build your argument around a contrast, explaining why the two sides matter.",
  "Consider how the ending confirms or complicates the impression formed earlier.",
  "Trace how the reader’s or audience’s understanding develops across the text.",
];

const analysisLenses = [
  "precise word choices",
  "images and concrete details",
  "the order in which details are revealed",
  "the voice or perspective through which the situation is presented",
  "changes in pace or emphasis",
  "patterns, contrasts or departures from an established pattern",
  "tone and any place where it becomes more complicated",
  "the relationship between individual details and the whole text",
];

function expandLiteratureTaskSet(topic) {
  const originals = topic.questions;
  topic.taskCount = originals.length;
  // Interleave by variant so the original question indices and saved drafts stay valid.
  topic.questions = Array.from({length:questionsPerTask}, (_, variant) =>
    originals.map(item => {
      if (variant === 0) return item;
      const lens = analysisLenses[(variant - 1) % analysisLenses.length];
      const move = responseMoves[Math.floor((variant - 1) / analysisLenses.length)];
      return {...item, prompt:item.prompt+" Focus on "+lens+". "+move,
        hint:item.hint+" Choose evidence relevant to "+lens+" before deciding how to structure the response."};
    })).flat();
}
