const family = (index, choices) => choices[index % choices.length](Math.floor(index / choices.length));

const traces = [
  (n) => {
    const start = 1 + n % 11;
    const step = 2 + Math.floor(n / 11);
    return {
      title: 'Stepped accumulation', name: 'Total',
      code: `Total ← ${start}\nFOR I ← 1 TO 4\n    Total ← Total + I * ${step}\nNEXT I\nOUTPUT Total`,
      values: Array.from({length:4}, (_, i) => start + step * (i + 1) * (i + 2) / 2),
      why: `Add I × ${step} to the previous total on each pass.`,
    };
  },
  (n) => {
    const threshold = 10 + n;
    const data = [threshold - 1, threshold, threshold + 3, threshold + 1, threshold - 2];
    return {
      title: 'Threshold counter', name: 'Count',
      code: `// Values[1:5] = [${data.join(', ')}]\nCount ← 0\nFOR I ← 1 TO 5\n    IF Values[I] >= ${threshold} THEN\n        Count ← Count + 1\n    ENDIF\nNEXT I\nOUTPUT Count`,
      values: [0, 1, 2, 3, 3],
      why: `The comparison includes ${threshold} itself. Only the second, third and fourth values qualify.`,
    };
  },
  (n) => {
    const start = 12 + n % 17;
    const drop = 2 + Math.floor(n / 17);
    const values = Array.from({length:5}, (_, i) => start - (i + 1) * drop);
    return {
      title: 'Countdown with a fixed change', name: 'Remaining',
      code: `Remaining ← ${start}\nFOR I ← 1 TO 5\n    Remaining ← Remaining - ${drop}\nNEXT I\nOUTPUT Remaining`,
      values, why: `Each of the five passes subtracts ${drop}, including the final pass.`,
    };
  },
  (n) => {
    const start = n + 7;
    const divisor = 2 + n % 5;
    const data = Array.from({length:5}, (_, i) => start + i);
    let total = 0;
    return {
      title: 'Sum selected values', name: 'Total',
      code: `// Values[1:5] = [${data.join(', ')}]\nTotal ← 0\nFOR I ← 1 TO 5\n    IF Values[I] MOD ${divisor} = 0 THEN\n        Total ← Total + Values[I]\n    ENDIF\nNEXT I\nOUTPUT Total`,
      values: data.map(x => (total += x % divisor === 0 ? x : 0)),
      why: `MOD is the remainder after division. Only multiples of ${divisor} are added.`,
    };
  },
];

export function generatedTrace(index) {
  const {title, name, code, values, why} = family(index, traces);
  return [title, `Record ${name} after each complete iteration.`, code, ['I', name],
    values.map((value, i) => [i + 1, value]), why];
}

export function generatedDrill(index) {
  const n = Math.floor(index / 6);
  if (index % 6 < 4) {
    const {title, code, values, why} = traces[index % 6](n);
    const result = String(values.at(-1));
    return [title, 'What is the final output?', code, result, why + ' The final output is ' + result + '.'];
  }
  if (index % 6 === 4) {
    const divisor = 2 + n % 11;
    const value = 5 + n;
    return ['Function return', 'What value does the function call output?',
      `FUNCTION Remainder(Value : INTEGER) RETURNS INTEGER\n    RETURN Value MOD ${divisor}\nENDFUNCTION\nOUTPUT Remainder(${value})`,
      String(value % divisor), `${value} divided by ${divisor} leaves a remainder of ${value % divisor}.`];
  }
  const count = 3 + n % 15;
  const threshold = 1 + Math.floor(n / 15);
  return ['Write a counting loop', `Input ${count} integers and output how many are strictly below ${threshold}.`, null, null,
    `DECLARE Count, I, Number : INTEGER\nCount ← 0\nFOR I ← 1 TO ${count}\n    INPUT Number\n    IF Number < ${threshold} THEN\n        Count ← Count + 1\n    ENDIF\nNEXT I\nOUTPUT Count`];
}

const scenarioModes = [
  ['Workshop production', 'workshops', 'items produced per shift', 'total', 0, '>', 'Total ← Total + Reading', 'total += reading'],
  ['Weather stations', 'stations', 'temperature readings', 'highest reading', 'Lower', '>', 'IF Reading > Total THEN\n            Total ← Reading\n        ENDIF', 'total = max(total, reading)'],
  ['Water monitoring', 'tanks', 'water-level readings', 'lowest reading', 'Upper', '<', 'IF Reading < Total THEN\n            Total ← Reading\n        ENDIF', 'total = min(total, reading)'],
  ['Library attendance', 'branches', 'visitor counts per session', 'number of readings at or above the quota', 0, '>', 'IF Reading >= Quota THEN\n            Total ← Total + 1\n        ENDIF', 'total += int(reading >= quota)'],
];

