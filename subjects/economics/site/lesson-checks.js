/* Keep the first quiz round varied, then return to closely related variants. */
const EconLessonChecks = (() => {
  const normalize = text => String(text ?? '').toLowerCase().replace(/[^a-z0-9%]+/g, ' ').trim();
  const common = new Set('the and which what when where would could are was how does the following this most likely country firm may because that for with from will increases decreases why a an of to in on is by'.split(' '));

  function concept(question) {
    if (question.topic === '1.1') {
      const allocation = normalize(question.options[question.answer]).match(/^(what|how|for whom) to produce$/);
      if (allocation) return 'allocation-' + allocation[1];
      if (/economic question|allocation question/.test(normalize(question.q))) return 'allocation';
    }
    return question.variantKey || normalize(question.q).replace(/\b\d+\b/g, '#');
  }

  function order(pool, points) {
    const groups = new Map();
    for (const question of pool) {
      const key = concept(question);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(question);
    }
    const heads = [...groups.values()].map(group => group[0]);
    const text = question => new Set(normalize(question.q + ' ' + question.options[question.answer]).split(' ').filter(word => !common.has(word)));
    const words = new Map(heads.map(question => [question, text(question)]));
    const used = new Set();
    const covered = new Set();
    const first = [];
    for (const [label] of points) {
      const terms = normalize(label).split(' ').filter(word => word.length > 2 && !common.has(word));
      const match = heads.find(question => !used.has(question) && terms.length &&
        terms.every(word => [...words.get(question)].some(token => token === word || token === word + 's')));
      if (!match) continue;
      first.push(match);
      used.add(match);
      words.get(match).forEach(word => covered.add(word));
      if (first.length === 5) break;
    }
    const choiceGroups = new Set(first.map(question => concept(question).split(/-(what|how|for whom)$/)[0]));
    const remainder = heads.filter(question => !used.has(question));
    while (first.length < 5 && remainder.length) {
      const novelty = question => {
        const tokens = [...words.get(question)];
        const diversity = tokens.filter(word => !covered.has(word)).length / Math.max(1, tokens.length);
        const family = concept(question).split(/-(what|how|for whom)$/)[0];
        return diversity - Number(choiceGroups.has(family));
      };
      remainder.sort((a, b) => novelty(b) - novelty(a));
      const next = remainder.shift();
      first.push(next);
      choiceGroups.add(concept(next).split(/-(what|how|for whom)$/)[0]);
      words.get(next).forEach(word => covered.add(word));
    }
    return [...first, ...remainder, ...[...groups.values()].flatMap(group => group.slice(1))];
  }

  function recall(points, escape) {
    if (!points.length) return '';
    return '<div class="lesson-recall"><h3>Recall the key points</h3><p>Say or write each answer before revealing it.</p>' +
      points.map(([label, answer]) => '<details><summary>' + escape('What should you remember about ' + label + '?') +
        '</summary><p>' + escape(answer) + '</p></details>').join('') + '</div>';
  }

  return { order, recall };
})();
