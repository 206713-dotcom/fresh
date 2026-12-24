const alternatives = /\s+(?:and|plus)\s+|[,;\n]+/i;

function normalize(item) {
  return item.toLowerCase().normalize('NFKC')
    .replace(/^\s*(?:[-•]|\d+[.)])\s*/, '')
    .replace(/[.!?]+$/g, '').trim()
    .replace(/^but\s+/, '').replace(/^(?:the|a|an|their)\s+/, '').replace(/\s+/g, ' ');
}

export function markSourceItems(question, answer) {
  const rule = question.sourceItems;
  if (!rule || question.marks !== rule.items.length) return;
  const matches = new Map();
  const responses = answer.split(alternatives).map(item => item.trim()).filter(Boolean);
  for (const evidence of responses.slice(0, rule.consider)) {
    const text = normalize(evidence);
    const item = rule.items.find(item => item.aliases.includes(text));
    if (item && !matches.has(item.label)) matches.set(item.label, evidence);
  }
  const score = matches.size;
  return {
    score,
    provisional: false,
    band: 'point-based',
    credits: [...matches].map(([criterion, evidence]) => ({ criterion, evidence })),
    feedback: score ? 'You identified ' + score + ' of the ' + rule.items.length + ' required items from the source.' :
      'Read the source again and identify items that match what the question asks for.',
    modelResponse: rule.modelResponse,
    modelResponseVerified: true
  };
}