export function generatedScenario(index) {
  const n = Math.floor(index / scenarioModes.length);
  const [title, groups, readings, result, initial, comparison, update, pythonUpdate] = scenarioModes[index % scenarioModes.length];
  const groupsCount = 3 + n % 5;
  const readingCount = 4 + Math.floor(n / 5) % 5;
  const lower = 1 + Math.floor(n / 25);
  const upper = lower + 20;
  const quota = lower + 10;
  const counting = index % scenarioModes.length === 3;
  const target = comparison === '<' ? 'smallest' : 'largest';
  const prompt = `Record ${readingCount} integer ${readings} for each of ${groupsCount} ${groups}. Input the name of each group and store the names and readings in arrays. Accept only readings from ${lower} to ${upper} inclusive and repeat any invalid input. ${counting ? `Use ${quota} as the quota. ` : ''}Output each group’s name and ${result}. Finally output the name and result of the group with the ${target} result. In a tie, retain the first group with that result.`;
  return {
    id: 'generated-scenario-' + index, title, marks: 15, prompt,
    criteria: [['Input and indexed array storage', 4], ['Inclusive validation and retry', 3], ['Correct group result and output', 4], ['Overall comparison, tie handling and output', 4]],
    model: `DECLARE Names : ARRAY[1:${groupsCount}] OF STRING
DECLARE Readings : ARRAY[1:${groupsCount}, 1:${readingCount}] OF INTEGER
DECLARE Lower, Upper, G, R, Reading, Total, Best, Winner : INTEGER${counting ? '\nDECLARE Quota : INTEGER' : ''}
Lower ← ${lower}
Upper ← ${upper}${counting ? '\nQuota ← ' + quota : ''}
FOR G ← 1 TO ${groupsCount}
    INPUT Names[G]
    Total ← ${initial}
    FOR R ← 1 TO ${readingCount}
        REPEAT
            INPUT Reading
        UNTIL Reading >= Lower AND Reading <= Upper
        Readings[G, R] ← Reading
        ${update}
    NEXT R
    OUTPUT Names[G], " ", Total
    IF G = 1 THEN
        Best ← Total
        Winner ← G
    ELSE
        IF Total ${comparison} Best THEN
            Best ← Total
            Winner ← G
        ENDIF
    ENDIF
NEXT G
OUTPUT Names[Winner], " ", Best`,
    python: `lower, upper = ${lower}, ${upper}${counting ? '\nquota = ' + quota : ''}
names, readings = [], []
for group in range(${groupsCount}):
    name = input("Name: ")
    names.append(name)
    readings.append([])
    total = ${String(initial).toLowerCase()}
    for position in range(${readingCount}):
        while True:
            try:
                reading = int(input("Reading: "))
            except ValueError:
                continue
            if lower <= reading <= upper:
                break
        readings[group].append(reading)
        ${pythonUpdate}
    print(name, total)
    if group == 0 or total ${comparison} best:
        best, winner = total, group
print(names[winner], best)`,
  };
}

