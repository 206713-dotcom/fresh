const words = Object.entries({
  zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5',
  six: '6', seven: '7', eight: '8', nine: '9', ten: '10'
});

function normalize(answer) {
  let text = answer.toLowerCase().normalize('NFKC')
    .replace(/[‘’]/g, "'").replace(/[−–]/g, '-')
    .replace(/÷/g, '/').replace(/×/g, '*').replace(/\$\s*([+-])/g, '$1$')
    .replace(/(?<=\d)[ ,](?=\d{3}\b)/g, '')
    .replace(/\s+(?:us\s+)?dollars?\b/g, '')
    .replace(/\bper\s+cent\b|\bpercent\b/g, '%');
  for (const [word, value] of words) {
    text = text.replace(new RegExp('\\b' + word + '\\b', 'g'), value);
  }
  return text.replace(/(?<=[\d)])\s*x\s*(?=\d|\()/g, '*')
    .replace(/\bdivided by\b|\bover\b/g, '/')
    .replace(/\bmultiplied by\b|\btimes\b/g, '*')
    .replace(/\bplus\b/g, '+').replace(/\bminus\b/g, '-');
}

function components(text) {
  return text.split(/\n+|;|(?<=[.!?])\s+(?=[a-z0-9+$-])/i).map(part => part.trim()).filter(Boolean);
}

function canonicalExpression(text) {
  return text.replace(/\b(\d+(?:\.\d+)?)\s*(?:thousand|k)\b/g, (_, n) => String(Number(n) * 1000))
    .replace(/(?:\$|\s+|\bbillion\b|\bbn\b)/g, '')
    .replace(/[.]$/, '');
}

function explicitResults(answer, rule) {
  const { unit, ratio } = rule;
  const unitPattern = { percent: '%', dollars: '\\$?', billions: '(?:bn|billion|b)' }[unit];
  const value = unit === 'dollars'
    ? '([+-]?)\\s*' + unitPattern + '\\s*(\\d+(?:\\.\\d+)?)'
    : '([+-]?)\\s*\\$?\\s*(\\d+(?:\\.\\d+)?)\\s*' + unitPattern;
  const bare = new RegExp('^' + value + '(?:\\s+(profit|surplus|deficit))?[.!]?$');
  const result = new RegExp('(?:^|\\b)(?:unemployment(?: rate)?|profit|current account balance|balance|answer|result)\\s*(?:is|=|:|of)\\s*(?:(?:a\\s+)?(surplus|deficit)\\s+of\\s+)?' + value + '\\s*[.!]?$');
  const verbal = new RegExp('(?:^|\\b)(surplus|deficit)\\s+of\\s+' + value + '[.!]?$');
  const rate = /^(\d+(?:\.\d+)?\s*(?:thousand|k)?)\s+is\s+([+-]?)\s*(\d+(?:\.\d+)?)\s*%\s+of\s+(that|the (?:total|labou?r force)|\d+(?:\.\d+)?\s*(?:thousand|k)?)[.!]?$/;
  const signed = (sign, n, description) => (sign === '-' || description === 'deficit' ? -1 : 1) * Number(n);
  return components(answer).flatMap(part => {
    if (/\b(?:no|not|or|between|instead of|rather than|never|maybe|wrong)\b/.test(part)) return [];
    const labeled = result.exec(part);
    if (labeled && (unit !== 'billions' || labeled[1] || labeled[2])) {
      return [signed(labeled[2], labeled[3], labeled[1])];
    }
    const relative = ratio && rate.exec(part);
    if (relative && Number(canonicalExpression(relative[1])) === ratio[0] &&
      (Number(canonicalExpression(relative[4])) === ratio[1] ||
        /^(?:that|the )/.test(relative[4]) && components(answer).some(line =>
          /(?:labou?r force|total).*(?:is|equals|=)/.test(line) &&
          canonicalExpression(line).includes(String(ratio[1]))))) {
      return [signed(relative[2], relative[3])];
    }
    const described = verbal.exec(part);
    if (described) return [signed(described[2], described[3], described[1])];
    const last = part.split('=').at(-1).trim();
    const direct = bare.exec(last);
    if (!direct) return [];
    if (unit === 'billions' && !direct[1] && !direct[3]) return [];
    return [signed(direct[1], direct[2], direct[3])];
  });
}

export function markCalculation(question, submitted) {
  const rule = question.calculation;
  if (!rule || question.marks !== 2) return;
  const answer = normalize(submitted);
  const results = explicitResults(answer, rule);
  const workings = components(answer).map(part => part.split('=')
    .map(term => canonicalExpression(term.replace(/^.*?:\s*/, '').trim())));
  const correctWorking = workings.some(line => line.some(term => rule.finalExpressions.includes(term)));
  const intermediate = workings.some(line => line.some((term, index) =>
    Object.hasOwn(rule.intermediates || {}, term) &&
    line[index + 1] === String(rule.intermediates[term])));
  const method = intermediate || (!rule.intermediates && correctWorking);
  const final = results.at(-1);
  const explicitFinal = results.length > 0;
  const full = explicitFinal ? final === rule.result : correctWorking && !answer.includes('=');
  const score = full ? 2 : Number(method);
  return {
    score, provisional: false, credits: [],
    feedback: full ? 'The final answer is correct.' : method
      ? 'The method earns one mark. Check the arithmetic and final answer.'
      : 'A correct final value or method was missing. Compare your working with the model answer.',
    modelResponse: rule.worked,
    modelResponseVerified: true
  };
}
