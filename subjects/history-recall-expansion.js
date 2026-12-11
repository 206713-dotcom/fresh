// Linked retrieval drills use the existing notes as their answer key.
export function expandHistoryRecall(topics) {
  const flashcards = {};
  const quizzes = [];
  for (const [topic, sections] of Object.entries(topics)) {
    const topicFacts = sections.flatMap(({ facts }) => facts);
    flashcards[topic] = sections.map(({ facts, title }, sectionIndex) => facts.flatMap((fact) => {
      const neighbours = [];
      const offset = topicFacts.indexOf(fact);
      for (let distance = 1; distance < topicFacts.length && neighbours.length < 3; distance++) {
        const candidate = topicFacts[(offset + distance) % topicFacts.length];
        if ([fact, ...neighbours].some((entry) => entry.answer === candidate.answer ||
          entry.prompt === candidate.prompt || entry.explanation === candidate.explanation)) continue;
        neighbours.push(candidate);
      }
      if (neighbours.length < 3) return [];
      const [a, b, c] = neighbours;
      const questionPair = (first, second) => `1. ${first.prompt}  2. ${second.prompt}`;
      const answerPair = (first, second) => `1. ${first.answer}  2. ${second.answer}`;
      const matchPair = (first, second) => `${first.prompt} → ${second.answer}`;
      const evidence = `Evidence from the notes: ${fact.explanation}`;
      const rows = [
        [`Which named detail matches this evidence? ${evidence}`,
          fact.answer, [a.answer, b.answer, c.answer], fact.explanation],
        [`Which revision question does the following evidence answer? ${evidence}`,
          fact.prompt, [a.prompt, b.prompt, c.prompt], `${fact.answer}. ${fact.explanation}`],
        [`Answer both questions in order. ${questionPair(fact, a)}`,
          answerPair(fact, a), [answerPair(a, fact), answerPair(fact, b), answerPair(c, a)],
          `${fact.explanation} ${a.explanation}`],
        [`A classmate matched this question to “${a.answer}”. What is the correction? ${fact.prompt}`,
          fact.answer, [a.answer, b.answer, c.answer], fact.explanation],
        [`Which explanation supports the answer “${fact.answer}”? ${fact.prompt}`,
          fact.explanation, [a.explanation, b.explanation, c.explanation],
          `This explanation supports the answer to: ${fact.prompt}`],
        [`Check these notes on ${title.toLowerCase()}. Which question and answer match?`,
          matchPair(fact, fact), [matchPair(fact, b), matchPair(a, c), matchPair(c, fact)],
          fact.explanation]
      ];
      return rows.map(([prompt, answer, distractors, explanation], variant) => {
        const correct = (offset + variant) % 4;
        const options = [...distractors];
        options.splice(correct, 0, answer);
        quizzes.push([topic, prompt, options, correct, explanation, sectionIndex]);
        // A flashcard needs a complete cue even when it has no answer choices.
        const cardPrompt = variant === 5 ? `Correct this mismatched note: ${matchPair(fact, b)}` : prompt;
        return { prompt: cardPrompt, answer: variant === 5 ? fact.answer : answer, explanation };
      });
    }));
  }
  return { flashcards, quizzes };
}