export function generatedWritten(index, marks) {
  const n = index + 1;
  const rates = [4000, 8000, 16000, 22050, 44100];
  const rate = rates[index % 5];
  const seconds = 1 + Math.floor(index / 5);
  const low = n + 5;
  const high = low + 20;
  const threshold = low + 10;
  const target = n * 2 + 1;
  const number = n + 40;
  const binary = number.toString(2);
  const places = [...binary].flatMap((bit, i) => bit === '1' ? [2 ** (binary.length - i - 1)] : []);
  const tasks = {
    3: ['Unsigned binary', `Convert denary ${n + 40} to unsigned binary. Show place values or division by two and explain how the bits give the original value.`,
      [['Correct binary digits', 1], ['Method and check', 2]],
      `${number} = ${places.join(' + ')}. Put a 1 in the place for each of those powers of two and 0 in the remaining places. Reading the columns largest to smallest gives ${binary}.`],
    4: ['Range checks and verification', `A club accepts integer scores from ${low} to ${high} inclusive. Describe a validation check that rejects invalid values and one verification method that detects transcription errors.`,
      [['Integer and inclusive range checks', 2], ['Verification method and mismatch handling', 2]],
      `Reject non-integers and let a value through only if it is at least ${low} and at most ${high}. Enter the original score independently twice and compare the entries. A mismatch requires a check against the original record.`],
    5: ['Audio file size', `A mono recording lasts ${seconds} seconds at ${rate.toLocaleString('en-GB')} Hz and uses 16 bits per sample. Calculate the uncompressed size in bytes without headers. Explain the effect of changing to 8 bits per sample.`,
      [['Number of samples, bits and bytes', 3], ['Effect on sound detail and size', 2]],
      `${seconds} × ${rate} = ${seconds * rate} samples. At 16 bits each that is ${seconds * rate * 16} bits, or ${seconds * rate * 2} bytes after dividing by eight. At 8 bits the same number of samples uses half the space, but there are fewer amplitude levels and greater quantisation error.`],
    6: ['Searching sorted and unsorted lists', `A system needs to find ID ${target} in a list of ${n + 64} unique integers. Compare linear and binary search and recommend a method for both a sorted list and an unsorted list kept in entry order.`,
      [['Linear search method and data requirement', 2], ['Binary search method and sorted requirement', 3], ['Justified choices for the two lists', 1]],
      `Linear search checks entries in order until it finds ${target} or exhausts the list. It works in entry order. Binary search compares ${target} with the middle entry in a sorted list and discards the impossible half after each comparison. Use binary search for the sorted list and linear search for the list kept in entry order: binary search relies on ordering to discard a half safely.`],
    7: ['Image storage and colour depth', `A ${64 + index % 40} by ${48 + Math.floor(index / 40)} pixel bitmap uses 24 bits per pixel with no compression. Calculate its size in bytes without headers. Explain the effects of changing to 8 bits per pixel.`,
      [['Pixel count, bits and conversion to bytes', 3], ['Colour depth and available colours', 2], ['Storage and image-quality consequences', 2]],
      `There are ${(64 + index % 40) * (48 + Math.floor(index / 40))} pixels. At 24 bits per pixel (3 bytes), the bitmap requires ${(64 + index % 40) * (48 + Math.floor(index / 40)) * 3} bytes. At 8 bits it uses one byte per pixel, one third of the original storage, with up to 256 rather than 16,777,216 colour codes. Mapping to fewer colours can lose subtle gradations.`],
    8: ['Designing boundary tests', `A program should accept integers from ${low} to ${high} inclusive. It outputs Pass for accepted values of at least ${threshold}, and Fail for other accepted values. Give four test values with expected results covering invalid input, the lower acceptance boundary and both outcomes. Explain how a trace table could reveal an error at the pass boundary.`,
      [['Four suitable values and expected outputs', 4], ['Coverage of requested cases', 2], ['Trace explanation applied to the boundary', 2]],
      `${low - 1}: reject. ${low}: accept and Fail. ${threshold - 1}: accept and Fail. ${threshold}: accept and Pass. Record the input and the truth of the pass condition in a trace table. At ${threshold}, a mistaken > operator gives false where >= should give true, locating the wrong decision.`],
  };
  const [title, prompt, criteria, model] = tasks[marks];
  return { id: `generated-written-${marks}-${index}`, title, marks, prompt, criteria, model };
}

const gates = ['AND', 'OR', 'XOR', 'NAND', 'NOR'];
const applyGate = (gate, left, right) => {
  if (gate === 'AND') return left & right;
  if (gate === 'OR') return left | right;
  if (gate === 'XOR') return left ^ right;
  if (gate === 'NAND') return 1 - (left & right);
  return 1 - (left | right);
};
export function generatedTruth(index) {
  const pairings = [[0,1,2,3], [0,2,1,3], [0,3,1,2]];
  const inputs = pairings[Math.floor(index / 2000)];
  const mask = Math.floor(index / 125) % 16;
  const [first, second, output] = [index % 5, Math.floor(index / 5) % 5, Math.floor(index / 25) % 5].map(i => gates[i]);
  const letters = inputs.map(i => ((mask >> i) & 1 ? 'NOT ' : '') + 'ABCD'[i]);
  const rows = Array.from({length:16}, (_, i) => {
    const bits = [3,2,1,0].map(shift => (i >> shift) & 1);
    const [a,b,c,d] = inputs.map(j => bits[j] ^ ((mask >> j) & 1));
    const x = applyGate(first, a, b), y = applyGate(second, c, d);
    return [...bits, x, y, applyGate(output, x, y)];
  });
  return ['Four-input circuit', 'Complete intermediate columns X and Y, then output Q.',
    `X = (${letters[0]}) ${first} (${letters[1]})\nY = (${letters[2]}) ${second} (${letters[3]})\nQ = X ${output} Y`,
    ['A','B','C','D','X','Y','Q'], rows,
    `Apply any NOT operations first. Calculate X and Y independently, then apply ${output} to those two results.`];
}

