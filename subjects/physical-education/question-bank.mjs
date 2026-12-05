import { units } from './question-data.mjs';

export { units };

const quantityCases = [
  {
    unit: 2,
    label: 'Cardiac output',
    scenario: (n) => {
      const beat = 100 + n * 2;
      const stroke = 65 + n;
      return {
        context: 'During steady cycling, a performer has a heart rate of ' + beat +
          ' beats/min and a stroke volume of ' + stroke + ' mL/beat.',
        target: 'cardiac output in mL/min',
        answer: beat * stroke,
        unit: 'mL/min',
        alternatives: [beat + stroke, beat * (stroke + 10), (beat - 10) * stroke],
        work: 'Multiply heart rate by stroke volume: ' + beat + ' × ' + stroke + '.',
        meaning: 'The result is the volume of blood pumped by one ventricle each minute. Higher cardiac output can help supply more oxygen to working muscles.'
      };
    }
  },
  {
    unit: 2,
    label: 'Minute ventilation',
    scenario: (n) => {
      const breaths = 18 + n;
      const tidal = 450 + n * 25;
      return {
        context: 'After an interval, a swimmer breathes ' + breaths +
          ' times per minute with a tidal volume of ' + tidal + ' mL per breath.',
        target: 'minute ventilation in mL/min',
        answer: breaths * tidal,
        unit: 'mL/min',
        alternatives: [breaths + tidal, (breaths + 3) * tidal, breaths * (tidal - 50)],
        work: 'Multiply breathing rate by tidal volume: ' + breaths + ' × ' + tidal + '.',
        meaning: 'The result is the air moved per minute. Moving more air through the lungs can help increase oxygen uptake and carbon dioxide removal.'
      };
    }
  },
  {
    unit: 5,
    label: 'Interval workload',
    scenario: (n) => {
      const repetitions = 5 + n % 10;
      const seconds = 15 + n * 2;
      return {
        context: 'A track athlete completes ' + repetitions + ' efforts of ' + seconds +
          ' seconds, with a full recovery between efforts.',
        target: 'total work time in seconds',
        answer: repetitions * seconds,
        unit: 'seconds',
        alternatives: [seconds, (repetitions - 1) * seconds, (repetitions + 1) * seconds],
        work: 'Multiply the number of efforts by the duration of each effort: ' + repetitions + ' × ' + seconds + '.',
        meaning: 'This measures time spent working. Keep the intensity and recovery consistent if you want to compare a change in total work time between sessions.'
      };
    }
  },
  {
    unit: 4,
    label: 'Fitness test change',
    scenario: (n) => {
      const initial = 135 + n * 3;
      const final = initial + 8 + n;
      return {
        context: 'A performer records ' + initial + ' cm in a standing broad jump at baseline and ' +
          final + ' cm when tested again.',
        target: 'increase in jump distance in centimetres',
        answer: final - initial,
        unit: 'cm',
        alternatives: [final, initial, initial + final],
        work: 'Subtract the baseline from the new result: ' + final + ' − ' + initial + '.',
        meaning: 'A greater jump distance suggests improved explosive leg power if the setup, technique and testing conditions were comparable.'
      };
    }
  }
];

function eligible(topic, unit) {
  return topic === 'all' || Number(topic) === unit;
}

function choices(values, answer, index) {
  // Rotate the choices without changing which option is correct.
  const offset = index % values.length;
  return {
    options: values.slice(offset).concat(values.slice(0, offset)),
    answer: (answer - offset + values.length) % values.length
  };
}

