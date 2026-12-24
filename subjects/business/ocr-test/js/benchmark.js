// Score raw OCR against a manually transcribed reference.
function distance(reference, reading) {
  let row = Array.from({ length: reading.length + 1 }, (_, index) => index);
  for (let i = 0; i < reference.length; i++) {
    const next = [i + 1];
    for (let j = 0; j < reading.length; j++) {
      next.push(Math.min(next[j] + 1, row[j + 1] + 1, row[j] + (reference[i] !== reading[j])));
    }
    row = next;
  }
  return row[reading.length];
}

function matchesInOrder(reference, reading, equals) {
  let row = new Uint16Array(reading.length + 1);
  for (const expected of reference) {
    const next = new Uint16Array(reading.length + 1);
    for (const [index, actual] of reading.entries()) {
      next[index + 1] = equals(expected, actual) ? row[index] + 1 : Math.max(next[index], row[index + 1]);
    }
    row = next;
  }
  return row[reading.length];
}

const tokens = text => text.match(/[-−+]?\d+(?:[.,]\d+)*%?|[$€£¥%±−=×÷+*/<>≤≥^²³-]|\b(?:RM|kg|cm|mm|km|ml|mg)\b/gi) || [];

export function scoreTranscript(reference, reading) {
  const lines = text => text.split(/\r?\n/).map(line => line.trim().replace(/\s+/g, ' ')).filter(Boolean);
  const expected = lines(reference);
  const actual = lines(reading);
  const expectedText = expected.join(' ');
  const actualText = actual.join(' ');
  const expectedTokens = tokens(expectedText);
  const actualTokens = tokens(actualText);
  const matchingLines = matchesInOrder(expected, actual,
    (a, b) => distance(a.toLowerCase(), b.toLowerCase()) <= Math.max(a.length, b.length) * .4);
  const tokenMatches = matchesInOrder(expectedTokens, actualTokens, (a, b) => a === b);
  return {
    characterErrorRate: expectedText.length ? distance(expectedText, actualText) / expectedText.length : null,
    missedLines: expected.length - matchingLines,
    tokenMatches,
    expectedTokens: expectedTokens.length,
    extraTokens: actualTokens.length - tokenMatches
  };
}

export function mountBenchmark(form, getResult) {
  const reference = form.querySelector('textarea');
  const output = form.querySelector('output');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const result = getResult();
    if (!result?.lines?.length || result.aborted) {
      output.textContent = 'Run both readers on a photo first.';
      return;
    }
    if (!reference.value.trim()) {
      output.textContent = 'Enter the reference transcription first.';
      return;
    }
    output.replaceChildren(...[['paddle', 'Paddle'], ['trocr', 'TrOCR']].map(([key, label]) => {
      const text = result.lines.map(line => line.results[key]?.text || '').join('\n');
      const scores = scoreTranscript(reference.value, text);
      const row = document.createElement('p');
      row.textContent = label + ' · ' + (scores.characterErrorRate * 100).toFixed(1) + '% character error · ' +
        scores.missedLines + ' reference lines missed or unreadable · ' + scores.tokenMatches + '/' +
        scores.expectedTokens + ' exact number/symbol matches · ' + scores.extraTokens + ' extra or changed · ' +
        ((result.totals?.[key] || 0) / 1000).toFixed(2) + ' s recognition';
      return row;
    }));
  });
  reference.addEventListener('input', () => output.replaceChildren());
  return () => output.replaceChildren();
}