export function generatedFlowchart(index) {
  const n = Math.floor(index / 2);
  if (index % 2 === 0) {
    const low = 1 + n % 40, high = low + 2 + Math.floor(n / 40);
    return {
      title:'Validate a measurement',
      prompt:`Read an integer measurement until it is from ${low} to ${high} inclusive. Then output “Accepted”.`,
      steps:[['Start','terminal'],['INPUT Measurement','io'],
        ['Decision condition','decision',[`Measurement >= ${low} AND Measurement <= ${high}`,`Measurement > ${low} AND Measurement < ${high}`,`Measurement >= ${low} OR Measurement <= ${high}`]],
        ['Yes branch','io',['Output Accepted, then end','Read another measurement']],
        ['No branch','io',['Return to INPUT Measurement','Output Accepted, then end']],['End','terminal']],
      explanation:'The decision accepts both endpoints. An invalid measurement follows the No branch back to the input.',
    };
  }
  const count = 3 + n % 30, threshold = 2 + Math.floor(n / 30);
  return {
    title:'Count qualifying values',
    prompt:`Process exactly ${count} readings. Output how many readings are at least ${threshold}. Complete the loop and branches.`,
    steps:[['Start','terminal'],['Set Processed and Matches to 0','process'],
      ['Decision condition','decision',[`Processed < ${count}`,`Processed <= ${count}`,`Processed > ${count}`]],
      ['Yes branch','process',[`Input a reading, increment Matches if it is at least ${threshold}, then increment Processed and return to the decision`,`Increment Matches for all readings, then return to the decision`]],
      ['No branch','io',['Output Matches and end','Input another reading and return to the decision']],['End','terminal']],
    explanation:`The Yes path processes readings while Processed is less than ${count}. Matches only changes when a reading meets the threshold.`,
  };
}

export function generatedSql(index) {
  const base = 5 + Math.floor(index / 4);
  const scale = 1 + base % 3;
  const offsets = [2, 4, 1, 5, 3];
  const data = [['Atlas','Geography'], ['Molecules','Science'], ['Treaties','History'],
    ['Weather','Geography'], ['Numbers','Mathematics']].map(([title,category], i) => [
      title, category, base + scale * offsets[(i + base % offsets.length) % offsets.length],
    ]);
  const filter = base + scale * (2 + base % 4);
  const result = [
    ['Filter and sort', `Show Title and Price for books cheaper than ${filter}. Sort by Price ascending.`,
      `SELECT Title, Price\nFROM Books\nWHERE Price < ${filter}\nORDER BY Price ASC;`, ['Title','Price'],
      data.filter(row => row[2] < filter).sort((a,b) => a[2]-b[2]).map(([title,,price]) => [title,price])],
    ['Count above a price', `Count books costing at least ${filter}. Name the result BookCount.`,
      `SELECT COUNT(*) AS BookCount\nFROM Books\nWHERE Price >= ${filter};`, ['BookCount'], [[data.filter(row => row[2] >= filter).length]]],
    ['Combine filters', `Show Title and Price for Geography books or books cheaper than ${filter}. Sort by Title ascending.`,
      `SELECT Title, Price\nFROM Books\nWHERE Category = 'Geography' OR Price < ${filter}\nORDER BY Title ASC;`, ['Title','Price'],
      data.filter(row => row[1] === 'Geography' || row[2] < filter).sort((a,b) => a[0].localeCompare(b[0])).map(([title,,price]) => [title,price])],
    ['Select within a category', `Show Title for Geography books costing at least ${filter}. Sort by Price descending.`,
      `SELECT Title\nFROM Books\nWHERE Category = 'Geography' AND Price >= ${filter}\nORDER BY Price DESC;`, ['Title'],
      data.filter(row => row[1] === 'Geography' && row[2] >= filter).sort((a,b) => b[2]-a[2]).map(([title]) => [title])],
  ][index % 4];
  return [...result, data];
}