export function buildMcqs(topic = 'all') {
  const bank = [];
  units.forEach(({ settings, facts }, unit) => {
    if (!eligible(topic, unit)) return;
    settings.forEach((setting, settingIndex) => {
      facts.forEach(([term, definition, example, reason], factIndex) => {
        const orders = [
          ['At ' + setting + ', a learner is revising vocabulary. Which term means ' + definition + '?', 0],
          ['At ' + setting + ', a coach discusses ' + example + '. Which term best describes the example?', 0],
          ['At ' + setting + ', which example best illustrates ' + term.toLowerCase() + '?', 2],
          ['At ' + setting + ', which explanation best applies to ' + example + '?', 3]
        ];
        orders.forEach(([prompt, column], format) => {
          const indices = Array.from({ length: 4 }, (_, offset) => (factIndex + offset) % facts.length);
          const values = indices.map((index) => facts[index][column]);
          bank.push({
            id: 'mcq-' + unit + '-' + settingIndex + '-' + factIndex + '-' + format,
            unit, prompt, family: 'theory-' + unit + '-' + factIndex + '-' + format,
            ...choices(values, 0, settingIndex + factIndex + format),
            explanation: term + ' means ' + definition + '. In this example, ' + reason + '.'
          });
        });
      });
    });
  });

  quantityCases.forEach(({ unit, scenario }, type) => {
    if (!eligible(topic, unit)) return;
    for (let n = 0; n < 30; n++) {
      const { context, target, answer, unit: suffix, alternatives, work, meaning } = scenario(n);
      bank.push({
        id: 'mcq-calc-' + type + '-' + n,
        unit, family: 'calculation-' + type,
        prompt: context + ' What is the ' + target + '?',
        ...choices([answer, ...alternatives].map(value => value + ' ' + suffix), 0, n + type),
        explanation: work + ' The answer is ' + answer + ' ' + suffix + '. ' + meaning
      });
    }
  });
  return bank;
}

export function buildWritten(topic = 'all') {
  const bank = [];
  units.forEach(({ settings, facts }, unit) => {
    if (!eligible(topic, unit)) return;
    settings.slice(0, 4).forEach((setting, settingIndex) => {
      facts.forEach(([term, definition, example, reason], factIndex) => {
        const [other, otherDefinition, otherExample, otherReason] =
          facts[(factIndex + 1 + settingIndex % 4) % facts.length];
        const formatCase = (task, prompt, marks, points, model) => ({
          id: 'written-' + unit + '-' + settingIndex + '-' + factIndex + '-' + task,
          unit, marks, prompt, points, model
        });

        bank.push(formatCase(
          'contrast',
          'At ' + setting + ', two examples come up: ' + example + ' and ' + otherExample +
            '. Identify the concept demonstrated by each example and explain its relevance to performance or participation.',
          6,
          [
            'Identify ' + term.toLowerCase() + ' for the first example.',
            'Define it as ' + definition + '.',
            'Explain that ' + reason + '.',
            'Identify ' + other.toLowerCase() + ' for the second example.',
            'Define it as ' + otherDefinition + '.',
            'Explain that ' + otherReason + '.'
          ],
          'The first example demonstrates ' + term.toLowerCase() + ', which is ' + definition +
            '. This matters because ' + reason + '. The second demonstrates ' + other.toLowerCase() +
            ', which is ' + otherDefinition + '. In practice, ' + otherReason + '.'
        ));
        bank.push(formatCase(
          'apply',
          'For a revision activity after ' + setting + ', distinguish between ' + term.toLowerCase() +
            ' and ' + other.toLowerCase() + '. Use a practical example of each and explain why each example fits.',
          6,
          [
            'Define ' + term.toLowerCase() + ' as ' + definition + '.',
            'Give a relevant example, such as ' + example + '.',
            'Link the example to its effect: ' + reason + '.',
            'Define ' + other.toLowerCase() + ' as ' + otherDefinition + '.',
            'Give a different example, such as ' + otherExample + '.',
            'Link the second example to its effect: ' + otherReason + '.'
          ],
          term + ' means ' + definition + ', whereas ' + other.toLowerCase() + ' means ' +
            otherDefinition + '. One example of the first is ' + example + ', where ' + reason +
            '. One example of the second is ' + otherExample + ', where ' + otherReason + '.'
        ));
      });
    });
  });

  quantityCases.forEach(({ unit, label, scenario }, type) => {
    if (!eligible(topic, unit)) return;
    for (let n = 0; n < 10; n++) {
      const { context, target, answer, unit: suffix, work, meaning } = scenario(n);
      bank.push({
        id: 'written-calc-' + type + '-' + n,
        unit,
        marks: 4,
        prompt: context + ' Calculate the ' + target +
          '. Show your working and explain what the result means in this situation.',
        points: ['Identify the correct relationship for ' + label.toLowerCase() + '.', work,
          'Give the correct value with its unit: ' + answer + ' ' + suffix + '.', meaning],
        model: work + ' This gives ' + answer + ' ' + suffix + '. ' + meaning
      });
    }
  });
  return bank;
}
